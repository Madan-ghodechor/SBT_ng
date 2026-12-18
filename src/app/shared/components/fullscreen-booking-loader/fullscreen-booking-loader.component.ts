import { Component, OnDestroy, computed, effect, input, output, signal, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fullscreen-booking-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fullscreen-booking-loader.component.html',
  styleUrl: './fullscreen-booking-loader.component.scss'
})
export class FullscreenBookingLoaderComponent implements OnDestroy {
  readonly visible = input<boolean>(false);
  readonly message = input<string>('Confirming Your Booking...');
  readonly subMessage = input<string>('Securing seats and generating your e-ticket');
  readonly subMessages = input<string[]>([]);
  readonly badgeText = input<string>('E-Ticket Issuance');
  readonly originCode = input<string>('DEL');
  readonly destinationCode = input<string>('BOM');
  readonly duration = input<number | null>(null);
  readonly backdropBlur = input<boolean>(true);
  readonly showProgressBar = input<boolean>(true);

  readonly closed = output<void>();

  readonly rendered = signal<boolean>(false);
  readonly closing = signal<boolean>(false);
  readonly activeStepIndex = signal<number>(0);

  readonly activeSubMessages = computed<string[]>(() => {
    const list = this.subMessages()
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4);
    if (list.length > 0) return list;
    const single = this.subMessage().trim();
    return single ? [single] : [];
  });

  readonly currentSubText = computed<string>(() => {
    const list = this.activeSubMessages();
    if (list.length === 0) return '';
    const idx = Math.min(this.activeStepIndex(), list.length - 1);
    return list[idx];
  });

  private stepTimer: ReturnType<typeof setInterval> | null = null;
  private durationTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const isVisible = this.visible();
      untracked(() => {
        if (isVisible) {
          this.open();
        } else if (this.rendered()) {
          this.startClosing();
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  private open(): void {
    this.clearTimers();
    this.closing.set(false);
    this.rendered.set(true);
    this.activeStepIndex.set(0);

    const steps = this.activeSubMessages();
    if (steps.length > 1) {
      this.stepTimer = setInterval(() => {
        this.activeStepIndex.update((idx) => (idx + 1) % steps.length);
      }, 2200);
    }

    const dur = this.duration();
    if (dur && dur > 0) {
      this.durationTimer = setTimeout(() => {
        this.startClosing();
      }, dur);
    }
  }

  private startClosing(): void {
    if (!this.rendered() || this.closing()) return;
    this.clearTimers();
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.rendered.set(false);
      this.closing.set(false);
      this.closed.emit();
    }, 240);
  }

  private clearTimers(): void {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.durationTimer) {
      clearTimeout(this.durationTimer);
      this.durationTimer = null;
    }
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }
}
