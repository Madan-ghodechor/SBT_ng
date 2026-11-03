export type PaymentMethod = 'UPI' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'NET_BANKING' | 'WALLET';
export type PaymentStatus = 'SUCCESS' | 'FAILED' | 'PENDING' | 'REFUNDED';

export interface PaymentInitiateRequest {
  bookingId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
}

export interface PaymentInitiateResponse {
  transactionId: string;
  gatewayOrderId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
}

export interface PaymentVerificationRequest {
  transactionId: string;
  gatewayPaymentId: string;
  gatewaySignature: string;
}

export interface PaymentStatusResponse {
  transactionId: string;
  status: PaymentStatus;
  amount: number;
  paidAt: string;
  receiptNumber?: string;
}

