import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints.constant';
import { ApiResponse } from '../../../core/models/api-response.model';
import { PaymentInitiateRequest, PaymentInitiateResponse, PaymentStatusResponse, PaymentVerificationRequest } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly apiService = inject(ApiService);

  readonly paymentProcessing = signal<boolean>(false);
  readonly lastTransaction = signal<PaymentStatusResponse | null>(null);

  initiatePayment(request: PaymentInitiateRequest): Observable<ApiResponse<PaymentInitiateResponse>> {
    this.paymentProcessing.set(true);
    return this.apiService.post<ApiResponse<PaymentInitiateResponse>>(API_ENDPOINTS.PAYMENTS.INITIATE, request);
  }

  verifyPayment(verification: PaymentVerificationRequest): Observable<ApiResponse<PaymentStatusResponse>> {
    return this.apiService.post<ApiResponse<PaymentStatusResponse>>(API_ENDPOINTS.PAYMENTS.VERIFY, verification);
  }

  checkPaymentStatus(transactionId: string): Observable<ApiResponse<PaymentStatusResponse>> {
    return this.apiService.get<ApiResponse<PaymentStatusResponse>>(API_ENDPOINTS.PAYMENTS.STATUS(transactionId));
  }
}

