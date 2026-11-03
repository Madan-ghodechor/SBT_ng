import { Component, signal } from '@angular/core';

interface OfferCard {
  id: string;
  code: string;
  category: 'FLIGHT' | 'HOTEL' | 'BANK';
  title: string;
  description: string;
  validTill: string;
}

@Component({
  selector: 'app-offers',
  standalone: true,
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.scss'
})
export class OffersComponent {
  readonly offers = signal<OfferCard[]>([
    {
      id: 'OFF-1',
      code: 'FLYMMT',
      category: 'FLIGHT',
      title: 'Flat 12% OFF on Domestic Flights',
      description: 'Valid on bookings via ICICI and HDFC Credit Cards. Max discount up to ₹1,500.',
      validTill: '31 Dec 2026'
    },
    {
      id: 'OFF-2',
      code: 'STAYLUXE',
      category: 'HOTEL',
      title: 'Up to 25% OFF on 5-Star Resorts',
      description: 'Book premium properties and enjoy free breakfast, spa vouchers and flexible cancellations.',
      validTill: '15 Jan 2027'
    },
    {
      id: 'OFF-3',
      code: 'INTLSAVER',
      category: 'FLIGHT',
      title: 'Save ₹5,000 on International Flights',
      description: 'Applicable on round trips to Dubai, Singapore, London, and Bangkok.',
      validTill: '28 Feb 2027'
    }
  ]);
}

