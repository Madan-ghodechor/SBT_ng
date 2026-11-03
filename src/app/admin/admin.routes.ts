import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminBookingsComponent } from './bookings/admin-bookings.component';
import { AdminUsersComponent } from './users/admin-users.component';
import { AdminHotelsComponent } from './hotels/admin-hotels.component';
import { AdminFlightsComponent } from './flights/admin-flights.component';
import { AdminReportsComponent } from './reports/admin-reports.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'bookings',
    component: AdminBookingsComponent
  },
  {
    path: 'users',
    component: AdminUsersComponent
  },
  {
    path: 'hotels',
    component: AdminHotelsComponent
  },
  {
    path: 'flights',
    component: AdminFlightsComponent
  },
  {
    path: 'reports',
    component: AdminReportsComponent
  }
];

