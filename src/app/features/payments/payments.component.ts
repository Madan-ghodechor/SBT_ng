import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { FlightService } from '../flights/services/flight.service';
import { environment } from '../../../environments/environment';
import {
  FareSummarySidebarComponent,
  FareFlightSummaryInfo,
  FareTravellerSummaryItem,
  FareAddonSegmentGroup
} from '../../shared/components/fare-summary-sidebar/fare-summary-sidebar.component';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, CurrencyFormatPipe, JsonPipe, FareSummarySidebarComponent],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.scss'
})
export class PaymentsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly flightService = inject(FlightService);

  // Payload collected from previous steps (Flight Details, Review Itinerary, Add-on Services, Seat Selection)
  readonly bookingPayload = signal<any | null>(null);
  readonly showPayloadJson = signal<boolean>(true);
  readonly showDevMode = signal<boolean>(false);
  readonly copiedToClipboard = signal<boolean>(false);

  readonly totalPayable = signal<number>(5050);
  readonly paymentBaseFare = signal<number>(0);
  readonly paymentTaxes = signal<number>(0);
  readonly selectedPaymentMode = signal<'UPI' | 'CARD' | 'NET_BANKING'>('UPI');
  readonly selectedBank = signal<string>('HDFC Bank');

  // API Call & Modal Management for makeFinalPriceRequest
  readonly isModalOpen = signal<boolean>(false);
  readonly baseUrl = signal<string>(environment.flightApiBaseUrl);
  readonly targetEndpoint = '/makeFinalPriceRequest';

  readonly isApiCalling = signal<boolean>(false);
  readonly paymentError = signal<string | null>(null);
  readonly apiCallStatus = signal<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  readonly apiResponse = signal<any | null>(null);
  readonly apiResponseStatus = signal<number | null>(null);
  readonly apiResponseMessage = signal<string | null>(null);
  readonly apiResponseTime = signal<string | null>(null);
  readonly copiedResponse = signal<boolean>(false);

  // API Call & State Management for /getTicketData
  readonly ticketTargetEndpoint = '/getTicketData';
  readonly isTicketApiCalling = signal<boolean>(false);
  readonly ticketApiCallStatus = signal<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  readonly ticketPayload = signal<{ traceId: string } | null>(null);
  readonly ticketResponse = signal<any | null>(null);
  readonly ticketResponseStatus = signal<number | null>(null);
  readonly ticketResponseMessage = signal<string | null>(null);
  readonly ticketResponseTime = signal<string | null>(null);
  readonly copiedTicketResponse = signal<boolean>(false);
  readonly copiedTicketPayload = signal<boolean>(false);
  readonly traceIdInput = signal<string>('d4bcecce-98f1-4f1a-b288-b479167e493f');
  readonly showTicketJson = signal<boolean>(true);

  readonly fullTargetUrl = computed(() => {
    const base = this.baseUrl().endsWith('/') ? this.baseUrl().slice(0, -1) : this.baseUrl();
    return `${base}${this.targetEndpoint}`;
  });

  readonly paymentBadgeText = computed(() => {
    const p = this.bookingPayload();
    const count = p?.passengerDetails?.length || p?.passengers?.length || 1;
    return `${count} Traveller${count > 1 ? 's' : ''}`;
  });

  readonly paymentFlightInfo = computed<FareFlightSummaryInfo | null>(() => {
    const payload = this.bookingPayload();
    if (!payload) return null;

    const onwardOrigin = payload.onwardKeys?.origin || payload.flightSummary?.origin;
    const onwardDest = payload.onwardKeys?.destination || payload.flightSummary?.destination;
    const retOrigin = payload.returnKeys?.origin;
    const retDest = payload.returnKeys?.destination;

    const routeSubtitle = onwardOrigin && onwardDest
      ? (retOrigin && retDest
          ? `🛫 ${onwardOrigin} → ${onwardDest}  •  🛬 ${retOrigin} → ${retDest}`
          : `${onwardOrigin} → ${onwardDest}`)
      : undefined;

    if (payload.source_type === 'Uapi' || payload.onwardKeys?.source_type === 'Uapi') {
      const title = payload.returnKeys
        ? `${payload.flightSummary?.airlineName || 'Round-Trip'} (${payload.flightSummary?.flightNumber || 'UAPI'})`
        : `${payload.flightSummary?.airlineName || 'Airline'} (${payload.flightSummary?.flightNumber || 'UAPI'})`;
      return { title, subtitle: routeSubtitle };
    }

    const firstSeat = payload.onwardKeys?.Passengers?.[0]?.SeatDynamic?.[0];
    if (firstSeat) {
      return {
        title: `${firstSeat.AirlineCode} ${firstSeat.FlightNumber}`,
        subtitle: routeSubtitle || `${firstSeat.Origin} → ${firstSeat.Destination}`
      };
    }

    const title = `${payload.flightSummary?.airlineCode || payload.onwardKeys?.airlineCode || 'Flight'} ${payload.flightSummary?.flightNumber || payload.onwardKeys?.flightNumber || ''}`.trim();
    return { title, subtitle: routeSubtitle };
  });

  readonly paymentTravellersSummary = computed<FareTravellerSummaryItem[]>(() => {
    const payload = this.bookingPayload();
    if (!payload) return [];

    if (payload.passengerDetails) {
      return payload.passengerDetails.map((p: any, idx: number) => {
        const tboSeat = payload.onwardKeys?.Passengers?.[idx]?.SeatDynamic?.[0]?.Code;
        const uapiSeat =
          payload.onwardKeys?.Seats_services?.[idx]?.SeatCode ||
          payload.onwardKeys?.Seats_services?.[idx]?.Code ||
          payload.Seats_services?.[idx]?.SeatCode ||
          payload.Seats_services?.[idx]?.Code;
        return {
          name: `${p.Prefix || ''} ${p.First || ''} ${p.Last || ''}`.trim(),
          seatCode: uapiSeat || tboSeat || null
        };
      });
    }

    if (payload.passengers) {
      return payload.passengers.map((p: any) => ({
        name: `${p.title || ''} ${p.firstName || ''} ${p.lastName || ''}`.trim(),
        seatCode: p.seatNumber || null
      }));
    }

    return [];
  });

  readonly paymentAddonSegments = computed<FareAddonSegmentGroup[]>(() => {
    const payload = this.bookingPayload();
    const ssr: any = this.flightService.getSsrSelections() || payload?.ssrSelections || {};
    if (!payload && !ssr) return [];

    const segMap = new Map<string, FareAddonSegmentGroup>();
    const defaultOnwardSector = payload?.flightSummary?.origin && payload?.flightSummary?.destination
      ? `${payload.flightSummary.origin} → ${payload.flightSummary.destination}`
      : (payload?.onwardKeys?.origin && payload?.onwardKeys?.destination
        ? `${payload.onwardKeys.origin} → ${payload.onwardKeys.destination}`
        : 'Onward Sector');
    const defaultReturnSector = payload?.returnKeys?.origin && payload?.returnKeys?.destination
      ? `${payload.returnKeys.origin} → ${payload.returnKeys.destination}`
      : 'Return Sector';

    const pushItem = (
      sector: string,
      category: 'Baggage' | 'Meal' | 'Seat' | 'Service',
      label: string,
      price: number
    ) => {
      if (!segMap.has(sector)) {
        segMap.set(sector, { sector, items: [], subtotal: 0 });
      }
      const group = segMap.get(sector)!;
      group.items.push({ category, label, price });
      group.subtotal += price;
    };

    const hasReturnTrip = Boolean(payload?.returnKeys);
    const legPrefix = (leg: 'Onward' | 'Return', sector: string): string =>
      hasReturnTrip ? `${leg} · ${sector}` : sector;

    const resolveSector = (item: any, fallbackSector = defaultOnwardSector, leg: 'Onward' | 'Return' = 'Onward'): string =>
      legPrefix(leg, item?.Origin && item?.Destination ? `${item.Origin} → ${item.Destination}` : fallbackSector);

    const getPaxName = (idx: number, paxObj?: any): string =>
      paxObj?.FirstName ||
      payload?.passengerDetails?.[idx]?.First ||
      payload?.passengers?.[idx]?.firstName ||
      `Pax ${idx + 1}`;

    const extractPrice = (item: any): number => {
      if (!item) return 0;
      if (typeof item.Price === 'number' && !isNaN(item.Price)) return item.Price;
      const raw = String(item.TotalPrice || item.ApproximateTotalPrice || item.BasePrice || item.Amount || item.Price || '0')
        .replace(/,/g, '')
        .trim();
      const m = raw.match(/([0-9]+(?:\.[0-9]+)?)/);
      return m ? (parseFloat(m[1]) || 0) : 0;
    };

    let hasTboOnwardBaggage = false;
    let hasTboOnwardMeal = false;
    let hasTboOnwardSeat = false;
    let hasTboReturnBaggage = false;
    let hasTboReturnMeal = false;
    let hasTboReturnSeat = false;

    // 1. TBO Onward Passengers (Baggage, MealDynamic, SeatDynamic)
    const onwardPax: any[] = payload?.onwardKeys?.Passengers || [];
    onwardPax.forEach((pax: any, idx: number) => {
      const paxName = getPaxName(idx, pax);
      (pax.Baggage || []).forEach((b: any) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        hasTboOnwardBaggage = true;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${paxName} · ${desc}`, Number(b.Price || 0));
      });
      (pax.MealDynamic || []).forEach((m: any) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        hasTboOnwardMeal = true;
        const desc = m.AirlineDescription || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveSector(m, defaultOnwardSector), 'Meal', `${paxName} · ${desc}`, Number(m.Price || 0));
      });
      (pax.SeatDynamic || []).forEach((s: any) => {
        if (!s || !s.Code || String(s.Code).toUpperCase().includes('NOSEAT')) return;
        hasTboOnwardSeat = true;
        pushItem(resolveSector(s, defaultOnwardSector), 'Seat', `${paxName} · Seat ${s.Code}`, Number(s.Price || 0));
      });
    });

    // 2. TBO Return Passengers (Baggage, MealDynamic, SeatDynamic)
    const returnPax: any[] = payload?.returnKeys?.Passengers || [];
    returnPax.forEach((pax: any, idx: number) => {
      const paxName = getPaxName(idx, pax);
      (pax.Baggage || []).forEach((b: any) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        hasTboReturnBaggage = true;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultReturnSector, 'Return'), 'Baggage', `${paxName} · ${desc}`, Number(b.Price || 0));
      });
      (pax.MealDynamic || []).forEach((m: any) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        hasTboReturnMeal = true;
        const desc = m.AirlineDescription || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveSector(m, defaultReturnSector, 'Return'), 'Meal', `${paxName} · ${desc}`, Number(m.Price || 0));
      });
      (pax.SeatDynamic || []).forEach((s: any) => {
        if (!s || !s.Code || String(s.Code).toUpperCase().includes('NOSEAT')) return;
        hasTboReturnSeat = true;
        pushItem(resolveSector(s, defaultReturnSector, 'Return'), 'Seat', `${paxName} · Seat ${s.Code}`, Number(s.Price || 0));
      });
    });

    // 3. SSR Selections fallback (covers UAPI Optional_services & persisted Onward/Return Baggage/Meals)
    if (!hasTboOnwardBaggage) {
      if (ssr?.baggages) {
        Object.entries(ssr.baggages).forEach(([idx, b]: [string, any]) => {
          if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
          const desc = b.Weight ? `${b.Weight} Kg` : (b.Description || b.Code || 'Excess Baggage');
          pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${getPaxName(Number(idx))} · ${desc}`, extractPrice(b));
        });
      } else if (ssr?.baggage && !String(ssr.baggage.Code || '').toUpperCase().includes('NOBAG')) {
        const b = ssr.baggage;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${getPaxName(0)} · ${desc}`, extractPrice(b));
      }
    }

    if (!hasTboReturnBaggage && ssr?.returnBaggages) {
      Object.entries(ssr.returnBaggages).forEach(([idx, b]: [string, any]) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultReturnSector, 'Return'), 'Baggage', `${getPaxName(Number(idx))} · ${desc}`, extractPrice(b));
      });
    }

    if (!hasTboOnwardMeal) {
      if (ssr?.meals) {
        Object.entries(ssr.meals).forEach(([key, m]: [string, any]) => {
          if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
          const paxIdx = key.includes('_') ? Number(key.split('_')[1]) : Number(key);
          const desc = m.AirlineDescription || m.Description || m.Code || 'In-flight Meal';
          pushItem(resolveSector(m, defaultOnwardSector), 'Meal', `${getPaxName(paxIdx)} · ${desc}`, extractPrice(m));
        });
      } else if (ssr?.meal && !String(ssr.meal.Code || '').toUpperCase().includes('NOMEAL')) {
        const m = ssr.meal;
        const desc = m.AirlineDescription || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveSector(m, defaultOnwardSector), 'Meal', `${getPaxName(0)} · ${desc}`, extractPrice(m));
      }
    }

    if (!hasTboReturnMeal && ssr?.returnMeals) {
      Object.entries(ssr.returnMeals).forEach(([key, m]: [string, any]) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        const paxIdx = key.includes('_') ? Number(key.split('_')[1]) : Number(key);
        const desc = m.AirlineDescription || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveSector(m, defaultReturnSector, 'Return'), 'Meal', `${getPaxName(paxIdx)} · ${desc}`, extractPrice(m));
      });
    }

    if (Array.isArray(ssr?.specialServices)) {
      ssr.specialServices.forEach((srv: any) => {
        pushItem(resolveSector(srv, defaultOnwardSector), 'Service', srv.Text || srv.Code || 'Special Service', extractPrice(srv));
      });
    }

    // 4. UAPI / State Seats (Onward + Return)
    if (!hasTboOnwardSeat) {
      const onwardSeats: any[] = payload?.onwardKeys?.Seats_services || payload?.Seats_services || [];
      if (onwardSeats.length > 0) {
        onwardSeats.forEach((s: any, idx: number) => {
          const code = s?.SeatCode || s?.seatCode || s?.Code;
          if (!code || String(code).toUpperCase().includes('NOSEAT')) return;
          pushItem(resolveSector(s, defaultOnwardSector), 'Seat', `${getPaxName(idx)} · Seat ${code}`, extractPrice(s));
        });
      } else if (history.state?.assignedSeats) {
        Object.entries(history.state.assignedSeats).forEach(([key, s]: [string, any]) => {
          const code = s?.SeatCode || s?.seatCode || s?.Code;
          if (!code || String(code).toUpperCase().includes('NOSEAT')) return;
          const paxIdx = key.includes('_') ? Number(key.split('_')[1]) : Number(key);
          pushItem(resolveSector(s, defaultOnwardSector), 'Seat', `${getPaxName(paxIdx)} · Seat ${code}`, extractPrice(s));
        });
      }
    }

    if (!hasTboReturnSeat) {
      const returnSeats: any[] = payload?.returnKeys?.Seats_services || [];
      if (returnSeats.length > 0) {
        returnSeats.forEach((s: any, idx: number) => {
          const code = s?.SeatCode || s?.seatCode || s?.Code;
          if (!code || String(code).toUpperCase().includes('NOSEAT')) return;
          pushItem(resolveSector(s, defaultReturnSector, 'Return'), 'Seat', `${getPaxName(idx)} · Seat ${code}`, extractPrice(s));
        });
      } else if (history.state?.assignedReturnSeats) {
        Object.entries(history.state.assignedReturnSeats).forEach(([key, s]: [string, any]) => {
          const code = s?.SeatCode || s?.seatCode || s?.Code;
          if (!code || String(code).toUpperCase().includes('NOSEAT')) return;
          const paxIdx = key.includes('_') ? Number(key.split('_')[1]) : Number(key);
          pushItem(resolveSector(s, defaultReturnSector, 'Return'), 'Seat', `${getPaxName(paxIdx)} · Seat ${code}`, extractPrice(s));
        });
      }
    }

    return Array.from(segMap.values());
  });

  readonly fullTicketTargetUrl = computed(() => {
    const base = this.baseUrl().endsWith('/') ? this.baseUrl().slice(0, -1) : this.baseUrl();
    return `${base}${this.ticketTargetEndpoint}`;
  });

  readonly bookingPayloadJson = computed(() => {
    const payload = this.bookingPayload();
    if (!payload) return null;
    return JSON.stringify(payload, null, 2);
  });

  readonly apiResponseJson = computed(() => {
    const resp = this.apiResponse();
    if (!resp) return null;
    return JSON.stringify(resp, null, 2);
  });

  readonly ticketPayloadJson = computed(() => {
    const payload = this.ticketPayload();
    if (!payload) return null;
    return JSON.stringify(payload, null, 2);
  });

  readonly ticketResponseJson = computed(() => {
    const resp = this.ticketResponse();
    if (!resp) return null;
    return JSON.stringify(resp, null, 2);
  });

  readonly ticketSummary = computed(() => {
    const resp = this.ticketResponse();
    if (!resp) return null;
    const raw = resp?.data || resp;
    const onward = raw?.onward || raw;
    const tboTicket = raw?.TicketResponse || onward?.TicketResponse || raw?.Response || onward?.Response;
    const pnr = raw?.pnr || raw?.PNR || tboTicket?.PNR || tboTicket?.BookingId || raw?.bookingId || raw?.BookingReferenceNumber || 'CONFIRMED';
    const status = raw?.status || raw?.Status || tboTicket?.TicketStatus || 'TICKETED';
    const traceId = raw?.traceId || raw?.TraceId || this.ticketPayload()?.traceId || '';
    const ticketNo = raw?.ticketNumber || raw?.TicketNumber || tboTicket?.TicketNumber || '';
    return { pnr, status, traceId, ticketNo, raw };
  });

  readonly upiForm: FormGroup = this.fb.group({
    upiId: ['', [Validators.required, Validators.pattern(/^[\w.-]+@[\w.-]+$/)]]
  });

  readonly cardForm: FormGroup = this.fb.group({
    cardNumber: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
    cardHolder: ['', Validators.required],
    expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)]],
    cvv: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(4)]]
  });

  ngOnInit(): void {
    // 1. Retrieve booking payload from route navigation state or session storage
    const statePayload = history.state?.bookingPayload;
    if (statePayload) {
      this.bookingPayload.set(statePayload);
    } else if (typeof sessionStorage !== 'undefined') {
      try {
        const stored = sessionStorage.getItem('LAST_COLLECTED_BOOKING_PAYLOAD');
        if (stored) {
          this.bookingPayload.set(JSON.parse(stored));
        }
      } catch (e) {
        console.warn('Failed to parse cached booking payload from sessionStorage', e);
      }
    }

    // 2. Set total payable & fare breakdown from state / storage / payload
    const navPricing = history.state?.pricing;
    let storedPricing: any = null;
    if (typeof sessionStorage !== 'undefined') {
      try {
        const retRaw = sessionStorage.getItem('SEAT_MAP_RETURN_STATE');
        if (retRaw) {
          storedPricing = JSON.parse(retRaw)?.pricing || null;
        }
      } catch {
        // ignore
      }
    }
    const effectivePricing = navPricing || storedPricing || this.bookingPayload()?.pricingBreakdown || null;
    const addonTotal = this.paymentAddonSegments().reduce((s, seg) => s + seg.subtotal, 0);

    const qAmount = this.route.snapshot.queryParamMap.get('amount');
    if (qAmount && !isNaN(Number(qAmount))) {
      this.totalPayable.set(Number(qAmount));
    } else if (effectivePricing?.grandTotal) {
      this.totalPayable.set(Number(effectivePricing.grandTotal));
    } else if (this.bookingPayload()) {
      const payload = this.bookingPayload();
      const onwardPax = payload.onwardKeys?.Passengers || [];
      const returnPax = payload.returnKeys?.Passengers || [];
      let total = addonTotal;
      onwardPax.forEach((p: any) => {
        total += (p.Fare?.BaseFare || 0) + (p.Fare?.Tax || 0);
      });
      returnPax.forEach((p: any) => {
        total += (p.Fare?.BaseFare || 0) + (p.Fare?.Tax || 0);
      });
      if (total > 0) {
        this.totalPayable.set(total);
      }
    }

    if (effectivePricing && (effectivePricing.baseFare || effectivePricing.taxes)) {
      this.paymentBaseFare.set(Number(effectivePricing.baseFare || 0));
      this.paymentTaxes.set(Number(effectivePricing.taxes || 0));
    } else if (this.bookingPayload()) {
      const payload = this.bookingPayload();
      const onwardPax = payload.onwardKeys?.Passengers || [];
      const returnPax = payload.returnKeys?.Passengers || [];
      let bFare = 0;
      let tFare = 0;
      [...onwardPax, ...returnPax].forEach((p: any) => {
        bFare += Number(p.Fare?.BaseFare || 0);
        tFare += Number(p.Fare?.Tax || 0);
      });
      if (bFare === 0 && tFare === 0 && this.totalPayable() > addonTotal) {
        const fareOnly = Math.max(0, this.totalPayable() - addonTotal);
        bFare = Math.round(fareOnly * 0.78);
        tFare = Math.max(0, fareOnly - bFare);
      }
      this.paymentBaseFare.set(bFare);
      this.paymentTaxes.set(tFare);
    }

    // 3. Print the collected flight booking payload to browser console
    if (this.bookingPayload()) {
      const initialTraceId = this.bookingPayload()?.traceId
        || this.bookingPayload()?.onwardKeys?.TraceId
        || this.bookingPayload()?.onwardKeys?.traceId
        || this.flightService.getMakePriceKeys()?.traceId;
      if (initialTraceId) {
        this.traceIdInput.set(initialTraceId);
      }

      const isUapi = String(this.bookingPayload()?.source_type || this.bookingPayload()?.onwardKeys?.source_type || '').toUpperCase().includes('UAPI');
      console.log('========================================================================');
      console.log(isUapi
        ? '💳 [UAPI BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:'
        : '💳 [TBO BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:');
      console.log(this.bookingPayload());
      console.log('JSON STRING:');
      console.log(this.bookingPayloadJson());
      console.log('========================================================================');
    }
  }

  selectMode(mode: 'UPI' | 'CARD' | 'NET_BANKING'): void {
    this.selectedPaymentMode.set(mode);
  }

  selectBank(bank: string): void {
    this.selectedBank.set(bank);
  }

  toggleDevMode(): void {
    this.showDevMode.update((v) => !v);
  }

  togglePayloadJson(): void {
    this.showPayloadJson.update(v => !v);
  }

  copyPayloadToClipboard(): void {
    const jsonStr = this.bookingPayloadJson();
    if (!jsonStr) return;

    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedToClipboard.set(true);
        setTimeout(() => this.copiedToClipboard.set(false), 2500);
      }).catch(err => {
        console.error('Failed to copy json', err);
      });
    }
  }

  // --- Modal & API Call Handlers ---
  openBookingModal(): void {
    this.isModalOpen.set(true);
  }

  closeBookingModal(): void {
    this.isModalOpen.set(false);
  }

  rejectModal(): void {
    this.isModalOpen.set(false);
    this.apiResponseMessage.set('Booking API request was rejected/cancelled by user.');
    console.log('🛑 [makeFinalPriceRequest]: Action rejected by user in modal dialog.');
  }

  setBaseUrl(newUrl: string): void {
    this.baseUrl.set(newUrl);
  }

  confirmAndDispatchBooking(): void {
    this.isModalOpen.set(false);
    this.dispatchBookingRequest(false);
  }

  private dispatchBookingRequest(navigateOnSuccess: boolean): void {
    const payload = this.bookingPayload();

    if (!payload) {
      const msg = 'Cannot dispatch request: Booking payload is empty or not found.';
      this.apiCallStatus.set('ERROR');
      this.apiResponseMessage.set(msg);
      this.paymentError.set(msg);
      return;
    }

    if (this.isApiCalling()) {
      return;
    }

    this.paymentError.set(null);
    this.isApiCalling.set(true);
    this.apiCallStatus.set('LOADING');
    this.apiResponse.set(null);
    this.apiResponseMessage.set(null);
    this.apiResponseStatus.set(null);

    const targetUrl = this.fullTargetUrl();
    console.log('========================================================================');
    console.log(`🚀 [API DISPATCH] CALLING ${targetUrl}`);
    console.log('REQUEST PAYLOAD:', payload);
    console.log('========================================================================');

    this.flightService.makeFinalPriceRequest(payload, this.baseUrl()).subscribe({
      next: (response: any) => {
        this.isApiCalling.set(false);
        this.apiResponse.set(response);
        this.apiResponseTime.set(new Date().toLocaleTimeString());

        if (this.isApiFailureResponse(response)) {
          const errMsg = this.extractApiErrorMessage(response);
          this.apiCallStatus.set('ERROR');
          this.apiResponseStatus.set(
            typeof response?.statusCode === 'number' ? response.statusCode : 400
          );
          this.apiResponseMessage.set(errMsg);
          this.paymentError.set(errMsg);
          console.error('❌ [makeFinalPriceRequest API FAILURE RESPONSE]:', response);
          return;
        }

        this.apiCallStatus.set('SUCCESS');
        this.apiResponseStatus.set(response?.statusCode || (typeof response?.status === 'number' ? response.status : 200));
        this.apiResponseMessage.set(response?.message || 'Flight booking / price request processed successfully.');

        console.log('========================================================================');
        console.log('🎉 [makeFinalPriceRequest SUCCESS RESPONSE]:', response);
        console.log('========================================================================');

        const extractedTraceId = this.extractTraceId(response)
          || payload?.traceId
          || payload?.onwardKeys?.TraceId
          || payload?.onwardKeys?.traceId
          || payload?.onwardKeys?.ResultIndex
          || this.flightService.getMakePriceKeys()?.traceId
          || this.traceIdInput()
          || '';

        if (extractedTraceId) {
          this.traceIdInput.set(extractedTraceId);
        }

        if (navigateOnSuccess) {
          if (!extractedTraceId) {
            const errMsg = 'Booking succeeded but traceId was not returned by the server.';
            this.apiCallStatus.set('ERROR');
            this.apiResponseMessage.set(errMsg);
            this.paymentError.set(errMsg);
            return;
          }
          this.goToBookingFinal(extractedTraceId);
          return;
        }

        if (extractedTraceId) {
          console.log(`✈️ [makeFinalPriceRequest] Auto-calling /getTicketData at end of final price request with traceId: ${extractedTraceId}`);
          this.fetchTicketData(extractedTraceId);
        } else {
          console.warn('⚠️ [makeFinalPriceRequest] Completed successfully but traceId could not be found to call /getTicketData.');
        }
      },
      error: (error: any) => {
        this.isApiCalling.set(false);
        this.apiCallStatus.set('ERROR');
        this.apiResponseStatus.set(error?.status || 500);

        const errorData = error?.error || {
          status: error?.status || 500,
          statusText: error?.statusText || 'Network/Server Error',
          message: error?.message || 'Failed to call makeFinalPriceRequest API.'
        };

        const errMsg = errorData?.message || errorData?.error || error?.message || 'Error occurred during makeFinalPriceRequest call.';
        this.apiResponse.set(errorData);
        this.apiResponseMessage.set(errMsg);
        this.paymentError.set(errMsg);
        this.apiResponseTime.set(new Date().toLocaleTimeString());

        console.error('========================================================================');
        console.error('❌ [makeFinalPriceRequest ERROR RESPONSE]:', error);
        console.error('========================================================================');
      }
    });
  }

  // --- Ticket Data (/getTicketData) Handlers ---

  private isApiFailureResponse(response: any): boolean {
    if (!response) return true;
    if (response.status === false || response.success === false || response.isFailed === true) return true;
    if (typeof response.statusCode === 'number' && response.statusCode >= 400) return true;
    if (response.error || (response.Error?.ErrorCode && Number(response.Error.ErrorCode) !== 0)) return true;
    const raw = response.data || response;
    if (raw?.Response?.Error?.ErrorCode && Number(raw.Response.Error.ErrorCode) !== 0) return true;
    if (raw?.BookResult?.Error?.ErrorCode && Number(raw.BookResult.Error.ErrorCode) !== 0) return true;
    if (raw && typeof raw === 'object' && 'onward' in raw && (raw.onward === null || raw.onward === undefined)) {
      return true;
    }
    return false;
  }

  private extractApiErrorMessage(response: any): string {
    const raw = response?.data || response;
    return (
      response?.message ||
      response?.error?.message ||
      (typeof response?.error === 'string' ? response.error : '') ||
      response?.Error?.ErrorMessage ||
      raw?.Response?.Error?.ErrorMessage ||
      raw?.BookResult?.Error?.ErrorMessage ||
      'Flight booking API request failed. Please try again.'
    );
  }

  private extractTraceId(resp: any): string {
    if (!resp) return '';
    const raw = resp?.data || resp;
    return raw?.traceId
      || raw?.TraceId
      || raw?.onward?.traceId
      || raw?.onward?.TraceId
      || raw?.FlightSSR_Response?.TraceId
      || raw?.FareQuote_Response?.TraceId
      || raw?.TicketResponse?.TraceId
      || raw?.BookResult?.TraceId
      || raw?.BookingDetails?.TraceId
      || raw?.Response?.TraceId
      || '';
  }

  fetchTicketData(traceIdToUse?: string): void {
    let traceId = traceIdToUse
      || this.traceIdInput().trim()
      || this.ticketPayload()?.traceId
      || this.extractTraceId(this.apiResponse())
      || this.bookingPayload()?.traceId
      || this.bookingPayload()?.onwardKeys?.TraceId
      || this.bookingPayload()?.onwardKeys?.traceId
      || this.bookingPayload()?.onwardKeys?.ResultIndex
      || this.flightService.getMakePriceKeys()?.traceId
      || 'd4bcecce-98f1-4f1a-b288-b479167e493f';

    if (!traceId) {
      this.ticketApiCallStatus.set('ERROR');
      this.ticketResponseMessage.set('Cannot fetch ticket data: traceId is empty or not found.');
      return;
    }

    const payload = { traceId: String(traceId).trim() };
    this.ticketPayload.set(payload);
    this.traceIdInput.set(payload.traceId);
    this.isTicketApiCalling.set(true);
    this.ticketApiCallStatus.set('LOADING');
    this.ticketResponse.set(null);
    this.ticketResponseMessage.set(null);
    this.ticketResponseStatus.set(null);

    const targetUrl = this.fullTicketTargetUrl();
    console.log('========================================================================');
    console.log(`🎫 [API DISPATCH] CALLING ${targetUrl} (/getTicketData)`);
    console.log('TICKET REQUEST PAYLOAD:', payload);
    console.log('========================================================================');

    this.flightService.getTicketData(payload, this.baseUrl()).subscribe({
      next: (response: any) => {
        this.isTicketApiCalling.set(false);
        this.ticketApiCallStatus.set('SUCCESS');
        this.ticketResponse.set(response);
        this.ticketResponseStatus.set(response?.status || response?.statusCode || 200);
        this.ticketResponseMessage.set(response?.message || 'Ticket data retrieved successfully.');
        this.ticketResponseTime.set(new Date().toLocaleTimeString());

        console.log('========================================================================');
        console.log('🎉 [getTicketData SUCCESS RESPONSE]:', response);
        console.log('========================================================================');
      },
      error: (error: any) => {
        this.isTicketApiCalling.set(false);
        this.ticketApiCallStatus.set('ERROR');
        this.ticketResponseStatus.set(error?.status || 500);

        const errorData = error?.error || {
          status: error?.status || 500,
          statusText: error?.statusText || 'Network/Server Error',
          message: error?.message || 'Failed to call getTicketData API.'
        };

        this.ticketResponse.set(errorData);
        this.ticketResponseMessage.set(
          errorData?.message || errorData?.error || error?.message || 'Error occurred during getTicketData call.'
        );
        this.ticketResponseTime.set(new Date().toLocaleTimeString());

        console.error('========================================================================');
        console.error('❌ [getTicketData ERROR RESPONSE]:', error);
        console.error('========================================================================');
      }
    });
  }

  setTraceIdInput(val: string): void {
    this.traceIdInput.set(val);
  }

  toggleTicketJson(): void {
    this.showTicketJson.update(v => !v);
  }

  copyTicketResponseToClipboard(): void {
    const jsonStr = this.ticketResponseJson();
    if (!jsonStr) return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedTicketResponse.set(true);
        setTimeout(() => this.copiedTicketResponse.set(false), 2500);
      }).catch(err => {
        console.error('Failed to copy ticket response', err);
      });
    }
  }

  copyTicketPayloadToClipboard(): void {
    const jsonStr = this.ticketPayloadJson();
    if (!jsonStr) return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedTicketPayload.set(true);
        setTimeout(() => this.copiedTicketPayload.set(false), 2500);
      }).catch(err => {
        console.error('Failed to copy ticket payload', err);
      });
    }
  }

  clearTicketResponse(): void {
    this.ticketApiCallStatus.set('IDLE');
    this.ticketResponse.set(null);
    this.ticketResponseStatus.set(null);
    this.ticketResponseMessage.set(null);
  }

  copyResponseToClipboard(): void {
    const jsonStr = this.apiResponseJson();
    if (!jsonStr) return;

    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedResponse.set(true);
        setTimeout(() => this.copiedResponse.set(false), 2500);
      }).catch(err => {
        console.error('Failed to copy response', err);
      });
    }
  }

  clearApiResponse(): void {
    this.apiCallStatus.set('IDLE');
    this.apiResponse.set(null);
    this.apiResponseStatus.set(null);
    this.apiResponseMessage.set(null);
  }

  goBackToSeatSelection(): void {
    const flightId =
      this.bookingPayload()?.flightSummary?.flightId ||
      this.flightService.getSelectedFlight()?.id ||
      'FL-101';
    this.router.navigate(['/flights/passenger-details', flightId], {
      queryParams: { step: 'seats' },
      state: {
        openSeatMap: true,
        returnFlight: this.flightService.getSelectedReturnFlight() || null
      }
    });
  }

  goToBookingFinal(traceIdToUse?: string): void {
    const traceId = traceIdToUse
      || this.ticketPayload()?.traceId
      || this.extractTraceId(this.apiResponse())
      || this.bookingPayload()?.traceId
      || this.bookingPayload()?.onwardKeys?.TraceId
      || this.bookingPayload()?.onwardKeys?.traceId
      || this.bookingPayload()?.onwardKeys?.ResultIndex
      || this.flightService.getMakePriceKeys()?.traceId
      || this.traceIdInput()
      || '2319479a-77f6-4daf-a5eb-dd51f5c9b198';

    const isRoundTrip = Boolean(this.bookingPayload()?.returnKeys);
    const returnTraceId =
      this.apiResponse()?.return?.traceId
      || this.apiResponse()?.return?.TraceId
      || this.apiResponse()?.data?.return?.traceId
      || this.apiResponse()?.data?.return?.TraceId
      || this.bookingPayload()?.returnKeys?.TraceId
      || this.bookingPayload()?.returnKeys?.traceId
      || this.bookingPayload()?.returnKeys?.ResultIndex
      || this.flightService.getMakePriceReturnKeys()?.traceId
      || '';

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('CURRENT_TICKET_TRACE_ID', traceId);
      if (isRoundTrip && returnTraceId) {
        sessionStorage.setItem('CURRENT_RETURN_TICKET_TRACE_ID', returnTraceId);
      }
    }

    const targetRoute = isRoundTrip ? '/flights/round-trip-booking-final' : '/flights/booking-final';

    this.router.navigate([targetRoute], {
      queryParams: {
        traceId,
        ...(isRoundTrip && returnTraceId ? { returnTraceId } : {})
      },
      state: {
        traceId,
        ...(isRoundTrip && returnTraceId ? { returnTraceId } : {}),
        bookingPayload: this.bookingPayload(),
        finalPriceResponse: this.apiResponse(),
        ticketResponse: this.ticketResponse()
      }
    });
  }

  processPayment(): void {
    console.log('✅ Payment confirmed, calling booking API with payload:', this.bookingPayload());
    this.dispatchBookingRequest(true);
  }
}
