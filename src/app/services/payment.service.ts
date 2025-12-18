import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PaymentMethod {
  id: string;
  type: 'CREDIT_CARD' | 'PAYPAL' | 'BANK_TRANSFER';
  lastFour?: string;
  cardType?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  createdAt: Date;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'requires_action' | 'processing' | 'requires_capture' | 'canceled' | 'succeeded';
  clientSecret: string;
  paymentMethodId?: string;
  orderId?: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly baseUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  // Payment Methods
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>(`${this.baseUrl}/methods`);
  }

  getPaymentMethod(id: string): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>(`${this.baseUrl}/methods/${id}`);
  }

  addPaymentMethod(paymentMethod: {
    type: 'CREDIT_CARD' | 'PAYPAL' | 'BANK_TRANSFER';
    token: string;
    isDefault?: boolean;
  }): Observable<PaymentMethod> {
    return this.http.post<PaymentMethod>(`${this.baseUrl}/methods`, paymentMethod);
  }

  setDefaultPaymentMethod(id: string): Observable<PaymentMethod> {
    return this.http.patch<PaymentMethod>(`${this.baseUrl}/methods/${id}/default`, {});
  }

  removePaymentMethod(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/methods/${id}`);
  }

  // Payment Intents
  createPaymentIntent(amount: number, currency: string = 'USD', orderId?: string): Observable<PaymentIntent> {
    return this.http.post<PaymentIntent>(`${this.baseUrl}/intents`, {
      amount,
      currency,
      orderId
    });
  }

  confirmPaymentIntent(intentId: string, paymentMethodId: string): Observable<PaymentIntent> {
    return this.http.post<PaymentIntent>(
      `${this.baseUrl}/intents/${intentId}/confirm`,
      { paymentMethodId }
    );
  }

  getPaymentIntent(intentId: string): Observable<PaymentIntent> {
    return this.http.get<PaymentIntent>(`${this.baseUrl}/intents/${intentId}`);
  }

  cancelPaymentIntent(intentId: string): Observable<PaymentIntent> {
    return this.http.post<PaymentIntent>(
      `${this.baseUrl}/intents/${intentId}/cancel`,
      {}
    );
  }

  // Transactions
  getTransactions(
    page: number = 0,
    size: number = 10,
    sort: string = 'createdAt,desc'
  ): Observable<{
    content: any[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
      sort
    });
    
    return this.http.get<any>(`${this.baseUrl}/transactions?${params}`);
  }

  getTransaction(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/transactions/${id}`);
  }

  // Refunds
  createRefund(
    paymentIntentId: string,
    amount?: number,
    reason?: string
  ): Observable<{ id: string; status: string; amount: number }> {
    return this.http.post<{ id: string; status: string; amount: number }>(
      `${this.baseUrl}/refunds`,
      { paymentIntentId, amount, reason }
    );
  }

  getRefund(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/refunds/${id}`);
  }

  // Webhook handling for payment status updates
  handleWebhookEvent(event: any): void {
    // This would typically be called from your webhook handler component
    console.log('Payment webhook event received:', event);
    // Handle different event types (e.g., payment_intent.succeeded, payment_method.attached, etc.)
  }
}
