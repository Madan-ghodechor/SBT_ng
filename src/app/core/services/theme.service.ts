import { Injectable, signal, effect } from '@angular/core';

export type AppTheme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_STORAGE_KEY = 'sbt_app_theme';
  readonly currentTheme = signal<AppTheme>('light');

  constructor() {
    // Read persisted theme or default to light
    const saved = (typeof window !== 'undefined' && localStorage.getItem(this.THEME_STORAGE_KEY)) as AppTheme;
    if (saved === 'dark' || saved === 'light') {
      this.currentTheme.set(saved);
    }

    // Reactively synchronize data-theme on <html> and persist in localStorage
    effect(() => {
      const theme = this.currentTheme();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.THEME_STORAGE_KEY, theme);
      }
    });
  }

  toggleTheme(): void {
    this.currentTheme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }

  setTheme(theme: AppTheme): void {
    this.currentTheme.set(theme);
  }
}

