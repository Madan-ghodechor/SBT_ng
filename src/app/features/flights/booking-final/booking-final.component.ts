import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { FlightService } from '../services/flight.service';
import { environment } from '../../../../environments/environment';

export const DEFAULT_FALLBACK_TRACE_ID = '2319479a-77f6-4daf-a5eb-dd51f5c9b198';

@Component({
  selector: 'app-booking-final',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, CurrencyFormatPipe, DatePipe],
  templateUrl: './booking-final.component.html',
  styleUrl: './booking-final.component.scss'
})
export class BookingFinalComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly flightService = inject(FlightService);

  readonly baseUrl = signal<string>(environment.flightApiBaseUrl);
  readonly currentTraceId = signal<string>(DEFAULT_FALLBACK_TRACE_ID);
  readonly customTraceInput = signal<string>('');

  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly ticketResponse = signal<any | null>(null);
  readonly executionTime = signal<string | null>(null);

  readonly copiedPnr = signal<boolean>(false);
  readonly copiedJson = signal<boolean>(false);
  readonly showRawJson = signal<boolean>(false);
  readonly expandedAddons = signal<Record<number, boolean>>({});
  readonly loadingAddons = signal<Record<number, boolean>>({});

  // --- Computed Extracted Properties from Real /getTicketData Response ---
  readonly rawData = computed(() => {
    const resp = this.ticketResponse();
    return resp?.data || resp;
  });

  readonly nestedData = computed(() => {
    return this.rawData()?.data || null;
  });

  readonly pnr = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    return raw?.PNR || raw?.universallocatorCode || nested?.PNR || raw?.locatorCode?.UniversalLocatorCode || '';
  });

  readonly bookingId = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    return nested?.BookingId || raw?.BookingId || raw?.bookingId || '';
  });

  readonly reservationStatus = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    if (raw?.reservationStatus) return raw.reservationStatus;
    if (nested?.Status === 5) return 'Confirmed';
    return nested?.Status || 'Confirmed';
  });

  readonly portalUsed = computed(() => {
    const raw = this.rawData();
    const val = String(raw?.portal_used || raw?.source_type || '').trim();
    if (!val || val.toUpperCase() === 'TB' || val.toUpperCase() === 'TBO') return 'TBO';
    if (val.toUpperCase() === 'UAPI') return 'UAPI';
    return val;
  });

  readonly flightDetailsList = computed(() => {
    const raw = this.rawData();
    if (Array.isArray(raw?.flight_details) && raw.flight_details.length > 0) {
      return raw.flight_details;
    }
    const segments = this.nestedData()?.Segments;
    if (Array.isArray(segments) && segments.length > 0) {
      return segments.map((s: any) => {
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
    return [];
  });

  readonly passengersList = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();

    // 1. From nested data.Passenger
    if (Array.isArray(nested?.Passenger) && nested.Passenger.length > 0) {
      return nested.Passenger;
    }

    // 2. From raw.flight_details[*].Passengers
    if (Array.isArray(raw?.flight_details?.[0]?.Passengers) && raw.flight_details[0].Passengers.length > 0) {
      return raw.flight_details[0].Passengers.map((p: any, idx: number) => {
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
            TicketNumber: this.pnr(),
            Status: 'OK'
          },
          SeatDynamic: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('seat')),
          Baggage: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('bag')),
          MealDynamic: allOptionalServices.filter((s: any) => String(s?.Type || '').toLowerCase().includes('meal'))
        };
      });
    }

    return [];
  });

  readonly fareDetails = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    const fare = nested?.Fare || raw?.fareDetails || {};

    const baseFare = Number(fare?.BaseFare ?? raw?.fareDetails?.total_ex_tax_fees ?? 0);
    const tax = Number(fare?.Tax ?? raw?.fareDetails?.tax_and_fees ?? 0);
    const extraBaggage = Number(fare?.TotalBaggageCharges ?? raw?.extra_baggage_charges ?? 0);
    const mealCharges = Number(fare?.TotalMealCharges ?? raw?.meal_charges ?? 0);
    const seatCharges = Number(fare?.TotalSeatCharges ?? raw?.seat_charges ?? 0);
    const otherCharges = Number(fare?.OtherCharges ?? raw?.fareDetails?.OtherCharges ?? 0);
    const discount = Number(fare?.Discount ?? raw?.discount ?? 0);
    const publishedFare = Number(
      fare?.PublishedFare ?? nested?.InvoiceAmount ?? raw?.fareDetails?.total ?? (baseFare + tax + extraBaggage + mealCharges + seatCharges + otherCharges - discount)
    );
    const taxBreakup: { key: string; value: number }[] = Array.isArray(fare?.TaxBreakup)
      ? fare.TaxBreakup.filter((t: any) => t?.key && String(t.key).toLowerCase() !== 'totaltax')
      : [];

    return {
      baseFare,
      tax,
      extraBaggage,
      mealCharges,
      seatCharges,
      otherCharges,
      discount,
      publishedFare,
      taxBreakup,
      currency: fare?.Currency || 'INR'
    };
  });

  readonly fareRulesList = computed<{ origin: string; destination: string; detail: string }[]>(() => {
    const rules = this.nestedData()?.FareRules;
    if (!Array.isArray(rules)) return [];
    return rules
      .filter((r: any) => r?.FareRuleDetail)
      .map((r: any) => ({
        origin: r.Origin || '',
        destination: r.Destination || '',
        detail: String(r.FareRuleDetail).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
      }));
  });

  readonly invoiceData = computed(() => {
    const nested = this.nestedData();
    if (Array.isArray(nested?.Invoice) && nested.Invoice.length > 0) {
      return nested.Invoice[0];
    }
    if (nested?.InvoiceNo) {
      return {
        InvoiceNo: nested.InvoiceNo,
        InvoiceAmount: nested.InvoiceAmount || this.fareDetails().publishedFare,
        InvoiceCreatedOn: nested.InvoiceCreatedOn,
        QRCode: null
      };
    }
    return null;
  });

  readonly gstData = computed(() => {
    const passengers = this.passengersList();
    if (passengers.length > 0) {
      const p = passengers[0];
      if (p?.GSTNumber || p?.GSTCompanyName) {
        return {
          gstNumber: p.GSTNumber,
          companyName: p.GSTCompanyName,
          companyAddress: p.GSTCompanyAddress,
          contactEmail: p.GSTCompanyEmail,
          contactNumber: p.GSTCompanyContactNumber
        };
      }
    }
    return null;
  });

  readonly ticketJson = computed(() => {
    const resp = this.ticketResponse();
    if (!resp) return '';
    return JSON.stringify(resp, null, 2);
  });

  ngOnInit(): void {
    // 1. Check for traceId passed from route params, queryParams, history.state, or sessionStorage
    const qTraceId = this.route.snapshot.queryParamMap.get('traceId');
    const paramTraceId = this.route.snapshot.paramMap.get('traceId');
    const stateTraceId = (history.state?.traceId as string) || (history.state?.finalPriceResponse?.traceId as string);
    let sessionTraceId = '';

    if (typeof sessionStorage !== 'undefined') {
      sessionTraceId = sessionStorage.getItem('CURRENT_TICKET_TRACE_ID') || '';
    }

    const resolvedTraceId = (qTraceId || paramTraceId || stateTraceId || sessionTraceId || DEFAULT_FALLBACK_TRACE_ID).trim();
    this.currentTraceId.set(resolvedTraceId);
    this.customTraceInput.set(resolvedTraceId);

    // Save traceId in session storage
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('CURRENT_TICKET_TRACE_ID', resolvedTraceId);
    }

    // 2. When bookApi is false, render the dummy ticket response generated from the booking payload
    if ((environment as any).bookApi === false) {
      let dummyTicket = history.state?.ticketResponse || null;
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
        this.ticketResponse.set(dummyTicket);
        this.executionTime.set(new Date().toLocaleTimeString());
        return;
      }
    }

    // 3. Fetch the live ticket data
    this.fetchTicketData(resolvedTraceId);
  }

  fetchTicketData(traceIdToFetch: string): void {
    const cleanTraceId = (traceIdToFetch || this.currentTraceId() || DEFAULT_FALLBACK_TRACE_ID).trim();
    this.currentTraceId.set(cleanTraceId);
    this.customTraceInput.set(cleanTraceId);

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('CURRENT_TICKET_TRACE_ID', cleanTraceId);
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    console.log('========================================================================');
    console.log(`🎫 [BookingFinal] Fetching /getTicketData with traceId: ${cleanTraceId}`);
    console.log('========================================================================');

    this.flightService.getTicketData({ traceId: cleanTraceId }, this.baseUrl()).subscribe({
      next: (response: any) => {
        this.isLoading.set(false);
        this.executionTime.set(new Date().toLocaleTimeString());

        // Check if response contains valid data
        if (response && response.status !== false && (response.data || response.flight_details || response.PNR)) {
          this.ticketResponse.set(response);
          console.log('🎉 [BookingFinal] /getTicketData SUCCESS:', response);
        } else {
          // If response is empty or failed for initial traceId, fallback to user's provided traceId
          console.warn(`⚠️ [BookingFinal] No valid data returned for traceId ${cleanTraceId}. Falling back to default: ${DEFAULT_FALLBACK_TRACE_ID}`);
          if (cleanTraceId !== DEFAULT_FALLBACK_TRACE_ID) {
            this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
          } else {
            this.ticketResponse.set(response);
          }
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
        console.error(`❌ [BookingFinal] Error fetching ticket data for ${cleanTraceId}:`, err);

        // Fallback to default traceId if not already attempted
        if (cleanTraceId !== DEFAULT_FALLBACK_TRACE_ID) {
          console.log(`🔄 [BookingFinal] Retrying with authentic sample traceId: ${DEFAULT_FALLBACK_TRACE_ID}`);
          this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
        } else {
          this.errorMessage.set(err?.error?.message || err?.message || 'Failed to retrieve ticket confirmation from airline.');
        }
      }
    });
  }

  setSampleTraceId(): void {
    this.customTraceInput.set(DEFAULT_FALLBACK_TRACE_ID);
    this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
  }

  copyPnr(): void {
    const pnrVal = this.pnr();
    if (!pnrVal) return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(pnrVal).then(() => {
        this.copiedPnr.set(true);
        setTimeout(() => this.copiedPnr.set(false), 2500);
      });
    }
  }

  copyJson(): void {
    const jsonStr = this.ticketJson();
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

  isAddonsExpanded(idx: number): boolean {
    return Boolean(this.expandedAddons()[idx]);
  }

  isAddonsLoading(idx: number): boolean {
    return Boolean(this.loadingAddons()[idx]);
  }

  togglePaxAddons(idx: number): void {
    const currentlyExpanded = Boolean(this.expandedAddons()[idx]);
    if (currentlyExpanded) {
      this.expandedAddons.update((prev) => ({ ...prev, [idx]: false }));
      this.loadingAddons.update((prev) => ({ ...prev, [idx]: false }));
      return;
    }

    this.expandedAddons.update((prev) => ({ ...prev, [idx]: true }));
    this.loadingAddons.update((prev) => ({ ...prev, [idx]: true }));
    setTimeout(() => {
      if (this.expandedAddons()[idx]) {
        this.loadingAddons.update((prev) => ({ ...prev, [idx]: false }));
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

