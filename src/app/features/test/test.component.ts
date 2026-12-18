import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FlightJetlinerSvgComponent } from '../../shared/components/flight-jetliner-svg/flight-jetliner-svg.component';
import { FullscreenFlightLoaderComponent } from '../../shared/components/fullscreen-flight-loader/fullscreen-flight-loader.component';
import { FullscreenLoaderComponent } from '../../shared/components/fullscreen-loader/fullscreen-loader.component';
import { FullscreenBookingLoaderComponent } from '../../shared/components/fullscreen-booking-loader/fullscreen-booking-loader.component';

interface ThemePreset {
  id: string;
  label: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primarySubtle: string;
  gradient: string;
}

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [FullscreenFlightLoaderComponent, FullscreenLoaderComponent, FullscreenBookingLoaderComponent, FlightJetlinerSvgComponent],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss'
})
export class TestComponent {
  private readonly document = inject(DOCUMENT);

  readonly isLoaderVisible = signal<boolean>(false);
  readonly isGeneralLoaderVisible = signal<boolean>(false);
  readonly isBookingLoaderVisible = signal<boolean>(false);
  readonly loaderDuration = signal<number>(6000);
  readonly durationOptions = [3000, 6000, 70000];

  readonly mainMessagesList = [
    'Searching Flights',
  ];
  readonly subMessagesList = [
    'Fetching live fares & schedules from airlines',
    'Comparing non-stop & connecting routes',
    'Locking in the best deals for you'
  ];
  readonly generalLoaderSubMessages = [
    'Verifying your request',
    'Preparing booking summary',
    'Almost ready'
  ];
  readonly bookingLoaderSubMessages = [
    'Confirming seats & baggage with airline',
    'Generating PNR and e-ticket',
    'Finalizing your boarding pass'
  ];
  readonly isDarkTheme = signal<boolean>(
    this.document.documentElement.getAttribute('data-theme') === 'dark'
  );
  readonly activePreset = signal<string>('default');

  readonly themePresets: ThemePreset[] = [
    {
      id: 'default',
      label: 'Portal Blue',
      primary: '#0084ff',
      primaryDark: '#0066cc',
      primaryLight: '#eaf5ff',
      primarySubtle: '#f0f7ff',
      gradient: 'linear-gradient(93deg, #53b2fe, #065af3)'
    },
    {
      id: 'teal',
      label: 'Ocean Teal',
      primary: '#0d9488',
      primaryDark: '#0f766e',
      primaryLight: '#ccfbf1',
      primarySubtle: '#f0fdfa',
      gradient: 'linear-gradient(93deg, #2dd4bf, #0d9488)'
    },
    {
      id: 'indigo',
      label: 'Royal Indigo',
      primary: '#4f46e5',
      primaryDark: '#4338ca',
      primaryLight: '#e0e7ff',
      primarySubtle: '#eef2ff',
      gradient: 'linear-gradient(93deg, #818cf8, #4f46e5)'
    },
    {
      id: 'coral',
      label: 'Sunset Coral',
      primary: '#e11d48',
      primaryDark: '#be123c',
      primaryLight: '#ffe4e6',
      primarySubtle: '#fff1f2',
      gradient: 'linear-gradient(93deg, #fb7185, #e11d48)'
    }
  ];

  setDuration(ms: number): void {
    this.loaderDuration.set(ms);
  }

  toggleThemeMode(): void {
    const nextDark = !this.isDarkTheme();
    this.isDarkTheme.set(nextDark);
    this.document.documentElement.setAttribute('data-theme', nextDark ? 'dark' : 'light');
  }

  applyThemePreset(preset: ThemePreset): void {
    this.activePreset.set(preset.id);
    const rootStyle = this.document.documentElement.style;
    if (preset.id === 'default') {
      rootStyle.removeProperty('--color-primary');
      rootStyle.removeProperty('--color-primary-dark');
      rootStyle.removeProperty('--color-primary-light');
      rootStyle.removeProperty('--color-primary-subtle');
      rootStyle.removeProperty('--primary-gradient');
      return;
    }

    rootStyle.setProperty('--color-primary', preset.primary);
    rootStyle.setProperty('--color-primary-dark', preset.primaryDark);
    rootStyle.setProperty('--color-primary-light', preset.primaryLight);
    rootStyle.setProperty('--color-primary-subtle', preset.primarySubtle);
    rootStyle.setProperty('--primary-gradient', preset.gradient);
  }

  openTestLoader(): void {
    this.isLoaderVisible.set(true);
  }

  closeTestLoader(): void {
    this.isLoaderVisible.set(false);
  }

  openGeneralLoader(): void {
    this.isGeneralLoaderVisible.set(true);
  }

  closeGeneralLoader(): void {
    this.isGeneralLoaderVisible.set(false);
  }

  openBookingLoader(): void {
    this.isBookingLoaderVisible.set(true);
  }

  closeBookingLoader(): void {
    this.isBookingLoaderVisible.set(false);
  }
}
