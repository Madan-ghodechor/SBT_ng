import { Routes } from '@angular/router';
import { BookingComponent } from './booking.component';

export const BOOKING_ROUTES: Routes = [
  {
    path: '',
    component: BookingComponent
  },
  {
    path: 'final',
    loadComponent: () =>
      import('../flights/booking-final/booking-final.component').then((m) => m.BookingFinalComponent)
  },
  {
    path: 'confirmation',
    loadComponent: () =>
      import('../flights/booking-final/booking-final.component').then((m) => m.BookingFinalComponent)
  }
];

