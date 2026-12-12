import { Routes } from '@angular/router';
import { FlightSearchComponent } from './flight-search/flight-search.component';
import { FlightResultsComponent } from './flight-results/flight-results.component';
import { FlightDetailsComponent } from './flight-details/flight-details.component';
import { PassengerDetailsComponent } from './passenger-details/passenger-details.component';

export const FLIGHTS_ROUTES: Routes = [
  {
    path: '',
    component: FlightSearchComponent
  },
  {
    path: 'search',
    component: FlightSearchComponent
  },
  {
    path: 'results',
    component: FlightResultsComponent
  },
  {
    path: 'details/:id',
    component: FlightDetailsComponent
  },
  {
    path: 'round-trip-details/:id',
    loadComponent: () =>
      import('./round-trip-details/round-trip-details.component').then((m) => m.RoundTripDetailsComponent)
  },
  {
    path: 'passenger-details/:id',
    component: PassengerDetailsComponent
  },
  {
    path: 'booking-final',
    loadComponent: () =>
      import('./booking-final/booking-final.component').then((m) => m.BookingFinalComponent)
  },
  {
    path: 'booking-final/:traceId',
    loadComponent: () =>
      import('./booking-final/booking-final.component').then((m) => m.BookingFinalComponent)
  },
  {
    path: 'round-trip-booking-final',
    loadComponent: () =>
      import('./round-trip-booking-final/round-trip-booking-final.component').then((m) => m.RoundTripBookingFinalComponent)
  },
  {
    path: 'round-trip-booking-final/:traceId',
    loadComponent: () =>
      import('./round-trip-booking-final/round-trip-booking-final.component').then((m) => m.RoundTripBookingFinalComponent)
  },
  {
    path: 'booking-confirmation',
    loadComponent: () =>
      import('./booking-final/booking-final.component').then((m) => m.BookingFinalComponent)
  }
];

