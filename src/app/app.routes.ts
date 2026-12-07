import { Routes } from '@angular/router';
import { CustomerLayoutComponent } from './layouts/customer-layout/customer-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  // Customer-facing portal layout
  {
    path: '',
    component: CustomerLayoutComponent,
    children: [
      // Primary default route: Opens the flagship Flights search & booking UI directly on /
      {
        path: '',
        loadChildren: () =>
          import('./features/flights/flights.routes').then((m) => m.FLIGHTS_ROUTES)
      },
      // Direct /flights route (also loads flight feature)
      {
        path: 'flights',
        loadChildren: () =>
          import('./features/flights/flights.routes').then((m) => m.FLIGHTS_ROUTES)
      },
      {
        path: 'hotels',
        loadChildren: () =>
          import('./features/hotels/hotels.routes').then((m) => m.HOTELS_ROUTES)
      },
      {
        path: 'booking',
        loadChildren: () =>
          import('./features/booking/booking.routes').then((m) => m.BOOKING_ROUTES)
      },
      {
        path: 'payments',
        loadChildren: () =>
          import('./features/payments/payments.routes').then((m) => m.PAYMENTS_ROUTES)
      },
      {
        path: 'my-trips',
        canActivate: [authGuard],
        loadChildren: () =>
          import('./features/my-trips/my-trips.routes').then((m) => m.MY_TRIPS_ROUTES)
      },
      {
        path: 'auth',
        loadChildren: () =>
          import('./features/authentication/authentication.routes').then((m) => m.AUTHENTICATION_ROUTES)
      },
      {
        path: 'offers',
        loadChildren: () =>
          import('./features/offers/offers.routes').then((m) => m.OFFERS_ROUTES)
      },
      {
        path: 'test',
        loadComponent: () =>
          import('./features/test/test.component').then((m) => m.TestComponent)
      }
    ]
  },

  // Separate Admin layout
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    loadChildren: () =>
      import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES)
  },

  // Fallback wildcard route
  {
    path: '**',
    redirectTo: ''
  }
];
