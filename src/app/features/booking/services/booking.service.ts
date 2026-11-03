import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../../core/models/api-response.model';
import { BookingRequest, BookingResponse } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly apiService = inject(ApiService);

  readonly currentBookingDraft = signal<BookingRequest | null>(null);
  readonly lastConfirmedBooking = signal<BookingResponse | null>(null);

  createBooking(request: BookingRequest): Observable<ApiResponse<BookingResponse>> {
    return this.apiService.post<ApiResponse<BookingResponse>>(API_ENDPOINTS.BOOKINGS.CREATE, request);
  }

  getBookingDetails(id: string): Observable<ApiResponse<BookingResponse>> {
    return this.apiService.get<ApiResponse<BookingResponse>>(API_ENDPOINTS.BOOKINGS.GET_BY_ID(id));
  }

  getMyTrips(): Observable<ApiResponse<BookingResponse[]>> {
    return this.apiService.get<ApiResponse<BookingResponse[]>>(API_ENDPOINTS.BOOKINGS.MY_TRIPS);
  }

  cancelBooking(id: string): Observable<ApiResponse<boolean>> {
    return this.apiService.post<ApiResponse<boolean>>(API_ENDPOINTS.BOOKINGS.CANCEL(id), {});
  }
}

