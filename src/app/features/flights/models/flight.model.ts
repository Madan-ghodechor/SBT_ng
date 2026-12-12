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

export interface SsrSeatItem {
  AirlineCode: string;
  FlightNumber: string;
  CraftType?: string;
  Origin: string;
  Destination: string;
  AvailablityType: number | string; // TBO AvailablityType: Notset = 0, Open = 1, Reserved = 3, Blocked = 4, NoSeatAtThisLocation = 5
  Description?: number;
  Code: string;            // e.g. "1A", "12C", "NoSeat"
  RowNo: string;           // "1", "2", ... "31"
  SeatNo: string | null;   // "A", "B", "C", "D", "E", "F"
  SeatType: number;        // 1 = Window, 2 = Aisle, 3 = Middle, 22 = Extra Legroom, etc.
  SeatWayType?: number;
  Compartment?: number;
  Deck?: number;
  Currency: string;
  Price: number;
}

export interface SsrRowSeat {
  Seats: SsrSeatItem[];
}

export interface SsrBaggageOption {
  AirlineCode: string;
  FlightNumber: string;
  WayType?: number;
  Code: string;
  Description?: number;
  Weight: number;
  Currency: string;
  Price: number;
  Origin: string;
  Destination: string;
  Text?: string;
}

export interface SsrMealOption {
  AirlineCode?: string;
  FlightNumber?: string;
  WayType?: number;
  Code: string;
  Description?: number;
  AirlineDescription?: string;
  Quantity?: number;
  Currency?: string;
  Price: number;
  Origin?: string;
  Destination?: string;
  isVeg?: boolean;
}

export interface SsrSpecialService {
  Origin: string;
  Destination: string;
  DepartureTime?: string;
  AirlineCode: string;
  FlightNumber: string;
  Code: string;
  ServiceType?: number;
  Text: string;
  WayType?: number;
  Currency: string;
  Price: number;
}

export interface MiniFareRuleItem {
  JourneyPoints?: string;
  Type: 'Cancellation' | 'Reissue' | string;
  From: string;
  To: string;
  Unit: string;
  Details: string;
  OnlineReissueAllowed?: boolean;
  OnlineRefundAllowed?: boolean;
}

export interface SsrBookingSelections {
  seat?: SsrSeatItem | null;
  baggage?: SsrBaggageOption | null;
  meal?: SsrMealOption | null;
  seats?: Record<number, SsrSeatItem | null>;
  baggages?: Record<number, SsrBaggageOption | null>;
  meals?: Record<number, SsrMealOption | null>;
  returnBaggages?: Record<number, any>;
  returnMeals?: Record<number, any>;
  specialServices?: SsrSpecialService[];
}

export interface MealSelectionPassenger {
  index: number;
  name: string;
  title?: string;
  type?: string;
  key?: string;
  code?: string;
}

export interface SeatMapPassengerItem {
  Code: string;          // e.g. "ADT"
  Key: string;           // e.g. "qfqMC1PXSBsqh0ln2TYAAA=="
  Prefix: string;        // e.g. "Mr", "Ms", "Mrs", "Master"
  First: string;         // e.g. "Madan"
  Last: string;          // e.g. "Ghodechor"
  DateOfBirth: string;   // ISO format e.g. "1927-11-09T00:00:00"
  ContactNo: string;     // with country code e.g. "919191919399"
  Email: string;         // e.g. "madan.ghodechor@cotrav.co"
  PassportExpiry?: string;
  PassportNo?: string;
  Gender?: string;       // "Male" | "Female" | "Other"
  selectedSeat?: SsrSeatItem | null;
}

export interface SeatMapRequestPayload {
  onwardKeys: {
    key: string;
    traceId: string;
    isLCC: boolean;
  };
  returnKeys?: {
    key: string;
    traceId: string;
    isLCC: boolean;
  };
  passengerDetails: SeatMapPassengerItem[];
}

export interface MakePriceKeys {
  traceId: string;
  key: string;
  isLCC: boolean;
  passengerKeys?: string[];
}

export interface GstDetails {
  useGst: boolean;
  gstin: string;
  companyName: string;
  companyAddress: string;
  contactNumber: string;
  countryCode?: string;
  email?: string;
}




