import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { Product } from 'src/app/models/product.model';
import { CartService } from 'src/app/services/cart.service';
import { NotificationService } from 'src/app/services/notification.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  newArrivals: Product[] = [];
  bestSellers: Product[] = [];
  isLoading = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
    this.loadNewArrivals();
    this.loadBestSellers();
  }

  private loadFeaturedProducts(): void {
    this.productService.getProducts(0, 8, 'rating,desc').subscribe({
      next: (response) => {
        this.featuredProducts = response.content;
      },
      error: (error) => {
        console.error('Error loading featured products:', error);
        this.notificationService.error('Failed to load featured products');
      }
    });
  }

  private loadNewArrivals(): void {
    this.productService.getProducts(0, 8, 'createdAt,desc').subscribe({
      next: (response) => {
        this.newArrivals = response.content;
      },
      error: (error) => {
        console.error('Error loading new arrivals:', error);
        this.notificationService.error('Failed to load new arrivals');
      }
    });
  }

  private loadBestSellers(): void {
    this.productService.getProducts(0, 8, 'sold,desc').subscribe({
      next: (response) => {
        this.bestSellers = response.content;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading best sellers:', error);
        this.notificationService.error('Failed to load best sellers');
        this.isLoading = false;
      }
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => {
        this.notificationService.success(`${product.name} added to cart`);
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        this.notificationService.error('Failed to add item to cart');
      }
    });
  }

  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}
