import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  computed,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

export interface AutocompleteOption {
  id?: number | string;
  code: string;
  city?: string;
  airport?: string;
  country?: string;
  name?: string;
  state?: string;
  [key: string]: any;
}

@Component({
  selector: 'app-search-autocomplete',
  standalone: true,
  imports: [CommonModule, FormsModule, ClickOutsideDirective],
  templateUrl: './search-autocomplete.component.html',
  styleUrl: './search-autocomplete.component.scss'
})
export class SearchAutocompleteComponent implements OnInit {
  @Input({ required: true }) items: AutocompleteOption[] = [];
  @Input() placeholder: string = 'Search city, airport or code...';
  @Input() sectionTitle: string = 'POPULAR CITIES & AIRPORTS';
  @Input() selectedCode: string = '';
  @Input() alignRight: boolean = false;
  @Input() autoFocus: boolean = true;
  @Input() panelWidth: string = '420px';

  @Output() itemSelected = new EventEmitter<any>();
  @Output() closed = new EventEmitter<void>();

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;
  @ViewChild('itemsList') itemsList?: ElementRef<HTMLDivElement>;

  readonly searchQuery = signal<string>('');
  readonly highlightedIndex = signal<number>(0);

  private canCloseOutside = false;

  readonly filteredItems = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const list = this.items || [];
    if (!query) {
      // Display first 50 popular items by default for fast, lag-free DOM rendering
      return list.slice(0, 50);
    }

    const results: AutocompleteOption[] = [];
    for (const item of list) {
      const code = (item.code || '').toLowerCase();
      const city = (item.city || item.name || '').toLowerCase();
      const airport = (item.airport || '').toLowerCase();
      const country = (item.country || item.state || '').toLowerCase();

      if (
        code.includes(query) ||
        city.includes(query) ||
        airport.includes(query) ||
        country.includes(query)
      ) {
        results.push(item);
        if (results.length >= 80) break; // Cap search results to top 80 for silky smooth scrolling
      }
    }
    return results;
  });

  ngOnInit(): void {
    // Delay outside click listener to avoid closing on the initial trigger click
    setTimeout(() => {
      this.canCloseOutside = true;
    }, 120);

    if (this.autoFocus) {
      setTimeout(() => {
        this.searchInput?.nativeElement.focus();
      }, 50);
    }
  }

  onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.searchQuery.set(val);
    this.highlightedIndex.set(0);
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.highlightedIndex.set(0);
    this.searchInput?.nativeElement.focus();
  }

  selectItem(item: AutocompleteOption): void {
    this.itemSelected.emit(item);
  }

  onKeyDown(event: KeyboardEvent): void {
    const list = this.filteredItems();
    if (list.length === 0) {
      if (event.key === 'Escape') {
        this.closed.emit();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightedIndex.update((curr) => (curr + 1) % list.length);
        this.scrollHighlightedIntoView();
        break;

      case 'ArrowUp':
        event.preventDefault();
        this.highlightedIndex.update((curr) => (curr - 1 + list.length) % list.length);
        this.scrollHighlightedIntoView();
        break;

      case 'Enter':
        event.preventDefault();
        const selected = list[this.highlightedIndex()];
        if (selected) {
          this.selectItem(selected);
        }
        break;

      case 'Escape':
        event.preventDefault();
        this.closed.emit();
        break;
    }
  }

  onClickOutside(event: MouseEvent): void {
    if (!this.canCloseOutside) return;
    this.closed.emit();
  }

  private scrollHighlightedIntoView(): void {
    setTimeout(() => {
      const container = this.itemsList?.nativeElement;
      if (!container) return;
      const highlightedEl = container.querySelector('.item-highlighted') as HTMLElement;
      if (highlightedEl) {
        highlightedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }, 20);
  }

  getItemCity(item: AutocompleteOption): string {
    return item.city || item.name || '';
  }

  getItemAirport(item: AutocompleteOption): string {
    return item.airport || item.name || '';
  }

  getItemCountry(item: AutocompleteOption): string {
    return item.country || item.state || '';
  }
}

