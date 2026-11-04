import { Airport } from '../../../shared/models/common.model';

export interface AirportOption {
  id?: number | string;
  code: string;
  city: string;
  airport: string;
  country: string;
  name?: string;
  state?: string;
  [key: string]: any;
}

export type TripType = 'ONE_WAY' | 'ROUND_TRIP';
export type CabinClass = 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';

export interface FlightSearchParams {
  origin: string; // airport code e.g. DEL
  destination: string; // airport code e.g. BOM
  departureDate: string;
  returnDate?: string;
  tripType: TripType;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  cabinClass: CabinClass;
}

export interface FlightSegment {
  flightNumber: string;
  airlineCode: string;
  airlineName: string;
  airlineLogoUrl?: string;
  departureAirport: Airport;
  arrivalAirport: Airport;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  aircraft: string;
}

export interface FlightOffer {
  id: string;
  segments: FlightSegment[];
  totalDurationMinutes: number;
  stops: number;
  cabinClass: CabinClass;
  price: {
    basePrice: number;
    taxes: number;
    total: number;
    currency: string;
  };
  availableSeats: number;
  refundable: boolean;
  baggageAllowance: {
    cabin: string;
    checkIn: string;
  };
}

export interface Passenger {
  title: 'Mr' | 'Ms' | 'Mrs' | 'Master';
  firstName: string;
  lastName: string;
  type: 'ADULT' | 'CHILD' | 'INFANT';
  dateOfBirth?: string;
  passportNumber?: string;
  passportExpiry?: string;
  seatNumber?: string;
}

