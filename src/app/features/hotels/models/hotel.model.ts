import { GeoLocation } from '../../../shared/models/common.model';

export interface HotelSearchParams {
  city: string;
  checkInDate: string;
  checkOutDate: string;
  roomsCount: number;
  guestsCount: number;
  priceMin?: number;
  priceMax?: number;
  starRating?: number[];
}

export interface RoomOption {
  id: string;
  name: string;
  description: string;
  maxGuests: number;
  pricePerNight: number;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  availableRooms: number;
}

export interface HotelSummary {
  id: string;
  name: string;
  starRating: number;
  city: string;
  address: string;
  location: GeoLocation;
  thumbnailUrl: string;
  images: string[];
  startingPricePerNight: number;
  userRating: number;
  reviewsCount: number;
  amenities: string[];
}

export interface HotelDetail extends HotelSummary {
  description: string;
  roomOptions: RoomOption[];
  policies: {
    checkInTime: string;
    checkOutTime: string;
    cancellationPolicy: string;
  };
}

