import { Component, signal } from '@angular/core';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';

interface TripItem {
  id: string;
  bookingRef: string;
  type: 'FLIGHT' | 'HOTEL';
  title: string;
  subtitle: string;
  travelDate: string;
  status: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  amount: number;
}

@Component({
  selector: 'app-my-trips',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './my-trips.component.html',
  styleUrl: './my-trips.component.scss'
})
export class MyTripsComponent {
  readonly trips = signal<TripItem[]>([
    {
      id: 'TRIP-1',
      bookingRef: 'MMT84920482',
      type: 'FLIGHT',
      title: 'Delhi to Mumbai',
      subtitle: 'IndiGo 6E-204 (1 Adult)',
      travelDate: '15 Nov 2026',
      status: 'CONFIRMED',
      amount: 5050
    },
    {
      id: 'TRIP-2',
      bookingRef: 'MMT50392019',
      type: 'HOTEL',
      title: 'Taj Exotica Resort & Spa, Goa',
      subtitle: 'Deluxe Sea View Room (2 Nights)',
      travelDate: '28 Oct 2026',
      status: 'COMPLETED',
      amount: 33000
    }
  ]);
}

