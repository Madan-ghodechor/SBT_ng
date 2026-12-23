import { Component, OnInit, OnDestroy, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FlightService } from '../services/flight.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { EnvironmentService } from '../../../core/services/environment.service';
import { FlightOffer, FlightSegment, TripType, AirportOption, SearchFlightsResult } from '../models/flight.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { FullscreenBookingLoaderComponent } from '../../../shared/components/fullscreen-booking-loader/fullscreen-booking-loader.component';
import {
  SearchAutocompleteComponent,
  AutocompleteOption
} from '../../../shared/components/search-autocomplete/search-autocomplete.component';
import { DatePickerComponent } from '../../../shared/components/date-picker/date-picker.component';
import { ClickOutsideDirective } from '../../../shared/directives/click-outside.directive';
import { FlightResultCardComponent } from '../components/flight-result-card/flight-result-card.component';
import { FlightSortBarComponent, SortOptionKey } from '../components/flight-sort-bar/flight-sort-bar.component';

export type TimeSlot = 'before6am' | '6amTo12pm' | '12pmTo6pm' | 'after6pm';
export type { SortOptionKey };
export type FlightDetailsTab = 'flight' | 'baggage' | 'cancellation' | 'fare';

export interface AppliedSearchState {
  origin: AirportOption;
  destination: AirportOption;
  tripType: TripType;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: 'Economy' | 'Premium Economy' | 'Business';
  selectedFare: string;
}

@Component({
  selector: 'app-flight-results',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrencyFormatPipe,
    FullscreenBookingLoaderComponent,
    SearchAutocompleteComponent,
    DatePickerComponent,
    ClickOutsideDirective,
    FlightResultCardComponent,
    FlightSortBarComponent
  ],
  templateUrl: './flight-results.component.html',
  styleUrl: './flight-results.component.scss'
})
export class FlightResultsComponent implements OnInit, OnDestroy {
  private readonly flightRenderBatchSize = 20;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);
  private readonly snackbar = inject(SnackbarService);
  private readonly environmentService = inject(EnvironmentService);

  readonly todayIso = new Date().toISOString().split('T')[0];

  // State management tracking
  readonly isLoadedFromState = signal<boolean>(false);
  readonly isCachedSearch = signal<boolean>(false);
  readonly loadingMessage = signal<string>('Fetching real-time airfares & seat availability...');
  readonly loaderSubMessages = computed<string[]>(() => [
    this.loadingMessage(),
    'Comparing non-stop & connecting routes',
    'Sorting best fares & schedules for you'
  ]);
  private searchSubscription?: Subscription;

  // -------------------------------------------------------------
  // 1. SEARCH MODIFICATION BAR STATE (Input Forms)
  // -------------------------------------------------------------
  readonly tripType = signal<TripType>('ONE_WAY');
  readonly departureDate = signal<string>(this.todayIso);
  readonly returnDate = signal<string>('');

  readonly origin = signal<AirportOption>({
    code: 'DEL',
    city: 'New Delhi',
    airport: 'Indira Gandhi International Airport',
    country: 'India'
  });

  readonly destination = signal<AirportOption>({
    code: 'BOM',
    city: 'Mumbai',
    airport: 'Chhatrapati Shivaji International Airport',
    country: 'India'
  });

  // Travellers & Cabin Class
  readonly adults = signal<number>(1);
  readonly children = signal<number>(0);
  readonly infants = signal<number>(0);
  readonly cabinClass = signal<'Economy' | 'Premium Economy' | 'Business'>('Economy');
  readonly selectedFare = signal<string>('regular');

  // Applied search state representing the search results currently shown on the page
  readonly appliedSearch = signal<AppliedSearchState>({
    origin: {
      code: 'DEL',
      city: 'New Delhi',
      airport: 'Indira Gandhi International Airport',
      country: 'India'
    },
    destination: {
      code: 'BOM',
      city: 'Mumbai',
      airport: 'Chhatrapati Shivaji International Airport',
      country: 'India'
    },
    tripType: 'ONE_WAY',
    departureDate: this.todayIso,
    returnDate: '',
    adults: 1,
    children: 0,
    infants: 0,
    cabinClass: 'Economy',
    selectedFare: 'regular'
  });

  readonly appliedTotalTravellers = computed(() => {
    const a = this.appliedSearch();
    return a.adults + a.children + a.infants;
  });

  // Determines if the user has changed any search input compared to currently applied results
  readonly hasSearchChanges = computed<boolean>(() => {
    const applied = this.appliedSearch();
    const curO = this.origin();
    const curD = this.destination();

    if (curO.code !== applied.origin.code) return true;
    if (curD.code !== applied.destination.code) return true;
    if (this.tripType() !== applied.tripType) return true;
    if (this.departureDate() !== applied.departureDate) return true;
    if (this.returnDate() !== applied.returnDate) return true;
    if (this.adults() !== applied.adults) return true;
    if (this.children() !== applied.children) return true;
    if (this.infants() !== applied.infants) return true;
    if (this.cabinClass() !== applied.cabinClass) return true;
    if (this.selectedFare() !== applied.selectedFare) return true;

    return false;
  });

  // Enables the SEARCH button only when valid modifications exist
  readonly canSearch = computed<boolean>(() => {
    if (!this.hasSearchChanges()) return false;
    const o = this.origin();
    const d = this.destination();
    if (!o.code || !d.code) return false;
    if (o.code.toUpperCase() === d.code.toUpperCase()) return false;
    if (!this.departureDate()) return false;
    if (this.tripType() === 'ROUND_TRIP' && !this.returnDate()) return false;
    return true;
  });

  readonly totalTravellers = computed(() => this.adults() + this.children() + this.infants());

  readonly travellersSummary = computed(() => {
    const parts: string[] = [];
    const a = this.adults();
    const c = this.children();
    const i = this.infants();

    parts.push(`${a} Adult${a > 1 ? 's' : ''}`);
    if (c > 0) parts.push(`${c} Child${c > 1 ? 'ren' : ''}`);
    if (i > 0) parts.push(`${i} Infant${i > 1 ? 's' : ''}`);

    return parts.join(', ');
  });

  readonly cabinClassDisplay = computed(() => {
    const c = this.cabinClass();
    if (c === 'Economy') return 'Economy/Premium Economy';
    return c;
  });

  readonly tripTypeOptions: { type: TripType; label: string }[] = [
    { type: 'ONE_WAY', label: 'One Way' },
    { type: 'ROUND_TRIP', label: 'Round Trip' }
  ];

  readonly isRoundTrip = computed<boolean>(() => {
    const applied = this.appliedSearch();
    return applied.tripType === 'ROUND_TRIP' || Boolean(applied.returnDate);
  });

  readonly tripTypeDisplay = computed(() => {
    return this.tripType() === 'ROUND_TRIP' ? 'Round Trip' : 'One Way';
  });

  // Active Dropdowns
  readonly activeTile = signal<'tripType' | 'from' | 'to' | 'departure' | 'return' | 'travellers' | 'cabin' | null>(null);
  readonly showTripTypePicker = signal<boolean>(false);
  readonly showOriginPicker = signal<boolean>(false);
  readonly showDestPicker = signal<boolean>(false);
  readonly showTravellerPicker = signal<boolean>(false);
  readonly showCabinPicker = signal<boolean>(false);

  // Centralized airports autocomplete state from FlightService
  readonly airports = this.flightService.airports;
  readonly isLoadingAirports = this.flightService.isLoadingAirports;

  // -------------------------------------------------------------
  // 2. FLIGHTS & FILTERING / SORTING STATE
  // -------------------------------------------------------------
  readonly allFlights = signal<FlightOffer[]>([]);
  readonly allReturnFlights = signal<FlightOffer[]>([]);
  readonly selectedOnwardFlight = signal<FlightOffer | null>(null);
  readonly selectedReturnFlight = signal<FlightOffer | null>(null);
  readonly selectedOnwardTier = signal<any | null>(null);
  readonly selectedReturnTier = signal<any | null>(null);
  readonly isLoading = signal<boolean>(false);

  // Filters (Onward / One-Way)
  readonly selectedStops = signal<number[]>([]);
  readonly selectedDepTimes = signal<TimeSlot[]>([]);
  readonly selectedArrTimes = signal<TimeSlot[]>([]);
  readonly selectedAirlines = signal<string[]>([]);
  readonly maxPrice = signal<number>(15000);
  readonly refundableOnly = signal<boolean>(false);

  // Return-leg Filters (Round Trip)
  readonly returnSelectedStops = signal<number[]>([]);
  readonly returnSelectedDepTimes = signal<TimeSlot[]>([]);
  readonly returnSelectedArrTimes = signal<TimeSlot[]>([]);
  readonly returnSelectedAirlines = signal<string[]>([]);
  readonly returnMaxPrice = signal<number>(15000);
  readonly returnRefundableOnly = signal<boolean>(false);

  // Sorting (Global / One-Way)
  readonly sortBy = signal<SortOptionKey>('CHEAPEST');

  // Independent Selection & Sorting Options for Round Trip Columns
  readonly onwardSortBy = signal<SortOptionKey>('CHEAPEST');
  readonly returnSortBy = signal<SortOptionKey>('CHEAPEST');
  readonly onwardStopFilter = signal<number | null>(null);
  readonly returnStopFilter = signal<number | null>(null);
  readonly roundTripMobileTab = signal<'departure' | 'return'>('departure');

  // Flight Card Accordion State
  readonly expandedFlightId = signal<string | null>(null);
  readonly activeTabByFlight = signal<Record<string, FlightDetailsTab>>({});

  // View Prices Collapsible Card State (Multiple Cards Can Be Open Simultaneously)
  readonly openPriceFlightIds = signal<Record<string, boolean>>({});
  readonly priceLoadingFlightIds = signal<Record<string, boolean>>({});
  readonly flightPricesData = signal<Record<string, any>>({});
  readonly showRawApiResponse = signal<Record<string, boolean>>({});
  readonly showTimedOutModal = signal<boolean>(false);
  readonly timedOutMessage = signal<string>(
    'Your flight search session has timed out. Please search again to fetch live fares.'
  );

  // Backwards compatibility computed signals
  readonly viewingPriceFlightId = computed(() => {
    const ids = Object.keys(this.openPriceFlightIds()).filter((k) => this.openPriceFlightIds()[k]);
    return ids.length > 0 ? ids[0] : null;
  });
  readonly priceLoadingFlightId = computed(() => {
    const ids = Object.keys(this.priceLoadingFlightIds()).filter((k) => this.priceLoadingFlightIds()[k]);
    return ids.length > 0 ? ids[0] : null;
  });

  // Flight Details & Baggage Policy State (cancellationsPolicies API)
  readonly flightPoliciesData = this.flightService.flightPoliciesData;
  readonly policyLoadingFlightId = this.flightService.policyLoadingFlightId;

  // Dev Mode Only State: Floating button to trigger new flights API & store in state
  readonly isDevMode = this.environmentService.showTestButtons;
  readonly isDevApiCalling = signal<boolean>(false);
  readonly devApiStatus = signal<string | null>(null);
  private devStatusTimer?: any;

  // Popular Special Fares
  readonly specialFares = [
    { id: 'regular', label: 'Regular Fares' },
    { id: 'student', label: 'Student' },
    { id: 'senior', label: 'Senior Citizen' },
    { id: 'armed', label: 'Armed Forces' },
    { id: 'medical', label: 'Doctor and Nurses' }
  ];

  // Class options for travellers picker
  readonly classOptions = [
    { name: 'Economy' as const, desc: 'Great value fares' },
    { name: 'Premium Economy' as const, desc: 'Extra legroom' },
    { name: 'Business' as const, desc: 'Luxury seats & lounge' }
  ];

  // -------------------------------------------------------------
  // COMPUTED PROPERTIES
  // -------------------------------------------------------------

  readonly isReturnTabActive = computed(() => this.isRoundTrip() && this.roundTripMobileTab() === 'return');

  readonly activeSourceFlights = computed<FlightOffer[]>(() =>
    this.isReturnTabActive() ? this.allReturnFlights() : this.allFlights()
  );

  readonly activeSelectedStops = computed(() =>
    this.isReturnTabActive() ? this.returnSelectedStops() : this.selectedStops()
  );
  readonly activeSelectedDepTimes = computed(() =>
    this.isReturnTabActive() ? this.returnSelectedDepTimes() : this.selectedDepTimes()
  );
  readonly activeSelectedArrTimes = computed(() =>
    this.isReturnTabActive() ? this.returnSelectedArrTimes() : this.selectedArrTimes()
  );
  readonly activeSelectedAirlines = computed(() =>
    this.isReturnTabActive() ? this.returnSelectedAirlines() : this.selectedAirlines()
  );
  readonly activeMaxPrice = computed(() =>
    this.isReturnTabActive() ? this.returnMaxPrice() : this.maxPrice()
  );
  readonly activeFilterOriginCity = computed(() =>
    this.isReturnTabActive() ? this.appliedSearch().destination.city : this.appliedSearch().origin.city
  );
  readonly activeFilterDestCity = computed(() =>
    this.isReturnTabActive() ? this.appliedSearch().origin.city : this.appliedSearch().destination.city
  );

  // Min price in active leg flights
  readonly minFlightPrice = computed(() => {
    const flights = this.activeSourceFlights();
    if (!flights.length) return 3000;
    return Math.min(...flights.map((f) => f.price.total));
  });

  // Max price in active leg flights
  readonly maxFlightPrice = computed(() => {
    const flights = this.activeSourceFlights();
    if (!flights.length) return 15000;
    return Math.max(...flights.map((f) => f.price.total));
  });

  readonly minNonStopPrice = computed<number | null>(() => {
    const nonStop = this.activeSourceFlights().filter((f) => f.stops === 0);
    return nonStop.length ? Math.min(...nonStop.map((f) => f.price.total)) : null;
  });

  readonly minOneStopPrice = computed<number | null>(() => {
    const oneStop = this.activeSourceFlights().filter((f) => f.stops === 1);
    return oneStop.length ? Math.min(...oneStop.map((f) => f.price.total)) : null;
  });

  // Airline summary with counts and lowest fares for active leg filter checkboxes
  readonly airlineFilters = computed(() => {
    const flights = this.activeSourceFlights();
    const map = new Map<string, { code: string; name: string; logoUrl?: string; count: number; minPrice: number }>();

    for (const f of flights) {
      const seg = f.segments[0];
      const code = seg.airlineCode;
      const name = seg.airlineName;
      const logoUrl = seg.airlineLogoUrl;
      const current = map.get(code);

      if (current) {
        current.count += 1;
        if (!current.logoUrl && logoUrl) {
          current.logoUrl = logoUrl;
        }
        if (f.price.total < current.minPrice) {
          current.minPrice = f.price.total;
        }
      } else {
        map.set(code, {
          code,
          name,
          logoUrl,
          count: 1,
          minPrice: f.price.total
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.minPrice - b.minPrice);
  });

  // Filtered & Sorted Flights
  readonly filteredFlights = computed(() => {
    let list = [...this.allFlights()];

    // Stops filter (support leg-specific quick filter for round trip)
    if (this.isRoundTrip() && this.onwardStopFilter() !== null) {
      list = list.filter((f) => f.stops === this.onwardStopFilter());
    } else {
      const stops = this.selectedStops();
      if (stops.length > 0) {
        list = list.filter((f) => stops.includes(f.stops));
      }
    }

    // Departure time filter
    const depTimes = this.selectedDepTimes();
    if (depTimes.length > 0) {
      list = list.filter((f) => {
        const hour = parseInt(f.segments[0].departureTime.split(':')[0], 10);
        return depTimes.some((slot) => this.isHourInSlot(hour, slot));
      });
    }

    // Arrival time filter
    const arrTimes = this.selectedArrTimes();
    if (arrTimes.length > 0) {
      list = list.filter((f) => {
        const hour = parseInt(f.segments[0].arrivalTime.split(':')[0], 10);
        return arrTimes.some((slot) => this.isHourInSlot(hour, slot));
      });
    }

    // Airline filter
    const airlines = this.selectedAirlines();
    if (airlines.length > 0) {
      list = list.filter((f) => airlines.includes(f.segments[0].airlineCode));
    }

    // Max price filter
    const max = this.maxPrice();
    list = list.filter((f) => f.price.total <= max);

    // Refundable filter
    if (this.refundableOnly()) {
      list = list.filter((f) => f.refundable);
    }

    // Sorting (use onwardSortBy in round trip mode)
    const sort = this.isRoundTrip() ? this.onwardSortBy() : this.sortBy();
    switch (sort) {
      case 'CHEAPEST':
        list.sort((a, b) => a.price.total - b.price.total);
        break;
      case 'NON_STOP':
        list.sort((a, b) => a.stops - b.stops || a.price.total - b.price.total);
        break;
      case 'FASTEST':
        list.sort((a, b) => a.totalDurationMinutes - b.totalDurationMinutes);
        break;
      case 'EARLY_DEP':
        list.sort((a, b) => a.segments[0].departureTime.localeCompare(b.segments[0].departureTime));
        break;
      case 'LATE_DEP':
        list.sort((a, b) => b.segments[0].departureTime.localeCompare(a.segments[0].departureTime));
        break;
    }

    return list;
  });

  // Filtered & Sorted Return Flights for Round Trip side-by-side view
  readonly filteredReturnFlights = computed(() => {
    let list = [...this.allReturnFlights()];

    // Stops filter (support leg-specific quick filter for return)
    if (this.returnStopFilter() !== null) {
      list = list.filter((f) => f.stops === this.returnStopFilter());
    } else {
      const stops = this.returnSelectedStops();
      if (stops.length > 0) {
        list = list.filter((f) => stops.includes(f.stops));
      }
    }

    // Departure time filter
    const depTimes = this.returnSelectedDepTimes();
    if (depTimes.length > 0) {
      list = list.filter((f) => {
        const hour = parseInt(f.segments[0].departureTime.split(':')[0], 10);
        return depTimes.some((slot) => this.isHourInSlot(hour, slot));
      });
    }

    // Arrival time filter
    const arrTimes = this.returnSelectedArrTimes();
    if (arrTimes.length > 0) {
      list = list.filter((f) => {
        const hour = parseInt(f.segments[0].arrivalTime.split(':')[0], 10);
        return arrTimes.some((slot) => this.isHourInSlot(hour, slot));
      });
    }

    // Airline filter
    const airlines = this.returnSelectedAirlines();
    if (airlines.length > 0) {
      list = list.filter((f) => airlines.includes(f.segments[0].airlineCode));
    }

    // Max price filter
    const max = this.returnMaxPrice();
    list = list.filter((f) => f.price.total <= max);

    // Refundable filter
    if (this.returnRefundableOnly()) {
      list = list.filter((f) => f.refundable);
    }

    // Sorting (use returnSortBy for return column)
    const sort = this.returnSortBy();
    switch (sort) {
      case 'CHEAPEST':
        list.sort((a, b) => a.price.total - b.price.total);
        break;
      case 'NON_STOP':
        list.sort((a, b) => a.stops - b.stops || a.price.total - b.price.total);
        break;
      case 'FASTEST':
        list.sort((a, b) => a.totalDurationMinutes - b.totalDurationMinutes);
        break;
      case 'EARLY_DEP':
        list.sort((a, b) => a.segments[0].departureTime.localeCompare(b.segments[0].departureTime));
        break;
      case 'LATE_DEP':
        list.sort((a, b) => b.segments[0].departureTime.localeCompare(a.segments[0].departureTime));
        break;
    }

    return list;
  });

  // Active selections for round trip combinations (persist across result filters)
  readonly activeSelectedOnward = computed<FlightOffer | null>(() => {
    return this.selectedOnwardFlight();
  });

  readonly activeSelectedReturn = computed<FlightOffer | null>(() => {
    return this.selectedReturnFlight();
  });

  readonly totalRoundTripPrice = computed<number>(() => {
    const on = this.selectedOnwardTier()?.totalPrice ?? this.activeSelectedOnward()?.price?.total ?? 0;
    const ret = this.selectedReturnTier()?.totalPrice ?? this.activeSelectedReturn()?.price?.total ?? 0;
    return Number(on) + Number(ret);
  });

  readonly activeDisplayedFlights = computed<FlightOffer[]>(() => {
    if (!this.isRoundTrip() || this.roundTripMobileTab() === 'departure') {
      return this.filteredFlights();
    }
    return this.filteredReturnFlights();
  });

  readonly activeSortBy = computed<SortOptionKey>(() => {
    if (!this.isRoundTrip()) return this.sortBy();
    return this.roundTripMobileTab() === 'return' ? this.returnSortBy() : this.onwardSortBy();
  });

  readonly activeMinPrice = computed<number>(() => {
    const list = this.activeDisplayedFlights();
    if (!list.length) return this.minFlightPrice();
    return Math.min(...list.map((f) => f.price.total));
  });

  readonly visibleFlightCount = signal(this.flightRenderBatchSize);
  readonly renderedDisplayedFlights = computed(() =>
    this.activeDisplayedFlights().slice(0, this.visibleFlightCount())
  );
  readonly hasMoreDisplayedFlights = computed(
    () => this.renderedDisplayedFlights().length < this.activeDisplayedFlights().length
  );

  private readonly resetVisibleFlightsOnResultChange = effect(() => {
    // Reset the batch when filtering, sorting, or switching round-trip legs changes the result set.
    this.activeDisplayedFlights();
    this.visibleFlightCount.set(this.flightRenderBatchSize);
  });

  showMoreFlights(): void {
    this.visibleFlightCount.update((count) => count + this.flightRenderBatchSize);
  }

  isFlightSelectedForActiveLeg(flight: FlightOffer): boolean {
    if (!this.isRoundTrip()) return false;
    if (this.roundTripMobileTab() === 'departure') {
      return this.activeSelectedOnward()?.id === flight.id;
    }
    return this.activeSelectedReturn()?.id === flight.id;
  }

  selectFlightForActiveLeg(flight: FlightOffer, event?: Event): void {
    if (event) event.stopPropagation();
    if (!this.isRoundTrip()) return;
    if (this.roundTripMobileTab() === 'departure') {
      this.selectOnwardFlight(flight);
    } else {
      this.selectReturnFlight(flight);
    }
  }

  // -------------------------------------------------------------
  // LIFECYCLE
  // -------------------------------------------------------------
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const oCode = params['origin'] || 'DEL';
      const dCode = params['dest'] || 'BOM';
      const depDate = params['depDate'] || this.todayIso;
      const retDate = params['retDate'] || '';
      const trip = (params['trip'] as TripType) || (retDate ? 'ROUND_TRIP' : 'ONE_WAY');
      const ad = Number(params['adults']) || 1;
      const ch = Number(params['children']) || 0;
      const inf = Number(params['infants']) || 0;
      const cabin = params['cabin'] || 'Economy';
      const fare = (params['fare'] || 'regular').toLowerCase();

      this.departureDate.set(depDate);
      this.returnDate.set(retDate);
      this.tripType.set(trip);
      this.adults.set(ad);
      this.children.set(ch);
      this.infants.set(inf);
      this.cabinClass.set(this.formatCabinClass(cabin));
      this.selectedFare.set(fare);

      // Match origin & destination
      this.resolveAirports(oCode, dCode);

      // Initialize appliedSearch so initial inputs == appliedSearch
      this.appliedSearch.set({
        origin: { ...this.origin() },
        destination: { ...this.destination() },
        tripType: trip,
        departureDate: depDate,
        returnDate: retDate,
        adults: ad,
        children: this.children(),
        infants: this.infants(),
        cabinClass: this.cabinClass(),
        selectedFare: fare
      });

      // Load flights for this route
      this.loadFlightResults(oCode, dCode);

      // Pre-fetch passenger keys from /generateKeys API for subsequent /searchPrices calls
      this.flightService.generatePassengerKeys({
        ADT: this.adults(),
        CNN: this.children(),
        INF: this.infants()
      }).subscribe();
    });

    // Ensure airports are loaded in background without blocking or looping
    this.flightService.ensureAirportsLoaded().subscribe(() => {
      this.resolveAirports(this.origin().code, this.destination().code);
      const app = this.appliedSearch();
      this.appliedSearch.set({
        ...app,
        origin: { ...this.origin() },
        destination: { ...this.destination() }
      });
    });
  }

  // -------------------------------------------------------------
  // DATA RESOLUTION & LOADING
  // -------------------------------------------------------------

  private resolveAirports(oCode: string, dCode: string): void {
    const list = this.airports();

    const foundO = list.find((a) => a.code.toUpperCase() === oCode.toUpperCase());
    const nextO: AirportOption = foundO
      ? {
          code: foundO.code,
          city: foundO.city || foundO.name || foundO.code,
          airport: foundO.airport || `${foundO.code} Airport`,
          country: foundO.country || 'India'
        }
      : {
          code: oCode.toUpperCase(),
          city: oCode.toUpperCase(),
          airport: `${oCode.toUpperCase()} Airport`,
          country: 'India'
        };

    const curO = this.origin();
    if (curO.code !== nextO.code || curO.city !== nextO.city) {
      this.origin.set(nextO);
    }

    const foundD = list.find((a) => a.code.toUpperCase() === dCode.toUpperCase());
    const nextD: AirportOption = foundD
      ? {
          code: foundD.code,
          city: foundD.city || foundD.name || foundD.code,
          airport: foundD.airport || `${foundD.code} Airport`,
          country: foundD.country || 'India'
        }
      : {
          code: dCode.toUpperCase(),
          city: dCode.toUpperCase(),
          airport: `${dCode.toUpperCase()} Airport`,
          country: 'India'
        };

    const curD = this.destination();
    if (curD.code !== nextD.code || curD.city !== nextD.city) {
      this.destination.set(nextD);
    }
  }

  ngOnDestroy(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
    if (this.devStatusTimer) {
      clearTimeout(this.devStatusTimer);
    }
  }

  private loadFlightResults(orig: string, dest: string): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.closeAllFlightCollapseDetails();
    this.isLoading.set(true);

    const payload = this.flightService.createFlightSearchPayload({
      origin: this.origin(),
      destination: this.destination(),
      departureDate: this.departureDate(),
      returnDate: this.returnDate(),
      tripType: this.tripType(),
      adults: this.adults(),
      children: this.children(),
      infants: this.infants(),
      cabinClass: this.cabinClass()
    });

    const isCached = this.flightService.hasCachedResult(payload);
    this.isCachedSearch.set(isCached);
    if (!isCached) {
      this.loadingMessage.set('Fetching real-time airfares & seat availability...');
    }

    this.searchSubscription = this.flightService.searchFlightsWithState(payload).subscribe({
      next: ({ result, fromState }) => {
        this.isLoadedFromState.set(fromState);

        // Synchronize applied search state to match the searched criteria
        this.appliedSearch.set({
          origin: { ...this.origin() },
          destination: { ...this.destination() },
          tripType: this.tripType(),
          departureDate: this.departureDate(),
          returnDate: this.returnDate(),
          adults: this.adults(),
          children: this.children(),
          infants: this.infants(),
          cabinClass: this.cabinClass(),
          selectedFare: this.selectedFare()
        });

        const onward = result.onward || [];
        const returnFlights = result.returnFlights || [];

        this.allFlights.set(onward);
        if (this.isRoundTrip()) {
          this.allReturnFlights.set(returnFlights);
        } else {
          this.allReturnFlights.set([]);
        }

        // Cache ONLY real flights from API - do NOT store static or mock data
        if (!fromState && (onward.length > 0 || returnFlights.length > 0)) {
          this.flightService.saveSearchResultToState(payload, {
            onward,
            returnFlights
          });
        }

        const onwardMax = Math.max(...this.allFlights().map((f) => f.price.total), 0);
        const returnMax = Math.max(...this.allReturnFlights().map((f) => f.price.total), 0);
        this.maxPrice.set(onwardMax > 0 ? onwardMax + 1000 : 25000);
        this.returnMaxPrice.set(returnMax > 0 ? returnMax + 1000 : 25000);

        if (this.isRoundTrip()) {
          this.selectedOnwardFlight.set(null);
          this.selectedReturnFlight.set(null);
          this.selectedOnwardTier.set(null);
          this.selectedReturnTier.set(null);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        console.warn('Flight search API error:', err);
        // Do NOT store or generate static fallback data
        this.allFlights.set([]);
        this.allReturnFlights.set([]);
        this.selectedOnwardFlight.set(null);
        this.selectedReturnFlight.set(null);
        this.isLoading.set(false);
      }
    });
  }

  selectOnwardFlight(flight: FlightOffer): void {
    this.selectedOnwardFlight.set(flight);
    this.flightService.selectedFlight.set(flight);
  }

  selectReturnFlight(flight: FlightOffer): void {
    this.selectedReturnFlight.set(flight);
    this.flightService.selectedReturnFlight.set(flight);
  }

  toggleViewPrices(flight: FlightOffer, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    const flightId = flight.id;
    const isCurrentlyOpen = !!this.openPriceFlightIds()[flightId];

    if (isCurrentlyOpen) {
      // Toggle only THIS card closed (keep all other cards open)
      this.openPriceFlightIds.update((map) => {
        const next = { ...map };
        delete next[flightId];
        return next;
      });
      return;
    }

    // Open THIS card (keep any other open cards open as well)
    this.openPriceFlightIds.update((map) => ({ ...map, [flightId]: true }));

    // If already loaded successfully for this flight, serve from local state
    const existing = this.flightPricesData()[flightId];
    if (existing && existing.status !== false && !existing.isSessionExpired) {
      return;
    }

    this.fetchPricesForFlight(flight);
  }

  fetchPricesForFlight(flight: FlightOffer): void {
    const flightId = flight.id;
    this.priceLoadingFlightIds.update((map) => ({ ...map, [flightId]: true }));
    this.flightService.fetchFlightPriceDetails(flight).subscribe({
      next: (response) => {
        this.flightPricesData.update((map) => ({ ...map, [flightId]: response }));
        this.priceLoadingFlightIds.update((map) => {
          const next = { ...map };
          delete next[flightId];
          return next;
        });

        // Only update flight price if status is NOT false and NOT session expired
        if (response?.status !== false && !response?.isSessionExpired) {
          if (response?.prices?.TotalPrice && response.prices.TotalPrice > 0) {
            flight.price.total = response.prices.TotalPrice;
            if (response.prices.BaseFare) flight.price.basePrice = response.prices.BaseFare;
            if (response.prices.Taxes) flight.price.taxes = response.prices.Taxes;
            if (response.prices.SupplierFareClass) flight.fareClass = response.prices.SupplierFareClass;
          }
        } else {
          this.openTimedOutModal(response?.message);
        }
      },
      error: () => {
        this.flightPricesData.update((map) => ({
          ...map,
          [flightId]: {
            status: false,
            isSessionExpired: true,
            message: 'Session expired. Search again.'
          }
        }));
        this.priceLoadingFlightIds.update((map) => {
          const next = { ...map };
          delete next[flightId];
          return next;
        });
        this.openTimedOutModal();
      }
    });
  }

  openTimedOutModal(message?: string): void {
    const cleanMsg = typeof message === 'string' && message.trim()
      ? message.trim()
      : 'Your flight search session has timed out. Please search again to fetch live fares.';
    this.timedOutMessage.set(cleanMsg);
    this.showTimedOutModal.set(true);
  }

  closeTimedOutModal(): void {
    this.showTimedOutModal.set(false);
  }

  refreshTimedOutSearch(): void {
    this.showTimedOutModal.set(false);
    this.searchAgain();
  }

  /**
   * Called when session is expired: clears state and triggers fresh flight search
   */
  searchAgain(): void {
    this.clearAllResultState();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const oCode = this.origin().code || 'DEL';
    const dCode = this.destination().code || 'BOM';
    this.loadFlightResults(oCode, dCode);
  }

  toggleRawApiResponse(flightId: string, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.showRawApiResponse.update((map) => ({
      ...map,
      [flightId]: !map[flightId]
    }));
  }

  selectFareTierAndBook(
    flight: FlightOffer,
    tier: any,
    event?: Event,
    sector: 'onward' | 'return' = 'onward'
  ): void {
    if (event) {
      event.stopPropagation();
    }

    if (this.isRoundTrip()) {
      const tierTotal = Number(tier?.totalPrice) || flight.price.total;
      const tierBase = Number(tier?.baseFare) || flight.price.basePrice || Math.round(tierTotal * 0.8);
      const tierTaxes = Number(tier?.taxes) || flight.price.taxes || (tierTotal - tierBase);
      const updatedFlight: FlightOffer = {
        ...flight,
        fareClass: tier?.fareClass || flight.fareClass || 'Regular',
        source_type: tier?.source || flight.source_type,
        price: {
          basePrice: tierBase,
          taxes: tierTaxes,
          total: tierTotal,
          currency: tier?.currency || flight.price.currency || 'INR'
        }
      };

      if (sector === 'onward') {
        this.selectedOnwardFlight.set(updatedFlight);
        this.selectedOnwardTier.set(tier);
        this.flightService.selectedFlight.set(updatedFlight);
      } else {
        this.selectedReturnFlight.set(updatedFlight);
        this.selectedReturnTier.set(tier);
        this.flightService.selectedReturnFlight.set(updatedFlight);
      }

      // Close View Prices drawer for this flight after picking a fare tier
      this.openPriceFlightIds.update((map) => {
        const next = { ...map };
        delete next[flight.id];
        return next;
      });

      const on = this.activeSelectedOnward();
      const ret = this.activeSelectedReturn();
      const tierOn = this.selectedOnwardTier();
      const tierRet = this.selectedReturnTier();

      if (!on || !tierOn || !ret || !tierRet) {
        const nextLeg = sector === 'onward' ? 'return' : 'departure';
        this.setRoundTripMobileTab(nextLeg);
        this.snackbar.action(
          sector === 'onward' ? 'Departure fare added' : 'Return fare added',
          sector === 'onward'
            ? 'Now select a Return fare from View Prices'
            : 'Now select a Departure fare from View Prices'
        );
      } else {
        this.snackbar.action(
          'Round-trip fares ready',
          'Click CONTINUE at the bottom to proceed'
        );
      }
      return;
    }

    const priceData = this.flightPricesData()[flight.id];
    const passengerDetails = priceData?.passengerDetails || this.flightService.currentPassengerDetails();

    const ssrPayload = this.flightService.createSsrPayload(
      flight,
      tier,
      passengerDetails,
      this.selectedReturnFlight() || undefined,
      undefined,
      priceData
    );

    const bookedTotal = Number(tier?.totalPrice) || flight.price.total;
    const bookedBase = Number(tier?.baseFare) || Math.round(bookedTotal * 0.8);
    const bookedTaxes = Number(tier?.taxes) || (bookedTotal - bookedBase);

    const bookedFlight: FlightOffer = {
      ...flight,
      fareClass: tier?.fareClass || flight.fareClass,
      source_type: tier?.source || flight.source_type,
      isLCC: ssrPayload.onwardKeys.isLCC ?? flight.isLCC,
      traceOption: ssrPayload.onwardKeys.key,
      trace_option: ssrPayload.onwardKeys.key,
      tracePrice: ssrPayload.onwardKeys.traceId,
      trace_price: ssrPayload.onwardKeys.traceId,
      price: {
        basePrice: bookedBase,
        taxes: bookedTaxes,
        total: bookedTotal,
        currency: tier?.currency || flight.price.currency || 'INR'
      }
    };

    const generatedKeys = {
      onwardKey: ssrPayload.onwardKeys.key,
      traceId: ssrPayload.onwardKeys.traceId,
      returnKey: ssrPayload.returnKeys?.key || '',
      returnTraceId: ssrPayload.returnKeys?.traceId || '',
      passengerDetails: ssrPayload.passengerDetails,
      passengerKeys: ssrPayload.passengerDetails?.map((p: any) => p.Key) || [],
      bookingKey: priceData?.bookingKey || ''
    };

    this.flightService.setSsrPayload(ssrPayload);
    this.flightService.setSelectedFlight(bookedFlight);
    this.flightService.setSelectedFareTier(tier);
    if (passengerDetails && passengerDetails.length > 0) {
      this.flightService.setPassengerDetails(passengerDetails);
    }

    this.openFlightDetailsInNewTab(bookedFlight.id, {
      fareClass: bookedFlight.fareClass,
      price: bookedFlight.price.total,
      source: bookedFlight.source_type,
      key: ssrPayload.onwardKeys.key,
      traceId: ssrPayload.onwardKeys.traceId,
      isLCC: ssrPayload.onwardKeys.isLCC,
      returnKey: ssrPayload.returnKeys?.key || undefined,
      returnTraceId: ssrPayload.returnKeys?.traceId || undefined,
      passengerKey: ssrPayload.passengerDetails?.[0]?.Key || undefined,
      origin: this.origin()?.code || bookedFlight.segments[0]?.departureAirport?.code || 'DEL',
      dest: this.destination()?.code || bookedFlight.segments[bookedFlight.segments.length - 1]?.arrivalAirport?.code || 'BOM',
      depDate: this.departureDate() || '2026-11-10',
      retDate: this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined,
      trip: this.tripType() || 'ONE_WAY',
      adults: this.adults() || 1,
      children: this.children() || undefined,
      infants: this.infants() || undefined,
      cabin: this.cabinClass() || 'ECONOMY',
      fare: this.selectedFare() || 'regular'
    });
  }

  /**
   * Clears all flight result state, cards, open price trays, and cached selections
   */
  clearAllResultState(): void {
    // 1. Clear flights lists & active selections in results component
    this.allFlights.set([]);
    this.allReturnFlights.set([]);
    this.selectedOnwardFlight.set(null);
    this.selectedReturnFlight.set(null);

    // 2. Clear view-prices, fare tiers, loading and drawer states
    this.flightPricesData.set({});
    this.openPriceFlightIds.set({});
    this.priceLoadingFlightIds.set({});
    this.showRawApiResponse.set({});

    // 3. Clear accordion flight card expansion states
    this.expandedFlightId.set(null);
    this.activeTabByFlight.set({});

    // 4. Reset loaded from state indicator
    this.isLoadedFromState.set(false);

    // 5. Clear global flight service results state & cache
    this.flightService.clearAllResultsState();
  }

  // ===========================================================================
  // DEV MODE ONLY: TRIGGER NEW FLIGHTS API AND STORE DATA IN STATE
  // ===========================================================================
  devCallNewFlightsApi(): void {
    if (this.isDevApiCalling()) {
      return;
    }

    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    // 1. On click of button clear all result state immediately
    this.clearAllResultState();

    // 2. Set loading flags
    this.isDevApiCalling.set(true);
    this.isCachedSearch.set(false);
    this.isLoading.set(true);
    this.loadingMessage.set('Fetching fresh real-time airfares & seat availability from API...');
    this.devApiStatus.set('Cleared state. Calling /searchFlights_new API...');

    const orig = this.origin()?.code || 'DEL';
    const dest = this.destination()?.code || 'BOM';

    const payload = this.flightService.createFlightSearchPayload({
      origin: this.origin(),
      destination: this.destination(),
      departureDate: this.departureDate(),
      returnDate: this.returnDate(),
      tripType: this.tripType(),
      adults: this.adults(),
      children: this.children(),
      infants: this.infants(),
      cabinClass: this.cabinClass()
    });

    console.log('[DEV MODE] Calling searchFlights_new with payload:', payload);

    this.flightService.searchFlightsFromApi(payload).subscribe({
      next: (result) => {
        this.isLoading.set(false);
        this.isDevApiCalling.set(false);
        const onward = result.onward || [];
        const returnFlights = result.returnFlights || [];

        this.allFlights.set(onward);
        if (this.isRoundTrip()) {
          this.allReturnFlights.set(returnFlights);
        } else {
          this.allReturnFlights.set([]);
        }

        // Store data in state management ONLY if real flights exist - never store static data
        if (onward.length > 0 || returnFlights.length > 0) {
          this.flightService.saveSearchResultToState(payload, {
            onward,
            returnFlights
          });
        }

        // Recalculate price bounds
        const onwardMax = Math.max(...this.allFlights().map((f) => f.price.total), 0);
        const returnMax = Math.max(...this.allReturnFlights().map((f) => f.price.total), 0);
        this.maxPrice.set(onwardMax > 0 ? onwardMax + 1000 : 25000);
        this.returnMaxPrice.set(returnMax > 0 ? returnMax + 1000 : 25000);

        if (this.isRoundTrip()) {
          this.selectedOnwardFlight.set(null);
          this.selectedReturnFlight.set(null);
          this.selectedOnwardTier.set(null);
          this.selectedReturnTier.set(null);
        }

        this.isLoadedFromState.set(false);

        const statusMsg = onward.length > 0
          ? `✅ API Success! ${onward.length} onward${this.isRoundTrip() ? `, ${returnFlights.length} return` : ''} loaded from live API`
          : `⚠️ Live API returned 0 flights for this route`;
        this.devApiStatus.set(statusMsg);
        console.log('[DEV MODE] Successfully fetched API flights:', {
          onward: onward.length,
          return: returnFlights.length
        });

        if (this.devStatusTimer) {
          clearTimeout(this.devStatusTimer);
        }
        this.devStatusTimer = setTimeout(() => {
          this.devApiStatus.set(null);
        }, 5000);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.isDevApiCalling.set(false);
        this.devApiStatus.set('❌ API call error (check console)');
        console.error('[DEV MODE] searchFlights_new API call failed:', err);

        if (this.devStatusTimer) {
          clearTimeout(this.devStatusTimer);
        }
        this.devStatusTimer = setTimeout(() => {
          this.devApiStatus.set(null);
        }, 5000);
      }
    });
  }

  bookCombo(onward?: FlightOffer | null, ret?: FlightOffer | null): void {
    const on = onward || this.activeSelectedOnward();
    const r = ret || this.activeSelectedReturn();
    if (this.isRoundTrip() && (!on || !r)) {
      this.setRoundTripMobileTab(!on ? 'departure' : 'return');
      this.snackbar.show({
        tone: 'warning',
        message: !on ? 'Select a Departure fare first' : 'Select a Return fare first',
        annotation: 'Open View Prices and click ADD'
      });
      return;
    }
    if (!on) return;

    const priceDataOn = this.flightPricesData()[on.id];
    const passengerDetails = priceDataOn?.passengerDetails || this.flightService.currentPassengerDetails();
    const tierOn = this.selectedOnwardTier() || priceDataOn?.fareTiers?.[0];

    const priceDataRet = r ? this.flightPricesData()[r.id] : undefined;
    const tierRet = this.selectedReturnTier() || priceDataRet?.fareTiers?.[0];

    const ssrPayload = this.flightService.createSsrPayload(
      on,
      tierOn,
      passengerDetails,
      r || undefined,
      tierRet,
      priceDataOn,
      priceDataRet
    );

    const bookedOnward: FlightOffer = {
      ...on,
      fareClass: tierOn?.fareClass || on.fareClass || 'Regular',
      source_type: tierOn?.source || on.source_type,
      isLCC: ssrPayload.onwardKeys.isLCC ?? on.isLCC,
      traceOption: ssrPayload.onwardKeys.key,
      trace_option: ssrPayload.onwardKeys.key,
      tracePrice: ssrPayload.onwardKeys.traceId,
      trace_price: ssrPayload.onwardKeys.traceId,
      price: { ...on.price }
    };

    const generatedKeys = {
      onwardKey: ssrPayload.onwardKeys.key,
      traceId: ssrPayload.onwardKeys.traceId,
      returnKey: ssrPayload.returnKeys?.key || '',
      returnTraceId: ssrPayload.returnKeys?.traceId || '',
      passengerDetails: ssrPayload.passengerDetails,
      passengerKeys: ssrPayload.passengerDetails?.map((p: any) => p.Key) || [],
      bookingKey: priceDataOn?.bookingKey || ''
    };

    this.flightService.setSsrPayload(ssrPayload);
    this.flightService.setSelectedFlight(bookedOnward);
    if (tierOn) {
      this.flightService.setSelectedFareTier(tierOn);
    }
    if (passengerDetails && passengerDetails.length > 0) {
      this.flightService.setPassengerDetails(passengerDetails);
    }

    if (r) {
      const bookedReturn: FlightOffer = {
        ...r,
        fareClass: tierRet?.fareClass || r.fareClass || 'Regular',
        source_type: ssrPayload.returnKeys?.source_type || tierRet?.source || r.source_type,
        isLCC: ssrPayload.returnKeys?.isLCC ?? r.isLCC,
        traceOption: ssrPayload.returnKeys?.key,
        trace_option: ssrPayload.returnKeys?.key,
        tracePrice: ssrPayload.returnKeys?.traceId,
        trace_price: ssrPayload.returnKeys?.traceId,
        price: { ...r.price }
      };
      this.flightService.setSelectedReturnFlight(bookedReturn);
      this.openRoundTripDetailsInNewTab(on.id, {
        fareClass: bookedOnward.fareClass,
        price: bookedOnward.price.total + bookedReturn.price.total,
        returnPrice: bookedReturn.price.total,
        source: bookedOnward.source_type,
        returnFlightId: bookedReturn.id,
        key: ssrPayload.onwardKeys.key,
        traceId: ssrPayload.onwardKeys.traceId,
        isLCC: ssrPayload.onwardKeys.isLCC,
        returnKey: ssrPayload.returnKeys?.key || undefined,
        returnTraceId: ssrPayload.returnKeys?.traceId || undefined,
        returnSource: ssrPayload.returnKeys?.source_type || bookedReturn.source_type,
        returnIsLCC: ssrPayload.returnKeys?.isLCC,
        returnOrigin: ssrPayload.returnKeys?.origin,
        returnDest: ssrPayload.returnKeys?.destination,
        passengerKey: ssrPayload.passengerDetails?.[0]?.Key || undefined,
        origin: this.origin()?.code || on.segments[0]?.departureAirport?.code || 'DEL',
        dest: this.destination()?.code || on.segments[on.segments.length - 1]?.arrivalAirport?.code || 'BOM',
        depDate: this.departureDate() || '2026-11-10',
        retDate: this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined,
        trip: this.tripType() || 'ROUND_TRIP',
        adults: this.adults() || 1,
        children: this.children() || undefined,
        infants: this.infants() || undefined,
        cabin: this.cabinClass() || 'ECONOMY',
        fare: this.selectedFare() || 'regular'
      });
    } else {
      this.openFlightDetailsInNewTab(on.id, {
        fareClass: bookedOnward.fareClass,
        price: bookedOnward.price.total,
        source: bookedOnward.source_type,
        key: ssrPayload.onwardKeys.key,
        traceId: ssrPayload.onwardKeys.traceId,
        isLCC: ssrPayload.onwardKeys.isLCC,
        passengerKey: ssrPayload.passengerDetails?.[0]?.Key || undefined,
        origin: this.origin()?.code || on.segments[0]?.departureAirport?.code || 'DEL',
        dest: this.destination()?.code || on.segments[on.segments.length - 1]?.arrivalAirport?.code || 'BOM',
        depDate: this.departureDate() || '2026-11-10',
        retDate: this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined,
        trip: this.tripType() || 'ONE_WAY',
        adults: this.adults() || 1,
        children: this.children() || undefined,
        infants: this.infants() || undefined,
        cabin: this.cabinClass() || 'ECONOMY',
        fare: this.selectedFare() || 'regular'
      });
    }
  }

  private openFlightDetailsInNewTab(
    flightId: string,
    queryParams: Record<string, string | number | boolean | undefined>
  ): void {
    const urlTree = this.router.createUrlTree(['/flights/details', flightId], { queryParams });
    const url = this.router.serializeUrl(urlTree);
    const win = window.open(url, '_blank');
    if (win) {
      win.opener = null;
    } else {
      this.router.navigate(['/flights/details', flightId], { queryParams });
    }
  }

  private openRoundTripDetailsInNewTab(
    flightId: string,
    queryParams: Record<string, string | number | boolean | undefined>
  ): void {
    const urlTree = this.router.createUrlTree(['/flights/round-trip-details', flightId], { queryParams });
    const url = this.router.serializeUrl(urlTree);
    const win = window.open(url, '_blank');
    if (win) {
      win.opener = null;
    } else {
      this.router.navigate(['/flights/round-trip-details', flightId], { queryParams });
    }
  }

  setOnwardSortBy(sort: SortOptionKey): void {
    this.onwardSortBy.set(sort);
  }

  setReturnSortBy(sort: SortOptionKey): void {
    this.returnSortBy.set(sort);
  }

  setOnwardStopFilter(stops: number | null): void {
    this.onwardStopFilter.set(stops);
  }

  setReturnStopFilter(stops: number | null): void {
    this.returnStopFilter.set(stops);
  }

  setRoundTripMobileTab(tab: 'departure' | 'return'): void {
    this.roundTripMobileTab.set(tab);
  }

  private generateRealisticFlights(_orig: string, _dest: string, _isReturn: boolean = false): FlightOffer[] {
    // Static fallback disabled - only real live API data is returned and cached
    return [];
    const o = _isReturn ? this.appliedSearch().destination : this.appliedSearch().origin;
    const d = _isReturn ? this.appliedSearch().origin : this.appliedSearch().destination;
    const prefix = _isReturn ? 'RET-' : 'FL-';

    return [
      {
        id: `${prefix}6E204`,
        segments: [{
          flightNumber: '6E 204',
          airlineCode: '6E',
          airlineName: 'IndiGo',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '06:00',
          arrivalTime: '08:10',
          durationMinutes: 130,
          aircraft: 'Airbus A320neo'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 4200, taxes: 850, total: 5050, currency: 'INR' },
        availableSeats: 4,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}AI805`,
        segments: [{
          flightNumber: 'AI 805',
          airlineCode: 'AI',
          airlineName: 'Air India',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '07:15',
          arrivalTime: '09:30',
          durationMinutes: 135,
          aircraft: 'Boeing 787-8 Dreamliner'
        }],
        totalDurationMinutes: 135,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 4800, taxes: 920, total: 5720, currency: 'INR' },
        availableSeats: 7,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '20 Kg (1 pc)' }
      },
      {
        id: `${prefix}UK995`,
        segments: [{
          flightNumber: 'UK 995',
          airlineCode: 'UK',
          airlineName: 'Vistara',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '09:40',
          arrivalTime: '11:50',
          durationMinutes: 130,
          aircraft: 'Airbus A321neo'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 5100, taxes: 1000, total: 6100, currency: 'INR' },
        availableSeats: 3,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}QP1302`,
        segments: [{
          flightNumber: 'QP 1302',
          airlineCode: 'QP',
          airlineName: 'Akasa Air',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '11:00',
          arrivalTime: '13:15',
          durationMinutes: 135,
          aircraft: 'Boeing 737 MAX 8'
        }],
        totalDurationMinutes: 135,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 4050, taxes: 840, total: 4890, currency: 'INR' },
        availableSeats: 9,
        refundable: false,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}SG8169`,
        segments: [{
          flightNumber: 'SG 8169',
          airlineCode: 'SG',
          airlineName: 'SpiceJet',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '13:20',
          arrivalTime: '15:35',
          durationMinutes: 135,
          aircraft: 'Boeing 737-800'
        }],
        totalDurationMinutes: 135,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 3950, taxes: 800, total: 4750, currency: 'INR' },
        availableSeats: 5,
        refundable: false,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}6E5318`,
        segments: [{
          flightNumber: '6E 5318',
          airlineCode: '6E',
          airlineName: 'IndiGo',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '15:00',
          arrivalTime: '17:15',
          durationMinutes: 135,
          aircraft: 'Airbus A320neo'
        }],
        totalDurationMinutes: 135,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 4400, taxes: 850, total: 5250, currency: 'INR' },
        availableSeats: 8,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}AI660`,
        segments: [{
          flightNumber: 'AI 660',
          airlineCode: 'AI',
          airlineName: 'Air India',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '16:30',
          arrivalTime: '21:05',
          durationMinutes: 275,
          aircraft: 'Airbus A319'
        }],
        totalDurationMinutes: 275,
        stops: 1,
        cabinClass: 'ECONOMY',
        price: { basePrice: 3450, taxes: 750, total: 4200, currency: 'INR' },
        availableSeats: 2,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '20 Kg (1 pc)' }
      },
      {
        id: `${prefix}UK927`,
        segments: [{
          flightNumber: 'UK 927',
          airlineCode: 'UK',
          airlineName: 'Vistara',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '18:45',
          arrivalTime: '20:55',
          durationMinutes: 130,
          aircraft: 'Airbus A321neo'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 5400, taxes: 1050, total: 6450, currency: 'INR' },
        availableSeats: 6,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}6E6512`,
        segments: [{
          flightNumber: '6E 6512',
          airlineCode: '6E',
          airlineName: 'IndiGo',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '20:15',
          arrivalTime: '22:25',
          durationMinutes: 130,
          aircraft: 'Airbus A320neo'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 4300, taxes: 850, total: 5150, currency: 'INR' },
        availableSeats: 5,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      },
      {
        id: `${prefix}QP1108`,
        segments: [{
          flightNumber: 'QP 1108',
          airlineCode: 'QP',
          airlineName: 'Akasa Air',
          departureAirport: { code: o.code, name: o.airport, city: o.city, country: o.country },
          arrivalAirport: { code: d.code, name: d.airport, city: d.city, country: d.country },
          departureTime: '22:30',
          arrivalTime: '00:40',
          durationMinutes: 130,
          aircraft: 'Boeing 737 MAX 8'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        price: { basePrice: 3850, taxes: 800, total: 4650, currency: 'INR' },
        availableSeats: 6,
        refundable: false,
        baggageAllowance: { cabin: '7 Kg (1 pc)', checkIn: '15 Kg (1 pc)' }
      }
    ];
  }

  // -------------------------------------------------------------
  // SEARCH MODIFICATION ACTIONS
  // -------------------------------------------------------------
  toggleTile(tile: 'tripType' | 'from' | 'to' | 'departure' | 'return' | 'travellers' | 'cabin'): void {
    if (this.activeTile() === tile) {
      this.closeAllPickers();
    } else {
      this.openTile(tile);
    }
  }

  openTile(tile: 'tripType' | 'from' | 'to' | 'departure' | 'return' | 'travellers' | 'cabin'): void {
    this.activeTile.set(tile);
    this.showTripTypePicker.set(tile === 'tripType');
    this.showOriginPicker.set(tile === 'from');
    this.showDestPicker.set(tile === 'to');
    this.showTravellerPicker.set(tile === 'travellers');
    this.showCabinPicker.set(tile === 'cabin');
  }

  closeAllPickers(): void {
    this.activeTile.set(null);
    this.showTripTypePicker.set(false);
    this.showOriginPicker.set(false);
    this.showDestPicker.set(false);
    this.showTravellerPicker.set(false);
    this.showCabinPicker.set(false);
  }

  selectOrigin(item: AutocompleteOption): void {
    this.origin.set({
      code: item.code,
      city: item.city || item.name || 'City',
      airport: item.airport || 'Airport',
      country: item.country || 'India'
    });
    this.closeAllPickers();
  }

  selectDestination(item: AutocompleteOption): void {
    this.destination.set({
      code: item.code,
      city: item.city || item.name || 'City',
      airport: item.airport || 'Airport',
      country: item.country || 'India'
    });
    this.closeAllPickers();
  }

  swapAirports(): void {
    const temp = this.origin();
    this.origin.set(this.destination());
    this.destination.set(temp);
  }

  setDepartureDate(dateStr: string): void {
    this.departureDate.set(dateStr);
    if (this.returnDate() && this.returnDate() < dateStr) {
      this.returnDate.set('');
    }
    this.closeAllPickers();
  }

  setReturnDate(dateStr: string): void {
    if (this.departureDate() && dateStr < this.departureDate()) return;
    this.returnDate.set(dateStr);
    this.tripType.set('ROUND_TRIP');
    this.closeAllPickers();
  }

  removeReturnDate(event?: Event): void {
    if (event) event.stopPropagation();
    this.returnDate.set('');
    this.tripType.set('ONE_WAY');
    this.closeAllPickers();
  }

  setTripType(type: TripType): void {
    this.tripType.set(type);
    if (type === 'ONE_WAY') {
      this.returnDate.set('');
    }
  }

  selectTripType(type: TripType): void {
    this.setTripType(type);
    this.closeAllPickers();
    if (type === 'ROUND_TRIP' && !this.returnDate()) {
      setTimeout(() => {
        this.openTile('return');
      }, 50);
    }
  }

  updateTravellerCount(type: 'adults' | 'children' | 'infants', delta: number): void {
    if (type === 'adults') {
      const next = this.adults() + delta;
      if (next >= 1 && next <= 9) this.adults.set(next);
    } else if (type === 'children') {
      const next = this.children() + delta;
      if (next >= 0 && next <= 6) this.children.set(next);
    } else if (type === 'infants') {
      const next = this.infants() + delta;
      if (next >= 0 && next <= this.adults()) this.infants.set(next);
    }
  }

  setCabinClass(name: 'Economy' | 'Premium Economy' | 'Business'): void {
    this.cabinClass.set(name);
    this.closeAllPickers();
  }

  selectSpecialFare(fareId: string): void {
    this.selectedFare.set(fareId);
  }

  executeSearch(force: boolean = false): void {
    if (!force && !this.canSearch()) {
      return;
    }
    this.closeAllPickers();

    const oCode = this.origin().code;
    const dCode = this.destination().code;
    const depDate = this.departureDate();
    const retDate = this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined;
    const trip = this.tripType();
    const adults = this.adults();
    const cabin = this.cabinClass();
    const fare = this.selectedFare();

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        origin: oCode,
        dest: dCode,
        depDate: depDate,
        retDate: retDate,
        trip: trip,
        adults: adults,
        children: this.children() || undefined,
        infants: this.infants() || undefined,
        cabin: cabin,
        fare: fare
      },
      queryParamsHandling: 'merge'
    });

    this.loadFlightResults(oCode, dCode);
  }

  // -------------------------------------------------------------
  // FILTER ACTIONS
  // -------------------------------------------------------------
  toggleStopFilter(stops: number): void {
    const target = this.isReturnTabActive() ? this.returnSelectedStops : this.selectedStops;
    target.update((list) =>
      list.includes(stops) ? list.filter((s) => s !== stops) : [...list, stops]
    );
  }

  toggleDepTimeFilter(slot: TimeSlot): void {
    const target = this.isReturnTabActive() ? this.returnSelectedDepTimes : this.selectedDepTimes;
    target.update((list) => (list.includes(slot) ? [] : [slot]));
  }

  toggleArrTimeFilter(slot: TimeSlot): void {
    const target = this.isReturnTabActive() ? this.returnSelectedArrTimes : this.selectedArrTimes;
    target.update((list) => (list.includes(slot) ? [] : [slot]));
  }

  toggleAirlineFilter(code: string): void {
    const target = this.isReturnTabActive() ? this.returnSelectedAirlines : this.selectedAirlines;
    target.update((list) =>
      list.includes(code) ? list.filter((c) => c !== code) : [...list, code]
    );
  }

  onPriceChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const val = Number(target.value);
    if (this.isReturnTabActive()) {
      this.returnMaxPrice.set(val);
    } else {
      this.maxPrice.set(val);
    }
  }

  clearAllFilters(): void {
    this.closeAllFlightCollapseDetails();
    if (this.isReturnTabActive()) {
      this.returnSelectedStops.set([]);
      this.returnSelectedDepTimes.set([]);
      this.returnSelectedArrTimes.set([]);
      this.returnSelectedAirlines.set([]);
      this.returnRefundableOnly.set(false);
      this.returnMaxPrice.set(this.maxFlightPrice() + 500);
      return;
    }
    this.selectedStops.set([]);
    this.selectedDepTimes.set([]);
    this.selectedArrTimes.set([]);
    this.selectedAirlines.set([]);
    this.refundableOnly.set(false);
    this.maxPrice.set(this.maxFlightPrice() + 500);
  }

  setSortBy(sortKey: SortOptionKey): void {
    if (this.isRoundTrip()) {
      if (this.roundTripMobileTab() === 'return') {
        this.returnSortBy.set(sortKey);
      } else {
        this.onwardSortBy.set(sortKey);
      }
      return;
    }
    this.sortBy.set(sortKey);
  }

  // -------------------------------------------------------------
  // FLIGHT CARD DETAILS DRAWER & ACCORDION STATE MANAGEMENT
  // -------------------------------------------------------------
  toggleFlightDrawer(flightId: string, defaultTab: FlightDetailsTab = 'flight'): void {
    if (this.expandedFlightId() === flightId) {
      this.expandedFlightId.set(null);
    } else {
      this.expandedFlightId.set(flightId);
      this.setFlightDrawerTab(flightId, defaultTab);

      // Call cancellationsPolicies API on click of Flight details and baggage
      this.loadPolicyDetails(flightId);
    }
  }

  loadPolicyDetails(flightId: string): void {
    if (this.flightPoliciesData()[flightId]) {
      return;
    }
    const all = [...this.allFlights(), ...this.allReturnFlights()];
    const flight = all.find((f) => f.id === flightId);
    if (flight) {
      this.flightService.fetchFlightCancellationPolicies(flight).subscribe();
    }
  }

  closeAllFlightCollapseDetails(): void {
    this.openPriceFlightIds.set({});
    this.expandedFlightId.set(null);
    this.showRawApiResponse.set({});
  }

  setFlightDrawerTab(flightId: string, tab: FlightDetailsTab): void {
    this.activeTabByFlight.update((record) => ({ ...record, [flightId]: tab }));
  }

  getActiveTab(flightId: string): FlightDetailsTab {
    return this.activeTabByFlight()[flightId] || 'flight';
  }

  // -------------------------------------------------------------
  // HELPER UTILITIES
  // -------------------------------------------------------------
  private isHourInSlot(hour: number, slot: TimeSlot): boolean {
    switch (slot) {
      case 'before6am':
        return hour < 6;
      case '6amTo12pm':
        return hour >= 6 && hour < 12;
      case '12pmTo6pm':
        return hour >= 12 && hour < 18;
      case 'after6pm':
        return hour >= 18;
    }
  }

  formatTerminal(terminal?: string): string {
    if (!terminal || !terminal.trim()) return '';
    const t = terminal.trim();
    if (t.toLowerCase().startsWith('t') || t.toLowerCase().startsWith('terminal')) {
      return t;
    }
    return `Terminal ${t}`;
  }

  getFlightNumbers(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    const numbers = flight.segments
      .map((s) => s.flightNumber?.trim())
      .filter(Boolean);
    return numbers.join(' → ');
  }

  getLegFlightNumber(flight?: FlightOffer | null): string {
    const seg = flight?.segments?.[0];
    if (!seg) return '';
    const num = (seg.flightNumber || '').trim();
    const code = (seg.airlineCode || '').trim();
    if (!num) return code;
    if (code && !num.toUpperCase().startsWith(code.toUpperCase())) {
      return `${code} ${num}`;
    }
    return num;
  }

  getAirlineNames(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    const names = Array.from(new Set(flight.segments.map((s) => s.airlineName?.trim()).filter(Boolean)));
    return names.join(' + ');
  }

  getAircrafts(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    const crafts = Array.from(new Set(flight.segments.map((s) => s.aircraft?.trim()).filter(Boolean)));
    return crafts.join(', ');
  }

  getProviderBadge(flight?: FlightOffer | null): string {
    if (!flight) return '';
    const raw = flight.source_type || (flight as any).provider || '';
    if (!raw) return '';
    const upper = raw.toUpperCase().trim();
    if (upper.includes('TBO')) return 'TBO';
    if (upper.includes('UAPI') || upper.includes('1G') || upper.includes('TRAVELPORT')) return 'UAPI';
    return upper;
  }

  getFlightDuration(flight?: FlightOffer | null): number {
    if (!flight) return 0;
    if (flight.segments?.length <= 1 && flight.totalDurationMinutes && flight.totalDurationMinutes > 0) {
      return flight.totalDurationMinutes;
    }
    if (flight.segments?.length > 1) {
      const segSum = flight.segments.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
      if (flight.totalDurationMinutes && flight.totalDurationMinutes >= segSum) {
        return flight.totalDurationMinutes;
      }
      let total = 0;
      for (let i = 0; i < flight.segments.length; i++) {
        total += flight.segments[i].durationMinutes || 0;
        if (i < flight.segments.length - 1) {
          const arrStr = flight.segments[i].arrivalTime;
          const nextDepStr = flight.segments[i + 1].departureTime;
          if (arrStr && nextDepStr) {
            const [ah, am] = arrStr.split(':').map(Number);
            const [dh, dm] = nextDepStr.split(':').map(Number);
            if (!isNaN(ah) && !isNaN(dh)) {
              let layover = (dh * 60 + (dm || 0)) - (ah * 60 + (am || 0));
              if (layover < 0) layover += 24 * 60;
              total += layover;
            }
          }
        }
      }
      return total > 0 ? total : (flight.totalDurationMinutes || segSum || 120);
    }
    return flight.totalDurationMinutes || 120;
  }

  getViaAirportCode(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return '';
    }
    const viaCodes = flight.segments.slice(0, -1).map((s) => s.arrivalAirport.code).filter(Boolean);
    return viaCodes.length ? ` via ${viaCodes.join(', ')}` : '';
  }

  getStopLayoverSummary(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return '';
    }
    const layovers = flight.segments.slice(0, -1).map((s, idx) => {
      return this.getLayoverTime(s, flight.segments[idx + 1]);
    }).filter(Boolean);
    if (!layovers.length) return '';
    return `${layovers.join(', ')} layover`;
  }

  getStopoverSummary(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return 'Non Stop';
    }
    const stopsDetail = flight.segments.slice(0, -1).map((s, idx) => {
      const city = s.arrivalAirport.city || s.arrivalAirport.code || 'Layover';
      const layover = this.getLayoverTime(s, flight.segments[idx + 1]);
      return layover ? `${city} (${layover})` : city;
    });
    return `${flight.stops} Stop${flight.stops > 1 ? 's' : ''} via ${stopsDetail.join(', ')}`;
  }

  getSplitStopSummary(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return 'Non Stop';
    }
    const viaCode = flight.segments[0].arrivalAirport.code || '';
    return `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}${viaCode ? ' via ' + viaCode : ''}`;
  }

  getLayoverTime(seg1?: FlightSegment, seg2?: FlightSegment): string {
    if (!seg1 || !seg2 || !seg1.arrivalTime || !seg2.departureTime) {
      return '';
    }
    const [arrH, arrM] = seg1.arrivalTime.split(':').map(Number);
    const [depH, depM] = seg2.departureTime.split(':').map(Number);
    if (isNaN(arrH) || isNaN(depH)) return '';

    let diffMinutes = (depH * 60 + (depM || 0)) - (arrH * 60 + (arrM || 0));
    if (diffMinutes < 0) {
      diffMinutes += 24 * 60; // Next-day connection
    }
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    return `${mins}m`;
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (target) {
      target.style.display = 'none';
      const fallback = target.nextElementSibling as HTMLElement | null;
      if (fallback) {
        fallback.style.display = 'flex';
      }
    }
  }

  formatDateDisplay(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const weekday = d.toLocaleString('en-US', { weekday: 'short' });
    const day = d.getDate();
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear();
    return `${weekday}, ${day} ${month} ${year}`;
  }

  formatDayOfWeek(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? '' : d.toLocaleString('en-US', { weekday: 'long' });
  }

  private formatCabinClass(val: string): 'Economy' | 'Premium Economy' | 'Business' {
    const clean = val.toLowerCase().replace(/[_\s]+/g, '');
    if (clean.includes('premium')) return 'Premium Economy';
    if (clean.includes('business')) return 'Business';
    return 'Economy';
  }
}
