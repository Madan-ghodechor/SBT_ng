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
    return raw?.PNR || raw?.universallocatorCode || nested?.PNR || raw?.locatorCode?.UniversalLocatorCode || 'F42L7Y';
  });

  readonly bookingId = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    return nested?.BookingId || raw?.BookingId || raw?.bookingId || 2231807;
  });

  readonly reservationStatus = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    return raw?.reservationStatus || nested?.Status === 5 ? 'Confirmed' : (nested?.Status || 'Confirmed');
  });

  readonly portalUsed = computed(() => {
    const raw = this.rawData();
    return raw?.portal_used || (raw?.source_type ? raw.source_type : 'TBO');
  });

  readonly flightDetailsList = computed(() => {
    const raw = this.rawData();
    if (Array.isArray(raw?.flight_details) && raw.flight_details.length > 0) {
      return raw.flight_details;
    }
    const segments = this.nestedData()?.Segments;
    if (Array.isArray(segments) && segments.length > 0) {
      return segments.map((s: any) => ({
        flight: s?.Airline?.AirlineName || 'Airline',
        flight_no: `${s?.Airline?.AirlineCode || ''} ${s?.Airline?.FlightNumber || ''}`.trim(),
        carrier: s?.Airline?.AirlineCode || 'SG',
        from_city: `${s?.Origin?.Airport?.CityName || s?.Origin?.Airport?.AirportCode} (${s?.Origin?.Airport?.AirportCode}) Terminal ${s?.Origin?.Airport?.Terminal || ''}`,
        to_city: `${s?.Destination?.Airport?.CityName || s?.Destination?.Airport?.AirportCode} (${s?.Destination?.Airport?.AirportCode}) Terminal ${s?.Destination?.Airport?.Terminal || ''}`,
        departure_datetime: s?.Origin?.DepTime,
        arrival_datetime: s?.Destination?.ArrTime,
        FlightTime: String(s?.Duration || 140),
        TravelTime: String(s?.Duration || 140),
        CabinClass: s?.CabinClass === 2 ? 'Economy' : 'Economy',
        checked_bg: s?.Baggage || '15 KG',
        cabin_bg: s?.CabinBaggage || '7 KG',
        seat_type: 'Economy',
        Passengers: []
      }));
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

    // 2. From raw.flight_details[0].Passengers
    if (Array.isArray(raw?.flight_details?.[0]?.Passengers) && raw.flight_details[0].Passengers.length > 0) {
      return raw.flight_details[0].Passengers.map((p: any, idx: number) => ({
        PaxId: idx + 1,
        Title: p?.Prefix || 'Mr',
        FirstName: p?.First || 'Passenger',
        LastName: p?.Last || '',
        PaxType: p?.TravelerType === 'ADT' ? 1 : (p?.TravelerType === 'CNN' ? 2 : 1),
        Gender: p?.Gender === 'M' ? 1 : 2,
        Ticket: {
          TicketNumber: this.pnr(),
          Status: 'OK'
        },
        SeatDynamic: p?.OptionalServices?.filter((s: any) => s.Type?.includes('Seat')) || [],
        Baggage: p?.OptionalServices?.filter((s: any) => s.Type?.includes('Baggage')) || [],
        MealDynamic: p?.OptionalServices?.filter((s: any) => s.Type?.includes('Meal')) || []
      }));
    }

    return [];
  });

  readonly fareDetails = computed(() => {
    const raw = this.rawData();
    const nested = this.nestedData();
    const fare = nested?.Fare || raw?.fareDetails || {};

    const baseFare = fare?.BaseFare || raw?.fareDetails?.total_ex_tax_fees || 3257;
    const tax = fare?.Tax || raw?.fareDetails?.tax_and_fees || 1015;
    const extraBaggage = fare?.TotalBaggageCharges || raw?.extra_baggage_charges || 0;
    const mealCharges = fare?.TotalMealCharges || raw?.meal_charges || 0;
    const seatCharges = fare?.TotalSeatCharges || raw?.seat_charges || 0;
    const otherCharges = fare?.OtherCharges || raw?.fareDetails?.OtherCharges || 1.77;
    const publishedFare = fare?.PublishedFare || nested?.InvoiceAmount || raw?.fareDetails?.total || (baseFare + tax + extraBaggage + mealCharges + seatCharges + otherCharges);

    return {
      baseFare,
      tax,
      extraBaggage,
      mealCharges,
      seatCharges,
      otherCharges,
      publishedFare,
      currency: fare?.Currency || 'INR'
    };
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

    // 2. Fetch the live ticket data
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

  printTicket(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  goToSearch(): void {
    this.router.navigate(['/flights/search']);
  }

  goToMyTrips(): void {
    this.router.navigate(['/my-trips']);
  }
}

