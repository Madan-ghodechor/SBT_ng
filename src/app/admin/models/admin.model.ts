export interface AdminDashboardStats {
  totalRevenue: number;
  totalBookings: number;
  activeUsers: number;
  flightBookingsCount: number;
  hotelBookingsCount: number;
  cancellationRate: number;
}

export interface AdminBookingOverview {
  id: string;
  customerName: string;
  customerEmail: string;
  bookingType: 'FLIGHT' | 'HOTEL';
  bookingDate: string;
  amount: number;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
}

export interface AdminFlightRoute {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  dailyFrequency: number;
  active: boolean;
}

export interface AdminHotelListing {
  id: string;
  hotelName: string;
  city: string;
  roomsCount: number;
  averageRate: number;
  status: 'ACTIVE' | 'MAINTENANCE' | 'INACTIVE';
}

