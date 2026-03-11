import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { Client } from '../../models/client.model';
import { environment } from '../../../environments/environment';
import { CacheService } from '../cache/cache.service';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private http = inject(HttpClient);
  private cache = inject(CacheService);
  private apiUrl = `${environment.apiUrl}/clients`;

  /** Public use case (if any) */
  getClients(): Observable<Client[]> {
    return this.cache.wrap('clients', this.http.get<{ data: Client[] }>(this.apiUrl).pipe(
      map(res => res.data)
    ));
  }

  /** Admin view: bypasses cache */
  getAdminClients(): Observable<Client[]> {
    return this.http.get<{ data: Client[] }>(this.apiUrl).pipe(
      map(res => res.data),
      tap(data => this.cache.set('clients', data))
    );
  }

  getClientById(id: string): Observable<Client> {
    return this.http.get<{ data: Client }>(`${this.apiUrl}/${id}`).pipe(map(res => res.data));
  }

  createClient(client: Client): Observable<Client> {
    this.cache.clear('clients');
    return this.http.post<Client>(this.apiUrl, client);
  }

  updateClient(id: string, client: Partial<Client>): Observable<Client> {
    this.cache.clear('clients');
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client);
  }

  deleteClient(id: string): Observable<void> {
    this.cache.clear('clients');
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
