import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../../core/models/api-response.model';
import { HotelDetail, HotelSearchParams, HotelSummary } from '../models/hotel.model';
import { CityDestination } from '../../../shared/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private readonly apiService = inject(ApiService);

  readonly currentSearch = signal<HotelSearchParams | null>(null);
  readonly selectedHotel = signal<HotelDetail | null>(null);
  readonly searchResults = signal<HotelSummary[]>([]);
  readonly isLoading = signal<boolean>(false);

  searchHotels(params: HotelSearchParams): Observable<ApiResponse<HotelSummary[]>> {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post<ApiResponse<HotelSummary[]>>(API_ENDPOINTS.HOTELS.SEARCH, params);
  }

  getHotelDetails(id: string): Observable<ApiResponse<HotelDetail>> {
    return this.apiService.get<ApiResponse<HotelDetail>>(API_ENDPOINTS.HOTELS.DETAILS(id));
  }

  getPopularCities(): Observable<ApiResponse<CityDestination[]>> {
    return this.apiService.get<ApiResponse<CityDestination[]>>(API_ENDPOINTS.HOTELS.CITIES);
  }
}

