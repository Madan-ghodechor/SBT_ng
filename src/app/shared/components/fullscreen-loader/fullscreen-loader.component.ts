import { Component, OnDestroy, computed, effect, input, output, signal, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fullscreen-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fullscreen-loader.component.html',
  styleUrl: './fullscreen-loader.component.scss'
})
export class FullscreenLoaderComponent implements OnDestroy {
  readonly visible = input<boolean>(false);
  readonly message = input<string>('Processing your request...');
  readonly subMessage = input<string>('Please wait a moment while we complete this step');
  readonly subMessages = input<string[]>([]);
  readonly duration = input<number | null>(null);
  readonly backdropBlur = input<boolean>(true);
  readonly showProgressBar = input<boolean>(true);
  readonly variant = input<'default' | 'compact'>('default');

  readonly closed = output<void>();

  readonly rendered = signal<boolean>(false);
  readonly closing = signal<boolean>(false);
  readonly activeStepIndex = signal<number>(0);

  readonly activeSubMessages = computed<string[]>(() => {
    const list = this.subMessages()
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4);
    if (list.length > 0) {
      return list;
    }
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
    this.clearAllTimers();
  }

  private open(): void {
    this.clearAllTimers();
    this.closing.set(false);
    this.activeStepIndex.set(0);
    this.rendered.set(true);

    const steps = this.activeSubMessages();
    if (steps.length > 1) {
      this.stepTimer = setInterval(() => {
        this.activeStepIndex.update((i) => (i + 1) % steps.length);
      }, 1800);
    }

    const dur = this.duration();
    if (dur && dur > 0) {
      this.durationTimer = setTimeout(() => {
        this.startClosing();
      }, dur);
    }
  }

  private startClosing(): void {
    if (this.closing()) return;
    this.clearAllTimers();
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.rendered.set(false);
      this.closing.set(false);
      this.closed.emit();
    }, 240);
  }

  private clearAllTimers(): void {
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
