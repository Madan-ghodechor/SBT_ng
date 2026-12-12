import { Component, input, output } from '@angular/core';
import { SnackbarItem } from '../../../core/services/snackbar.service';

@Component({
  selector: 'app-annotated-snackbar',
  standalone: true,
  template: `
    <div
      class="annotated-snackbar"
      [class.tone-success]="item().tone === 'success'"
      [class.tone-info]="item().tone === 'info'"
      [class.tone-warning]="item().tone === 'warning'"
      [class.tone-error]="item().tone === 'error'"
      [class.leaving]="item().isLeaving"
      role="status"
      aria-live="polite"
    >
      <div class="snackbar-badge" aria-hidden="true">
        @if (item().icon) {
          <span>{{ item().icon }}</span>
        } @else if (item().tone === 'success') {
          <span>✓</span>
        } @else if (item().tone === 'warning') {
          <span>!</span>
        } @else if (item().tone === 'error') {
          <span>✕</span>
        } @else {
          <span>i</span>
        }
      </div>

      <div class="snackbar-body">
        <div class="snackbar-message">{{ item().message }}</div>
        @if (item().annotation) {
          <div class="snackbar-annotation">{{ item().annotation }}</div>
        }
      </div>

      <div class="snackbar-controls">
        @if (item().actionLabel) {
          <button
            type="button"
            class="snackbar-action-btn"
            (click)="action.emit(item().id)"
          >
            {{ item().actionLabel }}
          </button>
        }
        <button
          type="button"
          class="snackbar-close-btn"
          (click)="dismiss.emit(item().id)"
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>

      @if (item().duration > 0) {
        <div
          class="snackbar-timer-bar"
          [style.animation-duration.ms]="item().duration"
        ></div>
      }
    </div>
  `,
  styleUrl: './annotated-snackbar.component.scss'
})
export class AnnotatedSnackbarComponent {
  readonly item = input.required<SnackbarItem>();
  readonly dismiss = output<string>();
  readonly action = output<string>();
}
