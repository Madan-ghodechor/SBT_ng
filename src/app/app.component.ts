import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloatingScrollbarComponent } from './shared/components/floating-scrollbar/floating-scrollbar.component';
import { SnackbarStackComponent } from './shared/components/snackbar/snackbar-stack.component';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FloatingScrollbarComponent, SnackbarStackComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly themeService = inject(ThemeService);
  readonly title = 'MakeMyTrip Enterprise Travel Booking Portal';
}

