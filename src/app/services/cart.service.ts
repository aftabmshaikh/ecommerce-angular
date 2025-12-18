import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { ProductService } from './product.service';
import { Cart, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private productService: ProductService
  ) {
    this.loadInitialCart();
  }

  private loadInitialCart(): void {
    if (this.authService.isAuthenticated()) {
      this.getCart().subscribe();
    } else {
      this.loadLocalCart();
    }
  }

  getCart(): Observable<Cart> {
    if (this.authService.isAuthenticated()) {
      return this.http.get<Cart>(`${environment.apiUrl}/cart`).pipe(
        tap(cart => this.cartSubject.next(cart))
      );
    } else {
      const localCart = this.getLocalCart();
      this.cartSubject.next(localCart);
      return of(localCart); // Ensure it always returns a Cart, not Cart | null
    }
  }

  addToCart(productId: string, quantity: number = 1): Observable<Cart> {
    if (this.authService.isAuthenticated()) {
      return this.http.post<Cart>(`${environment.apiUrl}/cart/items`, { productId, quantity }).pipe(
        tap(cart => this.cartSubject.next(cart))
      );
    } else {
      return this.productService.getProductById(productId).pipe(
        map(product => {
          const localCart = this.getLocalCart();
          this.addItemToLocalCart(product, quantity, localCart);
          this.saveLocalCart(localCart);
          this.cartSubject.next(localCart);
          return localCart;
        })
      );
    }
  }

  updateQuantity(itemId: string, quantity: number): Observable<Cart> {
    if (this.authService.isAuthenticated()) {
      return this.http.put<Cart>(`${environment.apiUrl}/cart/items/${itemId}`, { quantity }).pipe(
        tap(cart => this.cartSubject.next(cart))
      );
    } else {
      const localCart = this.getLocalCart();
      const item = localCart.items.find(i => i.id === itemId);
      if (item) {
        item.quantity = quantity;
        this.recalculateCart(localCart);
        this.saveLocalCart(localCart);
        this.cartSubject.next(localCart);
      }
      return of(localCart);
    }
  }

  removeItem(itemId: string): Observable<Cart> {
    if (this.authService.isAuthenticated()) {
      return this.http.delete<Cart>(`${environment.apiUrl}/cart/items/${itemId}`).pipe(
        tap(cart => this.cartSubject.next(cart))
      );
    } else {
      const localCart = this.getLocalCart();
      localCart.items = localCart.items.filter(i => i.id !== itemId);
      this.recalculateCart(localCart);
      this.saveLocalCart(localCart);
      this.cartSubject.next(localCart);
      return of(localCart);
    }
  }

  private getLocalCart(): Cart {
    const cartJson = localStorage.getItem('ecom_cart');
    return cartJson ? JSON.parse(cartJson) : this.createEmptyCart();
  }

  private saveLocalCart(cart: Cart): void {
    localStorage.setItem('ecom_cart', JSON.stringify(cart));
  }

  private loadLocalCart(): void {
    const cart = this.getLocalCart();
    this.cartSubject.next(cart);
  }

  private createEmptyCart(): Cart {
    return {
      id: `local-cart-${Date.now()}`,
      items: [],
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
      totalItems: 0
    };
  }

  private addItemToLocalCart(product: Product, quantity: number, cart: Cart): void {
    const existingItem = cart.items.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const newItem: CartItem = {
        id: `local-item-${Date.now()}`,
        product: product,
        quantity: quantity,
        price: product.price,
        total: product.price * quantity
      };
      cart.items.push(newItem);
    }
    this.recalculateCart(cart);
  }

  private recalculateCart(cart: Cart): void {
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Add tax and shipping logic if needed
    cart.total = cart.subtotal;
  }
}