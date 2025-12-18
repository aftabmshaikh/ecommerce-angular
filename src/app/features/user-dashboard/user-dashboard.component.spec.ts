// user-dashboard.component.spec.ts
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { UserDashboardComponent } from './user-dashboard.component';
import { OrderService, Order } from '../../services/order.service'; // Import Order interface
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { BehaviorSubject, of } from 'rxjs';
import { User } from '../../models/user.model';

describe('UserDashboardComponent', () => {
  let component: UserDashboardComponent;
  let fixture: ComponentFixture<UserDashboardComponent>;
  let orderServiceSpy: jasmine.SpyObj<OrderService>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let notificationServiceSpy: jasmine.SpyObj<NotificationService>;

  const mockUser: User = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '1234567890',
    role: 'USER',
    addresses: [],
    emailVerified: true,
    phoneVerified: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const mockOrders: Order[] = [ // Define mock orders
    {
      id: '1',
      orderNumber: 'ORD-001',
      userId: '1',
      items: [],
      subtotal: 100,
      tax: 0,
      shipping: 0,
      discount: 0,
      total: 100,
      status: 'DELIVERED',
      shippingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        street: '123 Main St',
        city: 'Anytown',
        state: 'CA',
        postalCode: '12345',
        country: 'USA',
        phone: '1234567890'
      },
      billingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        street: '123 Main St',
        city: 'Anytown',
        state: 'CA',
        postalCode: '12345',
        country: 'USA',
        phone: '1234567890'
      },
      paymentMethod: 'credit_card',
      paymentStatus: 'PAID',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  let currentUserSubject: BehaviorSubject<User | null>;

  beforeEach(async () => {
    currentUserSubject = new BehaviorSubject<User | null>(mockUser);

    const orderService = jasmine.createSpyObj('OrderService', ['getUserOrders']);
    const authService = jasmine.createSpyObj('AuthService', ['updateUserProfile', 'isAuthenticated'], {
      currentUser$: currentUserSubject.asObservable(),
      currentUserValue: mockUser,
    });
    authService.isAuthenticated.and.returnValue(true);

    const notificationService = jasmine.createSpyObj('NotificationService', ['success', 'error']);

    await TestBed.configureTestingModule({
      declarations: [UserDashboardComponent],
      imports: [
        RouterTestingModule,
        ReactiveFormsModule,
        FormsModule
      ],
      providers: [
        { provide: OrderService, useValue: orderService },
        { provide: AuthService, useValue: authService },
        { provide: NotificationService, useValue: notificationService }
      ]
    }).compileComponents();

    orderServiceSpy = TestBed.inject(OrderService) as jasmine.SpyObj<OrderService>;
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    notificationServiceSpy = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;

    // Setup mock responses
    orderServiceSpy.getUserOrders.and.returnValue(of({
      content: mockOrders, // Use mockOrders here
      totalElements: 1,
      totalPages: 1,
      size: 10,
      number: 0
    }));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDashboardComponent);
    component = fixture.componentInstance;
    component.user = mockUser; // Explicitly set component.user
    component.recentOrders = mockOrders; // Explicitly set component.recentOrders
    fixture.detectChanges(); // Trigger ngOnInit and initial data binding
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.activeTab).toBe('dashboard');
    expect(component.user).toBeDefined();
    expect(component.recentOrders).toEqual(mockOrders); // Check if recentOrders is set
  });

  it('should load user data on init', fakeAsync(() => {
    // ngOnInit already triggered by fixture.detectChanges() in beforeEach
    expect(component.user).toBeDefined();
    expect(component.user.firstName).toBe('John');
    expect(component.profileForm.get('firstName')?.value).toBe('John');
    expect(component.profileForm.get('lastName')?.value).toBe('Doe');
    expect(component.profileForm.get('email')?.value).toBe('john.doe@example.com');
  }));

  it('should load recent orders on init', () => {
    expect(orderServiceSpy.getUserOrders).toHaveBeenCalledWith(component.user.id, 0, 5);
    expect(component.recentOrders.length).toBe(1);
    expect(component.recentOrders[0].id).toBe('1');
  });

  it('should set active tab', () => {
    component.setActiveTab('orders');
    expect(component.activeTab).toBe('orders');

    component.setActiveTab('profile');
    expect(component.activeTab).toBe('profile');
  });

  it('should toggle edit mode and reset form when toggling back', () => {
    expect(component.isEditing).toBeFalse();
    component.toggleEdit();
    expect(component.isEditing).toBeTrue();
    component.profileForm.patchValue({ firstName: 'Jane' });
    component.toggleEdit();
    expect(component.isEditing).toBeFalse();
    expect(component.profileForm.get('firstName')?.value).toBe('John');
  });

  it('should save profile when form is valid', () => {
    component.isEditing = true;
    authServiceSpy.updateUserProfile.and.returnValue(of({ ...mockUser, firstName: 'Jane' }));

    const newName = 'Jane';
    component.profileForm.patchValue({
      firstName: newName
    });

    component.saveProfile();

    expect(authServiceSpy.updateUserProfile).toHaveBeenCalled();
    expect(component.user.firstName).toBe(newName);
    expect(notificationServiceSpy.success).toHaveBeenCalledWith('Profile updated successfully');
    expect(component.isEditing).toBeFalse();
  });

  it('should not save profile when form is invalid', () => {
    component.isEditing = true;
    component.profileForm.patchValue({
      firstName: ''
    });

    component.saveProfile();

    expect(authServiceSpy.updateUserProfile).not.toHaveBeenCalled();
    expect(component.user.firstName).toBe('John');
    expect(notificationServiceSpy.success).not.toHaveBeenCalled();
  });
});