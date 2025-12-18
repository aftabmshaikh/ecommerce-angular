import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  defaultShippingAddressId?: string;
  defaultBillingAddressId?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id?: string;
  type: 'SHIPPING' | 'BILLING' | 'BOTH';
  firstName: string;
  lastName: string;
  company?: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  getProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${environment.apiUrl}/users/me`);
  }

  updateProfile(profileData: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${environment.apiUrl}/users/me`, profileData);
  }

  changePassword(passwordData: ChangePasswordRequest): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/change-password`, passwordData);
  }

  getAddresses(): Observable<Address[]> {
    return this.http.get<Address[]>(`${environment.apiUrl}/users/me/addresses`);
  }

  addAddress(address: Omit<Address, 'id'>): Observable<Address> {
    return this.http.post<Address>(`${environment.apiUrl}/users/me/addresses`, address);
  }

  updateAddress(addressId: string, address: Partial<Address>): Observable<Address> {
    return this.http.patch<Address>(`${environment.apiUrl}/users/me/addresses/${addressId}`, address);
  }

  deleteAddress(addressId: string): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/users/me/addresses/${addressId}`);
  }

  setDefaultAddress(addressId: string, type: 'shipping' | 'billing'): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/me/addresses/${addressId}/default`, { type });
  }

  uploadAvatar(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${environment.apiUrl}/users/me/avatar`, formData);
  }

  deleteAvatar(): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/users/me/avatar`);
  }

  requestEmailVerification(): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/verify-email/request`, {});
  }

  verifyEmail(token: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/verify-email/confirm`, { token });
  }

  requestPhoneVerification(phone: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/verify-phone/request`, { phone });
  }

  verifyPhone(code: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/users/verify-phone/confirm`, { code });
  }
}
