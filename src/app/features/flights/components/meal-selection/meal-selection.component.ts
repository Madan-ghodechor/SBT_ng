import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SsrMealOption, MealSelectionPassenger } from '../../models/flight.model';

export type MealDietFilter = 'ALL' | 'VEG' | 'NON_VEG';

@Component({
  selector: 'app-meal-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './meal-selection.component.html',
  styleUrl: './meal-selection.component.scss'
})
export class MealSelectionComponent {
  /**
   * Normalized meal options provided by the parent.
   * Can be sourced from TBO, Nirixak/uAPI, or any airline API adapter.
   */
  readonly meals = input<SsrMealOption[]>([]);

  /**
   * List of passengers for multi-traveller meal assignment.
   */
  readonly passengers = input<MealSelectionPassenger[]>([]);

  /**
   * Optional flight metadata (e.g. flight number, sector, airline name).
   */
  readonly flightMeta = input<{
    flightNumber?: string;
    origin?: string;
    destination?: string;
    airlineName?: string;
  }>({});

  /**
   * Loading state indicator while fetching live meals from API.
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
  readonly activeFilter = signal<MealDietFilter>('ALL');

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

  // Active Passenger Details
  readonly activePassenger = computed<MealSelectionPassenger | null>(() => {
    const list = this.passengers();
    const idx = this.activePassengerIndex();
    if (list && list.length > idx && list[idx]) {
      return list[idx];
    }
    return list?.[0] || { index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT' };
  });

  // Current meal assigned to the active passenger
  readonly currentActivePaxMeal = computed<SsrMealOption | null>(() => {
    const map = this.assignedMeals();
    const idx = this.activePassengerIndex();
    return map[idx] || null;
  });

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

  isNonVegMeal(meal: SsrMealOption): boolean {
    return this.isNonVegRaw(meal.Code, `${meal.AirlineDescription || ''} ${meal.Description || ''}`);
  }

  isVegMeal(meal: SsrMealOption): boolean {
    return !this.isNonVegMeal(meal);
  }

  // Filtered Meals based on Diet Filter + Search Query
  readonly filteredMeals = computed<SsrMealOption[]>(() => {
    let list = this.meals();
    if (!Array.isArray(list) || list.length === 0) return [];

    const filter = this.activeFilter();
    const query = this.searchQuery().trim().toLowerCase();

    // Dietary Filter
    if (filter === 'VEG') {
      list = list.filter(m => this.isVegMeal(m));
    } else if (filter === 'NON_VEG') {
      list = list.filter(m => this.isNonVegMeal(m));
    }

    // Search Query Filter
    if (query) {
      list = list.filter(m => {
        const desc = (m.AirlineDescription || '').toLowerCase();
        const code = (m.Code || '').toLowerCase();
        return desc.includes(query) || code.includes(query);
      });
    }

    return list;
  });

  // Dietary counts for filter badges
  readonly dietCounts = computed(() => {
    const all = this.meals();
    let veg = 0;
    let nonVeg = 0;

    all.forEach(m => {
      if (this.isNonVegMeal(m)) {
        nonVeg++;
      } else {
        veg++;
      }
    });

    return {
      all: all.length,
      veg,
      nonVeg
    };
  });

  // Total calculated price of all currently assigned meals
  readonly totalMealPrice = computed<number>(() => {
    const map = this.assignedMeals();
    return Object.values(map).reduce((sum, m) => sum + (m?.Price || 0), 0);
  });

  // Total count of passengers who have selected a meal
  readonly selectedMealsCount = computed<number>(() => {
    const map = this.assignedMeals();
    return Object.values(map).filter(Boolean).length;
  });

  /**
   * Switch the active passenger
   */
  setActivePassenger(index: number): void {
    if (index >= 0 && index < (this.passengers().length || 1)) {
      this.activePassengerIndex.set(index);
    }
  }

  /**
   * Check if a meal is currently assigned to the active passenger
   */
  isMealSelectedForActivePax(meal: SsrMealOption): boolean {
    const activeMeal = this.currentActivePaxMeal();
    return activeMeal?.Code === meal.Code;
  }

  /**
   * Toggle meal selection for the active passenger
   */
  selectMeal(meal: SsrMealOption): void {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedMeals()[activeIdx];
    const updated = { ...this.assignedMeals() };

    let newMeal: SsrMealOption | null = null;
    if (current?.Code === meal.Code) {
      // Deselect
      updated[activeIdx] = null;
      newMeal = null;
    } else {
      // Assign selected meal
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

  /**
   * Clear meal for a specific passenger
   */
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

  /**
   * Apply a specific meal to ALL passengers at once
   */
  applyToAllPassengers(meal: SsrMealOption, event?: Event): void {
    if (event) event.stopPropagation();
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

  /**
   * Clear all selected meals across all passengers
   */
  clearAllMeals(): void {
    this.assignedMeals.set({});
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal: null,
      allMeals: {},
      totalMealPrice: 0
    });
  }

  /**
   * Update active dietary filter
   */
  setFilter(filter: MealDietFilter): void {
    this.activeFilter.set(filter);
  }

  /**
   * Handle search box input
   */
  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input?.value || '');
  }

  /**
   * Clear the search input
   */
  clearSearch(): void {
    this.searchQuery.set('');
  }
}
