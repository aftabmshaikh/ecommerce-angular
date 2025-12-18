/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { environment } from '../../environments/environment';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should perform GET requests with query params', () => {
    const params = { page: 1, size: 10 };

    service.get('/test', params).subscribe();

    const req = httpMock.expectOne(request =>
      request.url === `${environment.apiUrl}/test` &&
      request.params.get('page') === '1' &&
      request.params.get('size') === '10'
    );

    expect(req.request.method).toBe('GET');
    req.flush({ success: true });
  });

  it('should perform POST requests with body', () => {
    const body = { name: 'Item' };
    service.post('/test', body).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/test`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);

    req.flush({ success: true });
  });

  it('should perform PUT requests with body', () => {
    const body = { name: 'Updated' };

    service.put('/test', body).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/test`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(body);
    req.flush({ success: true });
  });

  it('should perform PATCH requests with body', () => {
    const body = { name: 'Patched' };

    service.patch('/test', body).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/test`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(body);
    req.flush({ success: true });
  });

  it('should perform DELETE requests', () => {
    service.delete('/test').subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/test`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });
});


