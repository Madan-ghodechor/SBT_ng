import { Component, signal } from '@angular/core';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { AdminHotelListing } from '../models/admin.model';

@Component({
  selector: 'app-admin-hotels',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './admin-hotels.component.html',
  styleUrl: './admin-hotels.component.scss'
})
export class AdminHotelsComponent {
  readonly hotelListings = signal<AdminHotelListing[]>([
    {
      id: 'HL-01',
      hotelName: 'Taj Exotica Resort & Spa',
      city: 'Goa',
      roomsCount: 140,
      averageRate: 16500,
      status: 'ACTIVE'
    },
    {
      id: 'HL-02',
      hotelName: 'The Oberoi Amarvilas',
      city: 'Agra',
      roomsCount: 102,
      averageRate: 28000,
      status: 'ACTIVE'
    },
    {
      id: 'HL-03',
      hotelName: 'ITC Grand Chola',
      city: 'Chennai',
      roomsCount: 600,
      averageRate: 11000,
      status: 'ACTIVE'
    }
  ]);
}

