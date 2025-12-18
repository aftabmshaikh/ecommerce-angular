import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderListResponse {
  content: Order[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private http: HttpClient) {}

  createOrder(orderData: {
    cartId: string;
    shippingAddress: Address;
    billingAddress?: Address;
    paymentMethod: string;
    notes?: string;
  }): Observable<Order> {
    return this.http.post<Order>(`${environment.ordersUrl}`, orderData);
  }

  getOrders(
    page: number = 0,
    size: number = environment.defaultPageSize,
    sort: string = 'createdAt,desc'
  ): Observable<OrderListResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    return this.http.get<OrderListResponse>(`${environment.ordersUrl}`, { params });
  }

  getOrderById(orderId: string): Observable<Order> {
    return this.http.get<Order>(`${environment.ordersUrl}/${orderId}`);
  }

  getOrderByOrderNumber(orderNumber: string): Observable<Order> {
    return this.http.get<Order>(`${environment.ordersUrl}/number/${orderNumber}`);
  }

  getUserOrders(
    userId: string,
    page: number = 0,
    size: number = environment.defaultPageSize
  ): Observable<OrderListResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<OrderListResponse>(`${environment.ordersUrl}/user/${userId}`, { params });
  }

  updateOrderStatus(orderId: string, status: string): Observable<Order> {
    return this.http.patch<Order>(`${environment.ordersUrl}/${orderId}/status`, { status });
  }

  cancelOrder(orderId: string): Observable<Order> {
    return this.http.post<Order>(`${environment.ordersUrl}/${orderId}/cancel`, {});
  }

  initiateReturn(orderId: string, items: { productId: string; quantity: number }[], reason: string): Observable<any> {
    return this.http.post(`${environment.ordersUrl}/${orderId}/return`, { items, reason });
  }

  getOrderStatuses(): string[] {
    return ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
  }

  getPaymentStatuses(): string[] {
    return ['PENDING', 'PAID', 'FAILED', 'REFUNDED'];
  }
}
