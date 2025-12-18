import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  get<T>(path: string, params: any = {}): Observable<T> {
    const httpParams = new HttpParams({ fromObject: params });
    return this.http.get<T>(`${environment.apiUrl}${path}`, { params: httpParams });
  }

  post(path: string, body: any = {}, options: any = {}): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}${path}`, body, options);
  }

  put<T>(path: string, body: any = {}): Observable<T> {
    return this.http.put<T>(`${environment.apiUrl}${path}`, body);
  }

  patch<T>(path: string, body: any = {}): Observable<T> {
    return this.http.patch<T>(`${environment.apiUrl}${path}`, body);
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${environment.apiUrl}${path}`);
  }

  upload<T>(path: string, formData: FormData): Observable<HttpEvent<T>> {
    return this.http.post<T>(`${environment.apiUrl}${path}`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }
}
