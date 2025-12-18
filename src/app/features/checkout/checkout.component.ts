import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { Cart } from '../../models/cart.model';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  checkoutForm: FormGroup;
  cart: Cart | null = null;
  currentStep = 1;
  loading = false;
  cartItems: any[] = [];
  orderComplete = false;
  orderNumber: string | null = null;
  selectedPaymentMethod = 'credit_card';
  paymentMethods = [
    { id: 'credit_card', name: 'Credit Card', icon: 'bi bi-credit-card' },
    { id: 'paypal', name: 'PayPal', icon: 'bi bi-paypal' },
    { id: 'bank_transfer', name: 'Bank Transfer', icon: 'bi bi-bank' },
    { id: 'cash_on_delivery', name: 'Cash on Delivery', icon: 'bi bi-cash' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private orderService: OrderService,
    private cartService: CartService,
    private notificationService: NotificationService
  ) {
    this.checkoutForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      shippingAddress: this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        address: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        postalCode: ['', Validators.required],
        country: ['', Validators.required]
      }),
      billingAddress: this.fb.group({
        firstName: [''],
        lastName: [''],
        address: [''],
        city: [''],
        state: [''],
        postalCode: [''],
        country: ['']
      }),
      paymentMethod: ['credit_card', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    this.cartService.cart$.pipe(first()).subscribe(cart => {
      this.cart = cart;
      this.cartItems = cart?.items || [];
    });
  }

  nextStep(): void {
    if (this.currentStep < 4) {
      this.currentStep++;
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  getSubtotal(): number {
    if (!this.cart) return 0;
    return this.cart.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
  }

  getShippingCost(): number {
    return 9.99; // Fixed shipping cost
  }

  getTax(): number {
    return this.getSubtotal() * 0.10; // 10% tax
  }

  getTotal(): number {
    return this.getSubtotal() + this.getShippingCost() + this.getTax();
  }

  setStep(step: number): void {
    if (step >= 1 && step <= 4 && step <= this.currentStep + 1) {
      this.currentStep = step;
    }
  }

  selectPaymentMethod(methodId: string): void {
    this.selectedPaymentMethod = methodId;
    this.checkoutForm.patchValue({ paymentMethod: methodId });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.checkoutForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getValidationMessage(fieldName: string): string {
    const field = this.checkoutForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    if (field.errors['required']) return `${fieldName} is required`;
    if (field.errors['email']) return 'Please enter a valid email';
    if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} characters required`;
    return 'Invalid value';
  }

  onSubmit(): void {
    this.placeOrder();
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }

  placeOrder(): void {
    if (this.checkoutForm.invalid || !this.cart) {
      return;
    }

    this.loading = true;
    const orderData = {
      cartId: this.cart.id,
      ...this.checkoutForm.value
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (order) => {
        this.loading = false;
        this.orderComplete = true;
        this.orderNumber = order.id;
        this.notificationService.success('Order placed successfully!', 'Success');
        this.cartService.getCart().subscribe(); // Refresh cart
      },
      error: (error) => {
        this.loading = false;
        this.notificationService.error(error.error.message || 'Failed to place order.');
      }
    });
  }
}
