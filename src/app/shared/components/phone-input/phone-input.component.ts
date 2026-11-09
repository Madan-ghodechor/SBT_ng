import { Component, input, model, signal, computed, ElementRef, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface CountryDialCode {
  name: string;
  code: string;     // e.g. "91"
  iso: string;      // e.g. "IN"
  flag: string;     // e.g. "🇮🇳"
  formatHint: string;
}

export const POPULAR_COUNTRIES: CountryDialCode[] = [
  { name: 'India', code: '91', iso: 'IN', flag: '🇮🇳', formatHint: '10-digit mobile' },
  { name: 'United States', code: '1', iso: 'US', flag: '🇺🇸', formatHint: '10-digit number' },
  { name: 'United Kingdom', code: '44', iso: 'GB', flag: '🇬🇧', formatHint: '10-digit number' },
  { name: 'United Arab Emirates', code: '971', iso: 'AE', flag: '🇦🇪', formatHint: '9-digit number' },
  { name: 'Singapore', code: '65', iso: 'SG', flag: '🇸🇬', formatHint: '8-digit number' },
  { name: 'Australia', code: '61', iso: 'AU', flag: '🇦🇺', formatHint: '9-digit number' },
  { name: 'Canada', code: '1', iso: 'CA', flag: '🇨🇦', formatHint: '10-digit number' },
  { name: 'Saudi Arabia', code: '966', iso: 'SA', flag: '🇸🇦', formatHint: '9-digit number' },
  { name: 'Qatar', code: '974', iso: 'QA', flag: '🇶🇦', formatHint: '8-digit number' },
  { name: 'Germany', code: '49', iso: 'DE', flag: '🇩🇪', formatHint: '10-digit number' },
  { name: 'France', code: '33', iso: 'FR', flag: '🇫🇷', formatHint: '9-digit number' },
  { name: 'Malaysia', code: '60', iso: 'MY', flag: '🇲🇾', formatHint: '9-digit number' },
  { name: 'Thailand', code: '66', iso: 'TH', flag: '🇹🇭', formatHint: '9-digit number' },
  { name: 'Nepal', code: '977', iso: 'NP', flag: '🇳🇵', formatHint: '10-digit number' },
  { name: 'Bangladesh', code: '880', iso: 'BD', flag: '🇧🇩', formatHint: '10-digit number' },
  { name: 'Sri Lanka', code: '94', iso: 'LK', flag: '🇱🇰', formatHint: '9-digit number' }
];

@Component({
  selector: 'app-phone-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="phone-input-wrapper" [class.has-error]="isTouched() && !isValid()">
      <div class="country-picker" (click)="toggleDropdown($event)">
        <span class="flag-icon">{{ selectedCountry().flag }}</span>
        <span class="dial-code">+{{ selectedCountry().code }}</span>
        <span class="dropdown-arrow">▾</span>
      </div>

      <input
        type="tel"
        class="phone-field"
        [placeholder]="placeholder() || selectedCountry().formatHint"
        [ngModel]="phoneNumber()"
        (ngModelChange)="onNumberChange($event)"
        (blur)="onBlur()"
        maxlength="15"
      />

      @if (isOpen()) {
        <div class="country-dropdown-menu" (click)="$event.stopPropagation()">
          <div class="search-box">
            <input
              type="text"
              placeholder="Search country or code..."
              [(ngModel)]="searchQuery"
              (click)="$event.stopPropagation()"
            />
          </div>
          <div class="country-list">
            @for (country of filteredCountries(); track country.iso + country.code) {
              <div
                class="country-option"
                [class.active]="country.code === selectedCountry().code && country.iso === selectedCountry().iso"
                (click)="selectCountry(country)"
              >
                <span class="opt-flag">{{ country.flag }}</span>
                <span class="opt-name">{{ country.name }}</span>
                <span class="opt-code">+{{ country.code }}</span>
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
      transition: all 0.2s ease;
      height: 42px;

      &:focus-within {
        border-color: #0084ff;
        box-shadow: 0 0 0 3px rgba(0, 132, 255, 0.15);
      }

      &.has-error {
        border-color: #ef4444;
      }
    }

    .country-picker {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 10px;
      cursor: pointer;
      border-right: 1px solid #e2e8f0;
      background: #f8fafc;
      height: 100%;
      border-radius: 6px 0 0 6px;
      user-select: none;

      &:hover {
        background: #f1f5f9;
      }

      .flag-icon {
        font-size: 1.15rem;
      }

      .dial-code {
        font-size: 0.85rem;
        font-weight: 700;
        color: #0f172a;
      }

      .dropdown-arrow {
        font-size: 0.7rem;
        color: #64748b;
      }
    }

    .phone-field {
      flex: 1;
      border: none;
      outline: none;
      padding: 0 12px;
      font-size: 0.9rem;
      color: #0f172a;
      background: transparent;

      &::placeholder {
        color: #94a3b8;
      }
    }

    .country-dropdown-menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      width: 280px;
      max-height: 260px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      z-index: 1000;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .search-box {
        padding: 8px;
        border-bottom: 1px solid #f1f5f9;

        input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 6px 10px;
          font-size: 0.82rem;
          outline: none;

          &:focus {
            border-color: #0084ff;
          }
        }
      }

      .country-list {
        overflow-y: auto;
        max-height: 200px;

        .country-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 0.82rem;
          transition: background 0.15s;

          &:hover {
            background: #f8fafc;
          }

          &.active {
            background: #eff6ff;
            font-weight: 700;
            color: #0084ff;
          }

          .opt-flag {
            font-size: 1.1rem;
          }

          .opt-name {
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .opt-code {
            color: #64748b;
            font-size: 0.78rem;
          }
        }
      }
    }
  `]
})
export class PhoneInputComponent {
  private readonly elementRef = inject(ElementRef);

  readonly placeholder = input<string>('');
  readonly countryCode = model<string>('91');
  readonly phoneNumber = model<string>('');
  readonly isTouched = signal<boolean>(false);

  readonly isOpen = signal<boolean>(false);
  searchQuery = '';

  readonly selectedCountry = computed<CountryDialCode>(() => {
    const code = this.countryCode() || '91';
    return POPULAR_COUNTRIES.find(c => c.code === code) || POPULAR_COUNTRIES[0];
  });

  readonly filteredCountries = computed<CountryDialCode[]>(() => {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return POPULAR_COUNTRIES;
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
    this.isOpen.update(v => !v);
    this.searchQuery = '';
  }

  selectCountry(country: CountryDialCode): void {
    this.countryCode.set(country.code);
    this.isOpen.set(false);
    this.searchQuery = '';
  }

  onNumberChange(val: string): void {
    const sanitized = val.replace(/\D/g, '');
    this.phoneNumber.set(sanitized);
  }

  onBlur(): void {
    this.isTouched.set(true);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
}
