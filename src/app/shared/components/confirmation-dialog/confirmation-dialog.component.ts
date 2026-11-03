import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  template: `
    @if (isOpen()) {
      <div class="confirm-backdrop">
        <div class="confirm-card">
          <h4>{{ title() }}</h4>
          <p>{{ message() }}</p>
          <div class="actions">
            <button class="btn btn-cancel" (click)="cancelled.emit()" type="button">{{ cancelText() }}</button>
            <button class="btn btn-confirm" (click)="confirmed.emit()" type="button">{{ confirmText() }}</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .confirm-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1200;
    }
    .confirm-card {
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 8px;
      width: 90%;
      max-width: 400px;
      h4 { margin-top: 0; color: #1e293b; }
      p { color: #64748b; font-size: 0.95rem; }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
        margin-top: 1.5rem;
        .btn {
          padding: 0.45rem 1rem;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
          border: none;
        }
        .btn-cancel { background: #e2e8f0; color: #334155; }
        .btn-confirm { background: #ef4444; color: #ffffff; }
      }
    }
  `]
})
export class ConfirmationDialogComponent {
  readonly title = input<string>('Confirm Action');
  readonly message = input<string>('Are you sure you want to proceed?');
  readonly confirmText = input<string>('Confirm');
  readonly cancelText = input<string>('Cancel');
  readonly isOpen = input<boolean>(false);

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}

