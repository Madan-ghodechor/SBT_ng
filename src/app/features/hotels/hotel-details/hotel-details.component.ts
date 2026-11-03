import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HotelService } from '../services/hotel.service';
import { HotelDetail } from '../models/hotel.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [RouterLink, CurrencyFormatPipe, LoadingSpinnerComponent],
  templateUrl: './hotel-details.component.html',
  styleUrl: './hotel-details.component.scss'
})
export class HotelDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly hotelService = inject(HotelService);

  readonly hotel = signal<HotelDetail | null>(null);
  readonly isLoading = signal<boolean>(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'HTL-201';
    this.loadHotelDetails(id);
  }

  private loadHotelDetails(id: string): void {
    this.isLoading.set(true);
    setTimeout(() => {
      this.hotel.set({
        id,
        name: 'Taj Exotica Resort & Spa, Goa',
        starRating: 5,
        city: 'Goa',
        address: 'Calwaddo, Benaulim, Salcete, Goa 403716',
        location: { latitude: 15.253, longitude: 73.921 },
        thumbnailUrl: '',
        images: [],
        startingPricePerNight: 16500,
        userRating: 4.8,
        reviewsCount: 1420,
        description: 'Mediterranean-style resort sprawling across 56 acres of lush gardens along the pristine Benaulim beach.',
        amenities: ['Free WiFi', 'Private Beach Access', 'Jiva Spa', 'Outdoor Swimming Pool', '5 Fine Dining Restaurants'],
        roomOptions: [
          {
            id: 'RM-1',
            name: 'Deluxe Sea View Room',
            description: 'King bed, private balcony with Arabian sea view',
            maxGuests: 3,
            pricePerNight: 16500,
            freeCancellation: true,
            breakfastIncluded: true,
            availableRooms: 4
          },
          {
            id: 'RM-2',
            name: 'Luxury Villa with Plunge Pool',
            description: 'Exclusive villa with personal plunge pool and butler service',
            maxGuests: 4,
            pricePerNight: 28000,
            freeCancellation: true,
            breakfastIncluded: true,
            availableRooms: 2
          }
        ],
        policies: {
          checkInTime: '14:00',
          checkOutTime: '12:00',
          cancellationPolicy: 'Free cancellation up to 48 hours before check-in.'
        }
      });
      this.isLoading.set(false);
    }, 300);
  }
}

