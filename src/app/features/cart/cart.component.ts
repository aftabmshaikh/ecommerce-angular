import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart$: Observable<Cart | null>;
  cartItems: any[] = [];
  total = 0;

  constructor(private cartService: CartService) {
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit(): void {
    this.cartService.getCart().subscribe();
    this.cart$.subscribe(cart => {
      this.cartItems = cart?.items || [];
      this.total = cart?.total || 0;
    });
  }

  updateQuantity(item: any, quantity: number | Event): void {
    let qty: number;
    if (typeof quantity === 'number') {
      qty = quantity;
    } else {
      const target = quantity.target as HTMLInputElement;
      qty = target ? Number.parseInt(target.value, 10) : item.quantity;
    }
    
    if (qty <= 0 || isNaN(qty)) {
      this.removeFromCart(item);
    } else {
      this.cartService.updateQuantity(item.id, qty).subscribe();
    }
  }

  onQuantityChange(item: any, event: Event): void {
    const target = event.target as HTMLInputElement;
    const qty = target ? Number.parseInt(target.value, 10) : item.quantity;
    this.updateQuantity(item, qty);
  }

  removeFromCart(item: any): void {
    this.cartService.removeItem(item.id).subscribe();
  }

  checkout(): void {
    // Navigate to checkout page
    window.location.href = '/checkout';
  }
}
