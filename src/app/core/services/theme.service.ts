import { Injectable, signal, effect } from '@angular/core';
import { environment } from '../../../environments/environment';

export type AppTheme = 'light' | 'dark';
export type AppThemeColor =
  | 'default'
  | 'burgundy'
  | 'emerald'
  | 'indigo'
  | 'purple'
  | 'gold'
  | 'charcoal-crimson';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_STORAGE_KEY = 'sbt_app_theme';
  readonly currentTheme = signal<AppTheme>('light');
  readonly currentThemeColor = signal<AppThemeColor>(environment.themeColor ?? 'default');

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

    // Reactively synchronize data-theme-color on <html> from environment/service
    effect(() => {
      const themeColor = this.currentThemeColor();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme-color', themeColor);
      }
    });
  }

  toggleTheme(): void {
    this.currentTheme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }

  setTheme(theme: AppTheme): void {
    this.currentTheme.set(theme);
  }

  setThemeColor(themeColor: AppThemeColor): void {
    this.currentThemeColor.set(themeColor);
  }
}

