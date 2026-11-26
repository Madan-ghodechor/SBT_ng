import { Component, input, output, model, signal, computed, ElementRef, ViewChild, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { type CountryDialCode, ALL_COUNTRIES } from './countries.data';

export type { CountryDialCode };
export { ALL_COUNTRIES };
export const POPULAR_COUNTRIES = ALL_COUNTRIES;

@Component({
  selector: 'app-phone-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="phone-input-wrapper" [class.has-error]="hasError() !== undefined ? hasError() : (isTouched() && !isValid())">
      <button type="button" class="country-picker" (click)="toggleDropdown($event)" aria-label="Select country code">
        <span class="flag-box">
          @switch (selectedCountry().iso) {
            @case ('IN') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#f97316" rx="2"/>
                <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                <rect y="10.67" width="24" height="5.33" fill="#15803d" rx="2"/>
                <circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" stroke-width="0.8"/>
                <circle cx="12" cy="8" r="0.5" fill="#000080"/>
              </svg>
            }
            @case ('US') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#b91c1c" rx="2"/>
                <path d="M0 2.6h24 M0 5.3h24 M0 8h24 M0 10.6h24 M0 13.3h24" stroke="#ffffff" stroke-width="1.2"/>
                <rect width="10" height="8.5" fill="#1e3a8a" rx="2"/>
              </svg>
            }
            @case ('GB') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#1e3a8a" rx="2"/>
                <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" stroke-width="2.5"/>
                <path d="M0 0l24 16M24 0L0 16" stroke="#b91c1c" stroke-width="1.2"/>
                <path d="M12 0v16M0 8h24" stroke="#ffffff" stroke-width="4"/>
                <path d="M12 0v16M0 8h24" stroke="#b91c1c" stroke-width="2.2"/>
              </svg>
            }
            @case ('AE') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="5.33" fill="#15803d" rx="2"/>
                <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                <rect y="10.67" width="24" height="5.33" fill="#0f172a" rx="2"/>
                <rect width="6" height="16" fill="#dc2626" rx="2"/>
              </svg>
            }
            @case ('SG') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="8" fill="#dc2626" rx="2"/>
                <rect y="8" width="24" height="8" fill="#ffffff" rx="2"/>
              </svg>
            }
            @default {
              <span class="iso-chip">{{ selectedCountry().iso }}</span>
            }
          }
        </span>
        <span class="dial-code">+{{ selectedCountry().code }}</span>
        <svg class="dropdown-arrow" [class.rotated]="isOpen()" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      <input
        type="tel"
        class="phone-field"
        [placeholder]="placeholder() || selectedCountry().formatHint"
        [value]="displayPhoneNumber()"
        (input)="onInputChange($event)"
        (blur)="onBlur()"
        maxlength="15"
      />

      @if (isOpen()) {
        <div class="country-dropdown-menu" (click)="$event.stopPropagation()">
          <div class="search-box">
            <svg class="search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              #searchInput
              type="text"
              placeholder="Search country or +code..."
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              (click)="$event.stopPropagation()"
            />
            @if (searchQuery()) {
              <button type="button" class="btn-clear-search" (click)="clearSearch($event)" title="Clear search">×</button>
            }
          </div>
          <div class="country-list">
            @for (country of filteredCountries(); track country.iso + country.code) {
              <div
                class="country-option"
                [class.active]="country.code === selectedCountry().code && country.iso === selectedCountry().iso"
                (click)="selectCountry(country)"
              >
                <span class="opt-flag">
                  @if (country.iso === 'IN') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#f97316" rx="2"/>
                      <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                      <rect y="10.67" width="24" height="5.33" fill="#15803d" rx="2"/>
                      <circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" stroke-width="0.8"/>
                    </svg>
                  } @else if (country.iso === 'US') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#b91c1c" rx="2"/>
                      <path d="M0 2.6h24 M0 5.3h24 M0 8h24 M0 10.6h24 M0 13.3h24" stroke="#ffffff" stroke-width="1.2"/>
                      <rect width="10" height="8.5" fill="#1e3a8a" rx="2"/>
                    </svg>
                  } @else if (country.iso === 'GB') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#1e3a8a" rx="2"/>
                      <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" stroke-width="2.5"/>
                      <path d="M0 0l24 16M24 0L0 16" stroke="#b91c1c" stroke-width="1.2"/>
                      <path d="M12 0v16M0 8h24" stroke="#ffffff" stroke-width="4"/>
                    </svg>
                  } @else if (country.iso === 'AE') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="5.33" fill="#15803d" rx="2"/>
                      <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                      <rect y="10.67" width="24" height="5.33" fill="#0f172a" rx="2"/>
                      <rect width="6" height="16" fill="#dc2626" rx="2"/>
                    </svg>
                  } @else if (country.iso === 'SG') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="8" fill="#dc2626" rx="2"/>
                      <rect y="8" width="24" height="8" fill="#ffffff" rx="2"/>
                    </svg>
                  } @else {
                    <span class="iso-chip">{{ country.iso }}</span>
                  }
                </span>
                <span class="opt-name">{{ country.name }}</span>
                <span class="opt-code">+{{ country.code }}</span>
              </div>
            } @empty {
              <div class="no-country-found">
                <span>No country found for "{{ searchQuery() }}"</span>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .phone-input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      border: 1.5px solid #cbd5e1;
      border-radius: 8px;
      background: #ffffff;
      transition: all 0.15s ease;
      height: 42px;
      box-sizing: border-box;
      width: 100%;

      &:hover {
        border-color: #94a3b8;
      }

      &:focus-within {
        border-color: #0284c7;
        box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);
      }

      &.has-error {
        border-color: #ef4444;
        background-color: #fffaf0;
      }
    }

    .country-picker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 10px;
      cursor: pointer;
      border: none;
      border-right: 1.5px solid #cbd5e1;
      background: #f8fafc;
      height: 100%;
      border-radius: 6.5px 0 0 6.5px;
      user-select: none;
      flex-shrink: 0;
      transition: background 0.15s ease;
      box-sizing: border-box;

      &:hover {
        background: #f1f5f9;
      }

      .flag-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;

        .flag-svg {
          display: block;
          border-radius: 2px;
          box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);
        }

        .iso-chip {
          font-size: 0.68rem;
          font-weight: 700;
          color: #475569;
          background: #e2e8f0;
          padding: 1px 4px;
          border-radius: 3px;
          line-height: 1.2;
        }
      }

      .dial-code {
        font-size: 0.85rem;
        font-weight: 700;
        color: #0f172a;
      }

      .dropdown-arrow {
        color: #64748b;
        transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);

        &.rotated {
          transform: rotate(180deg);
          color: #0284c7;
        }
      }
    }

    .phone-field {
      flex: 1;
      min-width: 0;
      height: 100%;
      border: none;
      outline: none;
      padding: 0 12px;
      font-size: 0.88rem;
      font-weight: 500;
      color: #0f172a;
      background: transparent;
      box-sizing: border-box;

      &::placeholder {
        color: #94a3b8;
        font-size: 0.84rem;
        font-weight: 400;
      }
    }

    .country-dropdown-menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      width: 290px;
      max-height: 280px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      box-shadow: 0 10px 25px -4px rgba(15, 23, 42, 0.14), 0 4px 6px -2px rgba(15, 23, 42, 0.05);
      z-index: 1000;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .search-box {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 10px;
        border-bottom: 1px solid #f1f5f9;
        background: #f8fafc;

        .search-icon {
          color: #64748b;
          flex-shrink: 0;
        }

        input {
          flex: 1;
          min-width: 0;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 8px;
          font-size: 0.82rem;
          outline: none;
          background: #ffffff;
          box-sizing: border-box;

          &:focus {
            border-color: #0284c7;
            box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);
          }
        }

        .btn-clear-search {
          border: none;
          background: #e2e8f0;
          color: #64748b;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          line-height: 1;
          padding: 0;
          transition: all 0.12s;

          &:hover {
            background: #cbd5e1;
            color: #0f172a;
          }
        }
      }

      .country-list {
        overflow-y: auto;
        max-height: 210px;
        padding: 4px;

        .country-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 10px;
          cursor: pointer;
          border-radius: 6px;
          font-size: 0.82rem;
          transition: background 0.12s;

          &:hover {
            background: #f1f5f9;
          }

          &.active {
            background: #e0f2fe;
            font-weight: 700;
            color: #0369a1;
          }

          .opt-flag {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            flex-shrink: 0;

            .flag-svg {
              display: block;
              border-radius: 2px;
              box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);
            }

            .iso-chip {
              font-size: 0.65rem;
              font-weight: 700;
              color: #475569;
              background: #e2e8f0;
              padding: 1px 3px;
              border-radius: 3px;
            }
          }

          .opt-name {
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: #0f172a;
          }

          .opt-code {
            color: #64748b;
            font-size: 0.78rem;
            font-weight: 600;
          }
        }

        .no-country-found {
          padding: 16px 12px;
          text-align: center;
          font-size: 0.8rem;
          color: #64748b;
        }
      }
    }
  `]
})
export class PhoneInputComponent {
  private readonly elementRef = inject(ElementRef);
  @ViewChild('searchInput') searchInputElement?: ElementRef<HTMLInputElement>;

  readonly placeholder = input<string>('');
  readonly countryCode = model<string>('91');
  readonly phoneNumber = model<string>('');
  readonly hasError = input<boolean | undefined>(undefined);
  readonly blurred = output<void>();
  readonly isTouched = signal<boolean>(false);

  readonly isOpen = signal<boolean>(false);
  readonly searchQuery = signal<string>('');

  readonly selectedCountry = computed<CountryDialCode>(() => {
    const raw = (this.countryCode() || '91').trim();
    const cleanCode = raw.replace(/\D/g, '');
    return POPULAR_COUNTRIES.find(c => c.code === cleanCode || c.iso.toUpperCase() === raw.toUpperCase()) || POPULAR_COUNTRIES[0];
  });

  readonly displayPhoneNumber = computed<string>(() => {
    let val = this.phoneNumber() || '';
    const code = this.selectedCountry().code;
    if (val.startsWith('+' + code)) {
      val = val.slice(code.length + 1);
    } else if (val.startsWith(code) && val.length > 10) {
      val = val.slice(code.length);
    }
    return val;
  });

  readonly filteredCountries = computed<CountryDialCode[]>(() => {
    let q = this.searchQuery().trim().toLowerCase();
    if (!q) return POPULAR_COUNTRIES;
    if (q.startsWith('+')) {
      q = q.slice(1).trim();
    }
    return POPULAR_COUNTRIES.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.code.includes(q) ||
      c.iso.toLowerCase().includes(q)
    );
  });

  readonly isValid = computed<boolean>(() => {
    const num = (this.phoneNumber() || '').replace(/\D/g, '');
    return num.length >= 7 && num.length <= 15;
  });

  readonly fullFormattedNumber = computed<string>(() => {
    const code = this.selectedCountry().code;
    const num = (this.phoneNumber() || '').replace(/\D/g, '');
    return `${code}${num}`;
  });

  toggleDropdown(event: Event): void {
    event.stopPropagation();
    const willOpen = !this.isOpen();
    this.isOpen.set(willOpen);
    this.searchQuery.set('');
    if (willOpen) {
      setTimeout(() => {
        this.searchInputElement?.nativeElement?.focus();
      }, 50);
    }
  }

  selectCountry(country: CountryDialCode): void {
    this.countryCode.set(country.code);
    this.isOpen.set(false);
    this.searchQuery.set('');
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value || '');
  }

  clearSearch(event: Event): void {
    event.stopPropagation();
    this.searchQuery.set('');
    this.searchInputElement?.nativeElement?.focus();
  }

  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    let val = target.value || '';
    const code = this.selectedCountry().code;
    if (val.startsWith('+' + code)) {
      val = val.slice(code.length + 1);
    } else if (val.startsWith(code) && val.length > 10) {
      val = val.slice(code.length);
    }
    const sanitized = val.replace(/\D/g, '');
    this.phoneNumber.set(sanitized);
  }

  onNumberChange(val: string): void {
    let sanitized = (val || '').replace(/[^\d+]/g, '');
    const code = this.selectedCountry().code;
    if (sanitized.startsWith('+' + code)) {
      sanitized = sanitized.slice(code.length + 1);
    } else if (sanitized.startsWith(code) && sanitized.length > 10) {
      sanitized = sanitized.slice(code.length);
    }
    sanitized = sanitized.replace(/\D/g, '');
    this.phoneNumber.set(sanitized);
  }

  onBlur(): void {
    this.isTouched.set(true);
    this.blurred.emit();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
}
