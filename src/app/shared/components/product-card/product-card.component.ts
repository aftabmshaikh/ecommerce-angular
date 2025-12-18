import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../../models/product.model';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() showActions = true;
  @Input() isWishlisted = false;
  
  // Helper method to round rating for display
  getRoundedRating(): number {
    return Math.round(this.product.rating || 0);
  }
  @Output() addedToCart = new EventEmitter<void>();
  @Output() addedToWishlist = new EventEmitter<void>();
  @Output() removedFromWishlist = new EventEmitter<void>();

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  addToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product.id, 1).subscribe({
      next: () => {
        this.notificationService.showSuccess('Product added to cart');
        this.addedToCart.emit();
      },
      error: (error) => {
        this.notificationService.showError('Failed to add product to cart');
        console.error('Error adding to cart:', error);
      }
    });
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    if (this.isWishlisted) {
      this.removeFromWishlist();
    } else {
      this.addToWishlist();
    }
  }

  private addToWishlist(): void {
    this.wishlistService.addToWishlist(this.product.id).subscribe({
      next: () => {
        this.isWishlisted = true;
        this.notificationService.showSuccess('Added to wishlist');
        this.addedToWishlist.emit();
      },
      error: (error) => {
        this.notificationService.showError('Failed to add to wishlist');
        console.error('Error adding to wishlist:', error);
      }
    });
  }

  private removeFromWishlist(): void {
    this.wishlistService.removeFromWishlist(this.product.id).subscribe({
      next: () => {
        this.isWishlisted = false;
        this.notificationService.showSuccess('Removed from wishlist');
        this.removedFromWishlist.emit();
      },
      error: (error) => {
        this.notificationService.showError('Failed to remove from wishlist');
        console.error('Error removing from wishlist:', error);
      }
    });
  }

  viewProduct(): void {
    this.router.navigate(['/products', this.product.id]);
  }
}
