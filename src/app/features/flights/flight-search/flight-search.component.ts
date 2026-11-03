import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FlightService } from '../services/flight.service';
import { FlightSearchParams, TripType } from '../models/flight.model';
import { AppValidators } from '../../../shared/utils/validation.utils';
import { SearchAutocompleteComponent } from '../../../shared/components/search-autocomplete/search-autocomplete.component';
import { DatePickerComponent } from '../../../shared/components/date-picker/date-picker.component';
import { ServicesBarComponent } from '../../../shared/components/services-bar/services-bar.component';
import { ClickOutsideDirective } from '../../../shared/directives/click-outside.directive';

export type SpecialFareType = 'REGULAR' | 'ARMED_FORCES' | 'STUDENT' | 'SENIOR_CITIZEN' | 'DOCTOR_NURSE';
export type OfferCategory = 'ALL' | 'FLIGHTS' | 'HOTELS' | 'BANK';

export interface AirportOption {
  id?: number | string;
  code: string;
  city: string;
  airport: string;
  country: string;
}

export interface HomeOffer {
  id: string;
  code: string;
  category: 'FLIGHTS' | 'HOTELS' | 'BANK';
  badge: string;
  title: string;
  description: string;
  validity: string;
  bankLogo?: string;
}

export interface PopularDestination {
  id: string;
  city: string;
  code: string;
  state: string;
  price: number;
  tag: string;
}

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    SearchAutocompleteComponent,
    DatePickerComponent,
    ServicesBarComponent,
    ClickOutsideDirective
  ],
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.scss'
})
export class FlightSearchComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);

  readonly todayIso = new Date().toISOString().split('T')[0];

  // Active Tile Focus & Dropdowns
  readonly activeTile = signal<'from' | 'to' | 'departure' | 'return' | 'travellers' | 'class' | null>(null);
  readonly showOriginPicker = signal<boolean>(false);
  readonly showDestPicker = signal<boolean>(false);
  readonly showTravellerPicker = signal<boolean>(false);
  readonly showClassPicker = signal<boolean>(false);

  // Search input queries inside the airport pickers
  readonly originSearchQuery = signal<string>('');
  readonly destSearchQuery = signal<string>('');

  // Selected Origin & Destination Details
  readonly origin = signal<AirportOption>({
    code: 'DEL',
    city: 'Delhi',
    airport: 'Indira Gandhi International Airport',
    country: 'India'
  });

  readonly destination = signal<AirportOption>({
    code: 'BOM',
    city: 'Mumbai',
    airport: 'Chhatrapati Shivaji International Airport',
    country: 'India'
  });

  // Trip Type & Dates
  readonly tripType = signal<TripType>('ONE_WAY');
  readonly departureDate = signal<string>(new Date().toISOString().split('T')[0]);
  readonly returnDate = signal<string>('');

  // Travellers & Cabin Class
  readonly adults = signal<number>(1);
  readonly children = signal<number>(0);
  readonly infants = signal<number>(0);
  readonly cabinClass = signal<'Economy' | 'Premium Economy' | 'Business' | 'First Class'>('Economy');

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

  readonly classOptions = [
    { name: 'Economy' as const, desc: 'Great value fares & standard seats' },
    { name: 'Premium Economy' as const, desc: 'Extra legroom, early boarding & dedicated check-in' },
    { name: 'Business' as const, desc: 'Lie-flat seats, gourmet meals & lounge access' },
    { name: 'First Class' as const, desc: 'Ultimate luxury suites, champagne & VIP service' }
  ];

  // Date formatted display computations (MakeMyTrip signature large date format)
  readonly departureDayNumber = computed(() => {
    const d = new Date(this.departureDate());
    return isNaN(d.getTime()) ? '15' : d.getDate().toString();
  });

  readonly departureMonthYear = computed(() => {
    const d = new Date(this.departureDate());
    if (isNaN(d.getTime())) return "Nov'26";
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear().toString().slice(-2);
    return `${month}'${year}`;
  });

  readonly departureWeekday = computed(() => {
    const d = new Date(this.departureDate());
    return isNaN(d.getTime()) ? 'Sunday' : d.toLocaleString('en-US', { weekday: 'long' });
  });

  readonly returnDayNumber = computed(() => {
    if (!this.returnDate()) return '';
    const d = new Date(this.returnDate());
    return isNaN(d.getTime()) ? '' : d.getDate().toString();
  });

  readonly returnMonthYear = computed(() => {
    if (!this.returnDate()) return '';
    const d = new Date(this.returnDate());
    if (isNaN(d.getTime())) return '';
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear().toString().slice(-2);
    return `${month}'${year}`;
  });

  readonly returnWeekday = computed(() => {
    if (!this.returnDate()) return '';
    const d = new Date(this.returnDate());
    return isNaN(d.getTime()) ? '' : d.toLocaleString('en-US', { weekday: 'long' });
  });

  // Special Fares
  readonly selectedFare = signal<SpecialFareType>('REGULAR');

  // Offers Tab & Copied State
  readonly activeOfferTab = signal<OfferCategory>('ALL');
  readonly copiedCoupon = signal<string | null>(null);

  // FAQ Accordion
  readonly activeFaq = signal<number | null>(0);

  // Airport Directory
  readonly popularAirports: AirportOption[] = [
    { code: 'DEL', city: 'Delhi', airport: 'Indira Gandhi International Airport', country: 'India' },
    { code: 'BOM', city: 'Mumbai', airport: 'Chhatrapati Shivaji International Airport', country: 'India' },
    { code: 'BLR', city: 'Bengaluru', airport: 'Kempegowda International Airport', country: 'India' },
    { code: 'HYD', city: 'Hyderabad', airport: 'Rajiv Gandhi International Airport', country: 'India' },
    { code: 'GOI', city: 'Goa', airport: 'Dabolim / Mopa International Airport', country: 'India' },
    { code: 'CCU', city: 'Kolkata', airport: 'Netaji Subhash Chandra Bose Airport', country: 'India' },
    { code: 'MAA', city: 'Chennai', airport: 'Chennai International Airport', country: 'India' },
    { code: 'DXB', city: 'Dubai', airport: 'Dubai International Airport', country: 'United Arab Emirates' },
    { code: 'SIN', city: 'Singapore', airport: 'Changi International Airport', country: 'Singapore' },
    { code: 'BKK', city: 'Bangkok', airport: 'Suvarnabhumi Airport', country: 'Thailand' },
    { code: 'LHR', city: 'London', airport: 'Heathrow Airport', country: 'United Kingdom' },
    { code: 'JFK', city: 'New York', airport: 'John F Kennedy International', country: 'United States' }
  ];

  // Dynamic airports signal passed to child autocomplete, initialized with popular airports as fallback
  readonly airports = signal<AirportOption[]>(this.popularAirports);
  readonly isLoadingAirports = signal<boolean>(false);

  ngOnInit(): void {
    this.fetchAirportsFromApi();
  }

  private fetchAirportsFromApi(): void {
    this.isLoadingAirports.set(true);
    this.flightService.getAllAirportsFromApi().subscribe({
      next: (data) => {
        if (Array.isArray(data) && data.length > 0) {
          const popularHubs = ['DEL', 'BOM', 'BLR', 'HYD', 'GOI', 'CCU', 'MAA', 'DXB', 'SIN', 'BKK', 'LHR', 'JFK'];

          const mapped: AirportOption[] = data
            .filter((item: any) => item.airport_iata_code && item.airport_iata_code.trim().length === 3)
            .map((item: any) => ({
              id: item.id,
              code: item.airport_iata_code.trim().toUpperCase(),
              city: item.airport_municipality || item.airport_name || 'City',
              airport: item.airport_name || item.airport_municipality || '',
              country: item.country_name || ''
            }));

          // Deduplicate by IATA code
          const seen = new Set<string>();
          const uniqueAirports: AirportOption[] = [];
          for (const ap of mapped) {
            if (!seen.has(ap.code)) {
              seen.add(ap.code);
              uniqueAirports.push(ap);
            }
          }

          // Sort so popular hubs appear first at the top of the dropdown
          uniqueAirports.sort((a, b) => {
            const indexA = popularHubs.indexOf(a.code);
            const indexB = popularHubs.indexOf(b.code);
            if (indexA !== -1 && indexB !== -1) return indexA - indexB;
            if (indexA !== -1) return -1;
            if (indexB !== -1) return 1;
            return a.city.localeCompare(b.city);
          });

          this.airports.set(uniqueAirports);
        }
        this.isLoadingAirports.set(false);
      },
      error: (err) => {
        console.warn('Could not load airports from trialapp API, falling back to static list:', err);
        this.isLoadingAirports.set(false);
      }
    });
  }

  readonly filteredOriginAirports = computed(() => {
    const q = this.originSearchQuery().toLowerCase().trim();
    if (!q) return this.airports();
    return this.airports().filter((a) =>
      a.city.toLowerCase().includes(q) ||
      a.code.toLowerCase().includes(q) ||
      a.airport.toLowerCase().includes(q)
    );
  });

  readonly filteredDestAirports = computed(() => {
    const q = this.destSearchQuery().toLowerCase().trim();
    if (!q) return this.airports();
    return this.airports().filter((a) =>
      a.city.toLowerCase().includes(q) ||
      a.code.toLowerCase().includes(q) ||
      a.airport.toLowerCase().includes(q)
    );
  });

  // Offers Data
  readonly allOffers: HomeOffer[] = [
    {
      id: 'OFF-1',
      code: 'ICICIFLY',
      category: 'BANK',
      badge: 'ICICI BANK OFFER',
      title: 'Flat 12% OFF on Domestic Flights',
      description: 'Valid on ICICI Bank Credit & Debit cards. Max discount up to ₹1,500.',
      validity: 'Valid till 30 Nov 2026'
    },
    {
      id: 'OFF-2',
      code: 'MMTGLOBAL',
      category: 'FLIGHTS',
      badge: 'INTERNATIONAL DEALS',
      title: 'Up to ₹5,000 OFF on International Flights',
      description: 'Applicable on Dubai, Thailand, UK, and Bali round-trip bookings.',
      validity: 'Valid till 15 Dec 2026'
    },
    {
      id: 'OFF-3',
      code: 'STAYLUXE',
      category: 'HOTELS',
      badge: 'HOTEL SPECIAL',
      title: 'Grab Flat 25% OFF on 5-Star Luxury Resorts',
      description: 'Enjoy free breakfast, spa vouchers & zero cancellation charges.',
      validity: 'Valid till 31 Dec 2026'
    },
    {
      id: 'OFF-4',
      code: 'ZEROCANCEL',
      category: 'FLIGHTS',
      badge: 'FLEXIBLE TRAVEL',
      title: '100% Refund with Zero Cancellation Cover',
      description: 'Add trip assurance starting at only ₹249 for domestic routes.',
      validity: 'Limited Time Deal'
    }
  ];

  readonly filteredOffers = computed(() => {
    const tab = this.activeOfferTab();
    if (tab === 'ALL') return this.allOffers;
    return this.allOffers.filter((o) => o.category === tab);
  });

  // Handpicked Destinations
  readonly popularDestinations: PopularDestination[] = [
    { id: '1', city: 'Goa', code: 'GOI', state: 'Beaches & Nightlife', price: 2899, tag: 'Bestseller' },
    { id: '2', city: 'Dubai', code: 'DXB', state: 'Luxury & Skyscrapers', price: 11450, tag: 'Trending' },
    { id: '3', city: 'Srinagar', code: 'SXR', state: 'Lakes & Snow Mountains', price: 4890, tag: 'Winter Special' },
    { id: '4', city: 'Bangkok', code: 'BKK', state: 'Street Food & Islands', price: 9200, tag: 'Visa-Free' }
  ];

  // Reactive Form
  readonly searchForm: FormGroup = this.fb.group({
    origin: ['DEL', Validators.required],
    destination: ['BOM', Validators.required],
    departureDate: [new Date().toISOString().split('T')[0], Validators.required],
    returnDate: ['']
  }, {
    validators: AppValidators.returnDateAfterDepartureDate('departureDate', 'returnDate')
  });

  toggleTile(tile: 'from' | 'to' | 'departure' | 'return' | 'travellers' | 'class'): void {
    if (this.activeTile() === tile) {
      this.closeAllPickers();
    } else {
      this.openTile(tile);
    }
  }

  openTile(tile: 'from' | 'to' | 'departure' | 'return' | 'travellers' | 'class'): void {
    this.activeTile.set(tile);
    this.showOriginPicker.set(tile === 'from');
    this.showDestPicker.set(tile === 'to');
    this.showTravellerPicker.set(tile === 'travellers');
    this.showClassPicker.set(tile === 'class');
    this.originSearchQuery.set('');
    this.destSearchQuery.set('');
  }

  closeAllPickers(): void {
    this.activeTile.set(null);
    this.showOriginPicker.set(false);
    this.showDestPicker.set(false);
    this.showTravellerPicker.set(false);
    this.showClassPicker.set(false);
  }

  setDepartureDate(val: string): void {
    if (!val) return;
    this.departureDate.set(val);
    this.searchForm.patchValue({ departureDate: val });
    if (this.returnDate() && new Date(this.returnDate()) < new Date(val)) {
      this.returnDate.set('');
      this.searchForm.patchValue({ returnDate: '' });
    }
    this.activeTile.set(null);
  }

  setReturnDate(val: string): void {
    if (!val) return;
    this.returnDate.set(val);
    this.searchForm.patchValue({ returnDate: val });
    this.setTripType('ROUND_TRIP');
    this.activeTile.set(null);
  }

  removeReturnDate(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.returnDate.set('');
    this.searchForm.patchValue({ returnDate: '' });
    this.setTripType('ONE_WAY');
    this.activeTile.set(null);
  }

  setTripType(type: TripType): void {
    this.tripType.set(type);
    if (type === 'ROUND_TRIP') {
      if (!this.returnDate()) {
        this.openTile('return');
      }
    } else if (type === 'ONE_WAY') {
      this.returnDate.set('');
      this.searchForm.patchValue({ returnDate: '' });
      if (this.activeTile() === 'return') {
        this.activeTile.set(null);
      }
    }
  }

  swapAirports(): void {
    const temp = this.origin();
    this.origin.set(this.destination());
    this.destination.set(temp);

    this.searchForm.patchValue({
      origin: this.origin().code,
      destination: this.destination().code
    });
  }

  selectOrigin(airport: AirportOption): void {
    this.origin.set(airport);
    this.searchForm.patchValue({ origin: airport.code });
    this.showOriginPicker.set(false);
    // Smoothly transition focus to 'to' tile just like MakeMyTrip
    this.openTile('to');
  }

  selectDestination(airport: AirportOption): void {
    this.destination.set(airport);
    this.searchForm.patchValue({ destination: airport.code });
    this.showDestPicker.set(false);
    this.activeTile.set(null);
  }

  selectFare(fare: SpecialFareType): void {
    this.selectedFare.set(fare);
  }

  setAdults(count: number): void {
    this.adults.set(count);
  }

  setChildren(count: number): void {
    this.children.set(count);
  }

  setInfants(count: number): void {
    this.infants.set(count);
  }

  setCabinClass(cls: 'Economy' | 'Premium Economy' | 'Business' | 'First Class'): void {
    this.cabinClass.set(cls);
  }

  selectCabinClass(cls: 'Economy' | 'Premium Economy' | 'Business' | 'First Class'): void {
    this.cabinClass.set(cls);
  }

  applyClass(): void {
    this.showClassPicker.set(false);
    this.activeTile.set(null);
  }

  applyTravellers(): void {
    this.showTravellerPicker.set(false);
    this.activeTile.set(null);
  }

  copyCoupon(code: string): void {
    this.copiedCoupon.set(code);
    navigator.clipboard?.writeText(code);
    setTimeout(() => {
      this.copiedCoupon.set(null);
    }, 2500);
  }

  toggleFaq(index: number): void {
    this.activeFaq.update((curr) => (curr === index ? null : index));
  }

  quickBookDestination(dest: PopularDestination): void {
    this.destination.set({
      code: dest.code,
      city: dest.city,
      airport: `${dest.city} Airport`,
      country: 'India'
    });
    this.searchForm.patchValue({ destination: dest.code });
    this.onSearch();
  }

  onSearch(): void {
    if (this.tripType() === 'ROUND_TRIP' && !this.returnDate()) {
      this.openTile('return');
      return;
    }

    const searchPayload: FlightSearchParams = {
      origin: this.origin().code,
      destination: this.destination().code,
      departureDate: this.departureDate(),
      returnDate: this.tripType() === 'ROUND_TRIP' && this.returnDate() ? this.returnDate() : undefined,
      tripType: this.tripType(),
      passengers: {
        adults: this.adults(),
        children: this.children(),
        infants: this.infants()
      },
      cabinClass: (this.cabinClass().toUpperCase().replace(/\s+/g, '_') as any)
    };
    this.flightService.currentSearch.set(searchPayload);

    this.router.navigate(['/flights/results'], {
      queryParams: {
        origin: this.origin().code,
        dest: this.destination().code,
        depDate: this.departureDate(),
        retDate: this.tripType() === 'ROUND_TRIP' ? this.returnDate() : undefined,
        trip: this.tripType(),
        adults: this.adults(),
        cabin: this.cabinClass().toUpperCase().replace(/\s+/g, '_'),
        fare: this.selectedFare()
      }
    });
  }
}
