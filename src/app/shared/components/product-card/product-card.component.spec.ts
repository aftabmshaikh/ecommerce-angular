import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr'; // Import ToastrService

import { ProductCardComponent } from './product-card.component';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { NotificationService } from '../../../services/notification.service';
import { Product } from '../../../models/product.model';
import { Cart } from '../../../models/cart.model';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;
  let cartServiceSpy: jasmine.SpyObj<CartService>;
  let wishlistServiceSpy: jasmine.SpyObj<WishlistService>;
  let notificationServiceSpy: jasmine.SpyObj<NotificationService>;
  let router: Router;
  let toastrServiceSpy: jasmine.SpyObj<ToastrService>; // Spy for ToastrService

  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: 99.99,
    imageUrl: 'test.jpg',
    category: 'Test Category',
    stock: 10,
    rating: 4.5,
    reviews: []
  };

  const mockCart: Cart = {
    id: 'cart-123',
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    totalItems: 0
  };

  beforeEach(async () => {
    const cartSpy = jasmine.createSpyObj('CartService', ['addToCart']);
    const wishlistSpy = jasmine.createSpyObj('WishlistService', ['addToWishlist', 'removeFromWishlist']);
    const notificationSpy = jasmine.createSpyObj('NotificationService', ['success', 'error']);
    const toastrSpy = jasmine.createSpyObj('ToastrService', ['success', 'error', 'info', 'warning']); // Create spy for ToastrService

    await TestBed.configureTestingModule({
      declarations: [ProductCardComponent],
      imports: [RouterTestingModule],
      providers: [
        { provide: CartService, useValue: cartSpy },
        { provide: WishlistService, useValue: wishlistSpy },
        { provide: NotificationService, useValue: notificationSpy },
        { provide: ToastrService, useValue: toastrSpy } // Provide the mock ToastrService
      ]
    }).compileComponents();

    cartServiceSpy = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
    wishlistServiceSpy = TestBed.inject(WishlistService) as jasmine.SpyObj<WishlistService>;
    notificationServiceSpy = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;
    toastrServiceSpy = TestBed.inject(ToastrService) as jasmine.SpyObj<ToastrService>; // Inject the spy
    router = TestBed.inject(Router);

    // Setup mock responses
    cartServiceSpy.addToCart.and.returnValue(of(mockCart));
    wishlistServiceSpy.addToWishlist.and.returnValue(of({}));
    wishlistServiceSpy.removeFromWishlist.and.returnValue(of({}));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
    component.product = mockProduct;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add product to cart', () => {
    const event = new Event('click');
    const stopPropagationSpy = spyOn(event, 'stopPropagation');
    
    component.addToCart(event);
    
    expect(stopPropagationSpy).toHaveBeenCalled();
    expect(cartServiceSpy.addToCart).toHaveBeenCalledWith(component.product.id, 1);
  });

  // Add more test cases...
});