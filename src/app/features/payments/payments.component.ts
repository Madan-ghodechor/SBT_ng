import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { FlightService } from '../flights/services/flight.service';
import { environment } from '../../../environments/environment';
import { EnvironmentService } from '../../core/services/environment.service';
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
  private readonly environmentService = inject(EnvironmentService);
  readonly showTestButtons = this.environmentService.showTestButtons;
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

    const getPaxName = (idx: number, paxObj?: any): string => {
      const tboFull = [paxObj?.Title, paxObj?.FirstName, paxObj?.LastName].filter(Boolean).join(' ').trim();
      if (tboFull) return tboFull;
      const d = payload?.passengerDetails?.[idx];
      const detailFull = [d?.Prefix, d?.First, d?.Last].filter(Boolean).join(' ').trim();
      if (detailFull) return detailFull;
      const p = payload?.passengers?.[idx];
      const formFull = [p?.title, p?.firstName, p?.lastName].filter(Boolean).join(' ').trim();
      return formFull || `Passenger ${idx + 1}`;
    };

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
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${paxName} · ${desc}`, Number(b.Price || 0));
      });
      (pax.MealDynamic || []).forEach((m: any) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        hasTboOnwardMeal = true;
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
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
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultReturnSector, 'Return'), 'Baggage', `${paxName} · ${desc}`, Number(b.Price || 0));
      });
      (pax.MealDynamic || []).forEach((m: any) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        hasTboReturnMeal = true;
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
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
          const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
          pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${getPaxName(Number(idx))} · ${desc}`, extractPrice(b));
        });
      } else if (ssr?.baggage && !String(ssr.baggage.Code || '').toUpperCase().includes('NOBAG')) {
        const b = ssr.baggage;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultOnwardSector), 'Baggage', `${getPaxName(0)} · ${desc}`, extractPrice(b));
      }
    }

    if (!hasTboReturnBaggage && ssr?.returnBaggages) {
      Object.entries(ssr.returnBaggages).forEach(([idx, b]: [string, any]) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(resolveSector(b, defaultReturnSector, 'Return'), 'Baggage', `${getPaxName(Number(idx))} · ${desc}`, extractPrice(b));
      });
    }

    const isUapiMealItem = (m: any): boolean =>
      Boolean(m?.Key || m?.DisplayText || m?.ProviderDefinedType);
    const resolveMealPaxIdx = (key: string, m: any): number => {
      if (!key.includes('_')) return Number(key) || 0;
      const parts = key.split('_');
      return Number(isUapiMealItem(m) ? parts[0] : parts[1]) || 0;
    };
    const resolveMealSegIdx = (key: string, m: any): number => {
      if (!key.includes('_')) return 0;
      const parts = key.split('_');
      return Number(isUapiMealItem(m) ? parts[1] : parts[0]) || 0;
    };
    const onwardSegs: any[] = this.flightService.getSelectedFlight()?.segments || payload?.onwardKeys?.flight?.segments || payload?.onwardKeys?.segments || [];
    const returnSegs: any[] = this.flightService.getSelectedReturnFlight()?.segments || payload?.returnKeys?.flight?.segments || payload?.returnKeys?.segments || [];
    const resolveMealSector = (segs: any[], segIdx: number, item: any, fallbackSector: string, leg: 'Onward' | 'Return'): string => {
      if (item?.Origin && item?.Destination) {
        return legPrefix(leg, `${item.Origin} → ${item.Destination}`);
      }
      const seg = segs?.[segIdx];
      const o = seg?.departureAirport?.code || seg?.Origin?.Airport?.AirportCode;
      const d = seg?.arrivalAirport?.code || seg?.Destination?.Airport?.AirportCode;
      if (o && d) {
        return legPrefix(leg, `${o} → ${d}`);
      }
      return legPrefix(leg, fallbackSector);
    };

    if (!hasTboOnwardMeal) {
      if (ssr?.meals) {
        Object.entries(ssr.meals).forEach(([key, m]: [string, any]) => {
          if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
          const paxIdx = resolveMealPaxIdx(key, m);
          const segIdx = resolveMealSegIdx(key, m);
          const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
          pushItem(resolveMealSector(onwardSegs, segIdx, m, defaultOnwardSector, 'Onward'), 'Meal', `${getPaxName(paxIdx)} · ${desc}`, extractPrice(m));
        });
      } else if (ssr?.meal && !String(ssr.meal.Code || '').toUpperCase().includes('NOMEAL')) {
        const m = ssr.meal;
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveSector(m, defaultOnwardSector), 'Meal', `${getPaxName(0)} · ${desc}`, extractPrice(m));
      }
    }

    if (!hasTboReturnMeal && ssr?.returnMeals) {
      Object.entries(ssr.returnMeals).forEach(([key, m]: [string, any]) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        const paxIdx = resolveMealPaxIdx(key, m);
        const segIdx = resolveMealSegIdx(key, m);
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
        pushItem(resolveMealSector(returnSegs, segIdx, m, defaultReturnSector, 'Return'), 'Meal', `${getPaxName(paxIdx)} · ${desc}`, extractPrice(m));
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
    console.log(`🚀 [API DISPATCH] CALLING ${targetUrl} (bookApi=${(environment as any).bookApi !== false})`);
    console.log('REQUEST PAYLOAD:', payload);
    console.log('========================================================================');

    if ((environment as any).bookApi === false) {
      const dummyTicket = this.buildDummyTicketResponseFromPayload(payload);
      const dummyOnwardTraceId = dummyTicket.traceId;

      if (typeof sessionStorage !== 'undefined') {
        try {
          sessionStorage.setItem('DUMMY_BOOKING_TICKET_RESPONSE', JSON.stringify(dummyTicket));
        } catch {
          // ignore storage errors
        }
      }

      setTimeout(() => {
        this.isApiCalling.set(false);
        this.apiResponse.set(dummyTicket);
        this.ticketResponse.set(dummyTicket);
        this.apiResponseTime.set(new Date().toLocaleTimeString());
        this.apiCallStatus.set('SUCCESS');
        this.apiResponseStatus.set(200);
        this.apiResponseMessage.set(dummyTicket.message);
        this.traceIdInput.set(dummyOnwardTraceId);

        if (navigateOnSuccess) {
          this.goToBookingFinal(dummyOnwardTraceId);
          return;
        }
        this.ticketApiCallStatus.set('SUCCESS');
        this.ticketResponseStatus.set(200);
        this.ticketResponseMessage.set('Dummy ticket data generated from booking payload.');
        this.ticketResponseTime.set(new Date().toLocaleTimeString());
      }, 450);
      return;
    }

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

  private buildDummyTicketResponseFromPayload(payload: any): any {
    const onwardFlight = this.flightService.getSelectedFlight();
    const returnFlight = this.flightService.getSelectedReturnFlight();
    const ssr: any = this.flightService.getSsrSelections() || payload?.ssrSelections || {};
    const gst = this.flightService.getGstDetails();

    const onwardTraceId =
      payload?.traceId ||
      payload?.onwardKeys?.TraceId ||
      payload?.onwardKeys?.traceId ||
      this.flightService.getMakePriceKeys()?.traceId ||
      this.traceIdInput() ||
      `DEV-${Date.now()}`;
    const returnTraceId =
      payload?.returnKeys?.TraceId ||
      payload?.returnKeys?.traceId ||
      this.flightService.getMakePriceReturnKeys()?.traceId ||
      `${onwardTraceId}-RET`;

    const toNumPrice = (item: any): number => {
      if (!item) return 0;
      if (typeof item.Price === 'number' && !isNaN(item.Price)) return item.Price;
      const raw = String(item.TotalPrice || item.ApproximateTotalPrice || item.BasePrice || item.Amount || item.Price || '0')
        .replace(/,/g, '')
        .trim();
      const m = raw.match(/([0-9]+(?:\.[0-9]+)?)/);
      return m ? (parseFloat(m[1]) || 0) : 0;
    };

    const toIsoDateTime = (timeOrIso: any, dateFallback?: string): string => {
      const str = String(timeOrIso || '').trim();
      if (str && (str.includes('T') || /^\d{4}-\d{2}-\d{2}/.test(str)) && !isNaN(Date.parse(str))) {
        return str;
      }
      const baseDate = (dateFallback && /^\d{4}-\d{2}-\d{2}/.test(dateFallback))
        ? dateFallback.split('T')[0]
        : new Date().toISOString().split('T')[0];
      const hmMatch = str.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      if (hmMatch) {
        const hh = hmMatch[1].padStart(2, '0');
        const mm = hmMatch[2];
        const ss = (hmMatch[3] || '00').padStart(2, '0');
        return `${baseDate}T${hh}:${mm}:${ss}`;
      }
      return `${baseDate}T09:00:00`;
    };

    let storedSeatState: any = null;
    if (typeof sessionStorage !== 'undefined') {
      try {
        const rawSeat = sessionStorage.getItem('SEAT_MAP_RETURN_STATE');
        if (rawSeat) storedSeatState = JSON.parse(rawSeat);
      } catch {
        // ignore
      }
    }

    const buildLegTicket = (leg: 'onward' | 'return', flightObj: any, keysObj: any, pnrCode: string, bookingIdPrefix: string) => {
      const segs = flightObj?.segments || [];
      const paxSource: any[] = keysObj?.Passengers || payload?.passengerDetails || [];
      const isUapiLeg = String(keysObj?.source_type || payload?.source_type || '').toUpperCase().includes('UAPI');

      const bagMap = leg === 'return' ? ssr?.returnBaggages : ssr?.baggages;
      const mealMap = leg === 'return' ? ssr?.returnMeals : ssr?.meals;
      const seatMapState = leg === 'return'
        ? (history.state?.assignedReturnSeats || storedSeatState?.assignedReturnSeats)
        : (history.state?.assignedSeats || storedSeatState?.assignedSeats);

      let totalBag = 0;
      let totalMeal = 0;
      let totalSeat = 0;

      const passengers = paxSource.map((p: any, idx: number) => {
        const rawPax = payload?.passengerDetails?.[idx] || {};
        const title = p?.Title || p?.Prefix || rawPax?.Prefix || 'Mr';
        const firstName = p?.FirstName || p?.First || rawPax?.First || `Traveller ${idx + 1}`;
        const lastName = p?.LastName || p?.Last || rawPax?.Last || '';
        const genderStr = String(p?.Gender ?? rawPax?.Gender ?? '1').toUpperCase();
        const genderNum = genderStr === '2' || genderStr === 'F' || genderStr === 'FEMALE' ? 2 : 1;
        const pCode = String(p?.Code || rawPax?.Code || '').toUpperCase();
        const paxType = p?.PaxType ?? (pCode === 'CHD' || pCode === 'CNN' ? 2 : (pCode === 'INF' ? 3 : 1));

        let baggages: any[] = Array.isArray(p?.Baggage) ? p.Baggage : [];
        if (baggages.length === 0 && bagMap?.[idx]) {
          const b = bagMap[idx];
          if (b && !String(b.Code || '').toUpperCase().includes('NOBAG')) {
            baggages = [{ ...b, Price: toNumPrice(b) }];
          }
        }

        let meals: any[] = Array.isArray(p?.MealDynamic) ? p.MealDynamic : [];
        if (meals.length === 0 && mealMap) {
          Object.entries(mealMap).forEach(([k, m]: [string, any]) => {
            if ((k === String(idx) || k.endsWith(`_${idx}`)) && m && !String(m.Code || '').toUpperCase().includes('NOMEAL')) {
              meals.push({ ...m, Price: toNumPrice(m) });
            }
          });
        }

        let seats: any[] = Array.isArray(p?.SeatDynamic) ? p.SeatDynamic : [];
        if (seats.length === 0 && Array.isArray(keysObj?.Seats_services) && keysObj.Seats_services[idx]) {
          const s = keysObj.Seats_services[idx];
          seats = [{ ...s, Code: s.SeatCode || s.seatCode || s.Code, Price: toNumPrice(s) }];
        } else if (seats.length === 0 && seatMapState) {
          Object.entries(seatMapState).forEach(([k, s]: [string, any]) => {
            if ((k === String(idx) || k.endsWith(`_${idx}`)) && s && !String(s.Code || '').toUpperCase().includes('NOSEAT')) {
              seats.push({ ...s, Code: s.SeatCode || s.seatCode || s.Code, Price: toNumPrice(s) });
            }
          });
        }

        baggages.forEach((b) => (totalBag += toNumPrice(b)));
        meals.forEach((m) => (totalMeal += toNumPrice(m)));
        seats.forEach((s) => (totalSeat += toNumPrice(s)));

        const optionalServices = [
          ...seats.map((s) => ({
            ...s,
            Type: 'PreReservedSeatAssignment',
            TotalPrice: toNumPrice(s),
            ServiceData: { Data: s.SeatCode || s.seatCode || s.Code }
          })),
          ...baggages.map((b) => ({
            ...b,
            Type: 'Baggage',
            TotalPrice: toNumPrice(b),
            Value: b.Weight ? `${b.Weight} kg` : (b.Description || b.Code)
          })),
          ...meals.map((m) => ({
            ...m,
            Type: 'MealOrBeverage',
            TotalPrice: toNumPrice(m),
            Value: m.AirlineDescription || m.Description || m.Code
          }))
        ];

        return {
          PaxId: idx + 1,
          Title: title,
          FirstName: firstName,
          LastName: lastName,
          PaxType: paxType,
          Gender: genderNum,
          ContactNo: p?.ContactNo || rawPax?.Number || '',
          Email: p?.Email || rawPax?.EmailID || '',
          Ticket: {
            TicketNumber: `${pnrCode}-${idx + 1}`,
            Status: 'OK'
          },
          SeatDynamic: seats,
          Baggage: baggages,
          MealDynamic: meals,
          OptionalServices: optionalServices,
          GSTNumber: p?.GSTNumber || gst?.gstin || '',
          GSTCompanyName: p?.GSTCompanyName || gst?.companyName || '',
          GSTCompanyAddress: p?.GSTCompanyAddress || gst?.companyAddress || '',
          GSTCompanyEmail: p?.GSTCompanyEmail || '',
          GSTCompanyContactNumber: p?.GSTCompanyContactNumber || gst?.contactNumber || ''
        };
      });

      const uapiPassengers = passengers.map((p: any) => ({
        Key: '',
        TravelerType: p.PaxType === 2 ? 'CNN' : (p.PaxType === 3 ? 'INF' : 'ADT'),
        Age: 25,
        Gender: p.Gender === 2 ? 'F' : 'M',
        Prefix: p.Title,
        First: p.FirstName,
        Last: p.LastName,
        OptionalServices: p.OptionalServices
      }));

      const flightDetails = segs.length > 0
        ? segs.map((s: any, sIdx: number) => ({
            flight: s?.airlineName || flightObj?.airlineName || keysObj?.airlineCode || 'Airline',
            flight_no: `${s?.airlineCode || keysObj?.airlineCode || ''} ${s?.flightNumber || keysObj?.flightNumber || ''}`.trim(),
            carrier: s?.airlineCode || keysObj?.airlineCode || 'SG',
            from_city: `${s?.departureAirport?.city || s?.departureAirport?.code || keysObj?.origin || ''} (${s?.departureAirport?.code || keysObj?.origin || ''})`,
            to_city: `${s?.arrivalAirport?.city || s?.arrivalAirport?.code || keysObj?.destination || ''} (${s?.arrivalAirport?.code || keysObj?.destination || ''})`,
            departure_datetime: toIsoDateTime(s?.departureDateTime || s?.departureTime, flightObj?.departureDate),
            arrival_datetime: toIsoDateTime(s?.arrivalDateTime || s?.arrivalTime, flightObj?.departureDate),
            FlightTime: String(s?.durationMinutes || 120),
            TravelTime: String(s?.durationMinutes || 120),
            CabinClass: flightObj?.cabinClass || 'Economy',
            checked_bg: flightObj?.baggageAllowance?.checkIn || '15 KG',
            cabin_bg: flightObj?.baggageAllowance?.cabin || '7 KG',
            seat_type: 'Economy',
            Passengers: sIdx === 0 ? uapiPassengers : []
          }))
        : [
            {
              flight: keysObj?.airlineCode || 'Airline',
              flight_no: `${keysObj?.airlineCode || '6E'} ${keysObj?.flightNumber || '101'}`.trim(),
              carrier: keysObj?.airlineCode || '6E',
              from_city: `${keysObj?.origin || 'DEL'} (${keysObj?.origin || 'DEL'})`,
              to_city: `${keysObj?.destination || 'BOM'} (${keysObj?.destination || 'BOM'})`,
              departure_datetime: toIsoDateTime(undefined),
              arrival_datetime: new Date(Date.now() + 2 * 3600 * 1000).toISOString(),
              FlightTime: '120',
              TravelTime: '120',
              CabinClass: 'Economy',
              checked_bg: '15 KG',
              cabin_bg: '7 KG',
              seat_type: 'Economy',
              Passengers: uapiPassengers
            }
          ];

      const legCount = payload?.returnKeys ? 2 : 1;
      const baseFare = flightObj?.price?.basePrice
        ? Number(flightObj.price.basePrice)
        : Math.round((this.paymentBaseFare() || 0) / legCount);
      const tax = flightObj?.price?.taxes
        ? Number(flightObj.price.taxes)
        : Math.round((this.paymentTaxes() || 0) / legCount);
      const publishedFare = baseFare + tax + totalBag + totalMeal + totalSeat;
      const generatedBookingId = `${bookingIdPrefix}-${Math.floor(100000 + Math.random() * 900000)}`;

      return {
        PNR: pnrCode,
        universallocatorCode: isUapiLeg ? pnrCode : undefined,
        BookingId: generatedBookingId,
        reservationStatus: 'Confirmed',
        portal_used: isUapiLeg ? 'UAPI' : 'TBO',
        extra_baggage_charges: totalBag,
        meal_charges: totalMeal,
        seat_charges: totalSeat,
        discount: 0,
        fareDetails: {
          total: publishedFare,
          total_ex_tax_fees: baseFare,
          tax_and_fees: tax,
          OtherCharges: 0
        },
        flight_details: flightDetails,
        data: {
          PNR: pnrCode,
          BookingId: generatedBookingId,
          Status: 5,
          Passenger: passengers,
          Fare: {
            BaseFare: baseFare,
            Tax: tax,
            TotalBaggageCharges: totalBag,
            TotalMealCharges: totalMeal,
            TotalSeatCharges: totalSeat,
            OtherCharges: 0,
            Discount: 0,
            PublishedFare: publishedFare,
            Currency: 'INR'
          }
        }
      };
    };

    const onwardLeg = buildLegTicket('onward', onwardFlight, payload?.onwardKeys, 'DEVPNR', 'BKONW');
    const returnLeg = payload?.returnKeys
      ? buildLegTicket('return', returnFlight, payload.returnKeys, 'DEVRET', 'BKRET')
      : null;

    return {
      status: true,
      statusCode: 200,
      isDummy: true,
      message: 'Dummy booking response generated from payload (environment.bookApi = false).',
      traceId: onwardTraceId,
      ...(returnLeg ? { returnTraceId } : {}),
      data: onwardLeg,
      ...(returnLeg ? { onward: { data: onwardLeg }, return: { data: returnLeg } } : {})
    };
  }

  processPayment(): void {
    console.log('✅ Payment confirmed, calling booking API with payload:', this.bookingPayload());
    this.dispatchBookingRequest(true);
  }
}
