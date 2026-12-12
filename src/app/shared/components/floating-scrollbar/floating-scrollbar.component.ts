import {
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-floating-scrollbar',
  standalone: true,
  template: `
    @if (isScrollable()) {
      <div
        #track
        class="floating-scrollbar-track"
        [class.is-active]="isScrolling() || isDragging()"
        [class.is-dragging]="isDragging()"
        aria-hidden="true"
        (pointerdown)="onTrackPointerDown($event)"
      >
        <div
          class="floating-scrollbar-thumb"
          [style.height.px]="thumbHeight()"
          [style.transform]="'translateY(' + thumbTop() + 'px)'"
          (pointerdown)="onThumbPointerDown($event)"
        ></div>
      </div>
    }
  `,
  styles: [`
    :host {
      display: contents;
    }

    .floating-scrollbar-track {
      position: fixed;
      top: 8px;
      right: 4px;
      bottom: 8px;
      width: 8px;
      z-index: 9999;
      border-radius: 999px;
      background: transparent;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.22s ease, background-color 0.2s ease;
      touch-action: none;

      &:hover,
      &.is-active {
        opacity: 1;
        background: color-mix(in srgb, var(--color-primary) 6%, transparent);
      }

      &:hover .floating-scrollbar-thumb,
      &.is-dragging .floating-scrollbar-thumb {
        width: 6px;
        background: color-mix(in srgb, var(--color-primary) 72%, transparent);
        box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 28%, transparent);
      }
    }

    .floating-scrollbar-thumb {
      position: absolute;
      top: 0;
      right: 1px;
      width: 4px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--color-primary) 42%, transparent);
      box-shadow: 0 1px 4px color-mix(in srgb, var(--color-primary) 20%, transparent);
      cursor: grab;
      transition: width 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;
      will-change: transform, height;

      &:active {
        cursor: grabbing;
      }
    }

    @media (pointer: coarse) {
      .floating-scrollbar-track {
        display: none;
      }
    }
  `]
})
export class FloatingScrollbarComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  @ViewChild('track') private readonly trackRef?: ElementRef<HTMLDivElement>;

  readonly isScrollable = signal<boolean>(false);
  readonly isScrolling = signal<boolean>(false);
  readonly isDragging = signal<boolean>(false);
  readonly thumbHeight = signal<number>(48);
  readonly thumbTop = signal<number>(0);

  private rafId: number | null = null;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeObserver?: ResizeObserver;
  private dragStartY = 0;
  private dragStartScrollTop = 0;

  private readonly onScrollOrResize = (): void => {
    this.isScrolling.set(true);
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }
    this.idleTimer = setTimeout(() => {
      this.isScrolling.set(false);
    }, 900);
    this.scheduleMeasure();
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (!this.isDragging()) return;
    const trackHeight = this.getTrackHeight();
    const maxThumbTop = Math.max(trackHeight - this.thumbHeight(), 1);
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0
    );
    const deltaY = event.clientY - this.dragStartY;
    const nextScrollTop = this.dragStartScrollTop + (deltaY / maxThumbTop) * maxScroll;
    window.scrollTo({
      top: Math.max(0, Math.min(maxScroll, nextScrollTop)),
      behavior: 'auto'
    });
  };

  private readonly onPointerUp = (): void => {
    if (!this.isDragging()) return;
    this.isDragging.set(false);
    document.body.style.userSelect = '';
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
  };

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollOrResize, { passive: true });
      window.addEventListener('resize', this.onScrollOrResize, { passive: true });

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.scheduleMeasure());
        this.resizeObserver.observe(document.documentElement);
        if (document.body) {
          this.resizeObserver.observe(document.body);
        }
      }
    });

    this.scheduleMeasure();
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    window.removeEventListener('scroll', this.onScrollOrResize);
    window.removeEventListener('resize', this.onScrollOrResize);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    document.body.style.userSelect = '';

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }
  }

  onThumbPointerDown(event: PointerEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.isDragging.set(true);
    this.dragStartY = event.clientY;
    this.dragStartScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.userSelect = 'none';

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.onPointerMove);
      window.addEventListener('pointerup', this.onPointerUp);
    });
  }

  onTrackPointerDown(event: PointerEvent): void {
    const trackEl = this.trackRef?.nativeElement;
    if (!trackEl) return;

    const rect = trackEl.getBoundingClientRect();
    const clickY = event.clientY - rect.top;
    const trackHeight = rect.height;
    const thumbH = this.thumbHeight();
    const maxThumbTop = Math.max(trackHeight - thumbH, 1);
    const targetThumbTop = Math.max(0, Math.min(maxThumbTop, clickY - thumbH / 2));
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0
    );

    window.scrollTo({
      top: (targetThumbTop / maxThumbTop) * maxScroll,
      behavior: 'smooth'
    });
  }

  private getTrackHeight(): number {
    return this.trackRef?.nativeElement.clientHeight || Math.max(window.innerHeight - 16, 100);
  }

  private scheduleMeasure(): void {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.measure();
    });
  }

  private measure(): void {
    const viewportHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollable = scrollHeight > viewportHeight + 1;

    this.isScrollable.set(scrollable);
    if (!scrollable) return;

    const trackHeight = this.getTrackHeight();
    const thumbH = Math.max(36, Math.round((viewportHeight / scrollHeight) * trackHeight));
    const maxScroll = Math.max(scrollHeight - viewportHeight, 1);
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxThumbTop = Math.max(trackHeight - thumbH, 0);
    const top = Math.min(maxThumbTop, Math.max(0, (scrollTop / maxScroll) * maxThumbTop));

    this.thumbHeight.set(thumbH);
    this.thumbTop.set(top);
  }
}
