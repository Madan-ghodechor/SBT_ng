import { Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightOffer, FlightSegment, FlightPolicyDto } from '../../models/flight.model';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { DurationPipe } from '../../../../shared/pipes/duration.pipe';
import { EnvironmentService } from '../../../../core/services/environment.service';

export type FlightDrawerTab = 'flight' | 'baggage' | 'cancellation' | 'fare';

@Component({
  selector: 'app-flight-result-card',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe, DurationPipe],
  templateUrl: './flight-result-card.component.html',
  styleUrl: './flight-result-card.component.scss'
})
export class FlightResultCardComponent {
  private readonly environmentService = inject(EnvironmentService);
  readonly showTestButtons = this.environmentService.showTestButtons;

  readonly flight = input.required<FlightOffer>();
  readonly isRoundTrip = input<boolean>(false);
  readonly isSelected = input<boolean>(false);
  readonly isDrawerOpen = input<boolean>(false);
  readonly activeDrawerTab = input<FlightDrawerTab>('flight');
  readonly policy = input<FlightPolicyDto | undefined>(undefined);
  readonly isPolicyLoading = input<boolean>(false);
  readonly isPriceOpen = input<boolean>(false);
  readonly isPriceLoading = input<boolean>(false);
  readonly priceData = input<any>(undefined);
  readonly showRawJson = input<boolean>(false);
  readonly departureDate = input<string>('');
  readonly cabinClass = input<string>('ECONOMY');

  readonly selectLeg = output<FlightOffer>();
  readonly togglePrices = output<FlightOffer>();
  readonly retryFetchPrices = output<FlightOffer>();
  readonly selectTier = output<{ flight: FlightOffer; tier: any }>();
  readonly toggleDrawer = output<string>();
  readonly changeDrawerTab = output<{ flightId: string; tab: FlightDrawerTab }>();
  readonly toggleRawJson = output<string>();


  onCardClick(): void {
    // Selection happens only when choosing a fare tier inside View Prices
  }

  onSelectLegClick(event: Event): void {
    event.stopPropagation();
    this.selectLeg.emit(this.flight());
  }

  onTogglePricesClick(event: Event): void {
    event.stopPropagation();
    this.togglePrices.emit(this.flight());
  }

  onToggleDrawerClick(event: Event): void {
    event.stopPropagation();
    this.toggleDrawer.emit(this.flight().id);
  }

  onTabClick(tab: FlightDrawerTab, event: Event): void {
    event.stopPropagation();
    this.changeDrawerTab.emit({ flightId: this.flight().id, tab });
  }

  onRetryClick(event: Event): void {
    event.stopPropagation();
    this.retryFetchPrices.emit(this.flight());
  }

  onSelectTierClick(tier: any, event: Event): void {
    event.stopPropagation();
    this.selectTier.emit({ flight: this.flight(), tier });
  }

  onToggleJsonClick(event: Event): void {
    event.stopPropagation();
    this.toggleRawJson.emit(this.flight().id);
  }

  formatTerminal(terminal?: string): string {
    if (!terminal || !terminal.trim()) return '';
    const t = terminal.trim();
    if (t.toLowerCase().startsWith('t') || t.toLowerCase().startsWith('terminal')) {
      return t;
    }
    return `Terminal ${t}`;
  }

  getFlightNumbers(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    return flight.segments.map((s) => s.flightNumber?.trim()).filter(Boolean).join(' → ');
  }

  getAirlineNames(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    return Array.from(new Set(flight.segments.map((s) => s.airlineName?.trim()).filter(Boolean))).join(' + ');
  }

  getAircrafts(flight?: FlightOffer | null): string {
    if (!flight?.segments?.length) return '';
    return Array.from(new Set(flight.segments.map((s) => s.aircraft?.trim()).filter(Boolean))).join(', ');
  }

  getFlightDuration(flight?: FlightOffer | null): number {
    if (!flight) return 0;
    if (flight.segments?.length <= 1 && flight.totalDurationMinutes && flight.totalDurationMinutes > 0) {
      return flight.totalDurationMinutes;
    }
    if (flight.segments?.length > 1) {
      const segSum = flight.segments.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
      if (flight.totalDurationMinutes && flight.totalDurationMinutes >= segSum) {
        return flight.totalDurationMinutes;
      }
      let total = 0;
      for (let i = 0; i < flight.segments.length; i++) {
        total += flight.segments[i].durationMinutes || 0;
        if (i < flight.segments.length - 1) {
          const arrStr = flight.segments[i].arrivalTime;
          const nextDepStr = flight.segments[i + 1].departureTime;
          if (arrStr && nextDepStr) {
            const [ah, am] = arrStr.split(':').map(Number);
            const [dh, dm] = nextDepStr.split(':').map(Number);
            if (!isNaN(ah) && !isNaN(dh)) {
              let layover = (dh * 60 + (dm || 0)) - (ah * 60 + (am || 0));
              if (layover < 0) layover += 24 * 60;
              total += layover;
            }
          }
        }
      }
      return total > 0 ? total : (flight.totalDurationMinutes || segSum || 120);
    }
    return flight.totalDurationMinutes || 120;
  }

  getViaAirportCode(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return '';
    }
    const viaCodes = flight.segments.slice(0, -1).map((s) => s.arrivalAirport.code).filter(Boolean);
    return viaCodes.length ? ` via ${viaCodes.join(', ')}` : '';
  }

  getStopLayoverSummary(flight?: FlightOffer | null): string {
    if (!flight?.stops || flight.stops === 0 || !flight.segments || flight.segments.length < 2) {
      return '';
    }
    const layovers = flight.segments.slice(0, -1).map((s, idx) => {
      return this.getLayoverTime(s, flight.segments[idx + 1]);
    }).filter(Boolean);
    if (!layovers.length) return '';
    return `${layovers.join(', ')} layover`;
  }

  getLayoverTime(seg1?: FlightSegment, seg2?: FlightSegment): string {
    if (!seg1 || !seg2 || !seg1.arrivalTime || !seg2.departureTime) {
      return '';
    }
    const [arrH, arrM] = seg1.arrivalTime.split(':').map(Number);
    const [depH, depM] = seg2.departureTime.split(':').map(Number);
    if (isNaN(arrH) || isNaN(depH)) return '';

    let diffMinutes = (depH * 60 + (depM || 0)) - (arrH * 60 + (arrM || 0));
    if (diffMinutes < 0) {
      diffMinutes += 24 * 60;
    }
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    return `${mins}m`;
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (target) {
      target.style.display = 'none';
      const fallback = target.nextElementSibling as HTMLElement | null;
      if (fallback) {
        fallback.style.display = 'flex';
      }
    }
  }

  formatDateDisplay(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const weekday = d.toLocaleString('en-US', { weekday: 'short' });
    const day = d.getDate();
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear();
    return `${weekday}, ${day} ${month} ${year}`;
  }
}
