import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  quantity = 1;
  selectedImage: string | null = null;
  relatedProducts: Product[] = [];
  isInWishlist = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      if (productId) {
        this.loadProductDetails(productId);
        this.loadRelatedProducts(productId);
      }
    });
  }

  private loadProductDetails(productId: string): void {
    this.loading = true;
    this.productService.getProductById(productId).subscribe({
      next: (product) => {
        this.product = product;
        this.selectedImage = product.imageUrl;
        this.checkIfInWishlist(productId);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading product details:', error);
        this.notificationService.showError('Failed to load product details');
        this.loading = false;
      }
    });
  }

  private loadRelatedProducts(productId: string): void {
    this.productService.getRelatedProducts(productId, 4).subscribe({
      next: (products) => {
        this.relatedProducts = products;
      },
      error: (error) => {
        console.error('Error loading related products:', error);
      }
    });
  }

  private checkIfInWishlist(productId: string): void {
    this.isInWishlist = this.wishlistService.isInWishlist(productId);
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
      this.notificationService.showSuccess('Product added to cart');
    }
  }

  toggleWishlist(): void {
    if (this.product) {
      if (this.isInWishlist) {
        this.wishlistService.removeFromWishlist(this.product.id);
        this.notificationService.showInfo('Removed from wishlist');
      } else {
        this.wishlistService.addToWishlist(this.product);
        this.notificationService.showSuccess('Added to wishlist');
      }
      this.isInWishlist = !this.isInWishlist;
    }
  }

  updateQuantity(change: number): void {
    const newQuantity = this.quantity + change;
    if (newQuantity >= 1 && newQuantity <= (this.product?.stock || 1)) {
      this.quantity = newQuantity;
    }
  }

  selectImage(imageUrl: string): void {
    this.selectedImage = imageUrl;
  }

  navigateToProduct(productId: string): void {
    this.router.navigate(['/products', productId]);
  }
}
