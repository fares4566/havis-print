import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CacheService } from '../cache/cache.service';
import { Order, OrderStatus } from '../../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private cache = inject(CacheService);
  private apiUrl = `${environment.apiUrl}/orders`;

  /** Public view: uses cache */
  getOrders(): Observable<Order[]> {
    return this.cache.wrap('orders', this.http.get<{ data: Order[] }>(this.apiUrl).pipe(
      map(res => res.data)
    ));
  }

  /** Admin view: bypasses cache */
  getAdminOrders(): Observable<Order[]> {
    return this.http.get<{ data: Order[] }>(this.apiUrl).pipe(
      map(res => res.data),
      tap(data => this.cache.set('orders', data))
    );
  }

  getOrderById(id: string): Observable<Order> {
    return this.http.get<{ data: Order }>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }

  createOrder(orderData: any, designFiles?: File[]): Observable<Order> {
    this.cache.clear('orders');
    this.cache.clear('clients'); // new client may have been created
    if (designFiles && designFiles.length > 0) {
      const formData = new FormData();
      formData.append('orderData', JSON.stringify(orderData));
      designFiles.forEach(file => formData.append('designFiles', file));
      return this.http.post<{ data: Order }>(this.apiUrl, formData).pipe(
        map(res => res.data)
      );
    }
    return this.http.post<{ data: Order }>(this.apiUrl, orderData).pipe(
      map(res => res.data)
    );
  }

  updateOrderStatus(id: string, status: OrderStatus): Observable<Order> {
    this.cache.clear('orders');
    return this.http.patch<{ data: Order }>(`${this.apiUrl}/${id}/status`, { status }).pipe(
      map(res => res.data)
    );
  }

  deleteOrder(id: string): Observable<void> {
    this.cache.clear('orders');
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
