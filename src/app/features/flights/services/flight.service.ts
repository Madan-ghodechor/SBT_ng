import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../../core/models/api-response.model';
import { FlightOffer, FlightSearchParams } from '../models/flight.model';
import { Airport } from '../../../shared/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private readonly apiService = inject(ApiService);

  // Signal state for active search parameters and search results
  readonly currentSearch = signal<FlightSearchParams | null>(null);
  readonly selectedFlight = signal<FlightOffer | null>(null);
  readonly searchResults = signal<FlightOffer[]>([]);
  readonly isLoading = signal<boolean>(false);

  searchFlights(params: FlightSearchParams): Observable<ApiResponse<FlightOffer[]>> {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post<ApiResponse<FlightOffer[]>>(API_ENDPOINTS.FLIGHTS.SEARCH, params);
  }

  getFlightDetails(id: string): Observable<ApiResponse<FlightOffer>> {
    return this.apiService.get<ApiResponse<FlightOffer>>(API_ENDPOINTS.FLIGHTS.DETAILS(id));
  }

  getAirports(): Observable<ApiResponse<Airport[]>> {
    return this.apiService.get<ApiResponse<Airport[]>>(API_ENDPOINTS.FLIGHTS.AIRPORTS);
  }

  getAllAirportsFromApi(): Observable<any[]> {
    return this.apiService.get<any[]>('https://trialapp.in/sbt/api/all_airports');
  }
}

