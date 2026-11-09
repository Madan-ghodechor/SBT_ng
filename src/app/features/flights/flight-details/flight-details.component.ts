import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, JsonPipe, SlicePipe } from '@angular/common';
import { FlightService } from '../services/flight.service';
import { FlightOffer, FlightSsrPayload } from '../models/flight.model';
import { PriceSummaryCardComponent } from '../../../shared/components/price-summary-card/price-summary-card.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [CommonModule, JsonPipe, SlicePipe, PriceSummaryCardComponent, LoadingSpinnerComponent],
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

  // Seat, Meal & Baggage (SSR) next API payload carried from flight-results
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);
  readonly showSsrPayloadJson = signal<boolean>(false);

  readonly totalBaseFare = computed(() => {
    return (this.flight()?.price?.basePrice || 0) + (this.returnFlight()?.price?.basePrice || 0);
  });

  readonly totalTaxes = computed(() => {
    return (this.flight()?.price?.taxes || 0) + (this.returnFlight()?.price?.taxes || 0);
  });

  readonly totalAmount = computed(() => {
    return (this.flight()?.price?.total || 0) + (this.returnFlight()?.price?.total || 0);
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'FL-101';
    this.flightId.set(id);
    this.loadDetails(id);

    // Retrieve and persist Seat, Meal & Baggage (SSR) payload carried from results page
    const navStatePayload = (history.state?.ssrPayload as FlightSsrPayload) || null;
    if (navStatePayload) {
      this.ssrPayload.set(navStatePayload);
      this.flightService.setSsrPayload(navStatePayload);
    } else {
      const stored = this.flightService.getSsrPayload();
      if (stored) {
        this.ssrPayload.set(stored);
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
  }

  toggleSsrJson(): void {
    this.showSsrPayloadJson.update((v) => !v);
  }

  proceedToPassengerDetails(): void {
    const payload = this.ssrPayload() || this.flightService.getSsrPayload();
    this.router.navigate(['/flights/passenger-details', this.flightId()], {
      state: {
        ssrPayload: payload,
        flight: this.flight(),
        returnFlight: this.returnFlight()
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
      }
      return;
    }

    this.isLoading.set(true);
    setTimeout(() => {
      const fallbackFlight: FlightOffer = {
        id,
        segments: [{
          flightNumber: '6E-204',
          airlineCode: '6E',
          airlineName: 'IndiGo',
          departureAirport: { code: 'DEL', name: 'Terminal 3, IGI Airport', city: 'Delhi', country: 'India', terminal: 'T3' },
          arrivalAirport: { code: 'BOM', name: 'Terminal 2, CSIA', city: 'Mumbai', country: 'India', terminal: 'T2' },
          departureTime: '06:00',
          arrivalTime: '08:10',
          durationMinutes: 130,
          aircraft: 'Airbus A320neo'
        }],
        totalDurationMinutes: 130,
        stops: 0,
        cabinClass: 'ECONOMY',
        fareClass: 'SuperSaver',
        price: { basePrice: 4200, taxes: 850, total: 5050, currency: 'INR' },
        availableSeats: 9,
        refundable: true,
        baggageAllowance: { cabin: '7 Kg', checkIn: '15 Kg' }
      };
      this.flight.set(fallbackFlight);
      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(fallbackFlight);
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
      }
      this.isLoading.set(false);
    }, 300);
  }
}
