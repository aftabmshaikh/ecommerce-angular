import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product, ProductListResponse } from '../models/product.model';

// Re-export for convenience
export { Product, ProductListResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProducts(
    page: number = 0,
    size: number = environment.defaultPageSize,
    sort: string = 'name,asc',
    category?: string,
    search?: string
  ): Observable<ProductListResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    if (category) {
      params = params.set('category', category);
    }

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<ProductListResponse>(`${environment.productsUrl}`, { params });
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${environment.productsUrl}/${id}`);
  }
}
