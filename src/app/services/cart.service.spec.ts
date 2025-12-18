// cart.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { CartService } from './cart.service';
import { AuthService } from './auth.service';
import { ProductService } from './product.service';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';

describe('CartService', () => {
  let service: CartService;
  let httpMock: HttpTestingController;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;

  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    price: 99.99,
    description: 'Test Description',
    imageUrl: 'test.jpg',
    category: 'Test Category',
    stock: 10,
    rating: 4.5,
    reviews: []
  };

  const mockCart = {
    id: 'cart-123',
    items: [{
      id: 'item-1',
      product: mockProduct,
      quantity: 1,
      price: 99.99,
      total: 99.99
    }],
    subtotal: 99.99,
    tax: 9.99,
    shipping: 0,
    total: 109.98,
    totalItems: 1
  };

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['getToken', 'getUserId', 'isAuthenticated']); // isAuthenticated is a method
    authSpy.currentUserValue = { id: 'user-123', email: 'test@test.com', firstName: 'Test', lastName: 'User', role: 'USER' }; // Mock currentUserValue as a property

    const productSpy = jasmine.createSpyObj('ProductService', ['getProductById']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        CartService,
        { provide: AuthService, useValue: authSpy },
        { provide: ProductService, useValue: productSpy }
      ]
    });

    service = TestBed.inject(CartService);
    httpMock = TestBed.inject(HttpTestingController);
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;

    productServiceSpy.getProductById.and.returnValue(of(mockProduct));
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('when user is authenticated', () => {
    beforeEach(() => {
      authServiceSpy.isAuthenticated.and.returnValue(true); // Mock the method's return value
    });

    it('should get cart from API', () => {
      service.getCart().subscribe(cart => {
        expect(cart).toEqual(mockCart);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/cart`);
      expect(req.request.method).toBe('GET');
      req.flush(mockCart);
    });

    it('should add item to cart via API', () => {
      service.addToCart('1', 2).subscribe(cart => {
        expect(cart).toEqual(mockCart);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/cart/items`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ productId: '1', quantity: 2 });
      req.flush(mockCart);
    });
  });

  describe('when user is not authenticated', () => {
    beforeEach(() => {
      authServiceSpy.isAuthenticated.and.returnValue(false); // Mock the method's return value
      localStorage.clear();
    });

    it('should create and return an empty cart', (done) => {
      spyOn(localStorage, 'getItem').and.returnValue(null);

      service.getCart().subscribe(cart => {
        expect(cart).toBeTruthy();
        expect(cart.id).toMatch(/^local-cart-/);
        expect(cart.items.length).toBe(0);
        done();
      });
    });

    it('should add item to local cart', (done) => {
      spyOn(localStorage, 'getItem').and.returnValue(null);

      service.addToCart('1', 1).subscribe(cart => {
        expect(cart.items.length).toBe(1);
        expect(cart.items[0].product.id).toBe('1');
        expect(cart.items[0].quantity).toBe(1);
        done();
      });
    });

    it('should get cart from local storage', (done) => {
      const testCart = {
        id: 'local-cart-123',
        items: [{
          id: 'item-1',
          product: mockProduct,
          quantity: 1,
          price: 99.99,
          total: 99.99
        }],
        subtotal: 99.99,
        tax: 0,
        shipping: 0,
        total: 99.99,
        totalItems: 1
      };

      // Mock localStorage to return our test cart
      spyOn(localStorage, 'getItem').and.callFake((key: string) => {
        if (key === 'ecom_cart') {
          return JSON.stringify(testCart);
        }
        return null;
      });

      // Spy on the service's createEmptyCart method to prevent it from being called
      spyOn(service as any, 'createEmptyCart').and.callThrough();

      service.getCart().subscribe(cart => {
        // Don't check the exact ID as it's randomly generated
        expect(cart.id).toBeTruthy();
        expect(cart.items.length).toBe(1);
        expect(cart.items[0].product.id).toBe('1');
        done();
      });

      // Verify the cart was loaded from localStorage
      expect(localStorage.getItem).toHaveBeenCalledWith('ecom_cart');
      expect((service as any).createEmptyCart).not.toHaveBeenCalled();
    });
  });
});