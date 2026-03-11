import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Product } from '../../models/product.model';
import { environment } from '../../../environments/environment';
import { CacheService } from '../cache/cache.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private cache = inject(CacheService);
  private apiUrl = `${environment.apiUrl}/products`;

  /** Public view: uses cache with background refresh */
  getProducts(refresh = false): Observable<Product[]> {
    return this.cache.wrap('products', this.http.get<{ data: Product[] }>(this.apiUrl).pipe(
      map(res => res.data)
    ), refresh);
  }

  /** Admin view: bypasses cache entirely for real-time data */
  getAdminProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(this.apiUrl).pipe(
      map(res => res.data),
      tap(data => this.cache.set('products', data)) // Keep public cache in sync
    );
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<{ data: Product }>(`${this.apiUrl}/${id}`).pipe(map(res => res.data));
  }

  createProduct(product: Product, imageFile?: File): Observable<Product> {
    this.cache.clear('products');
    if (imageFile) {
        const formData = new FormData();
        formData.append('productData', JSON.stringify(product));
        formData.append('image', imageFile);
        return this.http.post<{ data: Product }>(this.apiUrl, formData).pipe(map(res => res.data));
    }
    return this.http.post<{ data: Product }>(this.apiUrl, product).pipe(map(res => res.data));
  }

  updateProduct(id: string, product: Partial<Product>, imageFile?: File): Observable<Product> {
    this.cache.clear('products');
    if (imageFile) {
        const formData = new FormData();
        formData.append('productData', JSON.stringify(product));
        formData.append('image', imageFile);
        return this.http.put<{ data: Product }>(`${this.apiUrl}/${id}`, formData).pipe(map(res => res.data));
    }
    return this.http.put<{ data: Product }>(`${this.apiUrl}/${id}`, product).pipe(map(res => res.data));
  }

  deleteProduct(id: string): Observable<void> {
    this.cache.clear('products'); // Immediate local clear
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.cache.clear('products'))
    );
  }
}
