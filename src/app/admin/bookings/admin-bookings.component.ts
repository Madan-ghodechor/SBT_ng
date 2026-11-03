import { Component, signal } from '@angular/core';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { AdminBookingOverview } from '../models/admin.model';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './admin-bookings.component.html',
  styleUrl: './admin-bookings.component.scss'
})
export class AdminBookingsComponent {
  readonly bookings = signal<AdminBookingOverview[]>([
    {
      id: 'BK-901',
      customerName: 'Rahul Sharma',
      customerEmail: 'rahul.s@example.com',
      bookingType: 'FLIGHT',
      bookingDate: '2026-11-01',
      amount: 5050,
      status: 'CONFIRMED'
    },
    {
      id: 'BK-902',
      customerName: 'Priya Patel',
      customerEmail: 'priya.p@example.com',
      bookingType: 'HOTEL',
      bookingDate: '2026-11-02',
      amount: 33000,
      status: 'CONFIRMED'
    },
    {
      id: 'BK-903',
      customerName: 'Amit Verma',
      customerEmail: 'amit.v@example.com',
      bookingType: 'FLIGHT',
      bookingDate: '2026-10-31',
      amount: 8900,
      status: 'CANCELLED'
    }
  ]);
}

