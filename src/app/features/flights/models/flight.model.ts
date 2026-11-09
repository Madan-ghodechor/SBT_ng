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

export interface FlightSearchApiPayload {
  JourneyType: number;       // 1 = OneWay, 2 = RoundTrip
  adultCount: number;
  cabinClass: string;        // "Economy" | "Premium Economy" | "Business" | "First Class"
  childCount: number;
  departureDate: string;     // "YYYY-MM-DD"
  destination: string;       // IATA Airport Code e.g. "BOM"
  flighttype: 'Domestic' | 'International';
  infantCount: number;
  origin: string;            // IATA Airport Code e.g. "PNQ"
  returnDate: string;        // "YYYY-MM-DD" or ""
}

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
  fareClass?: string;
  unique_id?: string;
  tracePrice?: string;
  traceSearch?: string;
  traceOption?: string;
  trace_price?: string;
  trace_search?: string;
  trace_option?: string;
  source_type?: string;
  flighttype?: string;
  isLCC?: boolean;
  baggageAllowance: {
    cabin: string;
    checkIn: string;
  };
}

export interface SearchFlightsResult {
  onward: FlightOffer[];
  returnFlights: FlightOffer[];
}

export interface CachedSearchState {
  requestKey: string;
  payload: FlightSearchApiPayload;
  result: SearchFlightsResult;
  timestamp: number;
}

export interface PassengerDetailItem {
  Code: string;
  Key: string;
}

export interface GenerateKeysRequestPayload {
  ADT: number;
  CNN: number;
  INF: number;
}

export interface GeneratePassengerKeysOptions {
  ADT?: number;
  CNN?: number;
  INF?: number;
  adt?: number;
  cnn?: number;
  inf?: number;
  passengerCount?: number;
}

export interface Passenger {
  passengerKey?: string;
  title: 'Mr' | 'Ms' | 'Mrs' | 'Master';
  firstName: string;
  lastName: string;
  type: 'ADULT' | 'CHILD' | 'INFANT';
  dateOfBirth?: string;
  passportNumber?: string;
  passportExpiry?: string;
  seatNumber?: string;
}

export interface PolicyTimeWindow {
  From: string;
  To: string;
  Unit?: string;
  Details: string;
  Note?: string;
  DepartureType?: string;
}

export interface PolicyCancellationRule {
  timeframe: string;
  cancellationFee: string;
  rescheduleFee: string;
  note?: string;
}

export interface FlightPolicyDto {
  airlineName: string;
  fareClass: string;
  sourceType: string;
  fareBasisCode?: string;
  isNonRefundable: boolean;
  cabinBaggage: string;
  checkInBaggage: string;
  mealsIncluded?: string;
  seatsIncluded?: string;
  inclusions: string[];
  cancellationRules: PolicyCancellationRule[];
  rawDetailHtml?: string;
  rawResponse?: any;
}

export interface CancellationPoliciesPayload {
  onwardKeys: {
    key: string;
    traceId: string;
    source_type: string;
    flighttype: string;
    isLCC: boolean;
    FareClass: string;
    airline_name: string;
    origin: string;
    destination: string;
  };
  passengerDetails: Array<{
    Code: string;
    Key: string;
  }>;
}

export interface SsrFlightKeyItem {
  key: string;
  traceId: string;
  source_type: string;
  origin: string;
  destination: string;
  flighttype?: string;
  isLCC?: boolean;
  FareClass?: string;
  airline_name?: string;
}

export interface FlightSsrPayload {
  onwardKeys: SsrFlightKeyItem;
  returnKeys?: SsrFlightKeyItem;
  passengerDetails: Array<{
    Code: string;
    Key: string;
  }>;
}


