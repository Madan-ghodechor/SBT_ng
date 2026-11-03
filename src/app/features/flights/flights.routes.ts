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
    path: 'passenger-details/:id',
    component: PassengerDetailsComponent
  }
];

