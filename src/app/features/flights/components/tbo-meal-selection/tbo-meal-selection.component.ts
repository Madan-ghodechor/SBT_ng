import { Component, input, model, signal, computed, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { SsrMealOption, MealSelectionPassenger } from '../../models/flight.model';

export type TboDietFilter = 'ALL' | 'VEG' | 'NON_VEG';

@Component({
  selector: 'app-tbo-meal-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './tbo-meal-selection.component.html',
  styleUrl: './tbo-meal-selection.component.scss'
})
export class TboMealSelectionComponent {
  private readonly snackbar = inject(SnackbarService);

  /**
   * Raw or normalized TBO Meal data.
   * Accepts:
   * 1. FlightSSR_Response.MealDynamic
   * 2. FlightSSR_Response.Meal
   * 3. SsrMealOption[]
   */
  readonly mealsData = input<any>(null);

  /**
   * List of passengers for multi-traveller meal assignment.
   */
  readonly passengers = input<MealSelectionPassenger[]>([]);

  /**
   * Flight metadata (flight number, sector, airline name).
   */
  readonly flightMeta = input<{
    flightNumber?: string;
    origin?: string;
    destination?: string;
    airlineName?: string;
    airlineCode?: string;
  }>({});

  /**
   * Loading state indicator while fetching live meals from TBO.
   */
  readonly isLoading = input<boolean>(false);

  /**
   * Two-way bound map of `${segIdx}_${paxIdx}` (or `paxIdx` for single-segment) -> selected meal item.
   */
  readonly assignedMeals = model<Record<string | number, SsrMealOption | null>>({});

  /**
   * Active passenger index for whom meals are currently being chosen.
   */
  readonly activePassengerIndex = signal<number>(0);

  /**
   * Active flight segment index for multi-segment TBO flights.
   */
  readonly activeSegmentIndex = signal<number>(0);

  /**
   * Active dietary filter tab.
   */
  readonly activeFilter = signal<TboDietFilter>('ALL');

  /**
   * Live search query to filter meals by name or code.
   */
  readonly searchQuery = signal<string>('');

  /**
   * Emitted whenever a meal selection is added, removed, or changed.
   */
  readonly mealSelectionChanged = output<{
    passengerIndex: number;
    segmentIndex?: number;
    meal: SsrMealOption | null;
    allMeals: Record<string | number, SsrMealOption | null>;
    totalMealPrice: number;
  }>();

  /**
   * Segments extracted and grouped by Origin -> Destination from TBO MealDynamic / Meal.
   */
  readonly segmentsList = computed<{
    index: number;
    key: string;
    origin: string;
    destination: string;
    flightNumber: string;
    airlineCode: string;
    meals: SsrMealOption[];
  }[]>(() => {
    const raw = this.mealsData();
    if (!raw) return [];

    const flattenLists = (source: any): any[] => {
      if (!Array.isArray(source)) return [];
      const out: any[] = [];
      for (const entry of source) {
        if (Array.isArray(entry)) {
          out.push(...entry);
        } else if (entry) {
          out.push(entry);
        }
      }
      return out;
    };

    let list: any[] = [];
    if (Array.isArray(raw)) {
      list = flattenLists(raw);
    } else if (raw.MealDynamic) {
      list = Array.isArray(raw.MealDynamic) ? flattenLists(raw.MealDynamic) : [];
    } else if (raw.Meal) {
      list = Array.isArray(raw.Meal) ? flattenLists(raw.Meal) : [];
    }

    const segmentMap = new Map<string, {
      key: string;
      origin: string;
      destination: string;
      flightNumber: string;
      airlineCode: string;
      meals: SsrMealOption[];
      seenCodes: Set<string>;
    }>();

    list.forEach((item: any) => {
      const m = item?.Meal || item;
      if (!m || !m.Code) return;

      const code = String(m.Code).trim();
      if (code.toUpperCase() === 'NOMEAL' || code.toUpperCase() === 'NO_MEAL') return;

      const origin = String(m.Origin || this.flightMeta().origin || '').trim();
      const destination = String(m.Destination || this.flightMeta().destination || '').trim();
      const segKey = (origin || destination) ? `${origin}_${destination}` : 'DEFAULT_SEG';

      if (!segmentMap.has(segKey)) {
        segmentMap.set(segKey, {
          key: segKey,
          origin: origin || 'ORIG',
          destination: destination || 'DEST',
          flightNumber: String(m.FlightNumber || this.flightMeta().flightNumber || ''),
          airlineCode: String(m.AirlineCode || this.flightMeta().airlineCode || this.flightMeta().airlineName || ''),
          meals: [],
          seenCodes: new Set<string>()
        });
      }

      const segGroup = segmentMap.get(segKey)!;
      if (segGroup.seenCodes.has(code)) return;
      segGroup.seenCodes.add(code);

      const desc = String(m.AirlineDescription || m.Code || '');
      const isVeg = !this.isNonVegRaw(code, desc);

      segGroup.meals.push({
        AirlineCode: m.AirlineCode || segGroup.airlineCode || '',
        FlightNumber: m.FlightNumber || segGroup.flightNumber || '',
        WayType: m.WayType,
        Code: code,
        Description: m.Description,
        AirlineDescription: m.AirlineDescription || m.Code,
        Quantity: m.Quantity || 1,
        Price: Number(m.Price) || 0,
        Currency: m.Currency || 'INR',
        Origin: origin,
        Destination: destination,
        isVeg
      });
    });

    return Array.from(segmentMap.values()).map((g, idx) => ({
      index: idx,
      key: g.key,
      origin: g.origin,
      destination: g.destination,
      flightNumber: g.flightNumber,
      airlineCode: g.airlineCode,
      meals: g.meals
    }));
  });

  readonly currentSegmentMeta = computed(() => {
    const list = this.segmentsList();
    if (list.length === 0) return null;
    return list[this.activeSegmentIndex()] || list[0];
  });

  /**
   * Meal options for the currently active segment
   */
  readonly normalizedMeals = computed<SsrMealOption[]>(() => {
    return this.currentSegmentMeta()?.meals || [];
  });

  readonly activePassenger = computed<MealSelectionPassenger | null>(() => {
    const list = this.passengers();
    const idx = this.activePassengerIndex();
    if (list && list.length > idx && list[idx]) {
      return list[idx];
    }
    return list?.[0] || { index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT' };
  });

  private getMealKey(paxIdx: number, segIdx: number): string | number {
    return this.segmentsList().length > 1 ? `${segIdx}_${paxIdx}` : paxIdx;
  }

  getAssignedMeal(paxIdx: number, segIdx?: number): SsrMealOption | null {
    const sIdx = segIdx !== undefined ? segIdx : this.activeSegmentIndex();
    const map = this.assignedMeals();
    if (this.segmentsList().length > 1) {
      return map[`${sIdx}_${paxIdx}`] || null;
    }
    return map[paxIdx] || map[`0_${paxIdx}`] || null;
  }

  readonly currentActivePaxMeal = computed<SsrMealOption | null>(() => {
    return this.getAssignedMeal(this.activePassengerIndex(), this.activeSegmentIndex());
  });

  isNonVegMeal(meal: SsrMealOption): boolean {
    return this.isNonVegRaw(meal.Code, `${meal.AirlineDescription || ''} ${meal.Description || ''}`);
  }

  isVegMeal(meal: SsrMealOption): boolean {
    return !this.isNonVegMeal(meal);
  }

  private isNonVegRaw(code?: string, desc?: string): boolean {
    const c = (code || '').toUpperCase().trim();
    const d = (desc || '').toUpperCase();

    // Standard IATA / Airline Non-Veg Codes (NVML = Non-Veg, HNML = Hindu Non-Veg Meal, OMML/SFML = Seafood)
    if (['NVML', 'HNML', 'OMML', 'SFML'].includes(c) || c.includes('NV')) {
      return true;
    }

    // Explicit Non-Veg keywords with word boundaries to avoid false positives (e.g. EGGPLANT)
    const nonVegRegex = /\b(NON-VEG|NON\s+VEG|NONVEG|CHICKEN|MUTTON|LAMB|FISH|SEAFOOD|PRAWN|PRAWNS|SALMON|TUNA|SHRIMP|BEEF|PORK|HAM|BACON|MEAT|EGGS?|OMELETTE?|BHURJI|TURKEY|DUCK|SAUSAGE)\b/;
    return nonVegRegex.test(d) || nonVegRegex.test(c);
  }

  readonly filteredMeals = computed<SsrMealOption[]>(() => {
    let list = this.normalizedMeals();
    if (!Array.isArray(list) || list.length === 0) return [];

    const filter = this.activeFilter();
    const query = this.searchQuery().trim().toLowerCase();

    if (filter === 'VEG') {
      list = list.filter(m => m.isVeg);
    } else if (filter === 'NON_VEG') {
      list = list.filter(m => !m.isVeg);
    }

    if (query) {
      list = list.filter(m => {
        const desc = (m.AirlineDescription || '').toLowerCase();
        const code = (m.Code || '').toLowerCase();
        return desc.includes(query) || code.includes(query);
      });
    }

    return list;
  });

  readonly dietCounts = computed(() => {
    const all = this.normalizedMeals();
    let veg = 0;
    let nonVeg = 0;

    all.forEach(m => {
      if (m.isVeg) {
        veg++;
      } else {
        nonVeg++;
      }
    });

    return {
      all: all.length,
      veg,
      nonVeg
    };
  });

  readonly totalMealPrice = computed<number>(() => {
    const map = this.assignedMeals();
    return Object.values(map).reduce((sum, m) => sum + (m?.Price || 0), 0);
  });

  readonly selectedMealsCount = computed<number>(() => {
    const map = this.assignedMeals();
    return Object.values(map).filter(Boolean).length;
  });

  setActivePassenger(index: number): void {
    if (index >= 0 && index < (this.passengers().length || 1)) {
      this.activePassengerIndex.set(index);
    }
  }

  setActiveSegment(index: number): void {
    if (index >= 0 && index < this.segmentsList().length) {
      this.activeSegmentIndex.set(index);
      this.activePassengerIndex.set(0);
    }
  }

  getSegmentSelectedCount(segIdx: number): number {
    const paxCount = this.passengers().length || 1;
    let count = 0;
    for (let i = 0; i < paxCount; i++) {
      if (this.getAssignedMeal(i, segIdx)) count++;
    }
    return count;
  }

  isSegmentComplete(segIdx: number): boolean {
    const paxCount = this.passengers().length || 1;
    return this.getSegmentSelectedCount(segIdx) === paxCount;
  }

  setFilter(filter: TboDietFilter): void {
    this.activeFilter.set(filter);
  }

  isMealSelectedForActivePax(meal: SsrMealOption): boolean {
    const activeMeal = this.currentActivePaxMeal();
    return activeMeal?.Code === meal.Code;
  }

  selectMeal(meal: SsrMealOption): void {
    const activeIdx = this.activePassengerIndex();
    const segIdx = this.activeSegmentIndex();
    const key = this.getMealKey(activeIdx, segIdx);
    const current = this.getAssignedMeal(activeIdx, segIdx);
    const updated = { ...this.assignedMeals() };

    let newMeal: SsrMealOption | null = null;
    if (current?.Code === meal.Code) {
      // Toggle off / deselect
      updated[key] = null;
      newMeal = null;
    } else {
      updated[key] = meal;
      newMeal = meal;
    }

    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: activeIdx,
      segmentIndex: segIdx,
      meal: newMeal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });

    const paxName = this.getPassengerLabel(activeIdx);
    const mealLabel = meal.AirlineDescription || meal.Code;
    const routeLabel = this.getSegmentLabel(segIdx);
    if (newMeal) {
      const priceLabel = meal.Price > 0 ? `${meal.Currency || 'INR'} ${meal.Price}` : 'FREE';
      this.snackbar.show({
        tone: 'success',
        icon: '🍱',
        message: `Meal selected for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? ' • ' + routeLabel : ''} • ${priceLabel}`,
        actionLabel: 'Undo',
        onAction: () => this.clearMealForPassenger(activeIdx, segIdx)
      });

      const paxCount = this.passengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (activeIdx + offset) % paxCount;
          if (!updated[this.getMealKey(nextIdx, segIdx)]) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: 'info',
        icon: '✕',
        message: `Meal removed for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? ' • ' + routeLabel : ''}`
      });
    }
  }

  clearMealForPassenger(paxIdx: number, segIdx?: number, event?: Event): void {
    if (event) event.stopPropagation();
    const sIdx = segIdx !== undefined ? segIdx : this.activeSegmentIndex();
    const key = this.getMealKey(paxIdx, sIdx);
    const previous = this.assignedMeals()[key];
    const updated = { ...this.assignedMeals() };
    updated[key] = null;
    this.assignedMeals.set(updated);

    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      segmentIndex: sIdx,
      meal: null,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });

    if (previous) {
      const routeLabel = this.getSegmentLabel(sIdx);
      this.snackbar.show({
        tone: 'info',
        icon: '✕',
        message: `Meal removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: `${previous.AirlineDescription || previous.Code}${routeLabel ? ' • ' + routeLabel : ''}`
      });
    }
  }

  applyToAllPassengers(meal: SsrMealOption): void {
    const paxList = this.passengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const segIdx = this.activeSegmentIndex();
    const updated: Record<string | number, SsrMealOption | null> = { ...this.assignedMeals() };

    for (let i = 0; i < count; i++) {
      updated[this.getMealKey(i, segIdx)] = meal;
    }

    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      segmentIndex: segIdx,
      meal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });

    const routeLabel = this.getSegmentLabel(segIdx);
    this.snackbar.show({
      tone: 'success',
      icon: '🍱',
      message: `Meal applied to all ${count} travellers`,
      annotation: `${meal.AirlineDescription || meal.Code}${routeLabel ? ' • ' + routeLabel : ''}`
    });
  }

  clearAllMeals(): void {
    this.assignedMeals.set({});
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal: null,
      allMeals: {},
      totalMealPrice: 0
    });

    this.snackbar.show({
      tone: 'info',
      icon: '🧹',
      message: 'Cleared all meal selections'
    });
  }

  private getPassengerLabel(index: number): string {
    return this.passengers()[index]?.name || `Passenger ${index + 1}`;
  }

  private getSegmentLabel(segIdx: number): string {
    const seg = this.segmentsList()[segIdx];
    return seg ? `${seg.origin}→${seg.destination}` : '';
  }
}
