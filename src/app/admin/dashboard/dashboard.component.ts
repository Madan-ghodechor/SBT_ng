import { Component, signal } from '@angular/core';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { AdminDashboardStats } from '../models/admin.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly stats = signal<AdminDashboardStats>({
    totalRevenue: 28450000,
    totalBookings: 4320,
    activeUsers: 18940,
    flightBookingsCount: 3120,
    hotelBookingsCount: 1200,
    cancellationRate: 2.4
  });
}

