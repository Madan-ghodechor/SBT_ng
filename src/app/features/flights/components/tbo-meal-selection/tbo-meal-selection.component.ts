import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SsrMealOption, MealSelectionPassenger } from '../../models/flight.model';

export type TboDietFilter = 'ALL' | 'VEG' | 'NON_VEG' | 'SPECIAL';

@Component({
  selector: 'app-tbo-meal-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './tbo-meal-selection.component.html',
  styleUrl: './tbo-meal-selection.component.scss'
})
export class TboMealSelectionComponent {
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
   * Two-way bound map of passenger index -> selected meal item.
   */
  readonly assignedMeals = model<Record<number, SsrMealOption | null>>({});

  /**
   * Active passenger index for whom meals are currently being chosen.
   */
  readonly activePassengerIndex = signal<number>(0);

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
    meal: SsrMealOption | null;
    allMeals: Record<number, SsrMealOption | null>;
    totalMealPrice: number;
  }>();

  /**
   * Normalized meal options extracted from TBO FlightSSR_Response.MealDynamic or Meal
   */
  readonly normalizedMeals = computed<SsrMealOption[]>(() => {
    const raw = this.mealsData();
    if (!raw) return [];

    let list: any[] = [];
    if (Array.isArray(raw)) {
      list = Array.isArray(raw[0]) ? raw[0] : raw;
    } else if (raw.MealDynamic) {
      list = Array.isArray(raw.MealDynamic[0]) ? raw.MealDynamic[0] : (Array.isArray(raw.MealDynamic) ? raw.MealDynamic : []);
    } else if (raw.Meal) {
      list = Array.isArray(raw.Meal[0]) ? raw.Meal[0] : (Array.isArray(raw.Meal) ? raw.Meal : []);
    }

    const parsed: SsrMealOption[] = [];
    const seenCodes = new Set<string>();

    list.forEach((item: any) => {
      const m = item?.Meal || item;
      if (!m || !m.Code) return;

      const code = String(m.Code).trim();
      // Skip TBO's dummy "NoMeal" placeholder - it is not a free meal
      if (code.toUpperCase() === 'NOMEAL' || code.toUpperCase() === 'NO_MEAL') return;

      if (seenCodes.has(code)) return;
      seenCodes.add(code);

      const desc = String(m.AirlineDescription || m.Code).toUpperCase();
      const isVeg = desc.includes('VEG') || desc.includes('JAIN') || desc.includes('VEGAN') ||
        ['AVML', 'VJML', 'VGML', 'VLML', 'VOML', 'HNML', 'DBML', 'GFML', 'KSML', 'LCML', 'LFML', 'LSML'].includes(code);

      parsed.push({
        AirlineCode: m.AirlineCode || this.flightMeta().airlineCode || this.flightMeta().airlineName || '',
        FlightNumber: m.FlightNumber || this.flightMeta().flightNumber || '',
        WayType: m.WayType,
        Code: code,
        Description: m.Description,
        AirlineDescription: m.AirlineDescription || m.Code,
        Quantity: m.Quantity || 1,
        Price: Number(m.Price) || 0,
        Currency: m.Currency || 'INR',
        Origin: m.Origin || this.flightMeta().origin || '',
        Destination: m.Destination || this.flightMeta().destination || '',
        isVeg
      });
    });

    return parsed;
  });

  readonly activePassenger = computed<MealSelectionPassenger | null>(() => {
    const list = this.passengers();
    const idx = this.activePassengerIndex();
    if (list && list.length > idx && list[idx]) {
      return list[idx];
    }
    return list?.[0] || { index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT' };
  });

  readonly currentActivePaxMeal = computed<SsrMealOption | null>(() => {
    const map = this.assignedMeals();
    const idx = this.activePassengerIndex();
    return map[idx] || null;
  });

  isSpecialDietMeal(meal: SsrMealOption): boolean {
    const code = (meal.Code || '').toUpperCase();
    const desc = (meal.AirlineDescription || '').toUpperCase();
    return ['DBML', 'GFML', 'FPML', 'KSML', 'MOML', 'LCML', 'LFML', 'LSML', 'BLML', 'NLML', 'SFML'].includes(code)
      || desc.includes('DIABETIC')
      || desc.includes('GLUTEN')
      || desc.includes('FRUIT')
      || desc.includes('KOSHER')
      || desc.includes('HALAL');
  }

  isNonVegMeal(meal: SsrMealOption): boolean {
    if (meal.isVeg === false) return true;
    const desc = (meal.AirlineDescription || '').toUpperCase();
    const code = (meal.Code || '').toUpperCase();
    return desc.includes('NON-VEG')
      || desc.includes('CHICKEN')
      || desc.includes('MUTTON')
      || desc.includes('FISH')
      || desc.includes('MEAT')
      || desc.includes('EGG')
      || ['NVML'].includes(code);
  }

  readonly filteredMeals = computed<SsrMealOption[]>(() => {
    let list = this.normalizedMeals();
    if (!Array.isArray(list) || list.length === 0) return [];

    const filter = this.activeFilter();
    const query = this.searchQuery().trim().toLowerCase();

    if (filter === 'VEG') {
      list = list.filter(m => m.isVeg === true && !this.isSpecialDietMeal(m));
    } else if (filter === 'NON_VEG') {
      list = list.filter(m => this.isNonVegMeal(m) && !this.isSpecialDietMeal(m));
    } else if (filter === 'SPECIAL') {
      list = list.filter(m => this.isSpecialDietMeal(m));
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
    let special = 0;

    all.forEach(m => {
      if (this.isSpecialDietMeal(m)) {
        special++;
      } else if (m.isVeg) {
        veg++;
      } else if (this.isNonVegMeal(m)) {
        nonVeg++;
      }
    });

    return {
      all: all.length,
      veg,
      nonVeg,
      special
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

  setFilter(filter: TboDietFilter): void {
    this.activeFilter.set(filter);
  }

  isMealSelectedForActivePax(meal: SsrMealOption): boolean {
    const activeMeal = this.currentActivePaxMeal();
    return activeMeal?.Code === meal.Code;
  }

  selectMeal(meal: SsrMealOption): void {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedMeals()[activeIdx];
    const updated = { ...this.assignedMeals() };

    let newMeal: SsrMealOption | null = null;
    if (current?.Code === meal.Code) {
      // Toggle off / deselect
      updated[activeIdx] = null;
      newMeal = null;
    } else {
      updated[activeIdx] = meal;
      newMeal = meal;
    }

    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: activeIdx,
      meal: newMeal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
  }

  clearMealForPassenger(paxIdx: number, event?: Event): void {
    if (event) event.stopPropagation();
    const updated = { ...this.assignedMeals() };
    updated[paxIdx] = null;
    this.assignedMeals.set(updated);

    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      meal: null,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
  }

  applyToAllPassengers(meal: SsrMealOption): void {
    const paxList = this.passengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated: Record<number, SsrMealOption | null> = {};

    for (let i = 0; i < count; i++) {
      updated[i] = meal;
    }

    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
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
  }
}
