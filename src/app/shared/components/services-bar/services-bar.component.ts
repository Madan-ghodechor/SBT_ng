import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type ServiceTabId = 'flights' | 'hotels' | 'cabs' | 'buses' | string;

export interface ServiceTabItem {
  id: string;
  name: string;
  route: string;
}

@Component({
  selector: 'app-services-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services-bar.component.html',
  styleUrl: './services-bar.component.scss'
})
export class ServicesBarComponent {
  @Input() activeService: string = 'flights';

  readonly services: ServiceTabItem[] = [
    { id: 'flights', name: 'Flights', route: '/' },
    { id: 'hotels', name: 'Hotels', route: '/hotels' },
    { id: 'cabs', name: 'Cabs', route: '/offers' },
    { id: 'buses', name: 'Buses', route: '/offers' }
  ];
}
