import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly activeTab = signal<'flights' | 'hotels'>('flights');

  selectTab(tab: 'flights' | 'hotels'): void {
    this.activeTab.set(tab);
  }
}

