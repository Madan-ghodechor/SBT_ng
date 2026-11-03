import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HotelService } from '../services/hotel.service';
import { HotelSummary } from '../models/hotel.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-hotel-results',
  standalone: true,
  imports: [RouterLink, CurrencyFormatPipe, LoadingSpinnerComponent],
  templateUrl: './hotel-results.component.html',
  styleUrl: './hotel-results.component.scss'
})
export class HotelResultsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly hotelService = inject(HotelService);

  readonly destination = signal<string>('Goa');
  readonly hotels = signal<HotelSummary[]>([]);
  readonly isLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.destination.set(params['city'] || 'Goa');
      this.loadHotels();
    });
  }

  getStarDisplay(rating: number): string {
    return '★'.repeat(rating);
  }

  private loadHotels(): void {
    this.isLoading.set(true);
    setTimeout(() => {
      this.hotels.set([
        {
          id: 'HTL-201',
          name: 'Taj Exotica Resort & Spa',
          starRating: 5,
          city: this.destination(),
          address: 'Benaulim Beach, South Goa',
          location: { latitude: 15.253, longitude: 73.921 },
          thumbnailUrl: 'assets/images/hotels/taj.jpg',
          images: [],
          startingPricePerNight: 16500,
          userRating: 4.8,
          reviewsCount: 1420,
          amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Beachfront', 'Restaurant']
        },
        {
          id: 'HTL-202',
          name: 'Grand Hyatt Resort',
          starRating: 5,
          city: this.destination(),
          address: 'Bambolim, North Goa',
          location: { latitude: 15.441, longitude: 73.856 },
          thumbnailUrl: 'assets/images/hotels/hyatt.jpg',
          images: [],
          startingPricePerNight: 12000,
          userRating: 4.6,
          reviewsCount: 980,
          amenities: ['Free WiFi', 'Infinity Pool', 'Gym', 'Bar', 'Spa']
        }
      ]);
      this.isLoading.set(false);
    }, 400);
  }
}
