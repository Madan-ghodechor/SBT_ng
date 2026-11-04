import { Injectable, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { StorageService } from '../../../core/services/storage.service';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../../core/models/api-response.model';
import { FlightOffer, FlightSearchParams, AirportOption, FlightSearchApiPayload, TripType } from '../models/flight.model';
import { Airport } from '../../../shared/models/common.model';

const STORAGE_AIRPORTS_KEY = 'sbt_airports_cache';

export const POPULAR_AIRPORTS_FALLBACK: AirportOption[] = [
  { code: 'DEL', city: 'Delhi', airport: 'Indira Gandhi International Airport', country: 'India' },
  { code: 'BOM', city: 'Mumbai', airport: 'Chhatrapati Shivaji International Airport', country: 'India' },
  { code: 'BLR', city: 'Bengaluru', airport: 'Kempegowda International Airport', country: 'India' },
  { code: 'HYD', city: 'Hyderabad', airport: 'Rajiv Gandhi International Airport', country: 'India' },
  { code: 'CCU', city: 'Kolkata', airport: 'Netaji Subhash Chandra Bose Intl', country: 'India' },
  { code: 'MAA', city: 'Chennai', airport: 'Chennai International Airport', country: 'India' },
  { code: 'GOI', city: 'Goa', airport: 'Dabolim / Mopa International Airport', country: 'India' },
  { code: 'AMD', city: 'Ahmedabad', airport: 'Sardar Vallabhbhai Patel Intl', country: 'India' },
  { code: 'PNQ', city: 'Pune', airport: 'Pune Airport', country: 'India' },
  { code: 'COK', city: 'Kochi', airport: 'Cochin International Airport', country: 'India' },
  { code: 'DXB', city: 'Dubai', airport: 'Dubai International Airport', country: 'United Arab Emirates' },
  { code: 'SIN', city: 'Singapore', airport: 'Changi International Airport', country: 'Singapore' },
  { code: 'BKK', city: 'Bangkok', airport: 'Suvarnabhumi Airport', country: 'Thailand' },
  { code: 'LHR', city: 'London', airport: 'Heathrow Airport', country: 'United Kingdom' },
  { code: 'JFK', city: 'New York', airport: 'John F Kennedy International', country: 'United States' }
];

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private readonly apiService = inject(ApiService);
  private readonly storageService = inject(StorageService);

  // Signal state for active search parameters and search results
  readonly currentSearch = signal<FlightSearchParams | null>(null);
  readonly selectedFlight = signal<FlightOffer | null>(null);
  readonly searchResults = signal<FlightOffer[]>([]);
  readonly isLoading = signal<boolean>(false);

  // AIRPORT AUTOCOMPLETE STATE MANAGEMENT
  readonly airports = signal<AirportOption[]>([]);
  readonly isLoadingAirports = signal<boolean>(false);
  private isFetchingAirports = false;
  private fetchAirports$?: Observable<AirportOption[]>;

  constructor() {
    this.hydrateAirportsFromState();
  }

  /**
   * Initialize state from localStorage cache or fallback hubs so autocomplete is never empty
   */
  private hydrateAirportsFromState(): void {
    const cached = this.storageService.getItem<AirportOption[]>(STORAGE_AIRPORTS_KEY);
    if (Array.isArray(cached) && cached.length > 0) {
      this.airports.set(cached);
    } else {
      this.airports.set(POPULAR_AIRPORTS_FALLBACK);
    }
  }

  /**
   * Checks if airports are already loaded in state.
   * If already loaded, immediately serves from state without redundant API calls.
   * If empty or only default fallback, calls API and caches in state & storage.
   */
  ensureAirportsLoaded(): Observable<AirportOption[]> {
    if (this.airports().length > POPULAR_AIRPORTS_FALLBACK.length) {
      return of(this.airports());
    }

    const obs = this.fetchAndStoreAirports();
    obs.subscribe();
    return obs;
  }

  /**
   * Fetches airports from the remote API, parses and deduplicates, and saves to state
   */
  fetchAndStoreAirports(): Observable<AirportOption[]> {
    if (this.airports().length > POPULAR_AIRPORTS_FALLBACK.length) {
      return of(this.airports());
    }

    if (this.fetchAirports$) {
      return this.fetchAirports$;
    }

    this.isFetchingAirports = true;
    this.isLoadingAirports.set(true);

    this.fetchAirports$ = new Observable<AirportOption[]>((observer) => {
      this.getAllAirportsFromApi().subscribe({
        next: (data) => {
          this.isFetchingAirports = false;
          this.isLoadingAirports.set(false);
          this.fetchAirports$ = undefined;

          if (Array.isArray(data) && data.length > 0) {
            const parsed = this.processAirportData(data);
            if (parsed.length > 0) {
              this.airports.set(parsed);
              this.storageService.setItem(STORAGE_AIRPORTS_KEY, parsed);
              observer.next(parsed);
              observer.complete();
              return;
            }
          }

          if (this.airports().length === 0) {
            this.airports.set(POPULAR_AIRPORTS_FALLBACK);
          }
          observer.next(this.airports());
          observer.complete();
        },
        error: (err) => {
          this.isFetchingAirports = false;
          this.isLoadingAirports.set(false);
          this.fetchAirports$ = undefined;
          console.warn('Could not load airports from API, serving from state/fallback:', err);
          if (this.airports().length === 0) {
            this.airports.set(POPULAR_AIRPORTS_FALLBACK);
          }
          observer.next(this.airports());
          observer.complete();
        }
      });
    });

    return this.fetchAirports$;
  }

  private processAirportData(data: any[]): AirportOption[] {
    const popularHubs = ['DEL', 'BOM', 'BLR', 'HYD', 'GOI', 'CCU', 'MAA', 'AMD', 'PNQ', 'COK', 'DXB', 'SIN', 'BKK', 'LHR', 'JFK'];

    // Robust mapping for airport_iata_code, iata_code, code, airport_municipality, city, etc.
    const mapped: AirportOption[] = data
      .map((item: any, idx: number) => {
        const rawCode = (item.airport_iata_code || item.iata_code || item.code || item.airport_code || '').trim().toUpperCase();
        const city = item.airport_municipality || item.city || item.municipality || item.city_name || 'City';
        const airport = item.airport_name || item.airport || item.name || `${city} Airport`;
        const country = item.country_name || item.country || 'India';
        const state = item.state || '';

        return {
          id: item.id || idx,
          code: rawCode,
          city,
          airport,
          country,
          state
        };
      })
      .filter((a) => a.code.length === 3);

    // Deduplicate by IATA code
    const seen = new Set<string>();
    const unique: AirportOption[] = [];
    for (const ap of mapped) {
      if (!seen.has(ap.code)) {
        seen.add(ap.code);
        unique.push(ap);
      }
    }

    // Sort popular hubs to top, then alphabetical by city
    unique.sort((a, b) => {
      const indexA = popularHubs.indexOf(a.code);
      const indexB = popularHubs.indexOf(b.code);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a.city.localeCompare(b.city);
    });

    return unique;
  }

  /**
   * Constructs the backend flight search API payload:
   * JourneyType (1 for OneWay, 2 for RoundTrip), adultCount, childCount, infantCount,
   * origin, destination, departureDate, returnDate, cabinClass, flighttype
   */
  createFlightSearchPayload(criteria: {
    origin: string | AirportOption;
    destination: string | AirportOption;
    departureDate: string;
    returnDate?: string;
    tripType?: TripType;
    adults?: number;
    children?: number;
    infants?: number;
    cabinClass?: string;
  }): FlightSearchApiPayload {
    const oCode = typeof criteria.origin === 'string' ? criteria.origin : criteria.origin.code;
    const dCode = typeof criteria.destination === 'string' ? criteria.destination : criteria.destination.code;
    const oCountry = typeof criteria.origin === 'object' ? criteria.origin.country : 'India';
    const dCountry = typeof criteria.destination === 'object' ? criteria.destination.country : 'India';

    const isDomestic =
      (!oCountry || oCountry.toLowerCase() === 'india') &&
      (!dCountry || dCountry.toLowerCase() === 'india');

    const isRoundTrip = criteria.tripType === 'ROUND_TRIP' || Boolean(criteria.returnDate);

    return {
      JourneyType: isRoundTrip ? 2 : 1,
      adultCount: criteria.adults ?? 1,
      cabinClass: criteria.cabinClass || 'Economy',
      childCount: criteria.children ?? 0,
      departureDate: criteria.departureDate,
      destination: dCode.toUpperCase().trim(),
      flighttype: isDomestic ? 'Domestic' : 'International',
      infantCount: criteria.infants ?? 0,
      origin: oCode.toUpperCase().trim(),
      returnDate: isRoundTrip && criteria.returnDate ? criteria.returnDate : ''
    };
  }

  searchFlights(params: FlightSearchParams): Observable<ApiResponse<FlightOffer[]>> {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post<ApiResponse<FlightOffer[]>>(API_ENDPOINTS.FLIGHTS.SEARCH, params);
  }

  getFlightDetails(id: string): Observable<ApiResponse<FlightOffer>> {
    return this.apiService.get<ApiResponse<FlightOffer>>(API_ENDPOINTS.FLIGHTS.DETAILS(id));
  }

  getAirports(): Observable<ApiResponse<Airport[]>> {
    return this.apiService.get<ApiResponse<Airport[]>>(API_ENDPOINTS.FLIGHTS.AIRPORTS);
  }

  getAllAirportsFromApi(): Observable<any[]> {
    return this.apiService.get<any[]>('https://trialapp.in/sbt/api/all_airports');
  }
}

