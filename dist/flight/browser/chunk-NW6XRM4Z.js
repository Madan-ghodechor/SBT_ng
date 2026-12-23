import {
  StorageService
} from "./chunk-XYOEYHTW.js";
import {
  API_ENDPOINTS,
  ApiService,
  FLIGHT_API_BASE_URL,
  HttpClient,
  environment
} from "./chunk-UCX4IO37.js";
import {
  Injectable,
  Observable,
  __spreadProps,
  __spreadValues,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-UAXFDH4S.js";

// src/app/features/flights/services/flight.service.ts
var STORAGE_AIRPORTS_KEY = "sbt_airports_cache";
var STORAGE_SEARCH_CACHE_KEY = "sbt_flight_search_state_cache";
var POPULAR_AIRPORTS_FALLBACK = [
  { code: "DEL", city: "Delhi", airport: "Indira Gandhi International Airport", country: "India" },
  { code: "BOM", city: "Mumbai", airport: "Chhatrapati Shivaji International Airport", country: "India" },
  { code: "BLR", city: "Bengaluru", airport: "Kempegowda International Airport", country: "India" },
  { code: "HYD", city: "Hyderabad", airport: "Rajiv Gandhi International Airport", country: "India" },
  { code: "CCU", city: "Kolkata", airport: "Netaji Subhash Chandra Bose Intl", country: "India" },
  { code: "MAA", city: "Chennai", airport: "Chennai International Airport", country: "India" },
  { code: "GOI", city: "Goa", airport: "Dabolim / Mopa International Airport", country: "India" },
  { code: "AMD", city: "Ahmedabad", airport: "Sardar Vallabhbhai Patel Intl", country: "India" },
  { code: "PNQ", city: "Pune", airport: "Pune Airport", country: "India" },
  { code: "COK", city: "Kochi", airport: "Cochin International Airport", country: "India" },
  { code: "DXB", city: "Dubai", airport: "Dubai International Airport", country: "United Arab Emirates" },
  { code: "SIN", city: "Singapore", airport: "Changi International Airport", country: "Singapore" },
  { code: "BKK", city: "Bangkok", airport: "Suvarnabhumi Airport", country: "Thailand" },
  { code: "LHR", city: "London", airport: "Heathrow Airport", country: "United Kingdom" },
  { code: "JFK", city: "New York", airport: "John F Kennedy International", country: "United States" }
];
var MAKE_PRICE_CACHE_STORAGE_KEY = "MAKE_PRICE_REQUEST_CACHE";
var MAKE_PRICE_CACHE_TTL_MS = 5 * 60 * 1e3;
var FlightService = class _FlightService {
  http = inject(HttpClient);
  apiService = inject(ApiService);
  storageService = inject(StorageService);
  flightApiBaseUrl = environment.flightApiBaseUrl || FLIGHT_API_BASE_URL;
  // Signal state for active search parameters and search results
  currentSearch = signal(
    null,
    ...ngDevMode ? [{ debugName: "currentSearch" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedFlight = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedFlight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedReturnFlight = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedReturnFlight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchResults = signal(
    [],
    ...ngDevMode ? [{ debugName: "searchResults" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnSearchResults = signal(
    [],
    ...ngDevMode ? [{ debugName: "returnSearchResults" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // SEARCH RESULTS STATE MANAGEMENT CACHE
  searchCache = signal(
    {},
    ...ngDevMode ? [{ debugName: "searchCache" }] : (
      /* istanbul ignore next */
      []
    )
  );
  lastSearchKey = signal(
    null,
    ...ngDevMode ? [{ debugName: "lastSearchKey" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isServingFromState = signal(
    false,
    ...ngDevMode ? [{ debugName: "isServingFromState" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // AIRPORT AUTOCOMPLETE STATE MANAGEMENT
  airports = signal(
    [],
    ...ngDevMode ? [{ debugName: "airports" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isLoadingAirports = signal(
    false,
    ...ngDevMode ? [{ debugName: "isLoadingAirports" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // PASSENGER KEYS STATE FROM /generateKeys API FOR /searchPrices & BOOKING
  currentPassengerDetails = signal(
    [
      { Code: "ADT", Key: "" }
    ],
    ...ngDevMode ? [{ debugName: "currentPassengerDetails" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // SEAT, MEAL & BAGGAGE (SSR) & MAKE_PRICE_REQUEST STATE MANAGEMENT
  currentSsrPayload = signal(
    null,
    ...ngDevMode ? [{ debugName: "currentSsrPayload" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedFareTier = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedFareTier" }] : (
      /* istanbul ignore next */
      []
    )
  );
  makePriceRequestResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "makePriceRequestResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  makePriceCacheExpiresAt = signal(
    null,
    ...ngDevMode ? [{ debugName: "makePriceCacheExpiresAt" }] : (
      /* istanbul ignore next */
      []
    )
  );
  makePriceKeys = signal(
    null,
    ...ngDevMode ? [{ debugName: "makePriceKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  makePriceReturnKeys = signal(
    null,
    ...ngDevMode ? [{ debugName: "makePriceReturnKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isMakePriceRequestLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isMakePriceRequestLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedSsrSelections = signal(
    {},
    ...ngDevMode ? [{ debugName: "selectedSsrSelections" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentGstDetails = signal(
    null,
    ...ngDevMode ? [{ debugName: "currentGstDetails" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // SEAT MAP REQUEST (POST https://www.nirixak.com/uapi/api/flights/seatMapRequest or from TBO FlightSSR_Response)
  seatMapResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "seatMapResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isSeatMapLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isSeatMapLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // FLIGHT DETAILS & BAGGAGE (cancellationsPolicies) STATE MANAGEMENT
  flightPoliciesData = signal(
    {},
    ...ngDevMode ? [{ debugName: "flightPoliciesData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  policyLoadingFlightId = signal(
    null,
    ...ngDevMode ? [{ debugName: "policyLoadingFlightId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isFetchingAirports = false;
  fetchAirports$;
  constructor() {
    this.hydrateAirportsFromState();
    this.hydrateSearchCacheFromState();
    this.hydrateSsrPayloadFromState();
    this.hydrateSelectedFlightFromState();
    this.hydrateGstDetailsFromState();
    this.hydrateMakePriceKeysFromState();
  }
  hydrateMakePriceKeysFromState() {
    const cached = this.storageService.getSessionItem("LAST_MAKE_PRICE_KEYS");
    if (cached?.traceId) {
      this.makePriceKeys.set(cached);
    }
    const cachedReturn = this.storageService.getSessionItem("LAST_MAKE_PRICE_RETURN_KEYS");
    if (cachedReturn?.traceId) {
      this.makePriceReturnKeys.set(cachedReturn);
    }
  }
  /**
   * Hydrates previous selected flight and tier from session/local storage
   */
  hydrateSelectedFlightFromState() {
    const cachedFlight = this.storageService.getSessionItem("CURRENT_SELECTED_FLIGHT") || this.storageService.getItem("CURRENT_SELECTED_FLIGHT");
    if (cachedFlight) {
      this.selectedFlight.set(cachedFlight);
    }
    const cachedReturnFlight = this.storageService.getSessionItem("CURRENT_SELECTED_RETURN_FLIGHT") || this.storageService.getItem("CURRENT_SELECTED_RETURN_FLIGHT");
    if (cachedReturnFlight) {
      this.selectedReturnFlight.set(cachedReturnFlight);
    }
    const cachedTier = this.storageService.getSessionItem("CURRENT_SELECTED_TIER") || this.storageService.getItem("CURRENT_SELECTED_TIER");
    if (cachedTier) {
      this.selectedFareTier.set(cachedTier);
    }
  }
  /**
   * Hydrates previous search results from session/local storage into state management
   */
  hydrateSearchCacheFromState() {
    const cached = this.storageService.getSessionItem(STORAGE_SEARCH_CACHE_KEY) || this.storageService.getItem(STORAGE_SEARCH_CACHE_KEY);
    if (cached && typeof cached === "object") {
      const cleanCache = {};
      let hasPurged = false;
      for (const [key, entry] of Object.entries(cached)) {
        const onward = entry?.result?.onward || [];
        const returnFlights = entry?.result?.returnFlights || [];
        const hasStatic = onward.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E")) || returnFlights.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E"));
        if (!hasStatic && (onward.length > 0 || returnFlights.length > 0)) {
          cleanCache[key] = entry;
        } else {
          hasPurged = true;
        }
      }
      this.searchCache.set(cleanCache);
      if (hasPurged) {
        this.storageService.setSessionItem(STORAGE_SEARCH_CACHE_KEY, cleanCache);
        this.storageService.setItem(STORAGE_SEARCH_CACHE_KEY, cleanCache);
      }
    }
  }
  /**
   * Hydrates Seat, Meal & Baggage (SSR) payload from persistent session storage
   */
  hydrateSsrPayloadFromState() {
    const cached = this.storageService.getSessionItem("CURRENT_SSR_PAYLOAD") || this.storageService.getItem("CURRENT_SSR_PAYLOAD");
    if (cached) {
      this.currentSsrPayload.set(cached);
    }
    const cachedPax = this.storageService.getSessionItem("CURRENT_PASSENGER_DETAILS") || this.storageService.getItem("CURRENT_PASSENGER_DETAILS");
    if (cachedPax && cachedPax.length > 0) {
      this.currentPassengerDetails.set(cachedPax);
    }
  }
  /**
   * Initialize state from localStorage cache or fallback hubs so autocomplete is never empty
   */
  hydrateAirportsFromState() {
    const cached = this.storageService.getItem(STORAGE_AIRPORTS_KEY);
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
  ensureAirportsLoaded() {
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
  fetchAndStoreAirports() {
    if (this.airports().length > POPULAR_AIRPORTS_FALLBACK.length) {
      return of(this.airports());
    }
    if (this.fetchAirports$) {
      return this.fetchAirports$;
    }
    this.isFetchingAirports = true;
    this.isLoadingAirports.set(true);
    this.fetchAirports$ = new Observable((observer) => {
      this.getAllAirportsFromApi().subscribe({
        next: (data) => {
          this.isFetchingAirports = false;
          this.isLoadingAirports.set(false);
          this.fetchAirports$ = void 0;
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
          this.fetchAirports$ = void 0;
          console.warn("Could not load airports from API, serving from state/fallback:", err);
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
  processAirportData(data) {
    const popularHubs = ["DEL", "BOM", "BLR", "HYD", "GOI", "CCU", "MAA", "AMD", "PNQ", "COK", "DXB", "SIN", "BKK", "LHR", "JFK"];
    const mapped = data.map((item, idx) => {
      const rawCode = (item.airport_iata_code || item.iata_code || item.code || item.airport_code || "").trim().toUpperCase();
      const city = item.airport_municipality || item.city || item.municipality || item.city_name || "City";
      const airport = item.airport_name || item.airport || item.name || `${city} Airport`;
      const country = item.country_name || item.country || "India";
      const state = item.state || "";
      return {
        id: item.id || idx,
        code: rawCode,
        city,
        airport,
        country,
        state
      };
    }).filter((a) => a.code.length === 3);
    const seen = /* @__PURE__ */ new Set();
    const unique = [];
    for (const ap of mapped) {
      if (!seen.has(ap.code)) {
        seen.add(ap.code);
        unique.push(ap);
      }
    }
    unique.sort((a, b) => {
      const indexA = popularHubs.indexOf(a.code);
      const indexB = popularHubs.indexOf(b.code);
      if (indexA !== -1 && indexB !== -1)
        return indexA - indexB;
      if (indexA !== -1)
        return -1;
      if (indexB !== -1)
        return 1;
      return a.city.localeCompare(b.city);
    });
    return unique;
  }
  /**
   * Constructs the backend flight search API payload:
   * JourneyType (1 for OneWay, 2 for RoundTrip), adultCount, childCount, infantCount,
   * origin, destination, departureDate, returnDate, cabinClass, flighttype
   */
  createFlightSearchPayload(criteria) {
    const oCode = typeof criteria.origin === "string" ? criteria.origin : criteria.origin.code;
    const dCode = typeof criteria.destination === "string" ? criteria.destination : criteria.destination.code;
    const oCountry = typeof criteria.origin === "object" ? criteria.origin.country : "India";
    const dCountry = typeof criteria.destination === "object" ? criteria.destination.country : "India";
    const isDomestic = (!oCountry || oCountry.toLowerCase() === "india") && (!dCountry || dCountry.toLowerCase() === "india");
    const isRoundTrip = criteria.tripType === "ROUND_TRIP" || Boolean(criteria.returnDate);
    return {
      JourneyType: isRoundTrip ? 2 : 1,
      adultCount: criteria.adults ?? 1,
      cabinClass: this.normalizeCabinClass(criteria.cabinClass),
      childCount: criteria.children ?? 0,
      departureDate: criteria.departureDate,
      destination: dCode.toUpperCase().trim(),
      flighttype: isDomestic ? "Domestic" : "International",
      infantCount: criteria.infants ?? 0,
      origin: oCode.toUpperCase().trim(),
      returnDate: isRoundTrip && criteria.returnDate ? criteria.returnDate : ""
    };
  }
  normalizeCabinClass(cabin) {
    const clean = (cabin || "").toLowerCase().replace(/[_\s]+/g, "");
    if (clean.includes("premium"))
      return "PremiumEconomy";
    if (clean.includes("business"))
      return "Business";
    return "Economy";
  }
  /**
   * Calls the remote flight search API endpoint:
   * Base URL: https://www.nirixak.com/uapi/api/flights/
   * Endpoint: /searchFlights_new
   */
  searchFlightsFromApi(payload) {
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW.startsWith("/") ? API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW : `/${API_ENDPOINTS.FLIGHTS.SEARCH_FLIGHTS_NEW}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    this.isLoading.set(true);
    return this.apiService.post(url, payload).pipe(map((response) => {
      this.isLoading.set(false);
      const onward = response?.data?.Onward;
      const returnData = response?.data?.Return;
      const onwardMapped = Array.isArray(onward) && onward.length > 0 ? this.mapApiFlightsToOffers(onward, "ON") : [];
      const returnMapped = Array.isArray(returnData) && returnData.length > 0 ? this.mapApiFlightsToOffers(returnData, "RET") : [];
      this.searchResults.set(onwardMapped);
      this.returnSearchResults.set(returnMapped);
      return {
        onward: onwardMapped,
        returnFlights: returnMapped
      };
    }), catchError((error) => {
      this.isLoading.set(false);
      console.warn("searchFlights_new API call failed or returned error:", error);
      return of({ onward: [], returnFlights: [] });
    }));
  }
  /**
   * Generates a deterministic unique key for a flight search request
   */
  generateRequestKey(payload) {
    const parts = [
      (payload.origin || "").trim().toUpperCase(),
      (payload.destination || "").trim().toUpperCase(),
      (payload.departureDate || "").trim(),
      (payload.returnDate || "").trim(),
      payload.JourneyType ?? 1,
      payload.adultCount ?? 1,
      payload.childCount ?? 0,
      payload.infantCount ?? 0,
      (payload.cabinClass || "Economy").trim().toLowerCase(),
      (payload.flighttype || "Domestic").trim().toLowerCase()
    ];
    return parts.join("_");
  }
  /**
   * Checks if state contains valid cached results for this exact request
   */
  hasCachedResult(payload) {
    const key = this.generateRequestKey(payload);
    const cache = this.searchCache();
    const entry = cache[key];
    if (!entry || !entry.result) {
      return false;
    }
    const onward = entry.result.onward || [];
    const returnFlights = entry.result.returnFlights || [];
    const hasStatic = onward.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E")) || returnFlights.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E"));
    if (hasStatic || onward.length === 0 && returnFlights.length === 0) {
      return false;
    }
    const isFresh = Date.now() - entry.timestamp < 30 * 60 * 1e3;
    return isFresh;
  }
  /**
   * Retrieves cached results from state for this request
   */
  getCachedResult(payload) {
    const key = this.generateRequestKey(payload);
    const cache = this.searchCache();
    return cache[key]?.result || null;
  }
  /**
   * Persists search result into state management (signal state + persistent session storage)
   */
  saveSearchResultToState(payload, result) {
    const onward = result.onward || [];
    const returnFlights = result.returnFlights || [];
    const hasStatic = onward.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E")) || returnFlights.some((f) => f.id?.startsWith("FL-6E") || f.id?.startsWith("RET-6E"));
    if (hasStatic || onward.length === 0 && returnFlights.length === 0) {
      return;
    }
    const key = this.generateRequestKey(payload);
    const entry = {
      requestKey: key,
      payload,
      result,
      timestamp: Date.now()
    };
    const current = this.searchCache();
    const updated = __spreadProps(__spreadValues({}, current), {
      [key]: entry
    });
    this.searchCache.set(updated);
    this.lastSearchKey.set(key);
    this.storageService.setSessionItem(STORAGE_SEARCH_CACHE_KEY, updated);
    this.storageService.setItem(STORAGE_SEARCH_CACHE_KEY, updated);
  }
  /**
   * Clears all search results, selections, and cached result state
   */
  clearAllResultsState() {
    this.searchResults.set([]);
    this.returnSearchResults.set([]);
    this.selectedFlight.set(null);
    this.selectedReturnFlight.set(null);
    this.selectedFareTier.set(null);
    this.isServingFromState.set(false);
    this.makePriceRequestResponse.set(null);
    this.seatMapResponse.set(null);
    this.currentSsrPayload.set(null);
    this.selectedSsrSelections.set({});
    this.flightPoliciesData.set({});
    this.policyLoadingFlightId.set(null);
    this.searchCache.set({});
    this.lastSearchKey.set(null);
    this.storageService.removeSessionItem(STORAGE_SEARCH_CACHE_KEY);
    this.storageService.removeItem(STORAGE_SEARCH_CACHE_KEY);
    this.storageService.removeSessionItem("CURRENT_SELECTED_FLIGHT");
    this.storageService.removeItem("CURRENT_SELECTED_FLIGHT");
    this.storageService.removeSessionItem("CURRENT_SELECTED_RETURN_FLIGHT");
    this.storageService.removeItem("CURRENT_SELECTED_RETURN_FLIGHT");
    this.storageService.removeSessionItem("LAST_MAKE_PRICE_RETURN_KEYS");
    this.storageService.removeSessionItem("CURRENT_SELECTED_TIER");
    this.storageService.removeItem("CURRENT_SELECTED_TIER");
    this.storageService.removeSessionItem("CURRENT_SSR_PAYLOAD");
    this.storageService.removeItem("CURRENT_SSR_PAYLOAD");
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem("SEAT_MAP_RETURN_STATE");
      sessionStorage.removeItem("DUMMY_BOOKING_TICKET_RESPONSE");
      sessionStorage.removeItem("CURRENT_RETURN_TICKET_TRACE_ID");
    }
    this.storageService.removeSessionItem("CURRENT_SSR_SELECTIONS");
    this.storageService.removeItem("CURRENT_SSR_SELECTIONS");
  }
  /**
   * Executes flight search using state management:
   * - If the user reloads or re-submits the SAME request:
   *   Emits results from state with a 3-second delay (setTimeout).
   * - If it is a NEW request:
   *   Fetches from API, saves to state management, and emits fresh results.
   */
  searchFlightsWithState(payload) {
    const key = this.generateRequestKey(payload);
    this.lastSearchKey.set(key);
    if (this.hasCachedResult(payload)) {
      const cached = this.getCachedResult(payload);
      this.isServingFromState.set(true);
      this.isLoading.set(true);
      return new Observable((observer) => {
        const timerId = setTimeout(() => {
          this.isLoading.set(false);
          this.isServingFromState.set(false);
          this.searchResults.set(cached.onward);
          this.returnSearchResults.set(cached.returnFlights);
          observer.next({ result: cached, fromState: true });
          observer.complete();
        }, 3e3);
        return () => {
          clearTimeout(timerId);
          this.isLoading.set(false);
          this.isServingFromState.set(false);
        };
      });
    }
    this.isServingFromState.set(false);
    return this.searchFlightsFromApi(payload).pipe(map((result) => {
      if (result.onward && result.onward.length > 0 || result.returnFlights && result.returnFlights.length > 0) {
        this.saveSearchResultToState(payload, result);
      }
      return { result, fromState: false };
    }));
  }
  mapApiFlightsToOffers(onwardList, legPrefix = "ON") {
    return onwardList.map((item, idx) => {
      const flightInfo = item.flight || {};
      const segmentsData = Array.isArray(flightInfo.segments) && flightInfo.segments.length > 0 ? flightInfo.segments : [];
      const origAirportInfo = flightInfo.originAirport || {};
      const destAirportInfo = flightInfo.destinationAirport || {};
      let segments = [];
      if (segmentsData.length > 0) {
        segments = segmentsData.map((seg) => {
          const depTimeStr = seg.Origin?.DepTime || flightInfo.depTime || "";
          const arrTimeStr = seg.Destination?.ArrTime || flightInfo.arrTime || "";
          const depTime = depTimeStr.includes("T") ? depTimeStr.split("T")[1].substring(0, 5) : depTimeStr.substring(0, 5) || "06:00";
          const arrTime = arrTimeStr.includes("T") ? arrTimeStr.split("T")[1].substring(0, 5) : arrTimeStr.substring(0, 5) || "08:00";
          let segMins = 0;
          if (typeof seg.Duration === "number" && seg.Duration > 0) {
            segMins = seg.Duration;
          } else if (typeof seg.FlightTime === "number" && seg.FlightTime > 0) {
            segMins = seg.FlightTime;
          } else {
            const d1 = new Date(depTimeStr);
            const d2 = new Date(arrTimeStr);
            if (!isNaN(d1.getTime()) && !isNaN(d2.getTime()) && d2.getTime() > d1.getTime()) {
              segMins = Math.round((d2.getTime() - d1.getTime()) / 6e4);
            } else {
              const [h1, m1] = depTime.split(":").map(Number);
              const [h2, m2] = arrTime.split(":").map(Number);
              if (!isNaN(h1) && !isNaN(h2)) {
                let diff = h2 * 60 + (m2 || 0) - (h1 * 60 + (m1 || 0));
                if (diff < 0)
                  diff += 24 * 60;
                segMins = Math.max(30, diff);
              } else {
                segMins = 120;
              }
            }
          }
          return {
            flightNumber: `${seg.Airline?.AirlineCode || ""} ${seg.Airline?.FlightNumber || ""}`.trim() || "FL 101",
            airlineCode: seg.Airline?.AirlineCode || "AI",
            airlineName: seg.Airline?.AirlineName || "Airlines",
            airlineLogoUrl: seg.Airline?.AirlineLogo || void 0,
            departureAirport: {
              code: seg.Origin?.Airport?.AirportCode || origAirportInfo.AirportCode || "ORIG",
              name: seg.Origin?.Airport?.AirportName || origAirportInfo.AirportName || "Departure Airport",
              city: seg.Origin?.Airport?.CityName || origAirportInfo.CityName || "City",
              country: origAirportInfo.Country || "India",
              terminal: seg.Origin?.Airport?.Terminal || origAirportInfo.Terminal || ""
            },
            arrivalAirport: {
              code: seg.Destination?.Airport?.AirportCode || destAirportInfo.AirportCode || "DEST",
              name: seg.Destination?.Airport?.AirportName || destAirportInfo.AirportName || "Arrival Airport",
              city: seg.Destination?.Airport?.CityName || destAirportInfo.CityName || "City",
              country: destAirportInfo.Country || "India",
              terminal: seg.Destination?.Airport?.Terminal || destAirportInfo.Terminal || ""
            },
            departureTime: depTime,
            arrivalTime: arrTime,
            durationMinutes: segMins,
            aircraft: this.formatEquipment(seg.Equipment || seg.Craft)
          };
        });
      } else {
        const depTimeStr = flightInfo.depTime || "";
        const arrTimeStr = flightInfo.arrTime || "";
        const depTime = depTimeStr.includes("T") ? depTimeStr.split("T")[1].substring(0, 5) : "06:00";
        const arrTime = arrTimeStr.includes("T") ? arrTimeStr.split("T")[1].substring(0, 5) : "08:00";
        const d1 = new Date(depTimeStr);
        const d2 = new Date(arrTimeStr);
        const segMins = !isNaN(d1.getTime()) && !isNaN(d2.getTime()) && d2.getTime() > d1.getTime() ? Math.round((d2.getTime() - d1.getTime()) / 6e4) : 120;
        segments = [{
          flightNumber: "AI 402",
          airlineCode: "AI",
          airlineName: "Air India",
          departureAirport: {
            code: origAirportInfo.AirportCode || "ORIG",
            name: origAirportInfo.AirportName || "Departure Airport",
            city: origAirportInfo.CityName || "City",
            country: "India",
            terminal: origAirportInfo.Terminal || ""
          },
          arrivalAirport: {
            code: destAirportInfo.AirportCode || "DEST",
            name: destAirportInfo.AirportName || "Arrival Airport",
            city: destAirportInfo.CityName || "City",
            country: "India",
            terminal: destAirportInfo.Terminal || ""
          },
          departureTime: depTime,
          arrivalTime: arrTime,
          durationMinutes: segMins,
          aircraft: "Airbus A320"
        }];
      }
      let totalDuration = 0;
      if (typeof flightInfo.TotalDuration === "number" && flightInfo.TotalDuration > 0) {
        totalDuration = flightInfo.TotalDuration;
      } else if (typeof flightInfo.AccumulatedDuration === "number" && flightInfo.AccumulatedDuration > 0) {
        totalDuration = flightInfo.AccumulatedDuration;
      }
      if (!totalDuration && segmentsData.length > 0) {
        const firstDepStr = segmentsData[0]?.Origin?.DepTime || flightInfo.depTime || "";
        const lastArrStr = segmentsData[segmentsData.length - 1]?.Destination?.ArrTime || flightInfo.arrTime || "";
        const startD = new Date(firstDepStr);
        const endD = new Date(lastArrStr);
        if (!isNaN(startD.getTime()) && !isNaN(endD.getTime()) && endD.getTime() > startD.getTime()) {
          totalDuration = Math.round((endD.getTime() - startD.getTime()) / 6e4);
        }
      }
      if (!totalDuration) {
        const depD = new Date(flightInfo.depTime);
        const arrD = new Date(flightInfo.arrTime);
        if (!isNaN(depD.getTime()) && !isNaN(arrD.getTime()) && arrD.getTime() > depD.getTime()) {
          totalDuration = Math.round((arrD.getTime() - depD.getTime()) / 6e4);
        }
      }
      if (!totalDuration && segments.length === 1) {
        const flightTime = flightInfo.flights?.[0]?.FlightTime;
        if (typeof flightTime === "number" && flightTime > 0) {
          totalDuration = flightTime;
        }
      }
      if (!totalDuration || totalDuration <= 0) {
        if (segments.length > 1) {
          let sumMins = 0;
          for (let i = 0; i < segments.length; i++) {
            sumMins += segments[i].durationMinutes || 0;
            if (i < segments.length - 1) {
              const arrStr = segments[i].arrivalTime;
              const nextDepStr = segments[i + 1].departureTime;
              if (arrStr && nextDepStr) {
                const [ah, am] = arrStr.split(":").map(Number);
                const [dh, dm] = nextDepStr.split(":").map(Number);
                if (!isNaN(ah) && !isNaN(dh)) {
                  let layover = dh * 60 + (dm || 0) - (ah * 60 + (am || 0));
                  if (layover < 0)
                    layover += 24 * 60;
                  sumMins += layover;
                }
              }
            }
          }
          totalDuration = sumMins;
        } else if (segments.length === 1) {
          totalDuration = segments[0].durationMinutes || 120;
        }
      }
      if (!totalDuration || totalDuration < 30) {
        totalDuration = 120;
      }
      const totalPrice = Number(item.prices?.TotalPrice) || 4500;
      const baseFare = Number(item.prices?.BaseFare) || Math.round(totalPrice * 0.8);
      const taxes = Number(item.prices?.Taxes) || totalPrice - baseFare;
      const flightId = item.unique_id ? `${legPrefix}-${item.unique_id}` : `FL-${legPrefix}-${idx}`;
      const rawUniqueId = item.unique_id || (item.id && !item.id.startsWith("FL-") ? item.id.replace(/^(ON|RET)-/, "") : "3ed5ee7f-4827-4619-a3fc-0d5d9dc44718");
      const tracePrice = item.trace_price || item.tracePrice || "b31b364b-c71a-4d6c-b888-ef7b2b77efa7";
      const traceSearch = item.trace_search || item.traceSearch || "2e0f8627-a67b-42bf-a316-68a2db07ac00";
      const traceOption = item.trace_option || item.traceOption || "OB1[TBO]c2B1tIWCsxyE4jCzai5kzn0ktwiDz+Hns6KiJuDNJpA47eK46RJYaZJoLQjSLxrwxP74Ckk/oJrouRZb32CAoyhulup4/TJShVLZBzCrFT07RxTg6ACDkZxT+qKW6q413RyWvwZCdUkg1SK6tSZmAHifouN8/FEjyzibOhmQ5iGFSZ/dSGZPX3k6OziEiv/ir5tsQKapVjB9vQfCoQ8sCzgdbMIV+T5wUilowhK3Os9kDmXapIBxJKijnqzOpdZ8et3WRbTDqB0uX7sy5y5hYwnfZ3O9/Yf182ClhgqkkJUtaNaOoYLpvW5jJKC5RVz/Ca8F/eM+7uPyHtLUlSkTzUu6FHGebvk01vPJdUowjD9FQBKIDEtyHqv4cb/abtMc57G/Wh8QIkclgaKw4yvugx8pyFzLKAMj2v3yyzc5TfigHzt88UKEa5Abb2K5d6R5UiOj0QrPqISricQM3NTOnWKDF2/14bg+RT06WndTpLUV/kWTzN3X2Otuz0JSGmeqW0gs59aXotWEIXpmSQU4dFJRzXQ08oqzi+dWyv/KAvPGoLHFGkiBlR1hTBlmbc8MTwUj+VsJLoDch485ihdlNol502R1MbrC6yj5XIsjyQXc7h7lRAGpG18cqqDVqux6iCs+9S94VPVy9QCW7MwAbGKPLvMOOTzK6bk7kZxJ/FPbqFHzk1uDD2TfY5oiyoFU";
      const rawSource = item.source_type || item.provider || item.prices?.ProviderCode || (Array.isArray(item.tbo_fares) && item.tbo_fares.length > 0 ? "TBO" : Array.isArray(item.uapi_fares) && item.uapi_fares.length > 0 ? "UAPI" : "TBO");
      const sourceType = String(rawSource).toUpperCase();
      return {
        id: flightId,
        unique_id: item.unique_id || rawUniqueId,
        segments,
        totalDurationMinutes: totalDuration,
        stops: Math.max(0, segments.length - 1),
        cabinClass: "ECONOMY",
        fareClass: item.prices?.SupplierFareClass || "SuperSaver",
        tracePrice,
        traceSearch,
        traceOption,
        trace_price: tracePrice,
        trace_search: traceSearch,
        trace_option: traceOption,
        source_type: sourceType,
        flighttype: item.flighttype || "Domestic",
        isLCC: item.isLCC ?? false,
        price: {
          basePrice: baseFare,
          taxes,
          total: totalPrice,
          currency: item.prices?.Currency || "INR"
        },
        availableSeats: 9,
        refundable: true,
        baggageAllowance: {
          cabin: "7 Kg (1 pc)",
          checkIn: "15 Kg (1 pc)"
        }
      };
    });
  }
  formatEquipment(eq) {
    if (!eq || !eq.trim())
      return "Airbus A320";
    const clean = eq.trim();
    if (/^7\d\d/i.test(clean))
      return `Boeing ${clean}`;
    if (/^3\d\d/i.test(clean))
      return `Airbus A${clean}`;
    if (/^A3\d\d/i.test(clean))
      return `Airbus ${clean}`;
    return clean;
  }
  searchFlights(params) {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post(API_ENDPOINTS.FLIGHTS.SEARCH, params);
  }
  getFlightDetails(id) {
    return this.apiService.get(API_ENDPOINTS.FLIGHTS.DETAILS(id));
  }
  /**
   * Calls the live price & fare rules API for a flight offer
   * Base URL: https://www.nirixak.com/uapi/api/flights
   * Endpoint: /searchPrices
   * Sends: trace_option, trace_price, trace_search, unique_id, and passengerDetails: [{ Code: "ADT", Key: "..." }]
   */
  fetchFlightPriceDetails(flight, customPassengerDetails) {
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.SEARCH_PRICES || "/searchPrices").startsWith("/") ? API_ENDPOINTS.FLIGHTS.SEARCH_PRICES || "/searchPrices" : `/${API_ENDPOINTS.FLIGHTS.SEARCH_PRICES || "/searchPrices"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    const passengerDetails = customPassengerDetails && customPassengerDetails.length > 0 ? customPassengerDetails : this.currentPassengerDetails().length > 0 ? this.currentPassengerDetails() : [{ Code: "ADT", Key: "" }];
    const cleanUniqueId = flight.unique_id ? flight.unique_id.replace(/^(ON|RET)-/, "") : flight.id ? flight.id.replace(/^(ON|RET)-/, "") : "3ed5ee7f-4827-4619-a3fc-0d5d9dc44718";
    const payload = {
      trace_option: flight.trace_option || flight.traceOption || "OB1[TBO]c2B1tIWCsxyE4jCzai5kzn0ktwiDz+Hns6KiJuDNJpA47eK46RJYaZJoLQjSLxrwxP74Ckk/oJrouRZb32CAoyhulup4/TJShVLZBzCrFT07RxTg6ACDkZxT+qKW6q413RyWvwZCdUkg1SK6tSZmAHifouN8/FEjyzibOhmQ5iGFSZ/dSGZPX3k6OziEiv/ir5tsQKapVjB9vQfCoQ8sCzgdbMIV+T5wUilowhK3Os9kDmXapIBxJKijnqzOpdZ8et3WRbTDqB0uX7sy5y5hYwnfZ3O9/Yf182ClhgqkkJUtaNaOoYLpvW5jJKC5RVz/Ca8F/eM+7uPyHtLUlSkTzUu6FHGebvk01vPJdUowjD9FQBKIDEtyHqv4cb/abtMc57G/Wh8QIkclgaKw4yvugx8pyFzLKAMj2v3yyzc5TfigHzt88UKEa5Abb2K5d6R5UiOj0QrPqISricQM3NTOnWKDF2/14bg+RT06WndTpLUV/kWTzN3X2Otuz0JSGmeqW0gs59aXotWEIXpmSQU4dFJRzXQ08oqzi+dWyv/KAvPGoLHFGkiBlR1hTBlmbc8MTwUj+VsJLoDch485ihdlNol502R1MbrC6yj5XIsjyQXc7h7lRAGpG18cqqDVqux6iCs+9S94VPVy9QCW7MwAbGKPLvMOOTzK6bk7kZxJ/FPbqFHzk1uDD2TfY5oiyoFU",
      trace_price: flight.trace_price || flight.tracePrice || "b31b364b-c71a-4d6c-b888-ef7b2b77efa7",
      trace_search: flight.trace_search || flight.traceSearch || "2e0f8627-a67b-42bf-a316-68a2db07ac00",
      unique_id: cleanUniqueId,
      passengerDetails
    };
    return this.apiService.post(url, payload).pipe(map((response) => this.formatPriceApiResponse(response, flight, payload)), catchError((error) => {
      console.warn("searchPrices API call to", url, "failed or returned error:", error);
      const errObj = error?.error || error;
      const msg = errObj?.message || errObj?.data?.message || "Session expired. Search again.";
      return of({
        status: false,
        isSessionExpired: true,
        message: msg,
        fareTiers: [],
        rawApiData: errObj
      });
    }));
  }
  formatPriceApiResponse(response, flight, requestPayload) {
    if (response?.status === false || response?.status === "false" || response?.data?.status === false || response?.data?.status === "false" || response?.statusCode === 400 || response?.statusCode === 401 || typeof response?.message === "string" && response.message.toLowerCase().includes("expired")) {
      const msg = response?.message || response?.data?.message || "Session expired. Search again.";
      return {
        status: false,
        isSessionExpired: true,
        message: msg,
        fareTiers: [],
        rawApiData: response
      };
    }
    const rawData = response?.data || response || {};
    const tboList = Array.isArray(rawData.tbo_fares) ? rawData.tbo_fares.map((f) => __spreadProps(__spreadValues({}, f), { _source: "TBO" })) : [];
    const uapiList = Array.isArray(rawData.uapi_fares) ? rawData.uapi_fares.map((f) => __spreadProps(__spreadValues({}, f), { _source: "UAPI" })) : [];
    const generalList = Array.isArray(rawData.fares) ? rawData.fares.map((f) => __spreadProps(__spreadValues({}, f), {
      _source: String(f.source || f.source_type || flight.source_type || "TBO").toUpperCase().includes("UAPI") ? "UAPI" : "TBO"
    })) : [];
    const pricesList = Array.isArray(rawData.prices) ? rawData.prices.map((f) => __spreadProps(__spreadValues({}, f), {
      _source: String(f.source || f.source_type || flight.source_type || "UAPI").toUpperCase().includes("UAPI") ? "UAPI" : "TBO"
    })) : [];
    const resultList = Array.isArray(rawData.result) ? rawData.result.map((f) => __spreadProps(__spreadValues({}, f), { _source: "UAPI" })) : [];
    const rawFares = [...uapiList, ...tboList, ...generalList, ...pricesList, ...resultList];
    const firstFare = rawFares[0] || {};
    const firstFareObj = firstFare.Fare || {};
    const totalPrice = Number(firstFare.TotalPrice ?? firstFareObj.PublishedFare ?? firstFareObj.OfferedFare ?? rawData.base_fare ?? rawData.prices?.TotalPrice ?? rawData.prices?.totalPrice ?? flight.price.total);
    const baseFare = Number(firstFare.BaseFare ?? firstFareObj.BaseFare ?? rawData.prices?.BaseFare ?? rawData.prices?.baseFare ?? flight.price.basePrice);
    const taxes = Number(firstFare.Taxes ?? firstFareObj.Tax ?? rawData.prices?.Taxes ?? rawData.prices?.taxes ?? totalPrice - baseFare);
    const currency = firstFareObj.Currency || rawData.prices?.Currency || flight.price.currency || "INR";
    const supplierFareClass = firstFare.SupplierFareClass || rawData.prices?.SupplierFareClass || flight.fareClass || "Corporate Value";
    const defaultSource = String(flight.source_type || rawData.source_type || (uapiList.length > 0 ? "UAPI" : "TBO")).toUpperCase().includes("UAPI") ? "UAPI" : "TBO";
    const finalKey = firstFare.ResultIndex || firstFare.key || firstFare.option_key || rawData.ResultIndex || rawData.key || rawData.trace_option || "";
    const finalTraceId = firstFare.trace_id || firstFare.traceId || rawData.trace_id || rawData.traceId || rawData.trace_price || "";
    const finalIsLCC = typeof firstFare.isLCC === "boolean" ? firstFare.isLCC : typeof rawData.isLCC === "boolean" ? rawData.isLCC : defaultSource === "UAPI" ? false : true;
    let fareTiers = [];
    if (rawFares.length > 0) {
      fareTiers = rawFares.map((fItem, idx) => {
        const itemFare = fItem.Fare || {};
        const bFare = Number(fItem.BaseFare ?? itemFare.BaseFare ?? 0);
        const tTax = Number(fItem.Taxes ?? itemFare.Tax ?? 0);
        const totPrice = Number(fItem.TotalPrice ?? itemFare.PublishedFare ?? itemFare.OfferedFare ?? bFare + tTax);
        const tierName = fItem.SupplierFareClass || itemFare.SupplierFareClass || (idx === 0 ? "Standard" : idx === 1 ? "Value" : idx === 2 ? "Classic" : "Flex");
        const curr = itemFare.Currency || currency;
        const resultIndex = fItem.ResultIndex || fItem.key || fItem.option_key || finalKey;
        const rawSource = fItem._source || fItem.source || fItem.source_type || flight.source_type || rawData.source_type || "";
        const optionStr = String(fItem.ResultIndex || fItem.trace_option || rawData.trace_option || flight.trace_option || "");
        let source = "TBO";
        if (fItem._source === "UAPI" || fItem._source === "TBO") {
          source = fItem._source;
        } else if (String(rawSource).toUpperCase().includes("UAPI") || optionStr.toUpperCase().includes("UAPI")) {
          source = "UAPI";
        } else if (String(rawSource).toUpperCase().includes("TBO") || optionStr.toUpperCase().includes("TBO")) {
          source = "TBO";
        } else {
          source = defaultSource;
        }
        const traceId = fItem.trace_id || fItem.traceId || finalTraceId || flight.trace_price || "";
        const isLCC = typeof fItem.isLCC === "boolean" ? fItem.isLCC : source === "UAPI" ? false : true;
        return {
          id: `tier-${idx}-${tierName.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
          tierName,
          fareClass: tierName,
          totalPrice: totPrice,
          baseFare: bFare,
          taxes: tTax,
          currency: curr,
          resultIndex,
          key: resultIndex,
          traceId,
          trace_id: traceId,
          isLCC,
          source,
          source_type: source === "UAPI" ? "Uapi" : "Tbo",
          features: []
        };
      });
    } else {
      fareTiers = [
        {
          id: "tier-0-standard",
          tierName: supplierFareClass || "Standard Fare",
          fareClass: supplierFareClass,
          totalPrice,
          baseFare,
          taxes,
          currency,
          resultIndex: finalKey,
          key: finalKey,
          traceId: finalTraceId,
          trace_id: finalTraceId,
          isLCC: finalIsLCC,
          source: defaultSource,
          source_type: defaultSource === "UAPI" ? "Uapi" : "Tbo",
          features: []
        }
      ];
    }
    const uniqueId = rawData.unique_id || requestPayload?.unique_id || flight.unique_id || flight.id;
    const resolvedKey = finalKey || flight.trace_option || flight.traceOption || "";
    const resolvedTraceId = finalTraceId || flight.trace_price || flight.tracePrice || "";
    const traceSearch = firstFare.trace_id || rawData.trace_search || rawData.traceSearch || requestPayload?.trace_search || flight.trace_search || resolvedTraceId;
    const passengerDetails = rawData.passengerDetails || requestPayload?.passengerDetails || this.currentPassengerDetails();
    return {
      status: "SUCCESS",
      statusCode: 200,
      unique_id: uniqueId,
      key: resolvedKey,
      traceId: resolvedTraceId,
      isLCC: finalIsLCC,
      source: defaultSource,
      source_type: defaultSource === "UAPI" ? "Uapi" : "Tbo",
      traceOption: resolvedKey,
      tracePrice: resolvedTraceId,
      traceSearch,
      trace_option: resolvedKey,
      trace_price: resolvedTraceId,
      trace_search: traceSearch,
      passengerDetails,
      prices: {
        TotalPrice: totalPrice,
        BaseFare: baseFare,
        Taxes: taxes,
        SupplierFareClass: supplierFareClass,
        Currency: currency,
        trace_id: traceSearch
      },
      fareTiers,
      rawApiData: rawData
    };
  }
  generateFallbackPriceApiResponse(flight, requestPayload) {
    const trace_option = requestPayload?.trace_option || requestPayload?.traceOption || flight.trace_option || flight.traceOption || "OB1[TBO]c2B1tIWCsxyE4jCzai5kzn0ktwiDz+Hns6KiJuDNJpA47eK46RJYaZJoLQjSLxrwxP74Ckk/oJrouRZb32CAoyhulup4/TJShVLZBzCrFT07RxTg6ACDkZxT+qKW6q413RyWvwZCdUkg1SK6tSZmAHifouN8/FEjyzibOhmQ5iGFSZ/dSGZPX3k6OziEiv/ir5tsQKapVjB9vQfCoQ8sCzgdbMIV+T5wUilowhK3Os9kDmXapIBxJKijnqzOpdZ8et3WRbTDqB0uX7sy5y5hYwnfZ3O9/Yf182ClhgqkkJUtaNaOoYLpvW5jJKC5RVz/Ca8F/eM+7uPyHtLUlSkTzUu6FHGebvk01vPJdUowjD9FQBKIDEtyHqv4cb/abtMc57G/Wh8QIkclgaKw4yvugx8pyFzLKAMj2v3yyzc5TfigHzt88UKEa5Abb2K5d6R5UiOj0QrPqISricQM3NTOnWKDF2/14bg+RT06WndTpLUV/kWTzN3X2Otuz0JSGmeqW0gs59aXotWEIXpmSQU4dFJRzXQ08oqzi+dWyv/KAvPGoLHFGkiBlR1hTBlmbc8MTwUj+VsJLoDch485ihdlNol502R1MbrC6yj5XIsjyQXc7h7lRAGpG18cqqDVqux6iCs+9S94VPVy9QCW7MwAbGKPLvMOOTzK6bk7kZxJ/FPbqFHzk1uDD2TfY5oiyoFU";
    const trace_price = requestPayload?.trace_price || requestPayload?.tracePrice || flight.trace_price || flight.tracePrice || "b31b364b-c71a-4d6c-b888-ef7b2b77efa7";
    const trace_search = requestPayload?.trace_search || requestPayload?.traceSearch || flight.trace_search || flight.traceSearch || "2e0f8627-a67b-42bf-a316-68a2db07ac00";
    const unique_id = requestPayload?.unique_id || flight.unique_id || (flight.id ? flight.id.replace(/^(ON|RET)-/, "") : "3ed5ee7f-4827-4619-a3fc-0d5d9dc44718");
    const passengerDetails = requestPayload?.passengerDetails || this.currentPassengerDetails();
    return this.formatPriceApiResponse({
      unique_id,
      trace_option,
      trace_price,
      trace_search,
      traceOption: trace_option,
      tracePrice: trace_price,
      traceSearch: trace_search,
      passengerDetails,
      prices: {
        TotalPrice: flight.price.total,
        BaseFare: flight.price.basePrice,
        Taxes: flight.price.taxes,
        SupplierFareClass: flight.fareClass || "SuperSaver",
        Currency: flight.price.currency || "INR",
        trace_id: trace_search
      }
    }, flight, requestPayload);
  }
  /**
   * Calls the live Flight Details & Baggage API (cancellationsPolicies)
   * Base URL: https://www.nirixak.com/uapi/api/flights
   * Endpoint: /cancellationsPolicies
   * Payload format:
   * {
   *   onwardKeys: { key, traceId, source_type, flighttype, isLCC, FareClass, airline_name, origin, destination },
   *   passengerDetails: [{ Code: "ADT", Key: "..." }]
   * }
   */
  fetchFlightCancellationPolicies(flight, customPassengerDetails) {
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.CANCELLATIONS_POLICIES || "/cancellationsPolicies").startsWith("/") ? API_ENDPOINTS.FLIGHTS.CANCELLATIONS_POLICIES || "/cancellationsPolicies" : `/${API_ENDPOINTS.FLIGHTS.CANCELLATIONS_POLICIES || "/cancellationsPolicies"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    const fallbackKey = "OB2[TBO]lA5MMn7tJbCkp1z/OGGyEtlGIXik5rVhABb5uaJSUFOetAPmW/Y1F17zII1sq2gy5d52YgJaE1OqcIm9IRq7uYVxGEIweiIfKE8fISzOueX+2oUK53mCC8HyUJFvieVwBO6kRlslNM932YlgnH8MZ+2i/ErAS7r6OzbgLGN7boB0sDjyLgPkRDDhB5pBmP0H40XubrgWRnX5HD7vvsqRLsorU/HZS67GrgXNWQyDM7Tuu0hoceGJtMj5W4qZEorDDez8se3LjtKFT1dVvD4Fkmuy2PjZZIg/jXPO5ECGIW3ZD1N8v+BX1jXchyyRVLPosuD+/Dx2v2l8nhdXmtOxuWsDoI1CnSw8MeQSsbAOX/5mYS7XhWKOZg0L2M2MgXcAgw9XOl/jvMiyWYlhR7AnzOVxlKBE+iUfWVKl1XIegmjcflG6Va66R1UBAv5AbqM3A+grLPuEJ9MpmDwRGKAQLM1tJjChp2cyci1vtSgzHrzBOuEaTiAJZYerVeIj4MdJgXE3tMmAK8AJkEYKzBP7UtebggGUMGpfQQgGz/y7zILNOdw82i97GUoJmEF2KbH/UhQB+ZI0QwaOXj2Tn94VhGJxuzKhEbybsUOOE2OwsL7sZ6ytZXL+cD/pLtaa4VmEA3MCO9YGNSOGHu3EGFG+K81E6x8qx45CYhsujzGID+HA1EF8HC4z6ZtttV+r23He";
    const fallbackTraceId = "a7634c07-916f-4b6d-9f55-3d8c1982f414";
    const origin = flight.segments[0]?.departureAirport?.code || "DEL";
    const destination = flight.segments[flight.segments.length - 1]?.arrivalAirport?.code || "BOM";
    const paxDetails = customPassengerDetails && customPassengerDetails.length > 0 ? customPassengerDetails : this.currentPassengerDetails().length > 0 ? this.currentPassengerDetails() : [{ Code: "ADT", Key: "qfpcC5RAPslUIRszoUcAAA==" }];
    const payload = {
      onwardKeys: {
        key: flight.trace_option || flight.traceOption || fallbackKey,
        traceId: flight.trace_search || flight.traceSearch || fallbackTraceId,
        source_type: flight.source_type || "Tbo",
        flighttype: flight.flighttype || "Domestic",
        isLCC: flight.isLCC ?? false,
        FareClass: flight.fareClass || "Corporate Value",
        airline_name: flight.segments[0]?.airlineName || "Air India Express",
        origin,
        destination
      },
      passengerDetails: paxDetails
    };
    this.policyLoadingFlightId.set(flight.id);
    return this.apiService.post(url, payload).pipe(map((response) => {
      this.policyLoadingFlightId.set(null);
      const dto = this.extractFirstFlightPolicyDto(response, flight);
      this.flightPoliciesData.update((map2) => __spreadProps(__spreadValues({}, map2), { [flight.id]: dto }));
      return dto;
    }), catchError((error) => {
      this.policyLoadingFlightId.set(null);
      console.warn("API call to", url, "returned error or is not reachable. Using structured fallback policy DTO:", error);
      const fallbackDto = this.generateFallbackFlightPolicyDto(flight, payload);
      this.flightPoliciesData.update((map2) => __spreadProps(__spreadValues({}, map2), { [flight.id]: fallbackDto }));
      return of(fallbackDto);
    }));
  }
  /**
   * Checks the first API response and creates a strongly typed FlightPolicyDto
   */
  extractFirstFlightPolicyDto(response, fallbackFlight) {
    const rawData = response?.data || response || {};
    let firstItem = null;
    if (Array.isArray(rawData)) {
      firstItem = rawData[0];
    } else if (rawData.onward) {
      firstItem = Array.isArray(rawData.onward) ? rawData.onward[0] : rawData.onward;
    } else if (rawData.return) {
      firstItem = Array.isArray(rawData.return) ? rawData.return[0] : rawData.return;
    } else if (typeof rawData === "object" && ("FareRules" in rawData || "SSRSummary" in rawData || "ParsedFareRules" in rawData)) {
      firstItem = rawData;
    } else {
      const values = Object.values(rawData);
      firstItem = values.find((v) => v && typeof v === "object" && ("FareRules" in v || "SSRSummary" in v || "ParsedFareRules" in v)) || values[0] || {};
    }
    const first = firstItem || {};
    const fareRuleFirst = Array.isArray(first.FareRules) ? first.FareRules[0] : first.FareRules || {};
    const parsedFirst = Array.isArray(first.ParsedFareRules) ? first.ParsedFareRules[0] : first.ParsedFareRules || {};
    const ssr = first.SSRSummary || {};
    const ssrBaggage = ssr.Baggage || {};
    const cabin = ssrBaggage.Cabin || "";
    const checkIn = ssrBaggage.CheckedIn || "";
    let inclusions = [];
    if (Array.isArray(fareRuleFirst.FareInclusions) && fareRuleFirst.FareInclusions.length > 0) {
      inclusions = fareRuleFirst.FareInclusions;
    } else if (Array.isArray(first.FareInclusions)) {
      inclusions = first.FareInclusions;
    }
    const cancellationRules = [];
    const cancelWindows = parsedFirst.Cancellation?.TimeWindows || [];
    const changeWindows = parsedFirst.Change?.TimeWindows || [];
    const maxLen = Math.max(cancelWindows.length, changeWindows.length);
    if (maxLen > 0) {
      for (let i = 0; i < maxLen; i++) {
        const cWin = cancelWindows[i] || {};
        const chWin = changeWindows[i] || {};
        const timeframe = cWin.Note || (cWin.From ? `${cWin.From} ${cWin.To ? "to " + cWin.To : "or more"} before departure` : chWin.Note || "Standard Policy Window");
        cancellationRules.push({
          timeframe,
          cancellationFee: cWin.Details || "Applicable charges",
          rescheduleFee: chWin.Details || "Applicable charges",
          note: cWin.Note || chWin.Note || ""
        });
      }
    } else if (Array.isArray(first.MiniFareRules) && first.MiniFareRules.length > 0) {
      const miniList = Array.isArray(first.MiniFareRules[0]) ? first.MiniFareRules[0] : first.MiniFareRules;
      const inrRules = miniList.filter((r) => typeof r.Details === "string" && r.Details.includes("INR"));
      const activeRules = inrRules.length > 0 ? inrRules : miniList.slice(0, 4);
      for (const m of activeRules) {
        cancellationRules.push({
          timeframe: `${m.From || "0"} to ${m.To || "72+"} ${m.Unit || "HOURS"} before departure`,
          cancellationFee: m.Type === "Cancellation" ? m.Details : "Standard fee",
          rescheduleFee: m.Type === "Change" ? m.Details : "Standard fee",
          note: m.JourneyPoints || ""
        });
      }
    }
    return {
      airlineName: first.airline_name || fallbackFlight?.segments[0]?.airlineName || "Air India Express",
      fareClass: first.FareClass || fallbackFlight?.fareClass || "Corporate Value",
      sourceType: first.source_type || "Tbo",
      fareBasisCode: fareRuleFirst.FareBasisCode || "GNSA000",
      isNonRefundable: fareRuleFirst.NonRefundable ?? (parsedFirst.isNonRefunable ?? false),
      cabinBaggage: cabin || "Not available at the moment",
      checkInBaggage: checkIn || "Not available at the moment",
      mealsIncluded: ssr.Meals || "",
      seatsIncluded: ssr.Seats || "",
      inclusions,
      cancellationRules,
      rawDetailHtml: fareRuleFirst.FareRuleDetail || void 0,
      rawResponse: first
    };
  }
  generateFallbackFlightPolicyDto(flight, requestPayload) {
    return {
      airlineName: flight.segments[0]?.airlineName || requestPayload.onwardKeys.airline_name || "Air India Express",
      fareClass: flight.fareClass || requestPayload.onwardKeys.FareClass || "Corporate Value",
      sourceType: requestPayload.onwardKeys.source_type || "Tbo",
      fareBasisCode: "GNSA000",
      isNonRefundable: !flight.refundable,
      cabinBaggage: "Not available at the moment",
      checkInBaggage: "Not available at the moment",
      mealsIncluded: "",
      seatsIncluded: "",
      inclusions: [],
      cancellationRules: [],
      rawResponse: { fallback: true, requestPayload }
    };
  }
  getAirports() {
    return this.apiService.get(API_ENDPOINTS.FLIGHTS.AIRPORTS);
  }
  getAllAirportsFromApi() {
    return this.apiService.get("https://trialapp.in/sbt/api/all_airports");
  }
  /**
   * Calls the API to generate unique passenger keys for booking uniqueness
   * Base URL: https://www.nirixak.com/uapi/api/flights
   * Endpoint: /generateKeys
   * Request Payload format:
   * {
   *   ADT: 1,
   *   CNN: 0,
   *   INF: 0
   * }
   * Returns: passengerDetails: [{ Code: "ADT", Key: "..." }], keys, bookingKey
   */
  generatePassengerKeys(paxInput = { ADT: 1, CNN: 0, INF: 0 }) {
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.GENERATE_KEYS || "/generateKeys").startsWith("/") ? API_ENDPOINTS.FLIGHTS.GENERATE_KEYS || "/generateKeys" : `/${API_ENDPOINTS.FLIGHTS.GENERATE_KEYS || "/generateKeys"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    let adt = 1;
    let cnn = 0;
    let inf = 0;
    if (typeof paxInput === "number") {
      adt = Math.max(1, paxInput);
      cnn = 0;
      inf = 0;
    } else if (paxInput && typeof paxInput === "object") {
      adt = paxInput.ADT ?? paxInput.adt ?? (paxInput.passengerCount ? Math.max(1, paxInput.passengerCount) : 1);
      cnn = paxInput.CNN ?? paxInput.cnn ?? 0;
      inf = paxInput.INF ?? paxInput.inf ?? 0;
    }
    const payload = {
      ADT: adt,
      CNN: cnn,
      INF: inf
    };
    const totalPassengerCount = Math.max(1, adt + cnn + inf);
    return this.apiService.post(url, payload).pipe(map((response) => this.extractPassengerKeys(response, totalPassengerCount, payload)), catchError((postErr) => {
      return this.apiService.get(url, { params: { ADT: adt, CNN: cnn, INF: inf } }).pipe(map((response) => this.extractPassengerKeys(response, totalPassengerCount, payload)), catchError((getErr) => {
        console.warn("generateKeys API call error or unreachable. Using unique fallback keys:", { postErr, getErr });
        return of(this.generateFallbackPassengerKeys(payload));
      }));
    }));
  }
  extractPassengerKeys(response, totalPassengerCount, requestPayload) {
    const raw = response?.data || response || {};
    let passengerDetails = [];
    let keys = [];
    if (Array.isArray(raw.passengerDetails)) {
      passengerDetails = raw.passengerDetails;
      keys = passengerDetails.map((p) => p.Key);
    } else if (Array.isArray(raw.data?.passengerDetails)) {
      passengerDetails = raw.data.passengerDetails;
      keys = passengerDetails.map((p) => p.Key);
    } else if (Array.isArray(raw)) {
      if (raw.length > 0 && typeof raw[0] === "object" && ("Code" in raw[0] || "Key" in raw[0])) {
        passengerDetails = raw.map((item) => ({
          Code: item.Code || item.code || "ADT",
          Key: item.Key || item.key || ""
        }));
        keys = passengerDetails.map((p) => p.Key);
      } else {
        keys = raw.map((k) => typeof k === "string" ? k : k.key || k.passengerKey || k.passenger_key || String(k));
      }
    } else if (Array.isArray(raw.passengerKeys)) {
      keys = raw.passengerKeys;
    } else if (Array.isArray(raw.passenger_keys)) {
      keys = raw.passenger_keys;
    } else if (Array.isArray(raw.keys)) {
      keys = raw.keys;
    } else if (Array.isArray(raw.PassengerKeys)) {
      keys = raw.PassengerKeys;
    } else if (typeof raw.passengerKey === "string") {
      keys = [raw.passengerKey];
    } else if (typeof raw.passenger_key === "string") {
      keys = [raw.passenger_key];
    } else if (typeof raw.key === "string") {
      keys = [raw.key];
    } else if (typeof raw.unique_key === "string") {
      keys = [raw.unique_key];
    }
    const adt = requestPayload?.ADT ?? 1;
    const cnn = requestPayload?.CNN ?? 0;
    if (passengerDetails.length === 0 && keys.length > 0) {
      passengerDetails = keys.map((k, idx) => {
        const code = idx < adt ? "ADT" : idx < adt + cnn ? "CNN" : "INF";
        return { Code: code, Key: k };
      });
    }
    if (passengerDetails.length === 0) {
      passengerDetails = [{ Code: "ADT", Key: "" }];
      keys = [""];
    }
    while (passengerDetails.length < totalPassengerCount) {
      const idx = passengerDetails.length;
      const code = idx < adt ? "ADT" : idx < adt + cnn ? "CNN" : "INF";
      const uid = Math.random().toString(36).substring(2, 9).toUpperCase();
      const generatedKey = `PAX_${code}_${idx + 1}_${uid}`;
      passengerDetails.push({ Code: code, Key: generatedKey });
      keys.push(generatedKey);
    }
    const bookingKey = raw.bookingKey || raw.booking_key || raw.unique_id || `BK-KEY-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    this.setPassengerDetails(passengerDetails);
    return {
      passengerDetails,
      keys,
      bookingKey,
      rawResponse: response
    };
  }
  generateFallbackPassengerKeys(payload) {
    const passengerDetails = [];
    const keys = [];
    const adtCount = Math.max(payload.ADT ?? 1, 1);
    const cnnCount = Math.max(payload.CNN ?? 0, 0);
    const infCount = Math.max(payload.INF ?? 0, 0);
    for (let i = 0; i < adtCount; i++) {
      const key = i === 0 ? "" : `PAX_ADT_${i + 1}`;
      passengerDetails.push({ Code: "ADT", Key: key });
      keys.push(key);
    }
    for (let i = 0; i < cnnCount; i++) {
      const key = `PAX_CNN_${i + 1}`;
      passengerDetails.push({ Code: "CNN", Key: key });
      keys.push(key);
    }
    for (let i = 0; i < infCount; i++) {
      const key = `PAX_INF_${i + 1}`;
      passengerDetails.push({ Code: "INF", Key: key });
      keys.push(key);
    }
    const bookingKey = `BK-KEY-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    this.setPassengerDetails(passengerDetails);
    return {
      passengerDetails,
      keys,
      bookingKey,
      rawResponse: { fallback: true, payload, passengerDetails, bookingKey }
    };
  }
  /**
   * Sets and persists the passenger details / keys generated from /generateKeys or /searchPrices
   */
  setPassengerDetails(details) {
    if (!details || details.length === 0)
      return;
    this.currentPassengerDetails.set(details);
    this.storageService.setSessionItem("CURRENT_PASSENGER_DETAILS", details);
    this.storageService.setItem("CURRENT_PASSENGER_DETAILS", details);
  }
  /**
   * Retrieves the passenger details / keys from state or persistent storage
   */
  getPassengerDetails() {
    if (this.currentPassengerDetails().length > 0 && this.currentPassengerDetails()[0].Key) {
      return this.currentPassengerDetails();
    }
    const cached = this.storageService.getSessionItem("CURRENT_PASSENGER_DETAILS") || this.storageService.getItem("CURRENT_PASSENGER_DETAILS");
    if (cached && cached.length > 0) {
      this.currentPassengerDetails.set(cached);
      return cached;
    }
    return this.currentPassengerDetails();
  }
  hydrateGstDetailsFromState() {
    const cached = this.storageService.getSessionItem("CURRENT_GST_DETAILS") || this.storageService.getItem("CURRENT_GST_DETAILS");
    if (cached) {
      this.currentGstDetails.set(cached);
    }
  }
  /**
   * Sets and persists the GST Details
   */
  setGstDetails(gst) {
    this.currentGstDetails.set(gst);
    if (gst) {
      this.storageService.setSessionItem("CURRENT_GST_DETAILS", gst);
      this.storageService.setItem("CURRENT_GST_DETAILS", gst);
    } else {
      this.storageService.removeSessionItem("CURRENT_GST_DETAILS");
      this.storageService.removeItem("CURRENT_GST_DETAILS");
    }
  }
  /**
   * Retrieves the GST Details from state or persistent storage
   */
  getGstDetails() {
    if (this.currentGstDetails()) {
      return this.currentGstDetails();
    }
    const cached = this.storageService.getSessionItem("CURRENT_GST_DETAILS") || this.storageService.getItem("CURRENT_GST_DETAILS");
    if (cached) {
      this.currentGstDetails.set(cached);
      return cached;
    }
    return null;
  }
  /**
   * Sets and persists the Seat, Meal & Baggage (SSR) payload
   */
  setSsrPayload(payload) {
    this.currentSsrPayload.set(payload);
    this.storageService.setSessionItem("CURRENT_SSR_PAYLOAD", payload);
    this.storageService.setItem("CURRENT_SSR_PAYLOAD", payload);
  }
  /**
   * Retrieves the Seat, Meal & Baggage (SSR) payload from state or persistent storage
   */
  getSsrPayload() {
    if (this.currentSsrPayload()) {
      return this.currentSsrPayload();
    }
    const cached = this.storageService.getSessionItem("CURRENT_SSR_PAYLOAD") || this.storageService.getItem("CURRENT_SSR_PAYLOAD");
    if (cached) {
      this.currentSsrPayload.set(cached);
      return cached;
    }
    return null;
  }
  /**
   * Constructs the standard Seat, Meal & Baggage (SSR) payload:
   * {
   *   "onwardKeys": {
   *     "key": "...",
   *     "traceId": "...",
   *     "source_type": "Tbo",
   *     "origin": "DEL",
   *     "destination": "NMI"
   *   },
   *   "passengerDetails": [
   *     { "Code": "ADT", "Key": "..." }
   *   ]
   * }
   */
  createSsrPayload(flight, tier, passengerDetails, returnFlight, returnTier, priceData, returnPriceData) {
    const rawKey = tier?.key || tier?.resultIndex || tier?.ResultIndex || priceData?.key || priceData?.traceOption || priceData?.trace_option || priceData?.fareTiers?.[0]?.key || priceData?.fareTiers?.[0]?.resultIndex || flight.trace_option || flight.traceOption || "";
    const rawTraceId = tier?.traceId || tier?.trace_id || priceData?.traceId || priceData?.trace_id || priceData?.tracePrice || priceData?.trace_price || priceData?.fareTiers?.[0]?.traceId || priceData?.fareTiers?.[0]?.trace_id || flight.trace_price || flight.tracePrice || flight.trace_search || flight.traceSearch || "";
    const rawSource = tier?.source || tier?.source_type || tier?._source || priceData?.source || priceData?.source_type || flight.source_type || "Tbo";
    const upperRawSource = String(rawSource).toUpperCase();
    const sourceType = upperRawSource.includes("TBO") ? "Tbo" : upperRawSource.includes("UAPI") ? "Uapi" : "Tbo";
    const isLCC = typeof tier?.isLCC === "boolean" ? tier.isLCC : typeof priceData?.isLCC === "boolean" ? priceData.isLCC : typeof flight.isLCC === "boolean" ? flight.isLCC : sourceType === "Uapi" ? false : true;
    const origin = flight.segments?.[0]?.departureAirport?.code || "DEL";
    const destination = flight.segments?.[flight.segments.length - 1]?.arrivalAirport?.code || "BOM";
    const pDetails = passengerDetails && passengerDetails.length > 0 ? passengerDetails : this.getPassengerDetails().length > 0 ? this.getPassengerDetails() : [{ Code: "ADT", Key: "qfo3n3aZVYOlmuIZP4cAAA==" }];
    if (pDetails && pDetails.length > 0) {
      this.setPassengerDetails(pDetails);
    }
    const payload = {
      onwardKeys: {
        key: rawKey,
        traceId: rawTraceId,
        source_type: sourceType,
        origin,
        destination,
        isLCC
      },
      passengerDetails: pDetails
    };
    if (returnFlight) {
      const retKey = returnTier?.key || returnTier?.resultIndex || returnTier?.ResultIndex || returnPriceData?.key || returnPriceData?.traceOption || returnPriceData?.trace_option || returnPriceData?.fareTiers?.[0]?.key || returnPriceData?.fareTiers?.[0]?.resultIndex || returnFlight.trace_option || returnFlight.traceOption || "";
      const retTraceId = returnTier?.traceId || returnTier?.trace_id || returnPriceData?.traceId || returnPriceData?.trace_id || returnPriceData?.tracePrice || returnPriceData?.trace_price || returnPriceData?.fareTiers?.[0]?.traceId || returnPriceData?.fareTiers?.[0]?.trace_id || returnFlight.trace_price || returnFlight.tracePrice || returnFlight.trace_search || returnFlight.traceSearch || "";
      const retSource = returnTier?.source || returnTier?.source_type || returnTier?._source || returnPriceData?.source || returnPriceData?.source_type || returnFlight.source_type || "Tbo";
      const upperRetSource = String(retSource).toUpperCase();
      const retSourceType = upperRetSource.includes("TBO") ? "Tbo" : upperRetSource.includes("UAPI") ? "Uapi" : "Tbo";
      const retIsLCC = typeof returnTier?.isLCC === "boolean" ? returnTier.isLCC : typeof returnPriceData?.isLCC === "boolean" ? returnPriceData.isLCC : typeof returnFlight.isLCC === "boolean" ? returnFlight.isLCC : retSourceType === "Uapi" ? false : true;
      const retOrigin = returnFlight.segments?.[0]?.departureAirport?.code || destination;
      const retDestination = returnFlight.segments?.[returnFlight.segments.length - 1]?.arrivalAirport?.code || origin;
      payload.returnKeys = {
        key: retKey,
        traceId: retTraceId,
        source_type: retSourceType,
        origin: retOrigin,
        destination: retDestination,
        isLCC: retIsLCC
      };
    }
    return payload;
  }
  /**
   * Calls the live makePriceRequest API for the selected flight & SSR payload on details page
   * Base URL: https://www.nirixak.com/uapi/api/flights
   * Endpoint: /makePriceRequest
   * Sends the exact payload:
   * {
   *   "onwardKeys": { "key": "...", "traceId": "...", "source_type": "Tbo", "origin": "DEL", "destination": "NMI" },
   *   "passengerDetails": [{ "Code": "ADT", "Key": "..." }]
   * }
   */
  makePriceRequest(payload) {
    this.isMakePriceRequestLoading.set(true);
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.MAKE_PRICE_REQUEST || "/makePriceRequest").startsWith("/") ? API_ENDPOINTS.FLIGHTS.MAKE_PRICE_REQUEST || "/makePriceRequest" : `/${API_ENDPOINTS.FLIGHTS.MAKE_PRICE_REQUEST || "/makePriceRequest"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    return this.apiService.post(url, payload).pipe(map((response) => {
      this.isMakePriceRequestLoading.set(false);
      const rawData = response?.data;
      const status = response?.status;
      const message = response?.message;
      const isOnwardNull = rawData && "onward" in rawData && (rawData.onward === null || rawData.onward === void 0) || response && "onward" in response && (response.onward === null || response.onward === void 0 && !response.FareQuote_Response);
      if (status === false || isOnwardNull) {
        const failMsg = !message || message.toLowerCase().includes("data fetched") || message.toLowerCase().includes("success") ? "Session expired. Search again." : message;
        const failResult = {
          status: false,
          isFailed: true,
          isSessionExpired: true,
          message: failMsg,
          data: rawData || { onward: null },
          onward: null,
          rawResponse: response
        };
        this.makePriceRequestResponse.set(failResult);
        return failResult;
      }
      const data = rawData || response;
      if (data && (data.onward || data.data?.onward)) {
        const onwardData = data.onward ? data : data.data;
        this.makePriceRequestResponse.set(onwardData);
        if (typeof sessionStorage !== "undefined") {
          try {
            sessionStorage.setItem("LAST_MAKE_PRICE_REQUEST_RESPONSE", JSON.stringify(onwardData));
          } catch (e) {
          }
        }
        const officialKeys = this.extractMakePriceKeys(onwardData);
        if (officialKeys?.traceId) {
          this.setMakePriceKeys(officialKeys);
          console.log("[FlightService] Official makePriceRequest keys saved:", officialKeys);
        }
        const officialReturnKeys = this.extractMakePriceReturnKeys(onwardData);
        if (officialReturnKeys?.traceId) {
          this.setMakePriceReturnKeys(officialReturnKeys);
        }
        const ssr = onwardData?.onward?.FlightSSR_Response || onwardData?.FlightSSR_Response;
        if (ssr?.SeatDynamic && Array.isArray(ssr.SeatDynamic) && ssr.SeatDynamic.length > 0) {
          this.seatMapResponse.set(ssr);
        }
        return onwardData;
      }
      if (data) {
        this.makePriceRequestResponse.set(data);
        if (typeof sessionStorage !== "undefined") {
          try {
            sessionStorage.setItem("LAST_MAKE_PRICE_REQUEST_RESPONSE", JSON.stringify(data));
          } catch (e) {
          }
        }
        const officialKeys = this.extractMakePriceKeys(data);
        if (officialKeys?.traceId) {
          this.setMakePriceKeys(officialKeys);
          console.log("[FlightService] Official makePriceRequest keys saved:", officialKeys);
        }
        const ssr = data?.FlightSSR_Response || data?.data?.FlightSSR_Response;
        if (ssr?.SeatDynamic && Array.isArray(ssr.SeatDynamic) && ssr.SeatDynamic.length > 0) {
          this.seatMapResponse.set(ssr);
        }
        return data;
      }
      this.makePriceRequestResponse.set(null);
      return null;
    }), catchError((error) => {
      this.isMakePriceRequestLoading.set(false);
      console.warn("makePriceRequest API call to", url, "failed:", error);
      const errorResult = {
        status: false,
        isFailed: true,
        isSessionExpired: true,
        message: "Session expired. Search again.",
        data: { onward: null },
        onward: null,
        rawError: error
      };
      this.makePriceRequestResponse.set(errorResult);
      return of(errorResult);
    }));
  }
  /**
   * Calls the live seatMapRequest API to fetch the full aircraft seat map (for UAPI flights or on-demand fetch)
   * Endpoint: POST https://www.nirixak.com/uapi/api/flights/seatMapRequest
   * Payload format:
   * {
   *   "onwardKeys": { "key": "...", "traceId": "...", "isLCC": true },
   *   "passengerDetails": [{ "Code": "ADT", "Key": "...", "Prefix": "Mr", "First": "...", "Last": "...", "DateOfBirth": "...", "ContactNo": "...", "Email": "..." }]
   * }
   */
  seatMapRequest(payload) {
    this.isSeatMapLoading.set(true);
    const cleanBase = this.flightApiBaseUrl.endsWith("/") ? this.flightApiBaseUrl.slice(0, -1) : this.flightApiBaseUrl;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.SEAT_MAP_REQUEST || "/seatMapRequest").startsWith("/") ? API_ENDPOINTS.FLIGHTS.SEAT_MAP_REQUEST || "/seatMapRequest" : `/${API_ENDPOINTS.FLIGHTS.SEAT_MAP_REQUEST || "/seatMapRequest"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    return this.apiService.post(url, payload).pipe(map((response) => {
      this.isSeatMapLoading.set(false);
      const data = response?.data || response;
      this.seatMapResponse.set(data);
      return data;
    }), catchError((error) => {
      this.isSeatMapLoading.set(false);
      console.warn("seatMapRequest API call to", url, "failed or unavailable:", error);
      this.seatMapResponse.set(null);
      return of(null);
    }));
  }
  setSsrSelections(selections) {
    this.selectedSsrSelections.set(selections);
    this.storageService.setSessionItem("CURRENT_SSR_SELECTIONS", selections);
  }
  /**
   * Calls the live makeFinalPriceRequest API to book the flight / confirm final price
   * Endpoint: POST /makeFinalPriceRequest
   */
  makeFinalPriceRequest(payload, customBaseUrl) {
    const base = customBaseUrl || this.flightApiBaseUrl;
    const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.MAKE_FINAL_PRICE_REQUEST || "/makeFinalPriceRequest").startsWith("/") ? API_ENDPOINTS.FLIGHTS.MAKE_FINAL_PRICE_REQUEST || "/makeFinalPriceRequest" : `/${API_ENDPOINTS.FLIGHTS.MAKE_FINAL_PRICE_REQUEST || "/makeFinalPriceRequest"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    return this.http.post(url, payload);
  }
  /**
   * Calls the live getTicketData API to fetch booking & ticket details
   * Endpoint: POST /getTicketData
   * Payload: { "traceId": "..." }
   */
  getTicketData(payload, customBaseUrl) {
    const base = customBaseUrl || this.flightApiBaseUrl;
    const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
    const cleanEndpoint = (API_ENDPOINTS.FLIGHTS.GET_TICKET_DATA || "/getTicketData").startsWith("/") ? API_ENDPOINTS.FLIGHTS.GET_TICKET_DATA || "/getTicketData" : `/${API_ENDPOINTS.FLIGHTS.GET_TICKET_DATA || "/getTicketData"}`;
    const url = `${cleanBase}${cleanEndpoint}`;
    return this.http.post(url, payload);
  }
  getMakePriceRequestResponse() {
    const current = this.makePriceRequestResponse();
    if (current)
      return current;
    if (typeof sessionStorage !== "undefined") {
      try {
        const stored = sessionStorage.getItem("LAST_MAKE_PRICE_REQUEST_RESPONSE");
        if (stored) {
          const parsed = JSON.parse(stored);
          this.makePriceRequestResponse.set(parsed);
          return parsed;
        }
      } catch (e) {
      }
    }
    return null;
  }
  /**
   * Builds a stable cache key for makePriceRequest on the flight details page.
   */
  buildMakePriceCacheKey(payload, flightId, returnFlightId, fareClass) {
    const src = payload?.onwardKeys?.source_type || "Tbo";
    const paxCount = payload?.passengerDetails?.length || 1;
    return [flightId || "", returnFlightId || "", src, paxCount, fareClass || ""].join("|");
  }
  /**
   * Stores a successful makePriceRequest response with a 5-minute expiration timestamp.
   */
  saveMakePriceCache(cacheKey, response, ttlMs = MAKE_PRICE_CACHE_TTL_MS) {
    const cachedAt = Date.now();
    const expiresAt = cachedAt + ttlMs;
    const entry = { cacheKey, response, cachedAt, expiresAt };
    this.makePriceCacheExpiresAt.set(expiresAt);
    if (typeof localStorage !== "undefined") {
      try {
        localStorage.setItem(MAKE_PRICE_CACHE_STORAGE_KEY, JSON.stringify(entry));
      } catch (e) {
      }
    }
    return expiresAt;
  }
  /**
   * Returns cached makePriceRequest response if present for the given key and not yet expired.
   */
  getValidMakePriceCache(cacheKey) {
    if (typeof localStorage === "undefined")
      return null;
    try {
      const raw = localStorage.getItem(MAKE_PRICE_CACHE_STORAGE_KEY);
      if (!raw)
        return null;
      const entry = JSON.parse(raw);
      if (!entry || entry.cacheKey !== cacheKey || !entry.response) {
        return null;
      }
      if (Date.now() >= entry.expiresAt) {
        this.clearMakePriceCache();
        return null;
      }
      this.makePriceRequestResponse.set(entry.response);
      this.makePriceCacheExpiresAt.set(entry.expiresAt);
      const officialKeys = this.extractMakePriceKeys(entry.response);
      if (officialKeys?.traceId) {
        this.setMakePriceKeys(officialKeys);
      }
      const ssr = entry.response?.onward?.FlightSSR_Response || entry.response?.FlightSSR_Response || entry.response?.data?.FlightSSR_Response;
      if (ssr?.SeatDynamic && Array.isArray(ssr.SeatDynamic) && ssr.SeatDynamic.length > 0) {
        this.seatMapResponse.set(ssr);
      }
      return entry;
    } catch (e) {
      return null;
    }
  }
  clearMakePriceCache() {
    this.makePriceCacheExpiresAt.set(null);
    if (typeof localStorage !== "undefined") {
      try {
        localStorage.removeItem(MAKE_PRICE_CACHE_STORAGE_KEY);
      } catch (e) {
      }
    }
  }
  getMakePriceCacheExpiresAt() {
    const current = this.makePriceCacheExpiresAt();
    if (current !== null) {
      if (Date.now() >= current) {
        this.clearMakePriceCache();
        return null;
      }
      return current;
    }
    if (typeof localStorage === "undefined")
      return null;
    try {
      const raw = localStorage.getItem(MAKE_PRICE_CACHE_STORAGE_KEY);
      if (!raw)
        return null;
      const entry = JSON.parse(raw);
      if (!entry?.expiresAt || Date.now() >= entry.expiresAt) {
        this.clearMakePriceCache();
        return null;
      }
      this.makePriceCacheExpiresAt.set(entry.expiresAt);
      return entry.expiresAt;
    } catch (e) {
      return null;
    }
  }
  /**
   * Robust extractor for traceId, onward key, and isLCC strictly returned from makePriceRequest response.
   * Handles UAPI UUID traceId, TBO FareQuote TraceId, FlightSSR TraceId, and all casing variations.
   */
  extractMakePriceKeys(resp) {
    if (!resp)
      return null;
    const rawData = resp?.data || resp;
    const onward = rawData?.onward || rawData?.data?.onward || rawData;
    const traceId = onward?.traceId || onward?.TraceId || onward?.FareQuote_Response?.TraceId || rawData?.FareQuote_Response?.TraceId || onward?.FlightSSR_Response?.TraceId || rawData?.FlightSSR_Response?.TraceId || onward?.priceRequestResponse?.TraceId || onward?.priceRequestResponse?.$?.TraceId || rawData?.traceId || rawData?.TraceId || resp?.traceId || resp?.TraceId || "";
    const key = onward?.key !== void 0 && onward?.key !== null ? onward.key : onward?.Key !== void 0 && onward?.Key !== null ? onward.Key : onward?.FareQuote_Response?.Results?.ResultIndex || rawData?.FareQuote_Response?.Results?.ResultIndex || rawData?.key || "";
    const isLcc = typeof onward?.isLCC === "boolean" ? onward.isLCC : typeof onward?.IsLCC === "boolean" ? onward.IsLCC : typeof onward?.FareQuote_Response?.Results?.IsLCC === "boolean" ? onward.FareQuote_Response.Results.IsLCC : typeof rawData?.isLCC === "boolean" ? rawData.isLCC : true;
    let passengerKeys = [];
    const optServices = onward?.priceRequestResponse?.AirPriceResult?.OptionalServices || onward?.AirPriceResult?.OptionalServices || rawData?.AirPriceResult?.OptionalServices;
    if (Array.isArray(optServices) && optServices.length > 0) {
      passengerKeys = optServices.map((p) => p?.Key || p?.BookingTravelerRef || p?.traveller?.[0]?.BookingTravelerRef).filter(Boolean);
    }
    if (passengerKeys.length === 0) {
      const pricingInfo = onward?.priceRequestResponse?.AirPriceResult?.AirPricingInfo || onward?.AirPriceResult?.AirPricingInfo || rawData?.AirPriceResult?.AirPricingInfo;
      const infoList = Array.isArray(pricingInfo) ? pricingInfo : pricingInfo ? [pricingInfo] : [];
      infoList.forEach((info) => {
        const pTypes = info?.["air:PassengerType"] || info?.PassengerType;
        const pList = Array.isArray(pTypes) ? pTypes : pTypes ? [pTypes] : [];
        pList.forEach((pt) => {
          const k = pt?.BookingTravelerRef || pt?.["$"]?.BookingTravelerRef || pt?.Key || pt?.["$"]?.Key;
          if (k && !passengerKeys.includes(k))
            passengerKeys.push(k);
        });
      });
    }
    if (traceId && String(traceId).trim().length > 0) {
      return {
        traceId: String(traceId).trim(),
        key: String(key ?? ""),
        isLCC: Boolean(isLcc),
        passengerKeys: passengerKeys.length > 0 ? passengerKeys : void 0
      };
    }
    return null;
  }
  getMakePriceKeys() {
    if (this.makePriceKeys()?.traceId) {
      return this.makePriceKeys();
    }
    const stored = this.storageService.getSessionItem("LAST_MAKE_PRICE_KEYS");
    if (stored?.traceId) {
      this.makePriceKeys.set(stored);
      return stored;
    }
    const resp = this.getMakePriceRequestResponse();
    if (resp) {
      const extracted = this.extractMakePriceKeys(resp);
      if (extracted?.traceId) {
        this.makePriceKeys.set(extracted);
        return extracted;
      }
    }
    return null;
  }
  setMakePriceKeys(keys) {
    this.makePriceKeys.set(keys);
    if (keys?.traceId) {
      this.storageService.setSessionItem("LAST_MAKE_PRICE_KEYS", keys);
    } else {
      this.storageService.removeSessionItem("LAST_MAKE_PRICE_KEYS");
    }
  }
  extractMakePriceReturnKeys(resp) {
    if (!resp)
      return null;
    const rawData = resp?.data || resp;
    const ret = rawData?.return || rawData?.data?.return || null;
    if (!ret)
      return null;
    return this.extractMakePriceKeys({ onward: ret });
  }
  getMakePriceReturnKeys() {
    if (this.makePriceReturnKeys()?.traceId) {
      return this.makePriceReturnKeys();
    }
    const stored = this.storageService.getSessionItem("LAST_MAKE_PRICE_RETURN_KEYS");
    if (stored?.traceId) {
      this.makePriceReturnKeys.set(stored);
      return stored;
    }
    const resp = this.getMakePriceRequestResponse();
    if (resp) {
      const extracted = this.extractMakePriceReturnKeys(resp);
      if (extracted?.traceId) {
        this.makePriceReturnKeys.set(extracted);
        return extracted;
      }
    }
    return null;
  }
  setMakePriceReturnKeys(keys) {
    this.makePriceReturnKeys.set(keys);
    if (keys?.traceId) {
      this.storageService.setSessionItem("LAST_MAKE_PRICE_RETURN_KEYS", keys);
    } else {
      this.storageService.removeSessionItem("LAST_MAKE_PRICE_RETURN_KEYS");
    }
  }
  getSsrSelections() {
    return this.selectedSsrSelections() || this.storageService.getSessionItem("CURRENT_SSR_SELECTIONS") || {};
  }
  /**
   * Sets and persists the selected flight in state and storage
   */
  setSelectedFlight(flight) {
    this.selectedFlight.set(flight);
    this.storageService.setSessionItem("CURRENT_SELECTED_FLIGHT", flight);
    this.storageService.setItem("CURRENT_SELECTED_FLIGHT", flight);
  }
  setSelectedReturnFlight(flight) {
    this.selectedReturnFlight.set(flight);
    if (flight) {
      this.storageService.setSessionItem("CURRENT_SELECTED_RETURN_FLIGHT", flight);
      this.storageService.setItem("CURRENT_SELECTED_RETURN_FLIGHT", flight);
    } else {
      this.storageService.removeSessionItem("CURRENT_SELECTED_RETURN_FLIGHT");
      this.storageService.removeItem("CURRENT_SELECTED_RETURN_FLIGHT");
    }
  }
  getSelectedReturnFlight() {
    if (this.selectedReturnFlight()) {
      return this.selectedReturnFlight();
    }
    const stored = this.storageService.getSessionItem("CURRENT_SELECTED_RETURN_FLIGHT") || this.storageService.getItem("CURRENT_SELECTED_RETURN_FLIGHT");
    if (stored) {
      this.selectedReturnFlight.set(stored);
      return stored;
    }
    return null;
  }
  /**
   * Retrieves the selected flight from signal state or persistent storage
   */
  getSelectedFlight() {
    if (this.selectedFlight()) {
      return this.selectedFlight();
    }
    const stored = this.storageService.getSessionItem("CURRENT_SELECTED_FLIGHT") || this.storageService.getItem("CURRENT_SELECTED_FLIGHT");
    if (stored) {
      this.selectedFlight.set(stored);
      return stored;
    }
    return null;
  }
  /**
   * Sets and persists the selected fare tier
   */
  setSelectedFareTier(tier) {
    this.selectedFareTier.set(tier);
    this.storageService.setSessionItem("CURRENT_SELECTED_TIER", tier);
    this.storageService.setItem("CURRENT_SELECTED_TIER", tier);
  }
  /**
   * Retrieves the selected fare tier
   */
  getSelectedFareTier() {
    if (this.selectedFareTier()) {
      return this.selectedFareTier();
    }
    const stored = this.storageService.getSessionItem("CURRENT_SELECTED_TIER") || this.storageService.getItem("CURRENT_SELECTED_TIER");
    if (stored) {
      this.selectedFareTier.set(stored);
      return stored;
    }
    return null;
  }
  /**
   * Searches the entire flight search cache for a flight with the given ID
   */
  findFlightInSearchCache(id) {
    const cleanId = id.replace(/^(ON|RET)-/, "");
    const cache = this.searchCache();
    for (const key of Object.keys(cache)) {
      const entry = cache[key]?.result;
      if (entry) {
        const found = entry.onward?.find((f) => f.id === id || f.unique_id === id || f.unique_id === cleanId || f.id.replace(/^(ON|RET)-/, "") === cleanId) || entry.returnFlights?.find((f) => f.id === id || f.unique_id === id || f.unique_id === cleanId || f.id.replace(/^(ON|RET)-/, "") === cleanId);
        if (found)
          return found;
      }
    }
    return null;
  }
  static \u0275fac = function FlightService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FlightService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FlightService, factory: _FlightService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FlightService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  POPULAR_AIRPORTS_FALLBACK,
  FlightService
};
//# debugId=2999b5d8-d7a7-51a3-8785-afd948e8b612
//# sourceMappingURL=chunk-NW6XRM4Z.js.map
