import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // Updated path

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private apiUrl = `${environment.apiUrl}/wishlist`;

  constructor(private http: HttpClient) {}

  getWishlist(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  addToWishlist(productId: string): Observable<any> {
    return this.http.post(this.apiUrl, { productId });
  }

  removeFromWishlist(productId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${productId}`);
  }

  isInWishlist(productId: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/${productId}/exists`);
  }

  getWishlistCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
}
