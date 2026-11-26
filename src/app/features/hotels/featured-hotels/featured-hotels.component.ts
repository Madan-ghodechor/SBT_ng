import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HotelSummary } from '../models/hotel.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';

const DEFAULT_FEATURED_HOTELS: HotelSummary[] = [
  {
    id: 'HTL-201',
    name: 'Taj Exotica Resort & Spa',
    starRating: 5,
    city: 'Goa',
    address: 'Benaulim Beach, South Goa',
    location: { latitude: 15.253, longitude: 73.921 },
    thumbnailUrl: '',
    images: [],
    startingPricePerNight: 16500,
    userRating: 4.8,
    reviewsCount: 1420,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Beachfront']
  },
  {
    id: 'HTL-202',
    name: 'The Taj Mahal Palace',
    starRating: 5,
    city: 'Mumbai',
    address: 'Apollo Bunder, Colaba, Mumbai',
    location: { latitude: 18.9217, longitude: 72.8332 },
    thumbnailUrl: '',
    images: [],
    startingPricePerNight: 22000,
    userRating: 4.9,
    reviewsCount: 3150,
    amenities: ['Free WiFi', 'Sea View', 'Spa', 'Fine Dining']
  },
  {
    id: 'HTL-203',
    name: 'Rambagh Palace',
    starRating: 5,
    city: 'Jaipur',
    address: 'Bhawani Singh Road, Jaipur',
    location: { latitude: 26.8982, longitude: 75.8081 },
    thumbnailUrl: '',
    images: [],
    startingPricePerNight: 28500,
    userRating: 4.9,
    reviewsCount: 1890,
    amenities: ['Heritage', 'Royal Spa', 'Pool', 'Garden']
  },
  {
    id: 'HTL-204',
    name: 'The Leela Palace',
    starRating: 5,
    city: 'Bengaluru',
    address: 'Old Airport Road, Bengaluru',
    location: { latitude: 12.9606, longitude: 77.6484 },
    thumbnailUrl: '',
    images: [],
    startingPricePerNight: 14500,
    userRating: 4.7,
    reviewsCount: 1240,
    amenities: ['Free WiFi', 'Infinity Pool', 'Gym', 'Business Center']
  }
];

@Component({
  selector: 'app-featured-hotels',
  standalone: true,
  imports: [RouterLink, CurrencyFormatPipe],
  templateUrl: './featured-hotels.component.html',
  styleUrl: './featured-hotels.component.scss'
})
export class FeaturedHotelsComponent {
  readonly title = input<string>('Featured Hotels & Stays');
  readonly subtitle = input<string>('Handpicked top-rated properties for your next getaway');
  readonly hotels = input<HotelSummary[]>(DEFAULT_FEATURED_HOTELS);

  readonly selectedCity = signal<string>('All');

  readonly cities = computed<string[]>(() => {
    const uniqueCities = Array.from(new Set(this.hotels().map((h) => h.city)));
    return ['All', ...uniqueCities];
  });

  readonly filteredHotels = computed<HotelSummary[]>(() => {
    const city = this.selectedCity();
    if (city === 'All') {
      return this.hotels();
    }
    return this.hotels().filter((hotel) => hotel.city === city);
  });

  selectCity(city: string): void {
    this.selectedCity.set(city);
  }

  getStarDisplay(rating: number): string {
    return '★'.repeat(Math.max(0, Math.min(5, Math.round(rating))));
  }
}
