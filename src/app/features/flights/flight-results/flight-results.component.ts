import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FlightService } from '../services/flight.service';
import { FlightOffer, TripType } from '../models/flight.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import {
  SearchAutocompleteComponent,
  AutocompleteOption
} from '../../../shared/components/search-autocomplete/search-autocomplete.component';
import { DatePickerComponent } from '../../../shared/components/date-picker/date-picker.component';
import { ClickOutsideDirective } from '../../../shared/directives/click-outside.directive';

export interface AirportOption {
  code: string;
  city: string;
  airport: string;
  country: string;
}

export interface CarouselDay {
  dateString: string;
  dayName: string;
  dayMonth: string;
  price: number;
  isSelected: boolean;
}

export type TimeSlot = 'before6am' | '6amTo12pm' | '12pmTo6pm' | 'after6pm';
export type SortOptionKey = 'CHEAPEST' | 'NON_STOP' | 'FASTEST' | 'EARLY_DEP' | 'LATE_DEP';
export type FlightDetailsTab = 'flight' | 'baggage' | 'cancellation' | 'fare';

@Component({
  selector: 'app-flight-results',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    CurrencyFormatPipe,
    DurationPipe,
    LoadingSpinnerComponent,
    SearchAutocompleteComponent,
    DatePickerComponent,
    ClickOutsideDirective
  ],
  templateUrl: './flight-results.component.html',
  styleUrl: './flight-results.component.scss'
})
export class FlightResultsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);

  readonly todayIso = new Date().toISOString().split('T')[0];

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
  readonly cabinClass = signal<'Economy' | 'Premium Economy' | 'Business' | 'First Class'>('Economy');
  readonly selectedFare = signal<string>('regular');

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

  // Airports list for autocomplete
  readonly airports = signal<AutocompleteOption[]>([]);
  readonly isLoadingAirports = signal<boolean>(false);

  // -------------------------------------------------------------
  // 2. FARE CALENDAR / DATE CAROUSEL STATE
  // -------------------------------------------------------------
  readonly carouselOffset = signal<number>(0);

  // -------------------------------------------------------------
  // 3. FLIGHTS & FILTERING / SORTING STATE
  // -------------------------------------------------------------
  readonly allFlights = signal<FlightOffer[]>([]);
  readonly isLoading = signal<boolean>(false);

  // Filters
  readonly selectedStops = signal<number[]>([]);
  readonly selectedDepTimes = signal<TimeSlot[]>([]);
  readonly selectedArrTimes = signal<TimeSlot[]>([]);
  readonly selectedAirlines = signal<string[]>([]);
  readonly maxPrice = signal<number>(15000);
  readonly refundableOnly = signal<boolean>(false);

  // Sorting
  readonly sortBy = signal<SortOptionKey>('CHEAPEST');

  // Flight Card Accordion State
  readonly expandedFlightId = signal<string | null>(null);
  readonly activeTabByFlight = signal<Record<string, FlightDetailsTab>>({});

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
    { name: 'Business' as const, desc: 'Luxury seats & lounge' },
    { name: 'First Class' as const, desc: 'Ultimate suites' }
  ];

  // -------------------------------------------------------------
  // COMPUTED PROPERTIES
  // -------------------------------------------------------------

  // Min price in all flights
  readonly minFlightPrice = computed(() => {
    const flights = this.allFlights();
    if (!flights.length) return 3000;
    return Math.min(...flights.map((f) => f.price.total));
  });

  // Max price in all flights
  readonly maxFlightPrice = computed(() => {
    const flights = this.allFlights();
    if (!flights.length) return 15000;
    return Math.max(...flights.map((f) => f.price.total));
  });

  // Airline summary with counts and lowest fares for filter checkboxes
  readonly airlineFilters = computed(() => {
    const flights = this.allFlights();
    const map = new Map<string, { code: string; name: string; count: number; minPrice: number }>();

    for (const f of flights) {
      const seg = f.segments[0];
      const code = seg.airlineCode;
      const name = seg.airlineName;
      const current = map.get(code);

      if (current) {
        current.count += 1;
        if (f.price.total < current.minPrice) {
          current.minPrice = f.price.total;
        }
      } else {
        map.set(code, {
          code,
          name,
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

    // Stops filter
    const stops = this.selectedStops();
    if (stops.length > 0) {
      list = list.filter((f) => stops.includes(f.stops));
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

    // Sorting
    const sort = this.sortBy();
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

  // 7-day Carousel computed around departureDate()
  readonly carouselDays = computed<CarouselDay[]>(() => {
    const baseStr = this.departureDate();
    const baseDate = new Date(baseStr);
    const validBase = isNaN(baseDate.getTime()) ? new Date() : baseDate;
    const offset = this.carouselOffset();

    const days: CarouselDay[] = [];
    const baseMin = this.minFlightPrice() || 4700;

    for (let i = -3; i <= 3; i++) {
      const d = new Date(validBase);
      d.setDate(validBase.getDate() + i + offset);

      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateString = `${yyyy}-${mm}-${dd}`;

      const dayName = d.toLocaleString('en-US', { weekday: 'short' });
      const dayMonth = `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })}`;

      // Deterministic slight price variation for visual fidelity
      const variance = ((d.getDate() * 7 + i * 3) % 5) * 120 - 180;
      const price = Math.max(3800, baseMin + variance);

      days.push({
        dateString,
        dayName,
        dayMonth,
        price,
        isSelected: dateString === baseStr
      });
    }

    return days;
  });

  // -------------------------------------------------------------
  // LIFECYCLE
  // -------------------------------------------------------------
  ngOnInit(): void {
    this.loadAirports();

    this.route.queryParams.subscribe((params) => {
      const oCode = params['origin'] || 'DEL';
      const dCode = params['dest'] || 'BOM';
      const depDate = params['depDate'] || this.todayIso;
      const retDate = params['retDate'] || '';
      const trip = (params['trip'] as TripType) || (retDate ? 'ROUND_TRIP' : 'ONE_WAY');
      const ad = Number(params['adults']) || 1;
      const cabin = params['cabin'] || 'Economy';
      const fare = params['fare'] || 'regular';

      this.departureDate.set(depDate);
      this.returnDate.set(retDate);
      this.tripType.set(trip);
      this.adults.set(ad);
      this.cabinClass.set(this.formatCabinClass(cabin));
      this.selectedFare.set(fare);

      // Match origin & destination
      this.resolveAirports(oCode, dCode);

      // Load flights for this route
      this.loadFlightResults(oCode, dCode);
    });
  }

  // -------------------------------------------------------------
  // DATA LOADING
  // -------------------------------------------------------------
  private loadAirports(): void {
    this.isLoadingAirports.set(true);
    this.flightService.getAllAirportsFromApi().subscribe({
      next: (data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: AutocompleteOption[] = data.map((item: any, idx: number) => ({
            id: item.id || idx,
            code: (item.code || item.iata_code || item.airport_code || '').toUpperCase().trim(),
            city: item.city || item.municipality || item.city_name || 'City',
            airport: item.airport || item.name || item.airport_name || 'Airport',
            country: item.country || item.country_name || 'India',
            state: item.state || ''
          })).filter((a) => a.code.length === 3);

          const seen = new Set<string>();
          const unique = mapped.filter((a) => {
            if (seen.has(a.code)) return false;
            seen.add(a.code);
            return true;
          });

          this.airports.set(unique);
          this.resolveAirports(this.origin().code, this.destination().code);
        }
        this.isLoadingAirports.set(false);
      },
      error: () => {
        this.isLoadingAirports.set(false);
        this.useFallbackAirports();
      }
    });
  }

  private useFallbackAirports(): void {
    const fallback: AutocompleteOption[] = [
      { code: 'DEL', city: 'New Delhi', airport: 'Indira Gandhi International Airport', country: 'India' },
      { code: 'BOM', city: 'Mumbai', airport: 'Chhatrapati Shivaji International Airport', country: 'India' },
      { code: 'BLR', city: 'Bengaluru', airport: 'Kempegowda International Airport', country: 'India' },
      { code: 'HYD', city: 'Hyderabad', airport: 'Rajiv Gandhi International Airport', country: 'India' },
      { code: 'CCU', city: 'Kolkata', airport: 'Netaji Subhash Chandra Bose Intl', country: 'India' },
      { code: 'MAA', city: 'Chennai', airport: 'Chennai International Airport', country: 'India' },
      { code: 'GOI', city: 'Goa', airport: 'Dabolim Airport', country: 'India' },
      { code: 'AMD', city: 'Ahmedabad', airport: 'Sardar Vallabhbhai Patel Intl', country: 'India' },
      { code: 'PNQ', city: 'Pune', airport: 'Pune Airport', country: 'India' },
      { code: 'COK', city: 'Kochi', airport: 'Cochin International Airport', country: 'India' }
    ];
    this.airports.set(fallback);
    this.resolveAirports(this.origin().code, this.destination().code);
  }

  private resolveAirports(oCode: string, dCode: string): void {
    const list = this.airports();
    if (!list.length) return;

    const foundO = list.find((a) => a.code.toUpperCase() === oCode.toUpperCase());
    if (foundO) {
      this.origin.set({
        code: foundO.code,
        city: foundO.city || foundO.name || 'City',
        airport: foundO.airport || 'Airport',
        country: foundO.country || 'India'
      });
    }

    const foundD = list.find((a) => a.code.toUpperCase() === dCode.toUpperCase());
    if (foundD) {
      this.destination.set({
        code: foundD.code,
        city: foundD.city || foundD.name || 'City',
        airport: foundD.airport || 'Airport',
        country: foundD.country || 'India'
      });
    }
  }

  private loadFlightResults(orig: string, dest: string): void {
    this.isLoading.set(true);

    setTimeout(() => {
      const generated = this.generateRealisticFlights(orig, dest);
      this.allFlights.set(generated);
      this.maxPrice.set(Math.max(...generated.map((f) => f.price.total)) + 500);
      this.isLoading.set(false);
    }, 400);
  }

  private generateRealisticFlights(orig: string, dest: string): FlightOffer[] {
    const o = this.origin();
    const d = this.destination();

    return [
      {
        id: 'FL-6E204',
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
        id: 'FL-AI805',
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
        id: 'FL-UK995',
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
        id: 'FL-QP1302',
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
        id: 'FL-SG8169',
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
        id: 'FL-6E5318',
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
        id: 'FL-AI660',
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
        id: 'FL-UK927',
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
        id: 'FL-6E6512',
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
        id: 'FL-QP1108',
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
    this.closeAllPickers();
  }

  setReturnDate(dateStr: string): void {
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

  setCabinClass(name: 'Economy' | 'Premium Economy' | 'Business' | 'First Class'): void {
    this.cabinClass.set(name);
    this.closeAllPickers();
  }

  executeSearch(): void {
    this.closeAllPickers();

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        origin: this.origin().code,
        dest: this.destination().code,
        depDate: this.departureDate(),
        retDate: this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined,
        trip: this.tripType(),
        adults: this.adults(),
        cabin: this.cabinClass(),
        fare: this.selectedFare()
      },
      queryParamsHandling: 'merge'
    });

    this.loadFlightResults(this.origin().code, this.destination().code);
  }

  // -------------------------------------------------------------
  // CAROUSEL ACTIONS
  // -------------------------------------------------------------
  selectCarouselDay(day: CarouselDay): void {
    this.departureDate.set(day.dateString);
    this.executeSearch();
  }

  shiftCarousel(days: number): void {
    this.carouselOffset.update((val) => val + days);
  }

  // -------------------------------------------------------------
  // FILTER ACTIONS
  // -------------------------------------------------------------
  toggleStopFilter(stops: number): void {
    this.selectedStops.update((list) =>
      list.includes(stops) ? list.filter((s) => s !== stops) : [...list, stops]
    );
  }

  toggleDepTimeFilter(slot: TimeSlot): void {
    this.selectedDepTimes.update((list) =>
      list.includes(slot) ? list.filter((s) => s !== slot) : [...list, slot]
    );
  }

  toggleArrTimeFilter(slot: TimeSlot): void {
    this.selectedArrTimes.update((list) =>
      list.includes(slot) ? list.filter((s) => s !== slot) : [...list, slot]
    );
  }

  toggleAirlineFilter(code: string): void {
    this.selectedAirlines.update((list) =>
      list.includes(code) ? list.filter((c) => c !== code) : [...list, code]
    );
  }

  onPriceChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.maxPrice.set(Number(target.value));
  }

  clearAllFilters(): void {
    this.selectedStops.set([]);
    this.selectedDepTimes.set([]);
    this.selectedArrTimes.set([]);
    this.selectedAirlines.set([]);
    this.refundableOnly.set(false);
    this.maxPrice.set(this.maxFlightPrice() + 500);
  }

  setSortBy(sortKey: SortOptionKey): void {
    this.sortBy.set(sortKey);
  }

  // -------------------------------------------------------------
  // FLIGHT CARD DETAILS DRAWER
  // -------------------------------------------------------------
  toggleFlightDrawer(flightId: string, defaultTab: FlightDetailsTab = 'flight'): void {
    if (this.expandedFlightId() === flightId) {
      this.expandedFlightId.set(null);
    } else {
      this.expandedFlightId.set(flightId);
      this.setFlightDrawerTab(flightId, defaultTab);
    }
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

  private formatCabinClass(val: string): 'Economy' | 'Premium Economy' | 'Business' | 'First Class' {
    const clean = val.toLowerCase().replace(/[_\s]+/g, '');
    if (clean.includes('premium')) return 'Premium Economy';
    if (clean.includes('business')) return 'Business';
    if (clean.includes('first')) return 'First Class';
    return 'Economy';
  }
}
