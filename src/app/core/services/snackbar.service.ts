import { Injectable, signal } from '@angular/core';

export type SnackbarTone = 'success' | 'info' | 'warning' | 'error';

export interface SnackbarOptions {
  message: string;
  annotation?: string;
  icon?: string;
  tone?: SnackbarTone;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

export interface SnackbarItem extends SnackbarOptions {
  id: string;
  tone: SnackbarTone;
  duration: number;
  createdAt: number;
  isLeaving?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private readonly maxStackSize = 5;
  private readonly defaultDurationMs = 3500;
  private readonly exitAnimationMs = 200;
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();

  private readonly _snackbars = signal<SnackbarItem[]>([]);
  readonly snackbars = this._snackbars.asReadonly();

  /** Show a new annotated snackbar in the ladder stack with its own auto-dismiss timer. */
  show(options: SnackbarOptions): string {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const duration = options.duration ?? this.defaultDurationMs;
    const item: SnackbarItem = {
      ...options,
      id,
      tone: options.tone ?? 'success',
      duration,
      createdAt: Date.now()
    };

    this._snackbars.update((items) => {
      const next = [...items, item];
      if (next.length > this.maxStackSize) {
        const overflow = next.slice(0, next.length - this.maxStackSize);
        for (const old of overflow) {
          this.clearTimer(old.id);
        }
        return next.slice(next.length - this.maxStackSize);
      }
      return next;
    });

    if (duration > 0) {
      const timer = setTimeout(() => {
        this.dismiss(id);
      }, duration);
      this.timers.set(id, timer);
    }

    return id;
  }

  /** Convenience helper for completed user actions. */
  action(message: string, annotation?: string, options?: Partial<SnackbarOptions>): string {
    return this.show({
      tone: 'success',
      message,
      annotation,
      ...options
    });
  }

  /** Trigger the optional action callback and dismiss the snackbar. */
  triggerAction(id: string): void {
    const target = this._snackbars().find((s) => s.id === id);
    target?.onAction?.();
    this.dismiss(id);
  }

  /** Dismiss a single snackbar by id with a brief exit animation. */
  dismiss(id: string): void {
    this.clearTimer(id);
    const exists = this._snackbars().some((s) => s.id === id && !s.isLeaving);
    if (!exists) return;

    this._snackbars.update((items) =>
      items.map((s) => (s.id === id ? { ...s, isLeaving: true } : s))
    );

    setTimeout(() => {
      this._snackbars.update((items) => items.filter((s) => s.id !== id));
    }, this.exitAnimationMs);
  }

  clearAll(): void {
    for (const id of this.timers.keys()) {
      this.clearTimer(id);
    }
    this._snackbars.set([]);
  }

  private clearTimer(id: string): void {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
}
