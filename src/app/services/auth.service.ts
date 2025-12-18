import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;
  public redirectUrl: string | null = null;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(
      JSON.parse(localStorage.getItem(environment.userKey) || 'null')
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<User> {
    return this.http.post<any>(`${environment.authUrl}/login`, { email, password })
      .pipe(
        map(response => {
          const user: User = {
            ...response.user,
            token: response.token
          };
          // Store user details and token in local storage
          localStorage.setItem(environment.tokenKey, user.token || '');
          localStorage.setItem(environment.userKey, JSON.stringify(user));
          this.currentUserSubject.next(user);
          return user;
        })
      );
  }

  register(userData: any): Observable<User> {
    return this.http.post<any>(`${environment.authUrl}/register`, userData)
      .pipe(
        map(response => {
          const user: User = {
            ...response.user,
            token: response.token
          };
          // Auto login after registration
          if (user && user.token) {
            localStorage.setItem(environment.tokenKey, user.token);
            localStorage.setItem(environment.userKey, JSON.stringify(user));
            this.currentUserSubject.next(user);
          }
          return user;
        })
      );
  }

  logout(): void {
    // Remove user from local storage and set current user to null
    localStorage.removeItem(environment.tokenKey);
    localStorage.removeItem(environment.userKey);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(environment.tokenKey);
  }

  getUserId(): string | null {
    const user = this.currentUserValue;
    return user ? user.id : null;
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue;
  }

  updateUserProfile(profileData: Partial<User>): Observable<User> {
    // This should ideally be a call to your backend API
    // For now, we'll just update the local user object
    const updatedUser = { ...this.currentUserValue, ...profileData } as User;
    localStorage.setItem(environment.userKey, JSON.stringify(updatedUser));
    this.currentUserSubject.next(updatedUser);
    return of(updatedUser);
  }

  refreshToken(): Observable<any> {
    const token = this.getToken();
    if (!token) {
      return of(null);
    }
    return this.http.post<any>(`${environment.authUrl}/refresh-token`, { token })
      .pipe(
        tap(response => {
          const user: User = {
            ...response.user,
            token: response.token
          };
          if (user && user.token) {
            localStorage.setItem(environment.tokenKey, user.token);
            localStorage.setItem(environment.userKey, JSON.stringify(user));
            this.currentUserSubject.next(user);
          }
        })
      );
  }
}