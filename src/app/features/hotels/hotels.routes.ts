import { Routes } from '@angular/router';
import { HotelSearchComponent } from './hotel-search/hotel-search.component';
import { HotelResultsComponent } from './hotel-results/hotel-results.component';
import { HotelDetailsComponent } from './hotel-details/hotel-details.component';

export const HOTELS_ROUTES: Routes = [
  {
    path: '',
    component: HotelSearchComponent
  },
  {
    path: 'search',
    component: HotelSearchComponent
  },
  {
    path: 'results',
    component: HotelResultsComponent
  },
  {
    path: 'details/:id',
    component: HotelDetailsComponent
  }
];

