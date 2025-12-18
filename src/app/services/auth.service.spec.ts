import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    role: 'USER', // Added role
    token: 'test-token'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login a user and store user data', () => {
    const email = 'test@example.com';
    const password = 'password';

    service.login(email, password).subscribe(user => {
      expect(user).toEqual(mockUser);
      expect(service.currentUserValue).toEqual(mockUser);
      expect(localStorage.getItem(environment.tokenKey)).toBe(mockUser.token as string); // Cast to string
      expect(localStorage.getItem(environment.userKey)).toBe(JSON.stringify(mockUser));
    });

    const req = httpMock.expectOne(`${environment.authUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ user: mockUser, token: mockUser.token });
  });

  it('should logout a user and clear user data', () => {
    localStorage.setItem(environment.tokenKey, 'some-token');
    localStorage.setItem(environment.userKey, JSON.stringify(mockUser));
    service.logout();

    expect(service.currentUserValue).toBeNull();
    expect(localStorage.getItem(environment.tokenKey)).toBeNull();
    expect(localStorage.getItem(environment.userKey)).toBeNull();
  });
});