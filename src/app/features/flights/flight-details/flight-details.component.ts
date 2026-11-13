import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FlightService, POPULAR_AIRPORTS_FALLBACK } from '../services/flight.service';
import {
  FlightOffer,
  FlightSsrPayload,
  SsrSeatItem,
  SsrBaggageOption,
  SsrMealOption,
  SsrSpecialService,
  MiniFareRuleItem
} from '../models/flight.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

export interface ProcessedSeatRow {
  rowNo: string;
  isExitRow: boolean;
  leftSeats: SsrSeatItem[];
  rightSeats: SsrSeatItem[];
}

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    JsonPipe,
    CurrencyFormatPipe,
    LoadingSpinnerComponent
  ],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.scss'
})
export class FlightDetailsComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);

  readonly flightId = signal<string>('');
  readonly flight = signal<FlightOffer | null>(null);
  readonly selectedTier = signal<any | null>(null);
  readonly returnFlight = signal<FlightOffer | null>(null);
  readonly isLoading = signal<boolean>(false);

  // Seat, Meal & Baggage (SSR) payload carried from results page
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);
  readonly showSsrPayloadJson = signal<boolean>(false);

  // makePriceRequest API State
  readonly isPriceRequestLoading = this.flightService.isMakePriceRequestLoading;
  readonly priceRequestResponse = this.flightService.makePriceRequestResponse;
  readonly showPriceResponseJson = signal<boolean>(false);

  // Fare verification failure / Session Expired Modal
  readonly showFareFailedModal = signal<boolean>(false);
  readonly fareFailedErrorMessage = signal<string>('');
  readonly redirectCountdown = signal<number>(8);
  private redirectTimer: any = null;

  // MakeMyTrip Add-ons Navigation Tab (Review Baggage, Meals & Policies in Step 2; Seat selection is in Step 4)
  readonly activeTab = signal<'baggage' | 'meals' | 'services' | 'rules'>('baggage');

  // SSR Booking Selections
  readonly selectedSeat = signal<SsrSeatItem | null>(null);
  readonly selectedBaggage = signal<SsrBaggageOption | null>(null);
  readonly selectedMeal = signal<SsrMealOption | null>(null);
  readonly selectedSpecialServices = signal<SsrSpecialService[]>([]);

  // Promo Code State
  readonly couponInput = signal<string>('');
  readonly appliedCoupon = signal<string | null>(null);
  readonly couponDiscount = signal<number>(0);
  readonly couponMessage = signal<string | null>(null);

  // Tax breakdown toggle in fare summary
  readonly showTaxBreakup = signal<boolean>(false);

  // Computed API Extraction
  readonly onwardData = computed(() => {
    const res = this.priceRequestResponse();
    return res?.onward || res?.data?.onward || null;
  });

  readonly fareQuote = computed(() => {
    return this.onwardData()?.FareQuote_Response || null;
  });

  readonly fareRule = computed(() => {
    return this.onwardData()?.FareRule_Response || null;
  });

  readonly flightSsr = computed(() => {
    return this.onwardData()?.FlightSSR_Response || null;
  });

  readonly confirmedSegment = computed(() => {
    return this.fareQuote()?.Results?.Segments?.[0]?.[0] || null;
  });

  readonly confirmedFare = computed(() => {
    return this.fareQuote()?.Results?.Fare || null;
  });

  // Real Included Ticket Baggage directly from API / Flight Data
  readonly includedBaggage = computed(() => {
    const f = this.flight();
    const seg = this.confirmedSegment();
    const checkIn = (seg?.Baggage || f?.baggageAllowance?.checkIn || '').trim();
    const cabin = (seg?.CabinBaggage || f?.baggageAllowance?.cabin || '').trim();
    return {
      checkIn: checkIn ? checkIn : 'Not available at the moment',
      cabin: cabin ? cabin : 'Not available at the moment'
    };
  });

  // Excess Baggage Options strictly from live API response (FlightSSR_Response.Baggage)
  readonly baggageOptions = computed<SsrBaggageOption[]>(() => {
    const rawBaggage = this.flightSsr()?.Baggage;
    if (!rawBaggage) return [];

    // API can return [[{...}, {...}]] or [{...}, {...}]
    const list: any[] = Array.isArray(rawBaggage[0]) ? rawBaggage[0] : (Array.isArray(rawBaggage) ? rawBaggage : []);

    return list
      .filter((b: any) => b && typeof b === 'object' && (b.Code || b.Weight !== undefined))
      .map((b: any) => ({
        AirlineCode: b.AirlineCode || this.flight()?.segments[0]?.airlineCode || '',
        FlightNumber: b.FlightNumber || this.flight()?.segments[0]?.flightNumber || '',
        WayType: b.WayType,
        Code: b.Code || `BAG-${b.Weight || 0}`,
        Description: b.Description,
        Weight: Number(b.Weight) || 0,
        Currency: b.Currency || 'INR',
        Price: Number(b.Price) || 0,
        Origin: b.Origin || '',
        Destination: b.Destination || '',
        Text: b.Text || (b.Weight > 0 ? `+${b.Weight} Kg Baggage` : 'No Baggage')
      }));
  });

  // In-flight Meal Options directly from FlightSSR_Response (MealDynamic or Meal)
  readonly mealOptions = computed<SsrMealOption[]>(() => {
    const ssr = this.flightSsr();
    if (!ssr) return [];
    const rawMeals = ssr.MealDynamic?.[0] || ssr.Meal?.[0] || ssr.MealDynamic || ssr.Meal;
    if (!Array.isArray(rawMeals)) return [];

    const parsed: SsrMealOption[] = [];
    rawMeals.forEach((item: any) => {
      const m = item?.Meal || item;
      if (m && m.Code && m.Code !== 'NoMeal') {
        const desc = String(m.AirlineDescription || m.Code).toUpperCase();
        const isVeg = desc.includes('VEG') || desc.includes('JAIN') || desc.includes('VEGAN') ||
          ['AVML', 'VJML', 'VGML', 'VLML', 'VOML', 'HNML', 'DBML', 'GFML', 'KSML', 'LCML', 'LFML', 'LSML'].includes(m.Code);

        parsed.push({
          AirlineCode: m.AirlineCode || this.flight()?.segments[0]?.airlineCode || '',
          FlightNumber: m.FlightNumber || this.flight()?.segments[0]?.flightNumber || '',
          WayType: m.WayType,
          Code: m.Code,
          Description: m.Description,
          AirlineDescription: m.AirlineDescription || m.Code,
          Quantity: m.Quantity,
          Price: Number(m.Price) || 0,
          Currency: m.Currency || 'INR',
          Origin: m.Origin,
          Destination: m.Destination,
          isVeg
        });
      }
    });
    return parsed;
  });

  // Special Services directly from FlightSSR_Response.SpecialServices
  readonly specialServiceOptions = computed<SsrSpecialService[]>(() => {
    const rawServices = this.flightSsr()?.SpecialServices?.[0]?.SegmentSpecialService?.[0]?.SSRService;
    return Array.isArray(rawServices) ? rawServices : [];
  });

  // Mini Fare Rules directly from FareQuote_Response or FareRule_Response
  readonly miniFareRules = computed<MiniFareRuleItem[]>(() => {
    const rawMini = this.fareQuote()?.Results?.MiniFareRules?.[0];
    if (Array.isArray(rawMini) && rawMini.length > 0) {
      return rawMini;
    }
    const rulesFromFareRule = this.fareRule()?.FareRules?.[0]?.MiniFareRules?.Rules;
    if (Array.isArray(rulesFromFareRule) && rulesFromFareRule.length > 0) {
      return rulesFromFareRule.map((r: any) => ({
        JourneyPoints: `${this.flight()?.segments[0]?.departureAirport?.code}-${this.flight()?.segments[0]?.arrivalAirport?.code}`,
        Type: r.Type === 0 ? 'Cancellation' : 'Reissue',
        From: r.FromDuration || '3',
        To: r.ToDuration || '',
        Unit: 'HOURS',
        Details: `INR ${r.PaxPenalties?.[0]?.AirlineFee || 0}`
      }));
    }
    return [];
  });

  // Raw HTML fare rule detail from FareRule_Response (table format with sector penalties)
  readonly fareRuleDetailHtml = computed<string>(() => {
    const rules = this.fareRule()?.FareRules;
    if (Array.isArray(rules) && rules.length > 0) {
      return rules.map((r: any) => r.FareRuleDetail).filter(Boolean).join('<br/><hr/><br/>');
    }
    return '';
  });

  readonly cancellationRules = computed(() => {
    return this.miniFareRules().filter(r => (r.Type || '').toLowerCase().includes('cancel'));
  });

  readonly reissueRules = computed(() => {
    return this.miniFareRules().filter(r => (r.Type || '').toLowerCase().includes('reissue') || (r.Type || '').toLowerCase().includes('change'));
  });

  // Tax Breakup directly from FareQuote_Response.Results.Fare.TaxBreakup
  readonly taxBreakup = computed(() => {
    return this.confirmedFare()?.TaxBreakup || [];
  });

  // Dynamic Pricing Calculation
  readonly baseFare = computed(() => {
    const flPrice = this.flight()?.price;
    if (flPrice?.basePrice) {
      return flPrice.basePrice + (this.returnFlight()?.price?.basePrice || 0);
    }
    if (this.confirmedFare()?.BaseFare) {
      return Number(this.confirmedFare().BaseFare);
    }
    return 4191;
  });

  readonly taxes = computed(() => {
    const flPrice = this.flight()?.price;
    if (flPrice?.taxes) {
      return flPrice.taxes + (this.returnFlight()?.price?.taxes || 0);
    }
    if (this.confirmedFare()?.Tax) {
      return Number(this.confirmedFare().Tax);
    }
    return 1048;
  });

  readonly baggagePrice = computed(() => this.selectedBaggage()?.Price || 0);
  readonly mealPrice = computed(() => this.selectedMeal()?.Price || 0);
  readonly servicesPrice = computed(() => {
    return this.selectedSpecialServices().reduce((sum, s) => sum + (s.Price || 0), 0);
  });

  readonly totalAddons = computed(() => {
    return this.baggagePrice() + this.mealPrice() + this.servicesPrice();
  });

  readonly grandTotal = computed(() => {
    const gross = this.baseFare() + this.taxes() + this.totalAddons();
    return Math.max(0, gross - this.couponDiscount());
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'FL-101';
    this.flightId.set(id);

    // 1. Retrieve and persist Seat, Meal & Baggage (SSR) payload
    let activePayload: FlightSsrPayload | null = (history.state?.ssrPayload as FlightSsrPayload) || null;
    if (activePayload) {
      this.ssrPayload.set(activePayload);
      this.flightService.setSsrPayload(activePayload);
    } else {
      activePayload = this.flightService.getSsrPayload();
      if (activePayload) {
        this.ssrPayload.set(activePayload);
      }
    }

    const returnId = this.route.snapshot.queryParamMap.get('returnFlightId');
    if (returnId) {
      const retCached = this.flightService.returnSearchResults().find(f => f.id === returnId)
        || this.flightService.selectedReturnFlight();
      if (retCached) {
        this.returnFlight.set(retCached);
      }
    }

    this.loadDetails(id);

    // 2. Call makePriceRequest API on details page with the generated payload
    const payloadToRun = this.ssrPayload() || activePayload;
    if (payloadToRun) {
      this.executeMakePriceRequest(payloadToRun);
    }
  }

  executeMakePriceRequest(payload: FlightSsrPayload): void {
    if (!payload?.onwardKeys?.key) {
      return;
    }

    this.flightService.makePriceRequest(payload).subscribe({
      next: (response) => {
        // Detect if API returned failure or onward is null (e.g. {"data": {"onward": null}})
        const isFailed =
          !response ||
          response.isFailed === true ||
          response.status === false ||
          (response.data && 'onward' in response.data && (response.data.onward === null || response.data.onward === undefined)) ||
          (response && 'onward' in response && (response.onward === null || (response.onward === undefined && !response.FareQuote_Response)));

        if (isFailed) {
          const rawMsg = response?.message;
          const msg = (!rawMsg || rawMsg.toLowerCase().includes('data fetched') || rawMsg.toLowerCase().includes('success'))
            ? 'Session expired. Search again.'
            : rawMsg;
          this.triggerFareFailedModal(msg);
          return;
        }

        const onward = response?.onward || response?.data?.onward || response;
        const fq = onward?.FareQuote_Response || response?.FareQuote_Response;
        const segList = fq?.Results?.Segments?.[0];
        const firstSeg = Array.isArray(segList) ? segList[0] : null;
        const lastSeg = Array.isArray(segList) && segList.length > 0 ? segList[segList.length - 1] : firstSeg;
        const currentFlight = this.flight();

        if (currentFlight && firstSeg) {
          const responseOrigin = firstSeg?.Origin?.Airport?.AirportCode;
          const responseDest = lastSeg?.Destination?.Airport?.AirportCode;
          const currentOrigin = currentFlight?.segments[0]?.departureAirport?.code;
          const currentDest = currentFlight?.segments[currentFlight.segments.length - 1]?.arrivalAirport?.code;

          const isMatchingRoute = !responseOrigin || !currentOrigin ||
            (responseOrigin.toUpperCase() === currentOrigin.toUpperCase() &&
             responseDest?.toUpperCase() === currentDest?.toUpperCase());

          if (isMatchingRoute) {
            if (firstSeg.Airline?.AirlineName) currentFlight.segments[0].airlineName = firstSeg.Airline.AirlineName;
            if (firstSeg.Airline?.FlightNumber) {
              const code = firstSeg.Airline.AirlineCode || '';
              currentFlight.segments[0].flightNumber = `${code} ${firstSeg.Airline.FlightNumber}`.trim();
            }
            if (firstSeg.Craft) currentFlight.segments[0].aircraft = `Airbus A${firstSeg.Craft}`;
            if (firstSeg.Baggage) currentFlight.baggageAllowance.checkIn = firstSeg.Baggage;
            if (firstSeg.CabinBaggage) currentFlight.baggageAllowance.cabin = firstSeg.CabinBaggage;
            this.flight.set({ ...currentFlight });
          }
        }
      },
      error: () => {
        this.triggerFareFailedModal('Session expired. Search again.');
      }
    });
  }

  triggerFareFailedModal(message?: string): void {
    const fallbackMsg = 'Session expired. Search again.';
    const finalMsg = message && !message.toLowerCase().includes('data fetched') && !message.toLowerCase().includes('success')
      ? message
      : fallbackMsg;
    this.fareFailedErrorMessage.set(finalMsg);
    this.showFareFailedModal.set(true);
    this.redirectCountdown.set(8);

    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
    }

    this.redirectTimer = setInterval(() => {
      const remaining = this.redirectCountdown() - 1;
      if (remaining <= 0) {
        clearInterval(this.redirectTimer);
        this.redirectTimer = null;
        this.returnToSearch();
      } else {
        this.redirectCountdown.set(remaining);
      }
    }, 1000);
  }

  returnToSearch(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);

    const qParams = this.route.snapshot.queryParamMap;
    const origin = qParams.get('origin') || this.flight()?.segments[0]?.departureAirport?.code || 'DEL';
    const dest = qParams.get('dest') || this.flight()?.segments[this.flight()!.segments.length - 1]?.arrivalAirport?.code || 'BOM';
    const depDate = qParams.get('depDate') || '2026-11-10';

    this.router.navigate(['/flights/results'], {
      queryParams: {
        origin,
        dest,
        depDate,
        trip: qParams.get('trip') || 'ONE_WAY',
        adults: qParams.get('adults') || 1,
        cabin: qParams.get('cabin') || 'ECONOMY',
        fare: qParams.get('fare') || 'REGULAR'
      }
    });
  }

  goToNewSearch(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(['/flights/search']);
  }

  ngOnDestroy(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
  }

  // Excess Baggage Handlers
  selectBaggage(baggage: SsrBaggageOption): void {
    if (this.selectedBaggage()?.Code === baggage.Code) {
      this.selectedBaggage.set(null);
    } else {
      this.selectedBaggage.set(baggage);
    }
  }

  // Meal Selection Handlers
  selectMeal(meal: SsrMealOption): void {
    if (this.selectedMeal()?.Code === meal.Code) {
      this.selectedMeal.set(null);
    } else {
      this.selectedMeal.set(meal);
    }
  }

  // Special Service Handlers
  toggleSpecialService(service: SsrSpecialService): void {
    const current = this.selectedSpecialServices();
    const idx = current.findIndex(s => s.Code === service.Code);
    if (idx >= 0) {
      this.selectedSpecialServices.set(current.filter(s => s.Code !== service.Code));
    } else {
      this.selectedSpecialServices.set([...current, service]);
    }
  }

  isServiceSelected(code: string): boolean {
    return this.selectedSpecialServices().some(s => s.Code === code);
  }

  // Promo Code Handlers
  applyCoupon(codeToApply?: string): void {
    const code = (codeToApply || this.couponInput()).trim().toUpperCase();
    if (!code) return;

    if (code === 'MMTFLY' || code === 'FLIGHT400' || code === 'MMTSBT') {
      this.appliedCoupon.set(code);
      this.couponDiscount.set(350);
      this.couponMessage.set(`Awesome! Promo code ${code} applied. You saved ₹350!`);
    } else {
      this.appliedCoupon.set(null);
      this.couponDiscount.set(0);
      this.couponMessage.set('Invalid promo code. Try MMTFLY for ₹350 off!');
    }
  }

  removeCoupon(): void {
    this.appliedCoupon.set(null);
    this.couponDiscount.set(0);
    this.couponMessage.set(null);
    this.couponInput.set('');
  }

  toggleTaxBreakup(): void {
    this.showTaxBreakup.update(v => !v);
  }

  toggleSsrJson(): void {
    this.showSsrPayloadJson.update((v) => !v);
  }

  togglePriceResponseJson(): void {
    this.showPriceResponseJson.update((v) => !v);
  }

  proceedToPassengerDetails(): void {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }

    const payload = this.ssrPayload() || this.flightService.getSsrPayload();
    const selections = {
      seat: null,
      baggage: this.selectedBaggage(),
      meal: this.selectedMeal(),
      specialServices: this.selectedSpecialServices()
    };
    this.flightService.setSsrSelections(selections);

    this.router.navigate(['/flights/passenger-details', this.flightId()], {
      state: {
        ssrPayload: payload,
        flight: this.flight(),
        returnFlight: this.returnFlight(),
        selections,
        pricing: {
          baseFare: this.baseFare(),
          taxes: this.taxes(),
          addonsTotal: this.totalAddons(),
          discount: this.couponDiscount(),
          grandTotal: this.grandTotal()
        }
      }
    });
  }

  backToResults(): void {
    this.returnToSearch();
  }

  onPrevStep(): void {
    this.backToResults();
  }

  onNextStep(): void {
    this.proceedToPassengerDetails();
  }

  private loadDetails(id: string): void {
    const qParams = this.route.snapshot.queryParamMap;
    const qFareClass = qParams.get('fareClass');
    const qPrice = Number(qParams.get('price'));
    const qSource = qParams.get('source');
    const qTraceId = qParams.get('traceId');
    const qOrigin = qParams.get('origin') || 'DEL';
    const qDest = qParams.get('dest') || 'BOM';
    const qFlightNo = qParams.get('flightNumber');
    const qAirlineCode = qParams.get('airlineCode');
    const qAirlineName = qParams.get('airlineName');
    const qDepTime = qParams.get('depTime');
    const qArrTime = qParams.get('arrTime');
    const qDuration = Number(qParams.get('duration'));

    // 1. Check history.state?.selectedTier or stored tier
    const stateTier = history.state?.selectedTier || this.flightService.getSelectedFareTier();
    if (stateTier) {
      this.selectedTier.set(stateTier);
    }

    // 2. Check history.state?.flight
    let flightToLoad: FlightOffer | null = (history.state?.flight as FlightOffer) || null;

    // 3. Check flightService.selectedFlight()
    if (!flightToLoad) {
      flightToLoad = this.flightService.selectedFlight();
    }

    // 4. Check flightService.getSelectedFlight() (persisted in session/local storage)
    if (!flightToLoad) {
      flightToLoad = this.flightService.getSelectedFlight();
    }

    // 5. Check flightService.searchResults() by id or unique_id
    if (!flightToLoad) {
      const cleanId = id.replace(/^(ON|RET)-/, '');
      flightToLoad = this.flightService.searchResults().find(f => 
        f.id === id || f.unique_id === id || f.unique_id === cleanId || f.id.replace(/^(ON|RET)-/, '') === cleanId
      ) || null;
    }

    // 6. Check cached searches in searchCache
    if (!flightToLoad) {
      flightToLoad = this.flightService.findFlightInSearchCache(id);
    }

    if (flightToLoad) {
      const cloned: FlightOffer = JSON.parse(JSON.stringify(flightToLoad));
      if (qFareClass) cloned.fareClass = qFareClass;
      if (qPrice && qPrice > 0) {
        cloned.price.total = qPrice;
        cloned.price.basePrice = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(qPrice * 0.8);
        cloned.price.taxes = stateTier?.taxes ? Number(stateTier.taxes) : (qPrice - cloned.price.basePrice);
      }
      if (qSource) cloned.source_type = qSource;
      if (qTraceId) {
        cloned.tracePrice = qTraceId;
        cloned.traceSearch = qTraceId;
      }
      this.flight.set(cloned);
      this.flightService.setSelectedFlight(cloned);
      this.isLoading.set(false);

      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(cloned, stateTier || undefined, undefined, this.returnFlight() || undefined);
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
      }
      return;
    }

    // 7. Fallback constructed specifically from the URL query parameters
    const originAirport = POPULAR_AIRPORTS_FALLBACK.find(a => a.code === qOrigin) || { code: qOrigin, city: qOrigin === 'DEL' ? 'Delhi' : qOrigin, airport: `${qOrigin} Airport`, country: 'India' };
    const destAirport = POPULAR_AIRPORTS_FALLBACK.find(a => a.code === qDest) || { code: qDest, city: qDest === 'BOM' ? 'Mumbai' : qDest, airport: `${qDest} Airport`, country: 'India' };
    const total = qPrice || 5239;
    const base = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(total * 0.8);
    const taxes = stateTier?.taxes ? Number(stateTier.taxes) : (total - base);

    const fallbackFlight: FlightOffer = {
      id,
      unique_id: id.replace(/^(ON|RET)-/, ''),
      segments: [{
        flightNumber: qFlightNo || '6E 204',
        airlineCode: qAirlineCode || '6E',
        airlineName: qAirlineName || 'IndiGo',
        departureAirport: {
          code: originAirport.code,
          name: originAirport.airport,
          city: originAirport.city,
          country: originAirport.country,
          terminal: '1D'
        },
        arrivalAirport: {
          code: destAirport.code,
          name: destAirport.airport,
          city: destAirport.city,
          country: destAirport.country,
          terminal: '2'
        },
        departureTime: qDepTime || '07:15',
        arrivalTime: qArrTime || '09:30',
        durationMinutes: qDuration || 135,
        aircraft: 'Airbus A320'
      }],
      totalDurationMinutes: qDuration || 135,
      stops: 0,
      cabinClass: (qParams.get('cabin') as any) || 'ECONOMY',
      fareClass: qFareClass || 'Corporate Value',
      price: { basePrice: base, taxes, total, currency: 'INR' },
      availableSeats: 9,
      refundable: true,
      baggageAllowance: { cabin: '', checkIn: '' },
      source_type: qSource || 'TBO',
      tracePrice: qTraceId || '',
      traceSearch: qTraceId || ''
    };

    this.flight.set(fallbackFlight);
    this.flightService.setSelectedFlight(fallbackFlight);
    if (!this.ssrPayload()) {
      const payload = this.flightService.createSsrPayload(fallbackFlight, stateTier || undefined);
      this.ssrPayload.set(payload);
      this.flightService.setSsrPayload(payload);
    }
    this.isLoading.set(false);
  }

  formatRuleTimeframe(rule: MiniFareRuleItem): string {
    const unit = (rule.Unit || 'HOURS').toLowerCase();
    if (rule.From && rule.To) {
      return `${rule.From} to ${rule.To} ${unit} before departure`;
    }
    if (rule.From && !rule.To) {
      return `More than ${rule.From} ${unit} before departure`;
    }
    return 'Before departure';
  }
}
