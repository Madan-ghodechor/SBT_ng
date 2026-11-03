import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PriceSummaryCardComponent } from '../../shared/components/price-summary-card/price-summary-card.component';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [PriceSummaryCardComponent],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent {
  private readonly router = inject(Router);

  proceedToPayment(): void {
    this.router.navigate(['/payments'], {
      queryParams: { amount: 5050, ref: 'BK-' + Date.now() }
    });
  }
}

