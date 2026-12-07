import { UpperCasePipe } from '@angular/common';
import { Component, OnDestroy, computed, effect, input, output, signal, untracked } from '@angular/core';
import { FlightJetlinerSvgComponent } from '../flight-jetliner-svg/flight-jetliner-svg.component';

interface LoaderTiming {
  cycleMs: number;
  cycleCount: string;
  cloudInDurMs: number;
  cloudStaggerMs: number;
  cloudOutDurMs: number;
  cloudOutStaggerMs: number;
  skyOutDelayMs: number;
  skyOutDurMs: number;
  stayEndMs: number | null;
  outMs: number;
}

@Component({
  selector: 'app-fullscreen-flight-loader',
  standalone: true,
  imports: [UpperCasePipe, FlightJetlinerSvgComponent],
  templateUrl: './fullscreen-flight-loader.component.html',
  styleUrl: './fullscreen-flight-loader.component.scss'
})
export class FullscreenFlightLoaderComponent implements OnDestroy {
  readonly visible = input<boolean>(false);
  readonly duration = input<number | null>(null);
  readonly minDuration = input<number>(0);
  readonly maxDuration = input<number>(45000);
  readonly message = input<string>('Searching for the best flights...');
  readonly subMessage = input<string>('Fetching live fares and schedules from airlines');
  readonly subMessages = input<string[]>([]);

  readonly closed = output<void>();

  readonly rendered = signal<boolean>(false);
  readonly closing = signal<boolean>(false);
  readonly activeStepIndex = signal<number>(0);
  readonly apiProgress = signal<number>(0);
  readonly parallaxX = signal<number>(0);
  readonly parallaxY = signal<number>(0);

  readonly activeSubMessages = computed<string[]>(() => {
    const list = this.subMessages()
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 3);
    if (list.length > 0) {
      return list;
    }
    const single = this.subMessage().trim();
    return single ? [single] : [];
  });

  readonly currentSubStep = computed<{ index: number; text: string }[]>(() => {
    const list = this.activeSubMessages();
    if (list.length === 0) {
      return [];
    }
    const idx = Math.min(this.activeStepIndex(), list.length - 1);
    return [{ index: idx, text: list[idx] }];
  });

  readonly timing = computed<LoaderTiming>(() => {
    const raw = this.duration();
    if (raw === null || raw <= 0) {
      return {
        cycleMs: 4000,
        cycleCount: 'infinite',
        cloudInDurMs: 500,
        cloudStaggerMs: 100,
        cloudOutDurMs: 450,
        cloudOutStaggerMs: 100,
        skyOutDelayMs: 550,
        skyOutDurMs: 300,
        stayEndMs: null,
        outMs: 850
      };
    }

    const total = Math.max(1500, raw);
    const inMs = Math.round(Math.min(1400, Math.max(450, total * 0.2)));
    const outMs = Math.round(Math.min(1400, Math.max(500, total * 0.2)));

    return {
      cycleMs: total,
      cycleCount: '1',
      cloudInDurMs: Math.round(inMs * 0.625),
      cloudStaggerMs: Math.round(inMs * 0.125),
      cloudOutDurMs: Math.round(outMs * 0.53),
      cloudOutStaggerMs: Math.round(outMs * 0.118),
      skyOutDelayMs: Math.round(outMs * 0.65),
      skyOutDurMs: Math.round(outMs * 0.35),
      stayEndMs: total - outMs,
      outMs
    };
  });

  private stayTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private subMessageTimer: ReturnType<typeof setInterval> | null = null;
  private apiProgressTimer: ReturnType<typeof setInterval> | null = null;
  private stepTimers: ReturnType<typeof setTimeout>[] = [];
  private openedAtMs = 0;

  constructor() {
    effect(() => {
      const isVisible = this.visible();
      const t = this.timing();
      const stepCount = this.activeSubMessages().length;
      const minMs = Math.max(0, this.minDuration());
      const maxMs = Math.max(6000, this.maxDuration());

      this.clearTimers();

      if (isVisible) {
        this.closing.set(false);
        this.rendered.set(true);
        this.activeStepIndex.set(0);
        this.openedAtMs = Date.now();

        if (t.stayEndMs === null) {
          this.apiProgress.set(0.06);
          this.apiProgressTimer = setInterval(() => {
            const elapsed = Date.now() - this.openedAtMs;
            // Asymptotic curve: reaches ~0.58 at 6s, ~0.85 at 20s, caps at 0.92 until API finishes
            const ratio = 1 - Math.exp((-2.6 * elapsed) / maxMs);
            this.apiProgress.set(Math.min(0.92, Math.max(0.06, ratio * 0.92)));
          }, 250);
        }

        if (stepCount > 1) {
          if (t.stayEndMs !== null) {
            const visibleStartMs = Math.round(t.cycleMs * 0.15);
            const visibleEndMs = Math.round(t.cycleMs * 0.72);
            const slotMs = Math.max(500, Math.floor((visibleEndMs - visibleStartMs) / stepCount));

            for (let i = 1; i < stepCount; i++) {
              const timer = setTimeout(() => {
                this.activeStepIndex.set(i);
              }, visibleStartMs + i * slotMs);
              this.stepTimers.push(timer);
            }
          } else {
            this.subMessageTimer = setInterval(() => {
              this.activeStepIndex.update((current) => (current + 1) % stepCount);
            }, 3000);
          }
        }

        if (t.stayEndMs !== null) {
          this.stayTimer = setTimeout(() => {
            this.stayTimer = null;
            this.startClosing(t.outMs, true);
          }, t.stayEndMs);
        }
      } else if (untracked(() => this.rendered())) {
        if (t.stayEndMs === null) {
          this.apiProgress.set(1);
        }
        const elapsed = Date.now() - this.openedAtMs;
        const remainingMinMs = Math.max(0, minMs - elapsed);
        if (remainingMinMs > 0) {
          this.stayTimer = setTimeout(() => {
            this.stayTimer = null;
            this.startClosing(t.outMs, false);
          }, remainingMinMs);
        } else {
          this.startClosing(t.outMs, false);
        }
      }
    });
  }

  private startClosing(outMs: number, emitOnFinish: boolean): void {
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.rendered.set(false);
      this.closing.set(false);
      this.closeTimer = null;
      if (emitOnFinish) {
        this.closed.emit();
      }
    }, outMs);
  }

  private clearTimers(): void {
    if (this.stayTimer) {
      clearTimeout(this.stayTimer);
      this.stayTimer = null;
    }
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    if (this.subMessageTimer) {
      clearInterval(this.subMessageTimer);
      this.subMessageTimer = null;
    }
    if (this.apiProgressTimer) {
      clearInterval(this.apiProgressTimer);
      this.apiProgressTimer = null;
    }
    for (const timer of this.stepTimers) {
      clearTimeout(timer);
    }
    this.stepTimers = [];
  }

  onPointerMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    this.parallaxX.set(Math.max(-1, Math.min(1, nx)));
    this.parallaxY.set(Math.max(-1, Math.min(1, ny)));
  }

  onPointerLeave(): void {
    this.parallaxX.set(0);
    this.parallaxY.set(0);
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }
}
