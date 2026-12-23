import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';

export interface StickyServiceTab {
  id: string;
  name: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  protected readonly authService = inject(AuthService);
  protected readonly themeService = inject(ThemeService);
  protected readonly router = inject(Router);

  readonly isScrolled = signal<boolean>(false);
  readonly isHomePage = signal<boolean>(true);
  readonly isResultsPage = signal<boolean>(false);

  readonly serviceTabs: StickyServiceTab[] = [
    { id: 'flights', name: 'Flights', route: '/', icon: 'assets/icons/flights.svg' },
    { id: 'hotels', name: 'Hotels', route: '/hotels', icon: 'assets/icons/hotels.svg' },
    { id: 'cabs', name: 'Cabs', route: '/offers', icon: 'assets/icons/cabs.svg' },
    { id: 'buses', name: 'Buses', route: '/offers', icon: 'assets/icons/buses.svg' }
  ];

  ngOnInit(): void {
    this.updateRouteState();
    this.checkScrollPosition();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateRouteState();
        this.checkScrollPosition();
      });
  }

  private updateRouteState(): void {
    const path = this.router.url.split('?')[0].split('#')[0];
    const isHome = path === '/' || path === '/flights' || path === '';
    const isResults = path.includes('/results');
    this.isHomePage.set(isHome);
    this.isResultsPage.set(isResults);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.checkScrollPosition();
  }

  private checkScrollPosition(): void {
    if (!this.isHomePage()) {
      this.isScrolled.set(false);
      return;
    }
    const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled.set(scrollPos > 210);
  }

  isActiveTab(route: string): boolean {
    if (route === '/') {
      return this.router.url === '/' || this.router.url.startsWith('/flights');
    }
    return this.router.url.startsWith(route);
  }

  navigateToTab(tab: StickyServiceTab, event: Event): void {
    if (this.isActiveTab(tab.route) && this.router.url === tab.route) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
