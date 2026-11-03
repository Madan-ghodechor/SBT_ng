import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationMessage {
  id: string;
  type: NotificationType;
  title?: string;
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly _notifications = signal<NotificationMessage[]>([]);
  readonly notifications = this._notifications.asReadonly();

  show(type: NotificationType, message: string, title?: string, duration = 4000): void {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const notification: NotificationMessage = { id, type, title, message, duration };

    this._notifications.update((items) => [...items, notification]);

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }
  }

  success(message: string, title?: string): void {
    this.show('success', message, title);
  }

  error(message: string, title?: string): void {
    this.show('error', message, title, 6000);
  }

  warning(message: string, title?: string): void {
    this.show('warning', message, title);
  }

  info(message: string, title?: string): void {
    this.show('info', message, title);
  }

  dismiss(id: string): void {
    this._notifications.update((items) => items.filter((n) => n.id !== id));
  }

  clear(): void {
    this._notifications.set([]);
  }
}

