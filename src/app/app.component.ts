import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloatingScrollbarComponent } from './shared/components/floating-scrollbar/floating-scrollbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FloatingScrollbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly title = 'MakeMyTrip Enterprise Travel Booking Portal';
}

