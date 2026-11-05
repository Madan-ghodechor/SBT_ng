import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  getItem<T>(key: string): T | null {
    if (!this.isBrowser) {
      return null;
    }
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  }

  setItem(key: string, value: unknown): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Handle storage quota exceeded or disabled storage safely
    }
  }

  removeItem(key: string): void {
    if (!this.isBrowser) {
      return;
    }
    localStorage.removeItem(key);
  }

  clear(): void {
    if (!this.isBrowser) {
      return;
    }
    localStorage.clear();
  }

  getSessionItem<T>(key: string): T | null {
    if (!this.isBrowser) {
      return null;
    }
    try {
      const item = sessionStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  }

  setSessionItem(key: string, value: unknown): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Handle storage quota exceeded or disabled storage safely
    }
  }

  removeSessionItem(key: string): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      sessionStorage.removeItem(key);
    } catch {}
  }
}

