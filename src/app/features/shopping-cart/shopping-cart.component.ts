import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.scss']
})
export class ShoppingCartComponent implements OnInit {
  cartItems: CartItem[] = [];
  loading = true;
  
  constructor(
    private cartService: CartService,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  private loadCart(): void {
    this.cartService.cartItems$.subscribe({
      next: (items) => {
        this.cartItems = items;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading cart items:', error);
        this.notificationService.showError('Failed to load cart items');
        this.loading = false;
      }
    });
  }

  updateQuantity(item: CartItem, newQuantity: number): void {
    if (newQuantity >= 1 && newQuantity <= item.product.stock) {
      this.cartService.updateQuantity(item.product.id, newQuantity);
    } else if (newQuantity > item.product.stock) {
      this.notificationService.showWarning(`Only ${item.product.stock} items available in stock`);
      this.cartService.updateQuantity(item.product.id, item.product.stock);
    }
  }

  removeItem(productId: string): void {
    this.cartService.removeFromCart(productId);
    this.notificationService.showInfo('Item removed from cart');
  }

  getSubtotal(): number {
    return this.cartService.getSubtotal();
  }

  getShippingCost(): number {
    // Example flat rate shipping
    return this.cartItems.length > 0 ? 10 : 0;
  }

  getTax(): number {
    // Example tax calculation (10% of subtotal)
    return this.getSubtotal() * 0.1;
  }

  getTotal(): number {
    return this.getSubtotal() + this.getShippingCost() + this.getTax();
  }

  proceedToCheckout(): void {
    if (this.cartItems.length > 0) {
      this.router.navigate(['/checkout']);
    } else {
      this.notificationService.showWarning('Your cart is empty');
    }
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}
