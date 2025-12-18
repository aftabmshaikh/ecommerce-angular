import { Component, OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss']
})
export class WishlistComponent implements OnInit {
  wishlist$: Observable<Product[]>;
  wishlistItems: Product[] = [];
  loading = false;

  constructor(private wishlistService: WishlistService) {
    this.wishlist$ = this.wishlistService.getWishlist();
  }

  ngOnInit(): void {
    this.loading = true;
    this.wishlist$.subscribe({
      next: (items) => {
        this.wishlistItems = items;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  removeFromWishlist(productId: string): void {
    this.wishlistService.removeFromWishlist(productId).subscribe(() => {
      this.wishlist$ = this.wishlistService.getWishlist(); // Refresh wishlist
    });
  }

  addToCart(item: Product): void {
    // This should be implemented with CartService
    console.log('Add to cart:', item);
  }
}
