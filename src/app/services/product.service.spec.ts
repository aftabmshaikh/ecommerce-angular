/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { environment } from '../../environments/environment';
import { Product, ProductListResponse } from '../models/product.model';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should request products with default params', () => {
    let responseBody: ProductListResponse | undefined;

    service.getProducts().subscribe(res => {
      responseBody = res;
    });

    const req = httpMock.expectOne(
      `${environment.productsUrl}?page=0&size=${environment.defaultPageSize}&sort=name,asc`
    );

    expect(req.request.method).toBe('GET');

    const mockResponse: ProductListResponse = {
      content: [] as Product[],
      totalElements: 0,
      totalPages: 0,
      size: environment.defaultPageSize,
      number: 0
    };

    req.flush(mockResponse);
    expect(responseBody).toEqual(mockResponse);
  });

  it('should request products with category and search filters', () => {
    service.getProducts(2, 20, 'price,desc', 'electronics', 'phone').subscribe();

    const req = httpMock.expectOne(
      `${environment.productsUrl}?page=2&size=20&sort=price,desc&category=electronics&search=phone`
    );

    expect(req.request.method).toBe('GET');
  });

  it('should get product by id', () => {
    const id = '123';
    let product: Product | undefined;

    service.getProductById(id).subscribe(res => {
      product = res;
    });

    const req = httpMock.expectOne(`${environment.productsUrl}/${id}`);
    expect(req.request.method).toBe('GET');

    const mockProduct: Product = {
      id: '123',
      name: 'Test Product',
      description: 'Test',
      price: 100,
      imageUrl: '',
      category: 'Test Category',
      stock: 10,
      rating: 4.5,
      reviews: []
    };

    req.flush(mockProduct);
    expect(product).toEqual(mockProduct);
  });
});


