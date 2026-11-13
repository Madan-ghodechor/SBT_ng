import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PriceSummaryCardComponent } from '../../shared/components/price-summary-card/price-summary-card.component';
import { BookingService } from './services/booking.service';
import { FlightService } from '../flights/services/flight.service';
import { BookingRequest } from './models/booking.model';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, PriceSummaryCardComponent],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent implements OnInit {
  protected readonly Math = Math;
  private readonly router = inject(Router);
  protected readonly bookingService = inject(BookingService);
  protected readonly flightService = inject(FlightService);

  readonly draft = signal<BookingRequest | null>(null);
  readonly isCreatingBooking = signal<boolean>(false);

  ngOnInit(): void {
    // 1. Read draft from BookingService or history state
    const savedDraft = this.bookingService.currentBookingDraft() || (history.state?.bookingDraft as BookingRequest) || null;
    if (savedDraft) {
      this.draft.set(savedDraft);
    }
  }

  proceedToPayment(): void {
    const currentDraft = this.draft();
    const amount = currentDraft?.totalAmount || 5050;
    const ref = currentDraft?.bookingKey || ('BK-' + Date.now());

    if (currentDraft) {
      this.isCreatingBooking.set(true);
      // Next API call: Submit booking draft with mapped unique passenger keys to the backend
      this.bookingService.createBooking(currentDraft).subscribe({
        next: (response) => {
          this.isCreatingBooking.set(false);
          this.router.navigate(['/payments'], {
            queryParams: {
              amount,
              ref: response?.data?.bookingReferenceNumber || ref
            }
          });
        },
        error: () => {
          this.isCreatingBooking.set(false);
          // If mock or offline, proceed to payment with ref
          this.router.navigate(['/payments'], {
            queryParams: { amount, ref }
          });
        }
      });
    } else {
      this.router.navigate(['/payments'], {
        queryParams: { amount: 5050, ref }
      });
    }
  }

  backToFlightSelection(): void {
    this.router.navigate(['/flights/results']);
  }

  backToPassengerDetails(): void {
    const flightId = this.draft()?.referenceId || 'FL-101';
    this.router.navigate(['/flights/passenger-details', flightId]);
  }

  onPrevStep(): void {
    this.backToPassengerDetails();
  }

  onNextStep(): void {
    this.proceedToPayment();
  }
}
