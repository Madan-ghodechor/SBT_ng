import { Component, inject } from '@angular/core';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { AnnotatedSnackbarComponent } from './annotated-snackbar.component';

@Component({
  selector: 'app-snackbar-stack',
  standalone: true,
  imports: [AnnotatedSnackbarComponent],
  template: `
    @if (snackbars().length > 0) {
      <div class="snackbar-ladder" aria-label="Action notifications">
        @for (item of snackbars(); track item.id) {
          <app-annotated-snackbar
            [item]="item"
            (dismiss)="snackbarService.dismiss($event)"
            (action)="snackbarService.triggerAction($event)"
          />
        }
      </div>
    }
  `,
  styles: [`
    .snackbar-ladder {
      position: fixed;
      top: 4.5rem;
      right: 1.25rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.5rem;
      pointer-events: none;
    }

    @media (max-width: 640px) {
      .snackbar-ladder {
        top: 4rem;
        left: 0.75rem;
        right: 0.75rem;
        align-items: stretch;
      }
    }
  `]
})
export class SnackbarStackComponent {
  readonly snackbarService = inject(SnackbarService);
  readonly snackbars = this.snackbarService.snackbars;
}
