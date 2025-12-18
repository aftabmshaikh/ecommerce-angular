import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService, Order } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { User } from '../../models/user.model';
import { first } from 'rxjs/operators';
import { Address } from '../../services/user.service'; // Assuming Address is defined here or similar
import { PaymentMethod } from '../../services/payment.service'; // Assuming PaymentMethod is defined here or similar

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
  activeTab: string = 'dashboard';
  user!: User;
  recentOrders: Order[] = [];
  wishlist: any[] = []; // Initialize as empty array
  addresses: Address[] = []; // Initialize as empty array
  paymentMethods: PaymentMethod[] = []; // Initialize as empty array
  profileForm: FormGroup;
  isEditing = false;

  // Forms for modals (assuming they exist in the component)
  addressForm: FormGroup;
  paymentMethodForm: FormGroup;
  editingAddress: any; // Placeholder for editing address logic
  detectedCardType: string = ''; // Placeholder for card type detection

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private fb: FormBuilder
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      phone: ['']
    });

    // Initialize addressForm (assuming it's used in the template)
    this.addressForm = this.fb.group({
      type: ['home', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      postalCode: ['', Validators.required],
      country: ['United States', Validators.required],
      isDefault: [false]
    });

    // Initialize paymentMethodForm (assuming it's used in the template)
    this.paymentMethodForm = this.fb.group({
      type: ['credit_card', Validators.required],
      cardNumber: ['', Validators.required],
      cardHolder: ['', Validators.required],
      expiryDate: ['', Validators.required],
      cvv: ['', Validators.required],
      isDefault: [false]
    });
  }

  ngOnInit(): void {
    this.authService.currentUser$.pipe(first()).subscribe(user => {
      if (user) {
        this.user = user;
        this.profileForm.patchValue(this.user);
      }
    });

    this.loadRecentOrders();
    // You might want to load wishlist, addresses, payment methods here as well
    // this.loadWishlist();
    // this.loadAddresses();
    // this.loadPaymentMethods();
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  loadRecentOrders(): void {
    if (this.user?.id) {
      this.orderService.getUserOrders(this.user.id, 0, 5)
        .subscribe(response => {
          this.recentOrders = response.content;
        });
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      // Reset form to original user data when canceling edit
      this.profileForm.patchValue(this.user);
    }
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      return;
    }

    const updatedProfile = { ...this.user, ...this.profileForm.value };
    this.authService.updateUserProfile(updatedProfile).subscribe({
      next: (updatedUser) => {
        this.user = updatedUser;
        this.notificationService.success('Profile updated successfully');
        this.isEditing = false;
      },
      error: () => {
        this.notificationService.error('Failed to update profile');
      }
    });
  }

  // Placeholder methods for template functionality
  getOrderStatusClass(status: string): string {
    // Implement logic to return appropriate CSS class based on order status
    return 'bg-secondary';
  }

  viewOrder(orderId: string): void {
    // Implement navigation to order detail page
    console.log('View order:', orderId);
  }

  showAddAddressModal(): void {
    // Implement logic to show add address modal
    console.log('Show add address modal');
  }

  editAddress(address: Address): void {
    // Implement logic to edit address
    console.log('Edit address:', address);
  }

  setDefaultAddress(addressId: string | undefined): void {
    if (!addressId) return;
    // Implement logic to set default address
    console.log('Set default address:', addressId);
  }

  deleteAddress(addressId: string | undefined): void {
    if (!addressId) return;
    // Implement logic to delete address
    console.log('Delete address:', addressId);
  }

  removeFromWishlist(productId: string): void {
    // Implement logic to remove from wishlist
    console.log('Remove from wishlist:', productId);
  }

  showAddPaymentMethodModal(): void {
    // Implement logic to show add payment method modal
    console.log('Show add payment method modal');
  }

  getCardIcon(cardType: string | undefined): string {
    if (!cardType) return 'bi bi-credit-card';
    const type = cardType.toLowerCase();
    if (type.includes('visa')) return 'bi bi-credit-card text-primary';
    if (type.includes('master')) return 'bi bi-credit-card text-warning';
    if (type.includes('amex')) return 'bi bi-credit-card text-info';
    return 'bi bi-credit-card';
  }

  // Helper to get order date (template uses order.date but model has createdAt)
  getOrderDate(order: Order): Date {
    return order.createdAt;
  }

  // Helper to get payment method last4 (template uses last4 but model has lastFour)
  getLastFour(method: PaymentMethod): string {
    return method.lastFour || '****';
  }

  // Helper to get expiry date (template expects expiryDate but model has expiryMonth/Year)
  getExpiryDate(method: PaymentMethod): string {
    if (method.expiryMonth && method.expiryYear) {
      return `${method.expiryMonth}/${method.expiryYear}`;
    }
    return 'N/A';
  }

  // Helper to get card holder (template expects cardHolder but model doesn't have it)
  getCardHolder(method: PaymentMethod): string {
    // This would need to come from the user or be stored separately
    return (this.user?.firstName || '') + ' ' + (this.user?.lastName || '') || 'Card Holder';
  }

  // Helper to get user birth date (template expects birthDate but model doesn't have it)
  getUserBirthDate(): Date | null {
    // User model doesn't have birthDate, return null or implement if needed
    return null;
  }

  setDefaultPaymentMethod(methodId: string): void {
    // Implement logic to set default payment method
    console.log('Set default payment method:', methodId);
  }

  deletePaymentMethod(methodId: string): void {
    // Implement logic to delete payment method
    console.log('Delete payment method:', methodId);
  }

  onCardNumberChange(event: Event): void {
    // Implement card number change logic
    console.log('Card number changed');
  }

  formatExpiryDate(event: Event): void {
    // Implement expiry date formatting logic
    console.log('Expiry date formatted');
  }

  toggleCVV(event: Event): void {
    // Implement CVV toggle logic
    console.log('Toggle CVV');
  }

  hideCVV(): void {
    // Implement hide CVV logic
    console.log('Hide CVV');
  }

  saveAddress(): void {
    // Implement save address logic
    console.log('Save address');
  }

  savePaymentMethod(): void {
    // Implement save payment method logic
    console.log('Save payment method');
  }

  cancelEdit(): void {
    this.toggleEdit();
  }

  editProfile(): void {
    this.toggleEdit();
  }
}
