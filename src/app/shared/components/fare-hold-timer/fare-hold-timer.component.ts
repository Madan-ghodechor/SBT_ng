import {
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FlightService } from '../../../features/flights/services/flight.service';

@Component({
  selector: 'app-fare-hold-timer',
  standalone: true,
  template: `
    @if (isActive()) {
      <div
        class="price-lock-timer-card"
        [class.is-urgent]="isUrgent()"
        [class.is-expired]="isExpired()"
        role="status"
        aria-live="polite"
      >
        <div class="timer-left">
          <span class="timer-icon-box" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </span>
          <div class="timer-text">
            <span class="timer-title">
              {{ isExpired() ? 'Fare Hold Expired' : 'Fare Locked For' }}
            </span>
            <span class="timer-sub">
              {{ isExpired() ? 'Refresh to fetch latest live fare' : 'Price & availability reserved' }}
            </span>
          </div>
        </div>
        <span class="timer-badge">{{ formattedTime() }}</span>
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
    }

    .price-lock-timer-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.7rem 1rem;
      border-radius: 10px;
      background: var(--color-primary-subtle, #f0f7ff);
      border: 1px solid rgba(0, 132, 255, 0.25);
      box-shadow: var(--shadow-sm, 0 1px 4px rgba(15, 23, 42, 0.05));

      .timer-left {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        min-width: 0;
      }

      .timer-icon-box {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        background: rgba(0, 132, 255, 0.12);
        color: var(--color-primary, #0084ff);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .timer-text {
        display: flex;
        flex-direction: column;
        min-width: 0;

        .timer-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-title, #0f172a);
          line-height: 1.2;
        }

        .timer-sub {
          font-size: 0.7rem;
          color: var(--text-muted, #64748b);
        }
      }

      .timer-badge {
        font-size: 0.92rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        color: var(--color-primary-dark, #0066cc);
        background: #ffffff;
        border: 1px solid rgba(0, 132, 255, 0.28);
        padding: 0.28rem 0.6rem;
        border-radius: 8px;
        flex-shrink: 0;
      }

      &.is-urgent {
        background: #fffbeb;
        border-color: #fde68a;

        .timer-icon-box {
          background: #fef3c7;
          color: #d97706;
        }

        .timer-badge {
          color: #b45309;
          border-color: #fcd34d;
        }
      }

      &.is-expired {
        background: #fef2f2;
        border-color: #fecaca;

        .timer-icon-box {
          background: #fee2e2;
          color: #dc2626;
        }

        .timer-badge {
          color: #b91c1c;
          border-color: #fca5a5;
        }
      }
    }
  `]
})
export class FareHoldTimerComponent implements OnInit, OnDestroy {
  private readonly flightService = inject(FlightService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly remainingSeconds = signal<number>(0);
  readonly isActive = computed(() => this.flightService.makePriceCacheExpiresAt() !== null);
  readonly isExpired = computed(() => this.isActive() && this.remainingSeconds() <= 0);
  readonly isUrgent = computed(
    () => this.remainingSeconds() > 0 && this.remainingSeconds() <= 60
  );
  readonly formattedTime = computed(() => {
    const total = Math.max(0, this.remainingSeconds());
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  private timerInterval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    effect(() => {
      const expiresAt = this.flightService.makePriceCacheExpiresAt();
      if (!isPlatformBrowser(this.platformId)) return;
      if (expiresAt !== null) {
        this.startTimer(expiresAt);
      } else {
        this.stopTimer();
        this.remainingSeconds.set(0);
      }
    });
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.flightService.getMakePriceCacheExpiresAt();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  private startTimer(expiresAt: number): void {
    this.stopTimer();
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      this.remainingSeconds.set(remaining);
      if (remaining <= 0) {
        this.flightService.clearMakePriceCache();
        this.stopTimer();
      }
    };
    tick();
    this.timerInterval = setInterval(tick, 1000);
  }

  private stopTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
}
