import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Category {
  _id: string;
  name: string;
  description?: string;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) { }

  getCategories(): Observable<Category[]> {
    return this.http.get<{success: boolean, data: Category[]}>(this.apiUrl).pipe(
      map(response => response.data)
    );
  }

  getCategory(id: string): Observable<Category> {
    return this.http.get<{success: boolean, data: Category}>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }

  createCategory(category: Partial<Category>): Observable<Category> {
    return this.http.post<{success: boolean, data: Category}>(this.apiUrl, category).pipe(
      map(response => response.data)
    );
  }

  updateCategory(id: string, category: Partial<Category>): Observable<Category> {
    return this.http.put<{success: boolean, data: Category}>(`${this.apiUrl}/${id}`, category).pipe(
      map(response => response.data)
    );
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
