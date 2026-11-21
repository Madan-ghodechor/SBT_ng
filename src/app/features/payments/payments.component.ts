import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { FlightService } from '../flights/services/flight.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, CurrencyFormatPipe, JsonPipe],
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
  readonly copiedToClipboard = signal<boolean>(false);

  readonly totalPayable = signal<number>(5050);
  readonly selectedPaymentMode = signal<'UPI' | 'CARD' | 'NET_BANKING'>('UPI');

  // API Call & Modal Management for makeFinalPriceRequest
  readonly isModalOpen = signal<boolean>(false);
  readonly baseUrl = signal<string>(environment.flightApiBaseUrl || 'http://localhost:3000/api/flights');
  readonly targetEndpoint = '/makeFinalPriceRequest';

  readonly isApiCalling = signal<boolean>(false);
  readonly apiCallStatus = signal<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  readonly apiResponse = signal<any | null>(null);
  readonly apiResponseStatus = signal<number | null>(null);
  readonly apiResponseMessage = signal<string | null>(null);
  readonly apiResponseTime = signal<string | null>(null);
  readonly copiedResponse = signal<boolean>(false);

  readonly fullTargetUrl = computed(() => {
    const base = this.baseUrl().endsWith('/') ? this.baseUrl().slice(0, -1) : this.baseUrl();
    return `${base}${this.targetEndpoint}`;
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

    // 2. Set total payable from query param or payload breakdown
    const qAmount = this.route.snapshot.queryParamMap.get('amount');
    if (qAmount && !isNaN(Number(qAmount))) {
      this.totalPayable.set(Number(qAmount));
    } else if (this.bookingPayload()) {
      const payload = this.bookingPayload();
      const onwardPax = payload.onwardKeys?.Passengers || [];
      let total = 0;
      onwardPax.forEach((p: any) => {
        total += (p.Fare?.BaseFare || 0) + (p.Fare?.Tax || 0);
        if (p.SeatDynamic?.[0]?.Price) total += p.SeatDynamic[0].Price;
        if (p.Baggage?.[0]?.Price) total += p.Baggage[0].Price;
        if (p.MealDynamic?.[0]?.Price) total += p.MealDynamic[0].Price;
      });
      if (total > 0) {
        this.totalPayable.set(total);
      } else if (payload.pricingBreakdown?.grandTotal) {
        this.totalPayable.set(payload.pricingBreakdown.grandTotal);
      }
    }

    // 3. Print the collected flight booking payload to browser console
    if (this.bookingPayload()) {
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
    const payload = this.bookingPayload();

    if (!payload) {
      this.apiCallStatus.set('ERROR');
      this.apiResponseMessage.set('Cannot dispatch request: Booking payload is empty or not found.');
      return;
    }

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
        this.apiCallStatus.set('SUCCESS');
        this.apiResponse.set(response);
        this.apiResponseStatus.set(response?.status || response?.statusCode || 200);
        this.apiResponseMessage.set(response?.message || 'Flight booking / price request processed successfully.');
        this.apiResponseTime.set(new Date().toLocaleTimeString());

        console.log('========================================================================');
        console.log('🎉 [makeFinalPriceRequest SUCCESS RESPONSE]:', response);
        console.log('========================================================================');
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

        this.apiResponse.set(errorData);
        this.apiResponseMessage.set(
          errorData?.message || errorData?.error || error?.message || 'Error occurred during makeFinalPriceRequest call.'
        );
        this.apiResponseTime.set(new Date().toLocaleTimeString());

        console.error('========================================================================');
        console.error('❌ [makeFinalPriceRequest ERROR RESPONSE]:', error);
        console.error('========================================================================');
      }
    });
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
    const flightId = this.bookingPayload()?.flightSummary?.flightId || 'FL-101';
    this.router.navigate(['/flights/passengers', flightId]);
  }

  processPayment(): void {
    console.log('✅ Payment initiated with booking payload:', this.bookingPayload());
    // Navigate to confirmation / my trips
    this.router.navigate(['/my-trips']);
  }
}
