import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';

/**
 * Simple in-memory TTL cache.
 * Data is served instantly on repeat visits and refreshed in the background.
 */
@Injectable({ providedIn: 'root' })
export class CacheService {
  private store = new Map<string, { data: any; expiresAt: number }>();

  /** TTL in ms — 60 seconds by default */
  private readonly TTL = 60_000;

  has(key: string): boolean {
    const entry = this.store.get(key);
    if (!entry) return false;
    if (Date.now() > entry.expiresAt) { this.store.delete(key); return false; }
    return true;
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry || Date.now() > entry.expiresAt) return null;
    return entry.data as T;
  }

  set(key: string, data: any): void {
    this.store.set(key, { data, expiresAt: Date.now() + this.TTL });
  }

  clear(key: string): void {
    this.store.delete(key);
  }

  /**
   * Wraps an Observable: if cached, emits cache immediately then
   * re-fetches in background to keep data fresh.
   */
  wrap<T>(key: string, source$: Observable<T>, forceRefresh = false): Observable<T> {
    if (forceRefresh) {
      this.clear(key);
    }
    
    const cached = this.get<T>(key);
    if (cached !== null) {
      // serve cache instantly, silently refresh in background
      source$.pipe(tap(data => this.set(key, data))).subscribe();
      return of(cached);
    }
    return source$.pipe(tap(data => this.set(key, data)));
  }
}
