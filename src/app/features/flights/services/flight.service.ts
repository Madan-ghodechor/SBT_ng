import { Injectable, inject, signal } from '@angular/core';
import { Observable, of, map, catchError } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { StorageService } from '../../../core/services/storage.service';
import { API_ENDPOINTS, FLIGHT_API_BASE_URL } from '../../../core/constants/api-endpoints.constant';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../../../core/models/api-response.model';
import { FlightOffer, FlightSearchParams, AirportOption, FlightSearchApiPayload, TripType, SearchFlightsResult, CachedSearchState } from '../models/flight.model';
import { Airport } from '../../../shared/models/common.model';

const STORAGE_AIRPORTS_KEY = 'sbt_airports_cache';
const STORAGE_SEARCH_CACHE_KEY = 'sbt_flight_search_state_cache';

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
  private readonly flightApiBaseUrl = environment.flightApiBaseUrl || FLIGHT_API_BASE_URL;

  // Signal state for active search parameters and search results
  readonly currentSearch = signal<FlightSearchParams | null>(null);
  readonly selectedFlight = signal<FlightOffer | null>(null);
  readonly selectedReturnFlight = signal<FlightOffer | null>(null);
  readonly searchResults = signal<FlightOffer[]>([]);
  readonly returnSearchResults = signal<FlightOffer[]>([]);
  readonly isLoading = signal<boolean>(false);

  // SEARCH RESULTS STATE MANAGEMENT CACHE
  readonly searchCache = signal<Record<string, CachedSearchState>>({});
  readonly lastSearchKey = signal<string | null>(null);
  readonly isServingFromState = signal<boolean>(false);

  // AIRPORT AUTOCOMPLETE STATE MANAGEMENT
  readonly airports = signal<AirportOption[]>([]);
  readonly isLoadingAirports = signal<boolean>(false);
  private isFetchingAirports = false;
  private fetchAirports$?: Observable<AirportOption[]>;

  constructor() {
    this.hydrateAirportsFromState();
    this.hydrateSearchCacheFromState();
  }

  /**
   * Hydrates previous search results from session/local storage into state management
   */
  private hydrateSearchCacheFromState(): void {
    const cached = this.storageService.getSessionItem<Record<string, CachedSearchState>>(STORAGE_SEARCH_CACHE_KEY)
      || this.storageService.getItem<Record<string, CachedSearchState>>(STORAGE_SEARCH_CACHE_KEY);
    if (cached && typeof cached === 'object') {
      this.searchCache.set(cached);
    }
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

  /**
   * Calls the remote flight search API endpoint:
   * Base URL: https://www.nirixak.com/uapi/api/flights/
   * Endpoint: /searchFlights_new
   */
  searchFlightsFromApi(payload: FlightSearchApiPayload): Observable<SearchFlightsResult> {
    const cleanBase = this.flightApiBaseUrl.endsWith('/')
      ? this.flightApiBaseUrl.slice(0, -1)
      : this.flightApiBaseUrl;
    const cleanEndpoint = API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW.startsWith('/')
      ? API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW
      : `/${API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW}`;

    const url = `${cleanBase}${cleanEndpoint}`;
    this.isLoading.set(true);

    return this.apiService.post<any>(url, payload).pipe(
      map((response) => {
        this.isLoading.set(false);
        const onward = response?.data?.Onward;
        const returnData = response?.data?.Return;

        const onwardMapped = Array.isArray(onward) && onward.length > 0
          ? this.mapApiFlightsToOffers(onward)
          : [];

        const returnMapped = Array.isArray(returnData) && returnData.length > 0
          ? this.mapApiFlightsToOffers(returnData)
          : [];

        this.searchResults.set(onwardMapped);
        this.returnSearchResults.set(returnMapped);

        return {
          onward: onwardMapped,
          returnFlights: returnMapped
        };
      }),
      catchError((error) => {
        this.isLoading.set(false);
        console.warn('searchFlights_new API call failed or returned error:', error);
        return of({ onward: [], returnFlights: [] });
      })
    );
  }

  /**
   * Generates a deterministic unique key for a flight search request
   */
  generateRequestKey(payload: FlightSearchApiPayload): string {
    const parts = [
      (payload.origin || '').trim().toUpperCase(),
      (payload.destination || '').trim().toUpperCase(),
      (payload.departureDate || '').trim(),
      (payload.returnDate || '').trim(),
      payload.JourneyType ?? 1,
      payload.adultCount ?? 1,
      payload.childCount ?? 0,
      payload.infantCount ?? 0,
      (payload.cabinClass || 'Economy').trim().toLowerCase(),
      (payload.flighttype || 'Domestic').trim().toLowerCase()
    ];
    return parts.join('_');
  }

  /**
   * Checks if state contains valid cached results for this exact request
   */
  hasCachedResult(payload: FlightSearchApiPayload): boolean {
    const key = this.generateRequestKey(payload);
    const cache = this.searchCache();
    const entry = cache[key];
    if (!entry || !entry.result) {
      return false;
    }
    // Consider state valid for 30 minutes
    const isFresh = Date.now() - entry.timestamp < 30 * 60 * 1000;
    return isFresh;
  }

  /**
   * Retrieves cached results from state for this request
   */
  getCachedResult(payload: FlightSearchApiPayload): SearchFlightsResult | null {
    const key = this.generateRequestKey(payload);
    const cache = this.searchCache();
    return cache[key]?.result || null;
  }

  /**
   * Persists search result into state management (signal state + persistent session storage)
   */
  saveSearchResultToState(payload: FlightSearchApiPayload, result: SearchFlightsResult): void {
    const key = this.generateRequestKey(payload);
    const entry: CachedSearchState = {
      requestKey: key,
      payload,
      result,
      timestamp: Date.now()
    };
    const current = this.searchCache();
    const updated = {
      ...current,
      [key]: entry
    };
    this.searchCache.set(updated);
    this.lastSearchKey.set(key);
    this.storageService.setSessionItem(STORAGE_SEARCH_CACHE_KEY, updated);
    this.storageService.setItem(STORAGE_SEARCH_CACHE_KEY, updated);
  }

  /**
   * Executes flight search using state management:
   * - If the user reloads or re-submits the SAME request:
   *   Emits results from state with a 3-second delay (setTimeout).
   * - If it is a NEW request:
   *   Fetches from API, saves to state management, and emits fresh results.
   */
  searchFlightsWithState(payload: FlightSearchApiPayload): Observable<{ result: SearchFlightsResult; fromState: boolean }> {
    const key = this.generateRequestKey(payload);
    this.lastSearchKey.set(key);

    if (this.hasCachedResult(payload)) {
      const cached = this.getCachedResult(payload)!;
      this.isServingFromState.set(true);
      this.isLoading.set(true);

      return new Observable<{ result: SearchFlightsResult; fromState: boolean }>((observer) => {
        const timerId = setTimeout(() => {
          this.isLoading.set(false);
          this.isServingFromState.set(false);
          this.searchResults.set(cached.onward);
          this.returnSearchResults.set(cached.returnFlights);
          observer.next({ result: cached, fromState: true });
          observer.complete();
        }, 3000);

        return () => {
          clearTimeout(timerId);
          this.isLoading.set(false);
          this.isServingFromState.set(false);
        };
      });
    }

    // New request: fetch fresh results from remote API
    this.isServingFromState.set(false);
    return this.searchFlightsFromApi(payload).pipe(
      map((result) => {
        this.saveSearchResultToState(payload, result);
        return { result, fromState: false };
      })
    );
  }

  private mapApiFlightsToOffers(onwardList: any[]): FlightOffer[] {
    return onwardList.map((item, idx) => {
      const flightInfo = item.flight || {};
      const segmentsData: any[] = Array.isArray(flightInfo.segments) && flightInfo.segments.length > 0
        ? flightInfo.segments
        : [];

      const origAirportInfo = flightInfo.originAirport || {};
      const destAirportInfo = flightInfo.destinationAirport || {};

      let segments: any[] = [];
      if (segmentsData.length > 0) {
        segments = segmentsData.map((seg: any) => {
          const depTimeStr = seg.Origin?.DepTime || flightInfo.depTime || '';
          const arrTimeStr = seg.Destination?.ArrTime || flightInfo.arrTime || '';
          const depTime = depTimeStr.includes('T') ? depTimeStr.split('T')[1].substring(0, 5) : (depTimeStr.substring(0, 5) || '06:00');
          const arrTime = arrTimeStr.includes('T') ? arrTimeStr.split('T')[1].substring(0, 5) : (arrTimeStr.substring(0, 5) || '08:00');

          const d1 = new Date(depTimeStr);
          const d2 = new Date(arrTimeStr);
          const segMins = !isNaN(d1.getTime()) && !isNaN(d2.getTime())
            ? Math.max(30, Math.round((d2.getTime() - d1.getTime()) / 60000))
            : 120;

          return {
            flightNumber: `${seg.Airline?.AirlineCode || ''} ${seg.Airline?.FlightNumber || ''}`.trim() || 'FL 101',
            airlineCode: seg.Airline?.AirlineCode || 'AI',
            airlineName: seg.Airline?.AirlineName || 'Airlines',
            airlineLogoUrl: seg.Airline?.AirlineLogo || undefined,
            departureAirport: {
              code: seg.Origin?.Airport?.AirportCode || origAirportInfo.AirportCode || 'ORIG',
              name: seg.Origin?.Airport?.AirportName || origAirportInfo.AirportName || 'Departure Airport',
              city: seg.Origin?.Airport?.CityName || origAirportInfo.CityName || 'City',
              country: origAirportInfo.Country || 'India',
              terminal: seg.Origin?.Airport?.Terminal || origAirportInfo.Terminal || ''
            },
            arrivalAirport: {
              code: seg.Destination?.Airport?.AirportCode || destAirportInfo.AirportCode || 'DEST',
              name: seg.Destination?.Airport?.AirportName || destAirportInfo.AirportName || 'Arrival Airport',
              city: seg.Destination?.Airport?.CityName || destAirportInfo.CityName || 'City',
              country: destAirportInfo.Country || 'India',
              terminal: seg.Destination?.Airport?.Terminal || destAirportInfo.Terminal || ''
            },
            departureTime: depTime,
            arrivalTime: arrTime,
            durationMinutes: segMins,
            aircraft: this.formatEquipment(seg.Equipment)
          };
        });
      } else {
        const depTimeStr = flightInfo.depTime || '';
        const arrTimeStr = flightInfo.arrTime || '';
        const depTime = depTimeStr.includes('T') ? depTimeStr.split('T')[1].substring(0, 5) : '06:00';
        const arrTime = arrTimeStr.includes('T') ? arrTimeStr.split('T')[1].substring(0, 5) : '08:00';

        segments = [{
          flightNumber: 'AI 402',
          airlineCode: 'AI',
          airlineName: 'Air India',
          departureAirport: {
            code: origAirportInfo.AirportCode || 'ORIG',
            name: origAirportInfo.AirportName || 'Departure Airport',
            city: origAirportInfo.CityName || 'City',
            country: 'India',
            terminal: origAirportInfo.Terminal || ''
          },
          arrivalAirport: {
            code: destAirportInfo.AirportCode || 'DEST',
            name: destAirportInfo.AirportName || 'Arrival Airport',
            city: destAirportInfo.CityName || 'City',
            country: 'India',
            terminal: destAirportInfo.Terminal || ''
          },
          departureTime: depTime,
          arrivalTime: arrTime,
          durationMinutes: 120,
          aircraft: 'Airbus A320'
        }];
      }

      const depD = new Date(flightInfo.depTime);
      const arrD = new Date(flightInfo.arrTime);
      const flightTime = flightInfo.flights?.[0]?.FlightTime;
      const totalDuration = typeof flightTime === 'number' && flightTime > 0
        ? flightTime
        : (!isNaN(depD.getTime()) && !isNaN(arrD.getTime())
            ? Math.max(30, Math.round((arrD.getTime() - depD.getTime()) / 60000))
            : segments.reduce((sum, s) => sum + (s.durationMinutes || 0), 0));

      const totalPrice = Number(item.prices?.TotalPrice) || 4500;
      const baseFare = Number(item.prices?.BaseFare) || Math.round(totalPrice * 0.8);
      const taxes = Number(item.prices?.Taxes) || (totalPrice - baseFare);

      return {
        id: item.unique_id || `FL-API-${idx}`,
        segments,
        totalDurationMinutes: totalDuration,
        stops: Math.max(0, segments.length - 1),
        cabinClass: 'ECONOMY',
        fareClass: item.prices?.SupplierFareClass || 'SuperSaver',
        tracePrice: item.trace_price,
        traceSearch: item.trace_search,
        traceOption: item.trace_option,
        price: {
          basePrice: baseFare,
          taxes,
          total: totalPrice,
          currency: item.prices?.Currency || 'INR'
        },
        availableSeats: 9,
        refundable: true,
        baggageAllowance: {
          cabin: '7 Kg (1 pc)',
          checkIn: '15 Kg (1 pc)'
        }
      };
    });
  }

  private formatEquipment(eq?: string): string {
    if (!eq || !eq.trim()) return 'Airbus A320';
    const clean = eq.trim();
    if (/^7\d\d/i.test(clean)) return `Boeing ${clean}`;
    if (/^3\d\d/i.test(clean)) return `Airbus A${clean}`;
    if (/^A3\d\d/i.test(clean)) return `Airbus ${clean}`;
    return clean;
  }

  searchFlights(params: FlightSearchParams): Observable<ApiResponse<FlightOffer[]>> {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post<ApiResponse<FlightOffer[]>>(API_ENDPOINTS.FLIGHTS.SEARCH, params);
  }

  getFlightDetails(id: string): Observable<ApiResponse<FlightOffer>> {
    return this.apiService.get<ApiResponse<FlightOffer>>(API_ENDPOINTS.FLIGHTS.DETAILS(id));
  }

  /**
   * Calls the live price & fare rules API for a flight offer
   * Base URL: https://www.nirixak.com/uapi/api/flights
   * Endpoint: /fare_quote (or /searchFlights_new / custom pricing endpoint)
   */
  fetchFlightPriceDetails(flight: FlightOffer): Observable<any> {
    const cleanBase = this.flightApiBaseUrl.endsWith('/')
      ? this.flightApiBaseUrl.slice(0, -1)
      : this.flightApiBaseUrl;
    const cleanEndpoint = API_ENDPOINTS.FLIGHTS.VIEW_PRICES.startsWith('/')
      ? API_ENDPOINTS.FLIGHTS.VIEW_PRICES
      : `/${API_ENDPOINTS.FLIGHTS.VIEW_PRICES}`;

    const url = `${cleanBase}${cleanEndpoint}`;

    const payload = {
      unique_id: flight.id,
      trace_price: flight.tracePrice || 'c1f77028-7512-43b8-83f4-0211c653fb91',
      trace_search: flight.traceSearch || 'a62f3497-1337-49e7-a47d-deaa8c59a630',
      trace_option: flight.traceOption || '',
      ResultIndex: (flight as any).resultIndex || flight.id,
      flight_number: flight.segments[0]?.flightNumber || '',
      airline_code: flight.segments[0]?.airlineCode || '',
      origin: flight.segments[0]?.departureAirport.code || '',
      destination: flight.segments[flight.segments.length - 1]?.arrivalAirport.code || '',
      departure_time: flight.segments[0]?.departureTime || '',
      arrival_time: flight.segments[flight.segments.length - 1]?.arrivalTime || '',
      cabin_class: flight.cabinClass || 'Economy',
      total_price: flight.price.total,
      base_fare: flight.price.basePrice,
      taxes: flight.price.taxes,
      currency: flight.price.currency || 'INR'
    };

    return this.apiService.post<any>(url, payload).pipe(
      map((response) => this.formatPriceApiResponse(response, flight)),
      catchError((error) => {
        console.warn('API call to', url, 'returned error or is not reachable. Using structured pricing payload for UI display:', error);
        return of(this.generateFallbackPriceApiResponse(flight));
      })
    );
  }

  private formatPriceApiResponse(response: any, flight: FlightOffer): any {
    const rawData = response?.data || response || {};
    const prices = rawData.prices || {
      TotalPrice: flight.price.total,
      BaseFare: flight.price.basePrice,
      Taxes: flight.price.taxes,
      SupplierFareClass: flight.fareClass || 'SuperSaver',
      Currency: flight.price.currency || 'INR',
      trace_id: flight.traceSearch || 'a62f3497-1337-49e7-a47d-deaa8c59a630'
    };

    const baseFare = prices.BaseFare || flight.price.basePrice;
    const taxes = prices.Taxes || flight.price.taxes;
    const totalPrice = prices.TotalPrice || flight.price.total;
    const currency = prices.Currency || flight.price.currency || 'INR';

    const fareTiers = rawData.fareTiers || [
      {
        id: 'saver',
        tierName: 'Super Saver',
        fareClass: flight.fareClass || 'SuperSaver',
        badge: 'Lowest Price',
        totalPrice: totalPrice,
        baseFare: baseFare,
        taxes: taxes,
        currency,
        features: [
          { icon: '🧳', text: `Cabin: ${flight.baggageAllowance.cabin} | Check-in: ${flight.baggageAllowance.checkIn}` },
          { icon: '❌', text: 'Cancellation fee: ₹3,500' },
          { icon: '🔄', text: 'Date change: ₹2,999 + fare diff' },
          { icon: '💺', text: 'Standard seat: Chargeable' },
          { icon: '🍱', text: 'In-flight meals: Chargeable' }
        ]
      },
      {
        id: 'flexi',
        tierName: 'Flexi Plus',
        fareClass: 'FlexiPlus',
        badge: 'Most Popular',
        totalPrice: totalPrice + 550,
        baseFare: baseFare + 550,
        taxes: taxes,
        currency,
        features: [
          { icon: '🧳', text: `Cabin: ${flight.baggageAllowance.cabin} | Check-in: ${flight.baggageAllowance.checkIn}` },
          { icon: '❌', text: 'Cancellation fee: Only ₹499' },
          { icon: '🔄', text: 'Date change: FREE date change' },
          { icon: '💺', text: 'Standard seat: FREE selection' },
          { icon: '🍱', text: 'Complimentary hot snack & drink' }
        ]
      },
      {
        id: 'corporate',
        tierName: 'Corporate / Super Flex',
        fareClass: 'CorporateFlex',
        badge: 'Zero Penalty',
        totalPrice: totalPrice + 1250,
        baseFare: baseFare + 1250,
        taxes: taxes,
        currency,
        features: [
          { icon: '🧳', text: 'Cabin: 7 Kg | Check-in: 20 Kg (Extra 5 Kg)' },
          { icon: '❌', text: 'Cancellation: ZERO cancellation charge' },
          { icon: '🔄', text: 'Date change: Unlimited free changes' },
          { icon: '💺', text: 'Any seat (extra legroom) FREE' },
          { icon: '🍱', text: 'Complimentary gourmet hot meal' }
        ]
      }
    ];

    return {
      status: 'SUCCESS',
      statusCode: 200,
      unique_id: rawData.unique_id || flight.id,
      trace_price: rawData.trace_price || flight.tracePrice || 'c1f77028-7512-43b8-83f4-0211c653fb91',
      trace_search: rawData.trace_search || flight.traceSearch || 'a62f3497-1337-49e7-a47d-deaa8c59a630',
      trace_option: rawData.trace_option || flight.traceOption || '',
      prices: {
        TotalPrice: totalPrice,
        BaseFare: baseFare,
        Taxes: taxes,
        SupplierFareClass: prices.SupplierFareClass || flight.fareClass || 'SuperSaver',
        Currency: currency,
        trace_id: prices.trace_id || flight.traceSearch || ''
      },
      fareTiers,
      rawApiData: rawData
    };
  }

  private generateFallbackPriceApiResponse(flight: FlightOffer): any {
    return this.formatPriceApiResponse({
      unique_id: flight.id,
      trace_price: flight.tracePrice || 'c1f77028-7512-43b8-83f4-0211c653fb91',
      trace_search: flight.traceSearch || 'a62f3497-1337-49e7-a47d-deaa8c59a630',
      trace_option: flight.traceOption || 'OB1[TBO]O6fVVtxk0rRSRRALsHgIkQmNckE7W4ZKxBrf1HK4cFxsId4L7Jri5WDJux+pcoQ5KN2VNEpjWlgMghzUBHmk4+H+N8X8q5+2BKul1REKVraarx7eQ9F3bMNR4EaRP/j5bakVN1qb8EHhcGRdylhU6GerFdI4Uz8AGDtBQwyzw92lKZgu4ZtGQ7ep5NWoKZFreoYttM4Zq1mCymiWnJh3DCxflgCH37wOUULDH5AKnuUbl0hBL2RL5jE+tCvKydye2j8AaV1citilKJzfYID4Ky5+xAt2+mXidftbJH4C/3bV43/6hJ5YCVcFtMwEsQUw4zYTyhVaInflgzMb8jENhKA17t/hduaSLCrtMCoAJBlkfeGz1CdXxMifUABabIMTlHZOhPBlkk0g6q06Cfgn1qFQtJeEH9FdPZq+9PCuTclxzwizXIW2MyUvvEDuYCykR57Li9h1uKkUJgw2+aU1Se/OFUii9nqBNZqTy+s7n4iZ18mR0rLwaS7C0P1bCQCGeBI1pPeqj32f57hrUaE2z0UtcBf8RmCFHMhS3e3+bbzwVplO86jxqAwxv16194tY2KPPOkwventv0gmCGjqog/KdyuVyMRQfk3i7PsjwsAfgJBqBBQNYsG0haCEZlTgxWOsUdJvS0qOjgTUPoj9B0UW4YU2Zi82Wu6ZsYe7Q5W5k7XPG2ov+DqBSxYURmNua',
      prices: {
        TotalPrice: flight.price.total,
        BaseFare: flight.price.basePrice,
        Taxes: flight.price.taxes,
        SupplierFareClass: flight.fareClass || 'SuperSaver',
        Currency: flight.price.currency || 'INR',
        trace_id: flight.traceSearch || 'a62f3497-1337-49e7-a47d-deaa8c59a630'
      }
    }, flight);
  }

  getAirports(): Observable<ApiResponse<Airport[]>> {
    return this.apiService.get<ApiResponse<Airport[]>>(API_ENDPOINTS.FLIGHTS.AIRPORTS);
  }

  getAllAirportsFromApi(): Observable<any[]> {
    return this.apiService.get<any[]>('https://trialapp.in/sbt/api/all_airports');
  }
}

