import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { FlightService } from '../services/flight.service';
import { environment } from '../../../../environments/environment';
import { DEFAULT_FALLBACK_TRACE_ID } from '../booking-final/booking-final.component';

interface NormalizedTicketLeg {
  pnr: string;
  bookingId: string;
  confNo: string;
  reservationStatus: string;
  portalUsed: string;
  flightDetails: any[];
  passengers: any[];
  fare: {
    baseFare: number;
    tax: number;
    extraBaggage: number;
    mealCharges: number;
    seatCharges: number;
    otherCharges: number;
    discount: number;
    publishedFare: number;
    taxBreakup: { key: string; value: number }[];
    currency: string;
  };
  fareRules: { origin: string; destination: string; detail: string }[];
  invoice: any | null;
  gst: any | null;
}

@Component({
  selector: 'app-round-trip-booking-final',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, CurrencyFormatPipe, DatePipe],
  templateUrl: './round-trip-booking-final.component.html',
  styleUrl: './round-trip-booking-final.component.scss'
})
export class RoundTripBookingFinalComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly flightService = inject(FlightService);

  readonly baseUrl = signal<string>(environment.flightApiBaseUrl);
  readonly onwardTraceId = signal<string>(DEFAULT_FALLBACK_TRACE_ID);
  readonly returnTraceId = signal<string>('');
  readonly activeLegTab = signal<'all' | 'onward' | 'return'>('all');

  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly onwardTicketResponse = signal<any | null>(null);
  readonly returnTicketResponse = signal<any | null>(null);
  readonly finalBookingState = signal<any | null>(null);
  readonly executionTime = signal<string | null>(null);

  readonly copiedPnrLeg = signal<'onward' | 'return' | null>(null);
  readonly copiedJson = signal<boolean>(false);
  readonly showRawJson = signal<boolean>(false);
  readonly expandedAddons = signal<Record<string, boolean>>({});
  readonly loadingAddons = signal<Record<string, boolean>>({});

  private normalizeTicketResponse(resp: any): NormalizedTicketLeg | null {
    if (!resp) return null;
    const raw = resp?.data || resp;
    const nested = raw?.data || null;

    const pnr =
      raw?.PNR ||
      raw?.universallocatorCode ||
      nested?.PNR ||
      raw?.locatorCode?.UniversalLocatorCode ||
      '';

    const bookingId = nested?.BookingId || raw?.BookingId || raw?.bookingId || '';
    const confNo = nested?.TBOConfNo || '';
    const reservationStatus = raw?.reservationStatus
      ? String(raw.reservationStatus)
      : (nested?.Status === 5 ? 'Confirmed' : String(nested?.Status || 'Confirmed'));

    const portalVal = String(raw?.portal_used || raw?.source_type || '').trim();
    const portalUsed = !portalVal || portalVal.toUpperCase() === 'TB' || portalVal.toUpperCase() === 'TBO'
      ? 'TBO'
      : (portalVal.toUpperCase() === 'UAPI' ? 'UAPI' : portalVal);

    let flightDetails: any[] = [];
    if (Array.isArray(raw?.flight_details) && raw.flight_details.length > 0) {
      flightDetails = raw.flight_details;
    } else if (Array.isArray(nested?.Segments) && nested.Segments.length > 0) {
      flightDetails = nested.Segments.map((s: any) => {
        const origCode = s?.Origin?.Airport?.AirportCode || '';
        const origCity = s?.Origin?.Airport?.CityName || origCode;
        const origTerm = s?.Origin?.Airport?.Terminal ? ` · T${s.Origin.Airport.Terminal}` : '';
        const destCode = s?.Destination?.Airport?.AirportCode || '';
        const destCity = s?.Destination?.Airport?.CityName || destCode;
        const destTerm = s?.Destination?.Airport?.Terminal ? ` · T${s.Destination.Airport.Terminal}` : '';
        return {
          flight: s?.Airline?.AirlineName || 'Airline',
          flight_no: `${s?.Airline?.AirlineCode || ''} ${s?.Airline?.FlightNumber || ''}`.trim(),
          carrier: s?.Airline?.AirlineCode || 'SG',
          from_city: `${origCity} (${origCode})${origTerm}`,
          to_city: `${destCity} (${destCode})${destTerm}`,
          departure_datetime: s?.Origin?.DepTime,
          arrival_datetime: s?.Destination?.ArrTime,
          FlightTime: String(s?.Duration || 140),
          TravelTime: String(s?.Duration || 140),
          CabinClass: s?.CabinClass === 2 ? 'Economy' : 'Economy',
          checked_bg: s?.Baggage || '15 KG',
          cabin_bg: s?.CabinBaggage || '7 KG',
          seat_type: 'Economy',
          Passengers: []
        };
      });
    }

    let passengers: any[] = [];
    if (Array.isArray(nested?.Passenger) && nested.Passenger.length > 0) {
      passengers = nested.Passenger;
    } else if (Array.isArray(raw?.flight_details?.[0]?.Passengers) && raw.flight_details[0].Passengers.length > 0) {
      const basePaxList = raw.flight_details[0].Passengers;
      passengers = basePaxList.map((p: any, idx: number) => {
        const allOptionalServices: any[] = [];
        (raw.flight_details || []).forEach((fd: any) => {
          const segPax = fd?.Passengers?.[idx];
          if (Array.isArray(segPax?.OptionalServices)) {
            allOptionalServices.push(...segPax.OptionalServices);
          }
        });
        const tType = String(p?.TravelerType || '').toUpperCase();
        return {
          PaxId: idx + 1,
          Title: p?.Prefix || 'Mr',
          FirstName: p?.First || 'Passenger',
          LastName: p?.Last || '',
          PaxType: tType === 'ADT' ? 1 : (tType === 'CNN' || tType === 'CHD' ? 2 : (tType === 'INF' ? 3 : 1)),
          Gender: p?.Gender === 'M' ? 1 : 2,
          Ticket: {
            TicketNumber: pnr,
            Status: 'OK'
          },
          SeatDynamic: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('seat')),
          Baggage: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('bag')),
          MealDynamic: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('meal'))
        };
      });
    }

    const fareObj = nested?.Fare || raw?.fareDetails || {};
    const baseFare = Number(fareObj?.BaseFare ?? raw?.fareDetails?.total_ex_tax_fees ?? 0);
    const tax = Number(fareObj?.Tax ?? raw?.fareDetails?.tax_and_fees ?? 0);
    const extraBaggage = Number(fareObj?.TotalBaggageCharges ?? raw?.extra_baggage_charges ?? 0);
    const mealCharges = Number(fareObj?.TotalMealCharges ?? raw?.meal_charges ?? 0);
    const seatCharges = Number(fareObj?.TotalSeatCharges ?? raw?.seat_charges ?? 0);
    const otherCharges = Number(fareObj?.OtherCharges ?? raw?.fareDetails?.OtherCharges ?? 0);
    const discount = Number(fareObj?.Discount ?? raw?.discount ?? 0);
    const publishedFare = Number(
      fareObj?.PublishedFare ??
      nested?.InvoiceAmount ??
      raw?.fareDetails?.total ??
      (baseFare + tax + extraBaggage + mealCharges + seatCharges + otherCharges - discount)
    );
    const taxBreakup: { key: string; value: number }[] = Array.isArray(fareObj?.TaxBreakup)
      ? fareObj.TaxBreakup.filter((t: any) => t?.key && String(t.key).toLowerCase() !== 'totaltax')
      : [];

    const rules = nested?.FareRules;
    const fareRules = Array.isArray(rules)
      ? rules
          .filter((r: any) => r?.FareRuleDetail)
          .map((r: any) => ({
            origin: r.Origin || '',
            destination: r.Destination || '',
            detail: String(r.FareRuleDetail).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
          }))
      : [];

    let invoice: any | null = null;
    if (Array.isArray(nested?.Invoice) && nested.Invoice.length > 0) {
      invoice = nested.Invoice[0];
    } else if (nested?.InvoiceNo) {
      invoice = {
        InvoiceNo: nested.InvoiceNo,
        InvoiceAmount: nested.InvoiceAmount || publishedFare,
        InvoiceCreatedOn: nested.InvoiceCreatedOn,
        QRCode: null
      };
    }

    let gst: any | null = null;
    if (passengers.length > 0) {
      const p = passengers[0];
      if (p?.GSTNumber || p?.GSTCompanyName) {
        gst = {
          gstNumber: p.GSTNumber,
          companyName: p.GSTCompanyName,
          companyAddress: p.GSTCompanyAddress,
          contactEmail: p.GSTCompanyEmail,
          contactNumber: p.GSTCompanyContactNumber
        };
      }
    }

    return {
      pnr,
      bookingId: bookingId ? String(bookingId) : '',
      confNo: confNo ? String(confNo) : '',
      reservationStatus,
      portalUsed,
      flightDetails,
      passengers,
      fare: {
        baseFare,
        tax,
        extraBaggage,
        mealCharges,
        seatCharges,
        otherCharges,
        discount,
        publishedFare,
        taxBreakup,
        currency: fareObj?.Currency || 'INR'
      },
      fareRules,
      invoice,
      gst
    };
  }

  readonly onwardLeg = computed<NormalizedTicketLeg | null>(() => {
    const resp = this.onwardTicketResponse();
    if (!resp) return null;
    const onwardSource = resp?.onward || resp?.data?.onward || resp;
    return this.normalizeTicketResponse(onwardSource);
  });

  readonly returnLeg = computed<NormalizedTicketLeg | null>(() => {
    const retResp = this.returnTicketResponse();
    if (retResp) {
      const retSource = retResp?.return || retResp?.data?.return || retResp;
      return this.normalizeTicketResponse(retSource);
    }
    const resp = this.onwardTicketResponse();
    const embeddedReturn = resp?.return || resp?.data?.return || null;
    if (embeddedReturn) {
      return this.normalizeTicketResponse(embeddedReturn);
    }
    return null;
  });

  readonly combinedFare = computed(() => {
    const onw = this.onwardLeg()?.fare;
    const ret = this.returnLeg()?.fare;
    const baseFare = (onw?.baseFare || 0) + (ret?.baseFare || 0);
    const tax = (onw?.tax || 0) + (ret?.tax || 0);
    const extraBaggage = (onw?.extraBaggage || 0) + (ret?.extraBaggage || 0);
    const mealCharges = (onw?.mealCharges || 0) + (ret?.mealCharges || 0);
    const seatCharges = (onw?.seatCharges || 0) + (ret?.seatCharges || 0);
    const otherCharges = (onw?.otherCharges || 0) + (ret?.otherCharges || 0);
    const discount = (onw?.discount || 0) + (ret?.discount || 0);
    const publishedFare = (onw?.publishedFare || 0) + (ret?.publishedFare || 0);
    return {
      baseFare,
      tax,
      extraBaggage,
      mealCharges,
      seatCharges,
      otherCharges,
      discount,
      publishedFare,
      currency: onw?.currency || ret?.currency || 'INR'
    };
  });

  readonly rawJsonString = computed(() => {
    const payload = {
      onward: this.onwardTicketResponse(),
      ...(this.returnTicketResponse() ? { return: this.returnTicketResponse() } : {})
    };
    return JSON.stringify(payload, null, 2);
  });

  ngOnInit(): void {
    const qTraceId = this.route.snapshot.queryParamMap.get('traceId');
    const qReturnTraceId = this.route.snapshot.queryParamMap.get('returnTraceId');
    const paramTraceId = this.route.snapshot.paramMap.get('traceId');
    const navState = history.state || {};
    this.finalBookingState.set(navState);

    const stateTraceId = navState.traceId || navState.finalPriceResponse?.traceId || '';
    const stateReturnTraceId =
      navState.returnTraceId ||
      navState.bookingPayload?.returnKeys?.TraceId ||
      navState.bookingPayload?.returnKeys?.traceId ||
      '';

    let sessionTraceId = '';
    let sessionReturnTraceId = '';
    if (typeof sessionStorage !== 'undefined') {
      sessionTraceId = sessionStorage.getItem('CURRENT_TICKET_TRACE_ID') || '';
      sessionReturnTraceId = sessionStorage.getItem('CURRENT_RETURN_TICKET_TRACE_ID') || '';
    }

    const resolvedOnward = (qTraceId || paramTraceId || stateTraceId || sessionTraceId || DEFAULT_FALLBACK_TRACE_ID).trim();
    const resolvedReturn = (qReturnTraceId || stateReturnTraceId || sessionReturnTraceId || '').trim();

    this.onwardTraceId.set(resolvedOnward);
    this.returnTraceId.set(resolvedReturn);

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('CURRENT_TICKET_TRACE_ID', resolvedOnward);
      if (resolvedReturn) {
        sessionStorage.setItem('CURRENT_RETURN_TICKET_TRACE_ID', resolvedReturn);
      }
    }

    // When bookApi is false, render the dummy round-trip ticket response generated from the booking payload
    if ((environment as any).bookApi === false) {
      let dummyTicket = navState.ticketResponse || null;
      if (!dummyTicket && typeof sessionStorage !== 'undefined') {
        try {
          const rawDummy = sessionStorage.getItem('DUMMY_BOOKING_TICKET_RESPONSE');
          if (rawDummy) dummyTicket = JSON.parse(rawDummy);
        } catch {
          // ignore storage errors
        }
      }
      if (dummyTicket) {
        this.isLoading.set(false);
        this.errorMessage.set(null);
        this.onwardTicketResponse.set(dummyTicket?.onward || dummyTicket);
        this.returnTicketResponse.set(dummyTicket?.return || null);
        this.executionTime.set(new Date().toLocaleTimeString());
        return;
      }
    }

    this.fetchRoundTripTickets(resolvedOnward, resolvedReturn);
  }

  fetchRoundTripTickets(onwardId: string, returnId: string): void {
    const cleanOnward = (onwardId || DEFAULT_FALLBACK_TRACE_ID).trim();
    const cleanReturn = (returnId || '').trim();
    const fetchSeparateReturn = Boolean(cleanReturn && cleanReturn !== cleanOnward);

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const onward$ = this.flightService.getTicketData({ traceId: cleanOnward }, this.baseUrl()).pipe(
      catchError((err) => {
        console.error(`❌ [RoundTripBookingFinal] Error fetching onward ticket (${cleanOnward}):`, err);
        return of(null);
      })
    );

    const return$ = fetchSeparateReturn
      ? this.flightService.getTicketData({ traceId: cleanReturn }, this.baseUrl()).pipe(
          catchError((err) => {
            console.error(`❌ [RoundTripBookingFinal] Error fetching return ticket (${cleanReturn}):`, err);
            return of(null);
          })
        )
      : of(null);

    forkJoin({ onward: onward$, ret: return$ }).subscribe({
      next: ({ onward, ret }) => {
        this.isLoading.set(false);
        this.executionTime.set(new Date().toLocaleTimeString());

        if (onward && onward.status !== false && (onward.data || onward.flight_details || onward.PNR || onward.onward)) {
          this.onwardTicketResponse.set(onward);
        } else if (cleanOnward !== DEFAULT_FALLBACK_TRACE_ID) {
          this.retryFallbackOnward();
        } else {
          this.onwardTicketResponse.set(onward);
        }

        if (ret && ret.status !== false && (ret.data || ret.flight_details || ret.PNR || ret.return)) {
          this.returnTicketResponse.set(ret);
        } else {
          this.returnTicketResponse.set(null);
        }

        if (!onward && !ret && cleanOnward === DEFAULT_FALLBACK_TRACE_ID) {
          this.errorMessage.set('Failed to retrieve round-trip ticket confirmation from airline.');
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err?.error?.message || err?.message || 'Failed to retrieve round-trip ticket confirmation.');
      }
    });
  }

  private retryFallbackOnward(): void {
    this.onwardTraceId.set(DEFAULT_FALLBACK_TRACE_ID);
    this.flightService.getTicketData({ traceId: DEFAULT_FALLBACK_TRACE_ID }, this.baseUrl()).subscribe({
      next: (resp) => {
        this.onwardTicketResponse.set(resp);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || err?.message || 'Failed to retrieve ticket confirmation from airline.');
      }
    });
  }

  setSampleTraceId(): void {
    this.fetchRoundTripTickets(DEFAULT_FALLBACK_TRACE_ID, this.returnTraceId());
  }

  copyPnr(leg: 'onward' | 'return', pnrValue: string): void {
    if (!pnrValue) return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(pnrValue).then(() => {
        this.copiedPnrLeg.set(leg);
        setTimeout(() => this.copiedPnrLeg.set(null), 2500);
      });
    }
  }

  copyJson(): void {
    const jsonStr = this.rawJsonString();
    if (!jsonStr) return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedJson.set(true);
        setTimeout(() => this.copiedJson.set(false), 2500);
      });
    }
  }

  toggleJson(): void {
    this.showRawJson.update((v) => !v);
  }

  isAddonsExpanded(leg: 'onward' | 'return', idx: number): boolean {
    return Boolean(this.expandedAddons()[`${leg}-${idx}`]);
  }

  isAddonsLoading(leg: 'onward' | 'return', idx: number): boolean {
    return Boolean(this.loadingAddons()[`${leg}-${idx}`]);
  }

  togglePaxAddons(leg: 'onward' | 'return', idx: number): void {
    const key = `${leg}-${idx}`;
    const currentlyExpanded = Boolean(this.expandedAddons()[key]);

    if (currentlyExpanded) {
      this.expandedAddons.update((prev) => ({ ...prev, [key]: false }));
      this.loadingAddons.update((prev) => ({ ...prev, [key]: false }));
      return;
    }

    this.expandedAddons.update((prev) => ({ ...prev, [key]: true }));
    this.loadingAddons.update((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      if (this.expandedAddons()[key]) {
        this.loadingAddons.update((prev) => ({ ...prev, [key]: false }));
      }
    }, 280);
  }

  printTicket(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  formatDuration(mins: string | number): string {
    const total = Number(mins) || 0;
    if (total <= 0) return '—';
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h > 0 ? (m > 0 ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
  }

  getPaxSeatSummary(pax: any): { text: string; price: number; assigned: boolean } {
    const seats: any[] = Array.isArray(pax?.SeatDynamic) && pax.SeatDynamic.length > 0
      ? pax.SeatDynamic
      : (Array.isArray(pax?.OptionalServices)
        ? pax.OptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('seat'))
        : []);
    const valid = seats.filter(s => {
      const code = s?.Code || s?.Seat || s?.SeatCode || s?.ServiceData?.Data;
      return Boolean(code) && !String(code).toLowerCase().includes('noseat');
    });
    if (valid.length === 0) {
      const segSeat = pax?.SegmentAdditionalInfo?.[0]?.Seat;
      if (segSeat) return { text: segSeat, price: 0, assigned: true };
      return { text: 'Auto-Allocated', price: 0, assigned: false };
    }
    const codes = valid.map(s => s.Code || s.Seat || s.SeatCode || s.ServiceData?.Data).join(', ');
    const price = valid.reduce((sum, s) => sum + (Number(s?.Price ?? s?.TotalPrice ?? 0) || 0), 0);
    return { text: codes, price, assigned: true };
  }

  getPaxBaggageSummary(pax: any): { text: string; price: number; assigned: boolean } {
    const bags: any[] = Array.isArray(pax?.Baggage) && pax.Baggage.length > 0
      ? pax.Baggage
      : (Array.isArray(pax?.OptionalServices)
        ? pax.OptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('bag'))
        : []);
    const valid = bags.filter(b => Number(b?.Weight || 0) > 0 || (Boolean(b?.Value || b?.Description) && !String(b?.Code || '').toLowerCase().includes('nobag')));
    if (valid.length === 0) return { text: 'Standard Included', price: 0, assigned: false };
    const text = valid.map(b => (Number(b?.Weight || 0) > 0 ? `${b.Weight} kg (${b.Code || b.Value || ''})`.replace(/\s*\(\)$/, '') : (b.Value || b.Description || b.Code))).join(', ');
    const price = valid.reduce((sum, b) => sum + (Number(b?.Price ?? b?.TotalPrice ?? 0) || 0), 0);
    return { text, price, assigned: true };
  }

  getPaxMealSummary(pax: any): { text: string; price: number; assigned: boolean } {
    const meals: any[] = Array.isArray(pax?.MealDynamic) && pax.MealDynamic.length > 0
      ? pax.MealDynamic
      : (Array.isArray(pax?.OptionalServices)
        ? pax.OptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('meal'))
        : []);
    const valid = meals.filter(m => (m?.Code && String(m.Code).toLowerCase() !== 'nomeal') || Boolean(m?.Value || m?.AirlineDescription || m?.Description));
    if (valid.length === 0) return { text: 'No Meal Selected', price: 0, assigned: false };
    const text = valid.map(m => m.AirlineDescription || m.Description || m.Value || m.Code).join(', ');
    const price = valid.reduce((sum, m) => sum + (Number(m?.Price ?? m?.TotalPrice ?? 0) || 0), 0);
    return { text, price, assigned: true };
  }

  goToSearch(): void {
    this.router.navigate(['/flights/search']);
  }

  goToMyTrips(): void {
    this.router.navigate(['/my-trips']);
  }
}
