import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FlightService } from '../services/flight.service';
import { FlightOffer } from '../models/flight.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-flight-results',
  standalone: true,
  imports: [RouterLink, CurrencyFormatPipe, DurationPipe, LoadingSpinnerComponent],
  templateUrl: './flight-results.component.html',
  styleUrl: './flight-results.component.scss'
})
export class FlightResultsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly flightService = inject(FlightService);

  readonly flights = signal<FlightOffer[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly origin = signal<string>('');
  readonly destination = signal<string>('');
  readonly departureDate = signal<string>('');
  readonly returnDate = signal<string>('');

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.origin.set(params['origin'] || 'DEL');
      this.destination.set(params['dest'] || 'BOM');
      this.departureDate.set(params['depDate'] || this.flightService.currentSearch()?.departureDate || '');
      this.returnDate.set(params['retDate'] || this.flightService.currentSearch()?.returnDate || '');
      this.loadFlightResults();
    });
  }

  private loadFlightResults(): void {
    this.isLoading.set(true);
    // Placeholder architecture call (connects to Spring Boot/Node API via service)
    setTimeout(() => {
      this.flights.set([
        {
          id: 'FL-101',
          segments: [{
            flightNumber: '6E-204',
            airlineCode: '6E',
            airlineName: 'IndiGo',
            departureAirport: { code: this.origin(), name: 'Indira Gandhi Intl', city: 'Delhi', country: 'India' },
            arrivalAirport: { code: this.destination(), name: 'Chhatrapati Shivaji Intl', city: 'Mumbai', country: 'India' },
            departureTime: '06:00',
            arrivalTime: '08:10',
            durationMinutes: 130,
            aircraft: 'Airbus A320neo'
          }],
          totalDurationMinutes: 130,
          stops: 0,
          cabinClass: 'ECONOMY',
          price: { basePrice: 4200, taxes: 850, total: 5050, currency: 'INR' },
          availableSeats: 9,
          refundable: true,
          baggageAllowance: { cabin: '7 Kg', checkIn: '15 Kg' }
        },
        {
          id: 'FL-102',
          segments: [{
            flightNumber: 'AI-805',
            airlineCode: 'AI',
            airlineName: 'Air India',
            departureAirport: { code: this.origin(), name: 'Indira Gandhi Intl', city: 'Delhi', country: 'India' },
            arrivalAirport: { code: this.destination(), name: 'Chhatrapati Shivaji Intl', city: 'Mumbai', country: 'India' },
            departureTime: '09:30',
            arrivalTime: '11:45',
            durationMinutes: 135,
            aircraft: 'Boeing 787-8 Dreamliner'
          }],
          totalDurationMinutes: 135,
          stops: 0,
          cabinClass: 'ECONOMY',
          price: { basePrice: 4800, taxes: 920, total: 5720, currency: 'INR' },
          availableSeats: 5,
          refundable: true,
          baggageAllowance: { cabin: '7 Kg', checkIn: '20 Kg' }
        }
      ]);
      this.isLoading.set(false);
    }, 500);
  }
}

