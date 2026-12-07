import { Component, computed, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';
import { FareHoldTimerComponent } from '../fare-hold-timer/fare-hold-timer.component';

export interface FareTaxItem {
  key: string;
  value: number;
}

export interface FareSpecialServiceItem {
  Code: string;
  Text: string;
  Price: number;
}

export interface FareSeatSummaryItem {
  label: string;
  seatCode: string;
  price: number;
}

export interface FareFlightSummaryInfo {
  title: string;
  subtitle?: string;
}

export interface FareTravellerSummaryItem {
  name: string;
  seatCode?: string | null;
}

export interface FareAddonSegmentItem {
  category: 'Baggage' | 'Meal' | 'Seat' | 'Service';
  label: string;
  price: number;
}

export interface FareAddonSegmentGroup {
  sector: string;
  items: FareAddonSegmentItem[];
  subtotal: number;
}

export interface FareAddonCategoryGroup {
  key: 'Baggage' | 'Meal' | 'Seat' | 'Service';
  title: string;
  total: number;
  segments: FareAddonSegmentGroup[];
}

@Component({
  selector: 'app-fare-summary-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe, FareHoldTimerComponent],
  templateUrl: './fare-summary-sidebar.component.html',
  styleUrl: './fare-summary-sidebar.component.scss'
})
export class FareSummarySidebarComponent {
  readonly title = input<string>('Fare Summary');
  readonly badgeText = input<string>('');
  readonly currency = input<string>('INR');

  // Optional flight & travellers summary (used on Payment step)
  readonly flightInfo = input<FareFlightSummaryInfo | null>(null);
  readonly travellersSummary = input<FareTravellerSummaryItem[]>([]);

  // Fare breakdown inputs (pass showFareBreakdown=false if only total is shown)
  readonly showFareBreakdown = input<boolean>(true);
  readonly baseFare = input<number>(0);
  readonly baseFareLabel = input<string>('Base Fare');
  readonly taxes = input<number>(0);
  readonly taxBreakup = input<FareTaxItem[]>([]);

  // Add-ons (either aggregated otherAddons or detailed baggage/meal/special services)
  readonly otherAddons = input<number>(0);
  readonly baggagePrice = input<number>(0);
  readonly selectedBaggageCount = input<number>(0);
  readonly mealPrice = input<number>(0);
  readonly selectedMealCount = input<number>(0);
  readonly specialServices = input<FareSpecialServiceItem[]>([]);

  // Seats
  readonly seatCharges = input<number>(0);
  readonly seatPaxCount = input<number>(1);
  readonly assignedSeatsSummary = input<FareSeatSummaryItem[]>([]);

  // Segment-grouped add-on services (Baggage, Meal, Seats, Services)
  readonly addonSegments = input<FareAddonSegmentGroup[]>([]);

  // Coupon / Promo
  readonly showCoupon = input<boolean>(false);
  readonly appliedCoupon = input<string | null>(null);
  readonly couponDiscount = input<number>(0);
  readonly couponMessage = input<string | null>('');

  // Total
  readonly totalLabel = input<string>('Total Amount');
  readonly totalSub = input<string>('Includes all taxes & fees');
  readonly grandTotal = input<number>(0);

  // Outputs for coupon actions
  readonly applyCouponRequest = output<string>();
  readonly removeCouponRequest = output<void>();

  readonly showTaxBreakup = signal<boolean>(false);
  readonly expandedCategories = signal<Record<string, boolean>>({});
  readonly totalAddonSegmentsPrice = computed(() =>
    this.addonSegments().reduce((sum, seg) => sum + (seg.subtotal || 0), 0)
  );
  readonly addonCategoryGroups = computed<FareAddonCategoryGroup[]>(() => {
    const categories: { key: 'Baggage' | 'Meal' | 'Seat' | 'Service'; title: string }[] = [
      { key: 'Baggage', title: 'Baggages' },
      { key: 'Meal', title: 'Meals' },
      { key: 'Seat', title: 'Seats' },
      { key: 'Service', title: 'Other Services' }
    ];

    const groups: FareAddonCategoryGroup[] = [];
    for (const cat of categories) {
      const segs: FareAddonSegmentGroup[] = [];
      let catTotal = 0;

      for (const seg of this.addonSegments()) {
        const matched = seg.items.filter(i => i.category === cat.key);
        if (matched.length > 0) {
          const subtotal = matched.reduce((s, i) => s + (i.price || 0), 0);
          catTotal += subtotal;
          segs.push({ sector: seg.sector, items: matched, subtotal });
        }
      }

      if (segs.length > 0) {
        groups.push({ key: cat.key, title: cat.title, total: catTotal, segments: segs });
      }
    }

    return groups;
  });
  couponInput = '';

  toggleTaxBreakup(): void {
    if (this.taxBreakup().length > 0) {
      this.showTaxBreakup.update(v => !v);
    }
  }

  toggleCategory(key: string): void {
    this.expandedCategories.update(prev => ({ ...prev, [key]: !prev[key] }));
  }

  isCategoryExpanded(key: string): boolean {
    return !!this.expandedCategories()[key];
  }

  onApplyCoupon(code?: string): void {
    const target = (code ?? this.couponInput).trim();
    if (!target) return;
    if (code) {
      this.couponInput = code;
    }
    this.applyCouponRequest.emit(target);
  }

  onRemoveCoupon(): void {
    this.couponInput = '';
    this.removeCouponRequest.emit();
  }
}
