import { Component, input, output } from '@angular/core';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';

export type SortOptionKey = 'CHEAPEST' | 'NON_STOP' | 'FASTEST' | 'EARLY_DEP' | 'LATE_DEP';

@Component({
  selector: 'app-flight-sort-bar',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './flight-sort-bar.component.html',
  styleUrl: './flight-sort-bar.component.scss',
  host: {
    '[class.is-sticky]': 'sticky()'
  }
})
export class FlightSortBarComponent {
  readonly activeSort = input.required<SortOptionKey>();
  readonly minPrice = input<number>(0);
  readonly isLoading = input<boolean>(false);
  readonly sticky = input<boolean>(true);
  readonly compact = input<boolean>(false);

  readonly sortChange = output<SortOptionKey>();

  onSelectSort(sortKey: SortOptionKey): void {
    this.sortChange.emit(sortKey);
  }
}
