import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../core/models/api-response.model';
import { AdminBookingOverview, AdminDashboardStats, AdminFlightRoute, AdminHotelListing } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly apiService = inject(ApiService);

  readonly stats = signal<AdminDashboardStats | null>(null);
  readonly isLoading = signal<boolean>(false);

  getDashboardStats(): Observable<ApiResponse<AdminDashboardStats>> {
    this.isLoading.set(true);
    return this.apiService.get<ApiResponse<AdminDashboardStats>>(API_ENDPOINTS.ADMIN.STATS);
  }

  getBookings(): Observable<ApiResponse<AdminBookingOverview[]>> {
    return this.apiService.get<ApiResponse<AdminBookingOverview[]>>(API_ENDPOINTS.ADMIN.BOOKINGS);
  }

  getFlights(): Observable<ApiResponse<AdminFlightRoute[]>> {
    return this.apiService.get<ApiResponse<AdminFlightRoute[]>>(API_ENDPOINTS.ADMIN.FLIGHTS);
  }

  getHotels(): Observable<ApiResponse<AdminHotelListing[]>> {
    return this.apiService.get<ApiResponse<AdminHotelListing[]>>(API_ENDPOINTS.ADMIN.HOTELS);
  }
}

