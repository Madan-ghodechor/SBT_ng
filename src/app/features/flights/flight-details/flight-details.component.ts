import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FlightService } from '../services/flight.service';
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
export class FlightDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);

  readonly flightId = signal<string>('');
  readonly flight = signal<FlightOffer | null>(null);
  readonly returnFlight = signal<FlightOffer | null>(null);
  readonly isLoading = signal<boolean>(false);

  // Seat, Meal & Baggage (SSR) payload carried from results page
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);
  readonly showSsrPayloadJson = signal<boolean>(false);

  // makePriceRequest API State
  readonly isPriceRequestLoading = this.flightService.isMakePriceRequestLoading;
  readonly priceRequestResponse = this.flightService.makePriceRequestResponse;
  readonly showPriceResponseJson = signal<boolean>(false);

  // MakeMyTrip Add-ons Navigation Tab
  readonly activeTab = signal<'seat' | 'baggage' | 'meals' | 'services' | 'rules'>('seat');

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

  // Aircraft Seat Rows (A320 fuselage layout)
  readonly aircraftRows = computed<ProcessedSeatRow[]>(() => {
    const rawRows = this.flightSsr()?.SeatDynamic?.[0]?.SegmentSeat?.[0]?.RowSeats;
    if (!Array.isArray(rawRows) || rawRows.length === 0) {
      return [];
    }

    const processed: ProcessedSeatRow[] = [];
    rawRows.forEach((rowObj: any) => {
      const seats: SsrSeatItem[] = rowObj?.Seats || [];
      if (!seats || seats.length === 0) return;
      const rowNo = String(seats[0]?.RowNo || '').trim();
      // Skip Row 0 (dummy aisle row or NoSeat placeholder)
      if (rowNo === '0' || seats[0]?.Code === 'NoSeat') return;

      const isExitRow = rowNo === '1' || rowNo === '12' || rowNo === '13';
      const leftSeats = seats.filter(s => s.SeatNo === 'A' || s.SeatNo === 'B' || s.SeatNo === 'C');
      const rightSeats = seats.filter(s => s.SeatNo === 'D' || s.SeatNo === 'E' || s.SeatNo === 'F');

      processed.push({
        rowNo,
        isExitRow,
        leftSeats,
        rightSeats
      });
    });

    return processed;
  });

  // Excess Baggage Options directly from FlightSSR_Response.Baggage
  readonly baggageOptions = computed<SsrBaggageOption[]>(() => {
    const rawBaggage = this.flightSsr()?.Baggage?.[0];
    return Array.isArray(rawBaggage) ? rawBaggage : [];
  });

  // In-flight Meal Options directly from FlightSSR_Response.MealDynamic
  readonly mealOptions = computed<SsrMealOption[]>(() => {
    const rawMeals = this.flightSsr()?.MealDynamic?.[0];
    const parsed: SsrMealOption[] = [];
    if (Array.isArray(rawMeals)) {
      rawMeals.forEach((item: any) => {
        const m = item?.Meal || item;
        if (m && m.Code && m.Code !== 'NoMeal') {
          parsed.push({
            AirlineCode: m.AirlineCode || this.flight()?.segments[0]?.airlineCode || '',
            FlightNumber: m.FlightNumber || this.flight()?.segments[0]?.flightNumber || '',
            Code: m.Code,
            AirlineDescription: m.AirlineDescription || m.Code,
            Price: Number(m.Price) || 0,
            Currency: m.Currency || 'INR',
            isVeg: !String(m.AirlineDescription || m.Code).toLowerCase().includes('chicken') &&
                   !String(m.AirlineDescription || m.Code).toLowerCase().includes('mutton') &&
                   !String(m.AirlineDescription || m.Code).toLowerCase().includes('fish')
          });
        }
      });
    }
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
    if (this.confirmedFare()?.BaseFare) {
      return Number(this.confirmedFare().BaseFare);
    }
    return (this.flight()?.price?.basePrice || 0) + (this.returnFlight()?.price?.basePrice || 0);
  });

  readonly taxes = computed(() => {
    if (this.confirmedFare()?.Tax) {
      return Number(this.confirmedFare().Tax);
    }
    return (this.flight()?.price?.taxes || 0) + (this.returnFlight()?.price?.taxes || 0);
  });

  readonly seatPrice = computed(() => this.selectedSeat()?.Price || 0);
  readonly baggagePrice = computed(() => this.selectedBaggage()?.Price || 0);
  readonly mealPrice = computed(() => this.selectedMeal()?.Price || 0);
  readonly servicesPrice = computed(() => {
    return this.selectedSpecialServices().reduce((sum, s) => sum + (s.Price || 0), 0);
  });

  readonly totalAddons = computed(() => {
    return this.seatPrice() + this.baggagePrice() + this.mealPrice() + this.servicesPrice();
  });

  readonly grandTotal = computed(() => {
    const gross = this.baseFare() + this.taxes() + this.totalAddons();
    return Math.max(0, gross - this.couponDiscount());
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'FL-101';
    this.flightId.set(id);
    this.loadDetails(id);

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

    // 2. Call makePriceRequest API on details page with the generated payload
    if (activePayload) {
      this.executeMakePriceRequest(activePayload);
    }
  }

  executeMakePriceRequest(payload: FlightSsrPayload): void {
    if (!payload?.onwardKeys?.key) {
      return;
    }

    this.flightService.makePriceRequest(payload).subscribe({
      next: (response) => {
        const onward = response?.onward || response?.data?.onward;
        const fq = onward?.FareQuote_Response || response?.FareQuote_Response;
        const fare = fq?.Results?.Fare;
        const seg = fq?.Results?.Segments?.[0]?.[0];
        const currentFlight = this.flight();

        if (currentFlight && fare) {
          currentFlight.price.basePrice = Number(fare.BaseFare || currentFlight.price.basePrice);
          currentFlight.price.taxes = Number(fare.Tax || currentFlight.price.taxes);
          currentFlight.price.total = Number(fare.PublishedFare || currentFlight.price.total);

          if (seg) {
            if (seg.Airline?.AirlineName) currentFlight.segments[0].airlineName = seg.Airline.AirlineName;
            if (seg.Airline?.FlightNumber) currentFlight.segments[0].flightNumber = `${seg.Airline.AirlineCode || '6E'} ${seg.Airline.FlightNumber}`;
            if (seg.Craft) currentFlight.segments[0].aircraft = `Airbus A${seg.Craft}`;
            if (seg.Origin?.Airport?.AirportName) currentFlight.segments[0].departureAirport.name = seg.Origin.Airport.AirportName;
            if (seg.Destination?.Airport?.AirportName) currentFlight.segments[0].arrivalAirport.name = seg.Destination.Airport.AirportName;
            if (seg.Origin?.DepTime) {
              const d = seg.Origin.DepTime.split('T')[1];
              if (d) currentFlight.segments[0].departureTime = d.substring(0, 5);
            }
            if (seg.Destination?.ArrTime) {
              const a = seg.Destination.ArrTime.split('T')[1];
              if (a) currentFlight.segments[0].arrivalTime = a.substring(0, 5);
            }
            if (seg.Duration) currentFlight.totalDurationMinutes = Number(seg.Duration);
            if (seg.Baggage) currentFlight.baggageAllowance.checkIn = seg.Baggage;
            if (seg.CabinBaggage) currentFlight.baggageAllowance.cabin = seg.CabinBaggage;
          }

          this.flight.set({ ...currentFlight });
        }
      }
    });
  }

  // Seat Selection Handlers
  selectSeat(seat: SsrSeatItem): void {
    if (seat.AvailablityType === 1 || seat.Code === 'NoSeat') {
      return;
    }
    if (this.selectedSeat()?.Code === seat.Code) {
      this.selectedSeat.set(null);
    } else {
      this.selectedSeat.set(seat);
    }
  }

  clearSeat(): void {
    this.selectedSeat.set(null);
  }

  isSeatSelected(seat: SsrSeatItem): boolean {
    return this.selectedSeat()?.Code === seat.Code;
  }

  getSeatClass(seat: SsrSeatItem): string {
    if (seat.AvailablityType === 1) return 'seat-occupied';
    if (this.isSeatSelected(seat)) return 'seat-selected';
    if (seat.Price === 0) return 'seat-free';
    if (seat.Price >= 1200) return 'seat-legroom';
    return 'seat-standard';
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
    const payload = this.ssrPayload() || this.flightService.getSsrPayload();
    const selections = {
      seat: this.selectedSeat(),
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

  private loadDetails(id: string): void {
    const cached = this.flightService.searchResults().find(f => f.id === id)
      || this.flightService.selectedFlight();
    if (cached) {
      this.flight.set(cached);
      this.isLoading.set(false);
      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(cached, undefined, undefined, this.returnFlight() || undefined);
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
        this.executeMakePriceRequest(payload);
      }
      return;
    }

    this.isLoading.set(true);
    setTimeout(() => {
      const fallbackFlight: FlightOffer = {
        id,
        segments: [{
          flightNumber: '6E 955',
          airlineCode: '6E',
          airlineName: 'IndiGo',
          departureAirport: { code: 'DEL', name: 'Indira Gandhi Airport', city: 'Delhi', country: 'India', terminal: '1' },
          arrivalAirport: { code: 'NMI', name: 'Navi Mumbai International', city: 'Mumbai', country: 'India', terminal: '' },
          departureTime: '19:30',
          arrivalTime: '21:35',
          durationMinutes: 125,
          aircraft: 'Airbus A320'
        }],
        totalDurationMinutes: 125,
        stops: 0,
        cabinClass: 'ECONOMY',
        fareClass: 'Saver (Regular)',
        price: { basePrice: 3782, taxes: 1841, total: 5623, currency: 'INR' },
        availableSeats: 9,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg', checkIn: '15 Kg' }
      };
      this.flight.set(fallbackFlight);
      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(fallbackFlight);
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
        this.executeMakePriceRequest(payload);
      }
      this.isLoading.set(false);
    }, 200);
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
