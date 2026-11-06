import { Passenger } from '../../flights/models/flight.model';

export type BookingType = 'FLIGHT' | 'HOTEL';
export type BookingStatus = 'CONFIRMED' | 'PENDING' | 'CANCELLED' | 'FAILED';

export interface BookingRequest {
  bookingType: BookingType;
  referenceId: string; // flightId or hotelId
  bookingKey?: string;
  passengerKeys?: string[];
  passengers: Passenger[];
  contactEmail: string;
  contactPhone: string;
  totalAmount: number;
  currency: string;
  specialRequests?: string;
}

export interface BookingResponse {
  bookingId: string;
  bookingReferenceNumber: string; // PNR or Reservation Code
  bookingType: BookingType;
  status: BookingStatus;
  createdAt: string;
  totalAmount: number;
  currency: string;
}

