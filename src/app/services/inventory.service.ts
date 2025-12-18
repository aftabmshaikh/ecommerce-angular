import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface InventoryItem {
  id: string;
  productId: string;
  sku: string;
  quantity: number;
  reserved: number;
  available: number;
  lastUpdated: Date;
  location?: string;
  status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  reorderThreshold: number;
  reorderAmount: number;
}

export interface StockMovement {
  id: string;
  productId: string;
  sku: string;
  quantity: number;
  type: 'PURCHASE' | 'SALE' | 'RETURN' | 'ADJUSTMENT' | 'TRANSFER';
  referenceId?: string;
  notes?: string;
  createdAt: Date;
  userId?: string;
}

export interface StockLevelUpdate {
  productId: string;
  quantity: number;
  type: 'INCREMENT' | 'DECREMENT' | 'SET';
  reason?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private readonly baseUrl = environment.inventoryUrl;

  constructor(private http: HttpClient) {}

  // Inventory Items
  getInventoryItems(
    page: number = 0,
    size: number = 20,
    sort: string = 'lastUpdated,desc',
    status?: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'DISCONTINUED',
    search?: string
  ): Observable<{
    content: InventoryItem[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    if (status) {
      params = params.set('status', status);
    }

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<{
      content: InventoryItem[];
      totalElements: number;
      totalPages: number;
      size: number;
      number: number;
    }>(`${this.baseUrl}/items`, { params });
  }

  getInventoryItem(productId: string): Observable<InventoryItem> {
    return this.http.get<InventoryItem>(`${this.baseUrl}/items/${productId}`);
  }

  updateInventoryLevels(updates: StockLevelUpdate[]): Observable<InventoryItem[]> {
    return this.http.post<InventoryItem[]>(`${this.baseUrl}/items/batch-update`, updates);
  }

  // Stock Movements
  getStockMovements(
    productId?: string,
    page: number = 0,
    size: number = 20,
    sort: string = 'createdAt,desc',
    type?: string
  ): Observable<{
    content: StockMovement[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    if (productId) {
      params = params.set('productId', productId);
    }

    if (type) {
      params = params.set('type', type);
    }

    return this.http.get<{
      content: StockMovement[];
      totalElements: number;
      totalPages: number;
      size: number;
      number: number;
    }>(`${this.baseUrl}/movements`, { params });
  }

  // Stock Reservations
  reserveStock(
    productId: string,
    quantity: number,
    orderId?: string
  ): Observable<{ success: boolean; reservationId?: string; message?: string }> {
    return this.http.post<{ success: boolean; reservationId?: string; message?: string }>(
      `${this.baseUrl}/reservations`,
      { productId, quantity, orderId }
    );
  }

  releaseStock(reservationId: string): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(
      `${this.baseUrl}/reservations/${reservationId}`
    );
  }

  // Inventory Alerts
  getLowStockAlerts(
    threshold?: number
  ): Observable<{ items: InventoryItem[]; count: number }> {
    let url = `${this.baseUrl}/alerts/low-stock`;
    if (threshold !== undefined) {
      url += `?threshold=${threshold}`;
    }
    return this.http.get<{ items: InventoryItem[]; count: number }>(url);
  }

  // Bulk Operations
  exportInventory(format: 'CSV' | 'EXCEL' = 'CSV'): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/export?format=${format}`, {
      responseType: 'blob'
    });
  }

  // System Operations
  syncWithWarehouse(): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${this.baseUrl}/sync`,
      {}
    );
  }

  // Stock Transfers
  createStockTransfer(
    fromLocation: string,
    toLocation: string,
    items: Array<{ productId: string; quantity: number }>,
    notes?: string
  ): Observable<{ id: string; status: string }> {
    return this.http.post<{ id: string; status: string }>(
      `${this.baseUrl}/transfers`,
      { fromLocation, toLocation, items, notes }
    );
  }

  getStockTransfer(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/transfers/${id}`);
  }

  updateStockTransferStatus(
    id: string,
    status: 'PENDING' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED',
    notes?: string
  ): Observable<any> {
    return this.http.patch<any>(`${this.baseUrl}/transfers/${id}/status`, {
      status,
      notes
    });
  }
}
