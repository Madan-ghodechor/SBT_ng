import { Component, signal } from '@angular/core';
import { AdminFlightRoute } from '../models/admin.model';

@Component({
  selector: 'app-admin-flights',
  standalone: true,
  templateUrl: './admin-flights.component.html',
  styleUrl: './admin-flights.component.scss'
})
export class AdminFlightsComponent {
  readonly flightRoutes = signal<AdminFlightRoute[]>([
    {
      id: 'RT-01',
      airline: 'IndiGo',
      flightNumber: '6E-204',
      origin: 'DEL (Delhi)',
      destination: 'BOM (Mumbai)',
      dailyFrequency: 6,
      active: true
    },
    {
      id: 'RT-02',
      airline: 'Air India',
      flightNumber: 'AI-805',
      origin: 'DEL (Delhi)',
      destination: 'BOM (Mumbai)',
      dailyFrequency: 4,
      active: true
    },
    {
      id: 'RT-03',
      airline: 'Akasa Air',
      flightNumber: 'QP-1301',
      origin: 'BLR (Bangalore)',
      destination: 'GOI (Goa)',
      dailyFrequency: 2,
      active: true
    }
  ]);
}

