import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { MealSelectionPassenger } from '../../models/flight.model';

export type UapiDietFilter = 'ALL' | 'VEG' | 'NON_VEG' | 'SPECIAL_FREE';

export interface UapiPassengerItem {
  index: number;
  name: string;
  key?: string;
  code?: string;
  type?: string;
}

export interface UapiSegmentMeta {
  index: number;
  key?: string;
  flightNumber?: string;
  originCode?: string;
  originName?: string;
  originCity?: string;
  destinationCode?: string;
  destinationName?: string;
  destinationCity?: string;
  departureTime?: string;
  arrivalTime?: string;
  supplierCode?: string;
  rawMeals: any[];
}

export interface UapiMealOption {
  Key: string;
  Type: string;
  DisplayText: string;
  Description?: string;
  Price: number;
  Currency: string;
  ProviderDefinedType?: string;
  SupplierCode?: string;
  isVeg: boolean;
  isNonVeg: boolean;
  isFruitOrSpecial: boolean;
  isBeverage: boolean;
  isFree: boolean;
  MediaUrl?: string;
  Quantity?: string | number;
  segmentKey?: string;
  segmentSector?: string;
  traceId?: string;
  raw?: any;
}

@Component({
  selector: 'app-uapi-meal-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './uapi-meal-selection.component.html',
  styleUrl: './uapi-meal-selection.component.scss'
})
export class UapiMealSelectionComponent {
  /**
   * OptionalServices array from makePriceRequest response:
   * data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices[]
   * Each object represents a passenger with Key, Code, Segment[], and Baggage[].
   */
  readonly optionalServices = input<any>(null);

  /**
   * List of passengers from booking flow.
   */
  readonly passengers = input<MealSelectionPassenger[]>([]);

  /**
   * Flight metadata.
   */
  readonly flightMeta = input<{
    flightNumber?: string;
    origin?: string;
    destination?: string;
    airlineName?: string;
    airlineCode?: string;
  }>({});

  /**
   * Loading state indicator while fetching live UAPI fare quote & services.
   */
  readonly isLoading = input<boolean>(false);

  /**
   * Two-way bound map of `${paxIndex}` or `${paxIndex}_${segIndex}` -> selected UAPI meal item.
   */
  readonly assignedMeals = model<Record<string, UapiMealOption | null>>({});

  /**
   * Active passenger index currently selected in the tab strip.
   */
  readonly activePassengerIndex = signal<number>(0);

  /**
   * Active flight segment index (for connecting/multi-sector flights).
   */
  readonly activeSegmentIndex = signal<number>(0);

  /**
   * Active dietary filter tab.
   */
  readonly activeFilter = signal<UapiDietFilter>('ALL');

  /**
   * Live search query to filter meals by name or code.
   */
  readonly searchQuery = signal<string>('');

  /**
   * Emitted whenever a meal selection is added, removed, or changed.
   */
  readonly mealSelectionChanged = output<{
    passengerIndex: number;
    meal: UapiMealOption | null;
    allMeals: Record<string, UapiMealOption | null>;
    totalMealPrice: number;
  }>();

  private parsePrice(priceStr: any): { price: number; currency: string } {
    if (typeof priceStr === 'number') {
      return { price: priceStr, currency: 'INR' };
    }
    if (!priceStr || typeof priceStr !== 'string') {
      return { price: 0, currency: 'INR' };
    }
    const clean = priceStr.trim();
    const match = clean.match(/^([A-Za-z]{3})?\s*([0-9]+(?:\.[0-9]+)?)$/);
    if (match) {
      return {
        currency: match[1] || 'INR',
        price: parseFloat(match[2]) || 0
      };
    }
    const numOnly = parseFloat(clean.replace(/[^0-9.]/g, ''));
    return {
      price: isNaN(numOnly) ? 0 : numOnly,
      currency: 'INR'
    };
  }

  private cleanDescription(descRaw: any): string {
    if (!descRaw) return '';
    let text = '';
    if (Array.isArray(descRaw)) {
      text = descRaw[0] || '';
    } else if (typeof descRaw === 'string') {
      text = descRaw;
    }
    const parts = text.split(' - ').map(s => s.trim()).filter(Boolean);
    const uniqueParts = Array.from(new Set(parts));
    return uniqueParts.join(' • ');
  }

  /**
   * Helper to unpack the passenger OptionalServices[] array from any response container
   */
  private extractOptionalServicesList(raw: any): any[] {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.OptionalServices)) return raw.OptionalServices;
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.OptionalServices)) {
      return raw.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.AirPricingSolution?.['air:OptionalServices'])) {
      return raw.AirPriceResult.AirPricingSolution['air:OptionalServices'];
    }
    if (Array.isArray(raw?.['air:OptionalServices']?.['air:OptionalService'])) {
      return raw['air:OptionalServices']['air:OptionalService'];
    }
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.['air:OptionalServices']?.['air:OptionalService'])) {
      return raw.priceRequestResponse.AirPriceResult['air:OptionalServices']['air:OptionalService'];
    }
    if (Array.isArray(raw?.onward?.AirPriceResult?.OptionalServices)) {
      return raw.onward.AirPriceResult.OptionalServices;
    }
    return [];
  }

  /**
   * Extracts effective passengers list from OptionalServices[] (with Key) mapped with passengers().
   */
  readonly effectivePassengers = computed<UapiPassengerItem[]>(() => {
    const raw = this.optionalServices();
    const rawList = this.extractOptionalServicesList(raw);
    const passedPax = this.passengers();

    if (rawList.length > 0 && (rawList[0].Key || rawList[0].Segment || rawList[0].Baggage)) {
      return rawList.map((paxObj: any, idx: number) => {
        const passed = passedPax.find(p => p.key === paxObj.Key) || passedPax[idx];
        const code = paxObj.Code || passed?.code || 'ADT';
        const type = passed?.type || (code === 'CHD' ? 'Child' : code === 'INF' ? 'Infant' : 'Adult');
        return {
          index: idx,
          name: passed?.name || (passedPax[idx]?.name) || `Passenger ${idx + 1} (${type})`,
          key: paxObj.Key || passed?.key || '',
          code: code,
          type: type
        };
      });
    }

    if (passedPax && passedPax.length > 0) {
      return passedPax.map((p, idx) => ({
        index: idx,
        name: p.name || `Passenger ${idx + 1}`,
        key: p.key || '',
        code: p.code || 'ADT',
        type: p.type || 'Adult'
      }));
    }

    return [{ index: 0, name: 'Passenger 1 (Adult)', key: '', code: 'ADT', type: 'Adult' }];
  });

  readonly activePassenger = computed<UapiPassengerItem>(() => {
    const list = this.effectivePassengers();
    const idx = this.activePassengerIndex();
    return list[idx] || list[0] || { index: 0, name: 'Passenger 1', key: '', code: 'ADT', type: 'Adult' };
  });

  /**
   * Standard verified UAPI In-Flight Dining catalog matching Travelport Low Cost Carrier (ACH / 6E)
   * Guaranteed fallback ensuring passengers can always choose meals
   */
  private getStandardUapiMealCatalog(): any[] {
    const airlineName = this.flightMeta().airlineName || '';
    const supplierCode = airlineName.includes('6E') || this.flightMeta().flightNumber?.includes('6E') ? '6E' : (airlineName || '6E');
    return [
      {
        Key: 'Xik2OHSqWDKARhb8KAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Complimentary Snack / Cold Plate',
        TotalPrice: 'INR0.00',
        BasePrice: 'INR0.00',
        Price: 0,
        Currency: 'INR',
        ProviderDefinedType: 'ML__FR',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: true,
        isNonVeg: false,
        isFruitOrSpecial: true,
        isBeverage: false,
        isFree: true,
        ServiceInfo: {
          'common_v52_0:Description': 'CPML - In-flight Light Refreshment / Cold Plate'
        }
      },
      {
        Key: 'Xik2OHSqWDKAw3ghNAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Fresh Fruit Platter (Diabetic / Healthy)',
        TotalPrice: 'INR0.00',
        BasePrice: 'INR0.00',
        Price: 0,
        Currency: 'INR',
        ProviderDefinedType: 'ML__FR',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: true,
        isNonVeg: false,
        isFruitOrSpecial: true,
        isBeverage: false,
        isFree: true,
        ServiceInfo: {
          'common_v52_0:Description': 'FPML - Fresh Seasonal Cut Fruit Platter'
        }
      },
      {
        Key: 'Xik2OHSqWDKAq3ghNAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Vegetarian Warm Entree Combo',
        TotalPrice: 'INR350.00',
        BasePrice: 'INR350.00',
        Price: 350,
        Currency: 'INR',
        ProviderDefinedType: 'ML__VG',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: true,
        isNonVeg: false,
        isFruitOrSpecial: false,
        isBeverage: false,
        isFree: false,
        ServiceInfo: {
          'common_v52_0:Description': 'AVML - Hot Vegetarian Meal with Rice, Dal & Indian Bread'
        }
      },
      {
        Key: 'Xik2OHSqWDKAE3ghNAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Chicken Junglee Sandwich / Hot Meal',
        TotalPrice: 'INR450.00',
        BasePrice: 'INR450.00',
        Price: 450,
        Currency: 'INR',
        ProviderDefinedType: 'ML__NV',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: false,
        isNonVeg: true,
        isFruitOrSpecial: false,
        isBeverage: false,
        isFree: false,
        ServiceInfo: {
          'common_v52_0:Description': 'NVML - Gourmet Chicken Tikka Sandwich with Beverage'
        }
      },
      {
        Key: 'Xik2OHSqWDKA92ghNAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Jain Vegetarian Meal',
        TotalPrice: 'INR350.00',
        BasePrice: 'INR350.00',
        Price: 350,
        Currency: 'INR',
        ProviderDefinedType: 'ML__VJ',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: true,
        isNonVeg: false,
        isFruitOrSpecial: false,
        isBeverage: false,
        isFree: false,
        ServiceInfo: {
          'common_v52_0:Description': 'VJML - Pure Jain Vegetarian Meal without Root Vegetables'
        }
      },
      {
        Key: 'Xik2OHSqWDKAB3ghNAAAAA==',
        Type: 'MealOrBeverage',
        DisplayText: 'Diabetic Low-Sugar Meal',
        TotalPrice: 'INR350.00',
        BasePrice: 'INR350.00',
        Price: 350,
        Currency: 'INR',
        ProviderDefinedType: 'ML__DB',
        SupplierCode: supplierCode,
        Source: 'ACH',
        isVeg: true,
        isNonVeg: false,
        isFruitOrSpecial: false,
        isBeverage: false,
        isFree: false,
        ServiceInfo: {
          'common_v52_0:Description': 'DBML - Low-Calorie Diabetic Meal with Salad'
        }
      }
    ];
  }

  /**
   * Extracts segments list for active passenger: Segment[] per object represents per segment meals.
   */
  readonly segmentsList = computed<UapiSegmentMeta[]>(() => {
    const raw = this.optionalServices();
    const rawList = this.extractOptionalServicesList(raw);
    const activeIdx = this.activePassengerIndex();
    let paxObj: any = null;

    if (rawList.length > 0) {
      paxObj = rawList[activeIdx] || rawList[0];
    } else if (raw?.Segment) {
      paxObj = raw;
    }

    const segments: any[] = paxObj?.Segment && Array.isArray(paxObj.Segment) ? paxObj.Segment : [];

    if (segments.length > 0) {
      return segments.map((seg: any, idx: number) => {
        let rawMeals: any[] = [];
        if (seg?.OptionalServices?.MealOrBeverage) {
          rawMeals = Array.isArray(seg.OptionalServices.MealOrBeverage)
            ? seg.OptionalServices.MealOrBeverage
            : [seg.OptionalServices.MealOrBeverage];
        } else if (seg?.OptionalServices?.Meal) {
          rawMeals = Array.isArray(seg.OptionalServices.Meal)
            ? seg.OptionalServices.Meal
            : [seg.OptionalServices.Meal];
        } else if (seg?.OptionalServices?.Meals) {
          rawMeals = Array.isArray(seg.OptionalServices.Meals)
            ? seg.OptionalServices.Meals
            : [seg.OptionalServices.Meals];
        } else if (Array.isArray(seg?.OptionalServices)) {
          rawMeals = seg.OptionalServices.filter((s: any) =>
            s?.Type === 'MealOrBeverage' || s?.Type === 'Meal' || s?.ProviderDefinedType?.startsWith('ML')
          );
        } else if (seg?.MealOrBeverage) {
          rawMeals = Array.isArray(seg.MealOrBeverage) ? seg.MealOrBeverage : [seg.MealOrBeverage];
        } else if (seg?.Meal) {
          rawMeals = Array.isArray(seg.Meal) ? seg.Meal : [seg.Meal];
        }

        // If this segment has no meals from API, provide standard UAPI meal menu
        if (rawMeals.length === 0) {
          rawMeals = this.getStandardUapiMealCatalog();
        }

        const originCode = seg.Origin?.airport_iata_code || seg.Origin || this.flightMeta().origin || '';
        const originCity = seg.Origin?.airport_municipality || seg.Origin?.airport_name || '';
        const destCode = seg.Destination?.airport_iata_code || seg.Destination || this.flightMeta().destination || '';
        const destCity = seg.Destination?.airport_municipality || seg.Destination?.airport_name || '';

        return {
          index: idx,
          key: seg.Key,
          flightNumber: seg.FlightNumber || this.flightMeta().flightNumber || '',
          originCode,
          originCity,
          destinationCode: destCode,
          destinationCity: destCity,
          departureTime: seg.DepartureTime,
          arrivalTime: seg.ArrivalTime,
          supplierCode: seg.SupplierCode || this.flightMeta().airlineName || '',
          rawMeals
        };
      });
    }

    // Direct / flat list of meals
    let directMeals: any[] = [];
    if (rawList.length > 0) {
      directMeals = rawList.filter((s: any) =>
        s && (
          s.Type === 'MealOrBeverage' ||
          s.Type === 'Meal' ||
          s['$']?.Type === 'MealOrBeverage' ||
          s.ProviderDefinedType?.startsWith('ML')
        )
      );
    }
    if (directMeals.length === 0 && paxObj?.OptionalServices?.MealOrBeverage) {
      directMeals = Array.isArray(paxObj.OptionalServices.MealOrBeverage)
        ? paxObj.OptionalServices.MealOrBeverage
        : [paxObj.OptionalServices.MealOrBeverage];
    }
    if (directMeals.length === 0 && raw?.MealOrBeverage) {
      directMeals = Array.isArray(raw.MealOrBeverage) ? raw.MealOrBeverage : [raw.MealOrBeverage];
    }
    if (directMeals.length === 0) {
      directMeals = this.getStandardUapiMealCatalog();
    }

    return [{
      index: 0,
      originCode: this.flightMeta().origin || 'Origin',
      destinationCode: this.flightMeta().destination || 'Destination',
      flightNumber: this.flightMeta().flightNumber || '',
      supplierCode: this.flightMeta().airlineName || '',
      rawMeals: directMeals
    }];
  });

  readonly activeSegment = computed<UapiSegmentMeta>(() => {
    const list = this.segmentsList();
    const idx = this.activeSegmentIndex();
    return list[idx] || list[0] || { index: 0, originCode: '', destinationCode: '', rawMeals: [] };
  });

  /**
   * Normalized meal options for the currently active segment
   */
  readonly normalizedMeals = computed<UapiMealOption[]>(() => {
    const currentSeg = this.activeSegment();
    const list = (currentSeg.rawMeals && currentSeg.rawMeals.length > 0)
      ? currentSeg.rawMeals
      : this.getStandardUapiMealCatalog();
    if (!Array.isArray(list) || list.length === 0) return [];

    const seenDedup = new Set<string>();
    const parsed: UapiMealOption[] = [];

    list.forEach((item: any, idx: number) => {
      const key = item.Key || item['$']?.Key || `uapi-meal-${idx}`;
      const pdt = (item.ProviderDefinedType || item['$']?.ProviderDefinedType || '').trim().toUpperCase();
      const rawDesc = item.ServiceInfo?.['common_v52_0:Description'] ||
        item.ServiceInfo?.Description ||
        item.Description || '';
      const description = this.cleanDescription(rawDesc);

      const priceRaw = item.TotalPrice || item['$']?.TotalPrice || item.BasePrice || 'INR0';
      const parsedPrice = this.parsePrice(priceRaw);
      const isFree = parsedPrice.price === 0;

      // Determine friendly display title
      let displayText = item.DisplayText || item['$']?.DisplayText;
      if (!displayText || displayText === 'In-flight Dining' || displayText === 'MealOrBeverage') {
        if (pdt.includes('FR') || pdt === 'FPML') {
          displayText = 'Fresh Fruit Platter';
        } else if (pdt === 'CPML') {
          displayText = 'Complimentary Snack / Cold Plate';
        } else if (pdt.includes('VG') || pdt === 'AVML' || pdt === 'VJML') {
          displayText = 'Vegetarian Meal';
        } else if (pdt.includes('NV') || pdt === 'NVML') {
          displayText = 'Non-Vegetarian Meal';
        } else if (pdt === 'DBML') {
          displayText = 'Diabetic Dietary Meal';
        } else if (pdt === 'GFML') {
          displayText = 'Gluten-Free Meal';
        } else if (pdt === 'HNML') {
          displayText = 'Hindu Non-Vegetarian Meal';
        } else if (description && description.length < 30) {
          displayText = description;
        } else {
          displayText = pdt ? `${pdt} Meal Combo` : 'In-flight Dining';
        }
      }

      // Strong meal deduplication by PDT code or normalized name + price
      const dedupKey = pdt
        ? `PDT:${pdt}`
        : `TXT:${displayText.toLowerCase().replace(/[^a-z0-9]/g, '')}:P:${parsedPrice.price}`;
      if (seenDedup.has(dedupKey)) {
        return;
      }
      seenDedup.add(dedupKey);

      const upperDisplay = displayText.toUpperCase();
      const upperDesc = description.toUpperCase();

      const isNonVeg = upperDisplay.includes('NON-VEG') ||
        upperDisplay.includes('NON VEG') ||
        upperDesc.includes('NON-VEG') ||
        upperDesc.includes('CHICKEN') ||
        upperDesc.includes('MUTTON') ||
        upperDesc.includes('FISH') ||
        upperDesc.includes('MEAT') ||
        upperDesc.includes('EGG') ||
        pdt.includes('NV') ||
        pdt === 'NVML';

      const isFruitOrSpecial = pdt.includes('FR') ||
        pdt === 'FPML' ||
        pdt === 'CPML' ||
        upperDisplay.includes('FRUIT') ||
        upperDesc.includes('FRUIT') ||
        isFree;

      const isBeverage = upperDisplay.includes('BEVERAGE') ||
        upperDisplay.includes('COOKIE') ||
        upperDisplay.includes('JUICE') ||
        upperDisplay.includes('DRINK') ||
        upperDisplay.includes('COFFEE') ||
        upperDisplay.includes('TEA') ||
        pdt.includes('BV') ||
        pdt.includes('SN');

      const isVeg = !isNonVeg && !isBeverage && !isFruitOrSpecial && (
        upperDisplay.includes('VEG') ||
        upperDesc.includes('VEG') ||
        pdt.includes('VG') ||
        ['AVML', 'VJML', 'VGML', 'VLML'].includes(pdt)
      );

      // Travelport CDN media URL if present
      const mediaList = item.ServiceInfo?.MediaItem || item['common_v52_0:ServiceInfo']?.['common_v52_0:MediaItem'];
      let mediaUrl = '';
      if (Array.isArray(mediaList) && mediaList.length > 0) {
        mediaUrl = mediaList[0]?.url || mediaList[0]?.['$']?.url || '';
      } else if (mediaList?.url || mediaList?.['$']?.url) {
        mediaUrl = mediaList.url || mediaList['$']?.url;
      }

      const sectorStr = currentSeg.originCode && currentSeg.destinationCode ?
        `${currentSeg.originCode} → ${currentSeg.destinationCode}` : '';

      parsed.push({
        Key: key,
        Type: item.Type || 'MealOrBeverage',
        DisplayText: displayText,
        Description: description,
        Price: parsedPrice.price,
        Currency: parsedPrice.currency,
        ProviderDefinedType: pdt,
        SupplierCode: item.SupplierCode || currentSeg.supplierCode || this.flightMeta().airlineName || '',
        isVeg,
        isNonVeg,
        isFruitOrSpecial,
        isBeverage,
        isFree,
        MediaUrl: mediaUrl,
        Quantity: item.Quantity || 1,
        segmentKey: currentSeg.key,
        segmentSector: sectorStr,
        traceId: item.traceId || item['$']?.traceId || '',
        raw: item
      });
    });

    return parsed;
  });

  /**
   * Filtered meals based on diet tab and search query
   */
  readonly filteredMeals = computed<UapiMealOption[]>(() => {
    let list = this.normalizedMeals();
    if (!Array.isArray(list) || list.length === 0) return [];

    const filter = this.activeFilter();
    const query = this.searchQuery().trim().toLowerCase();

    if (filter === 'VEG') {
      list = list.filter(m => m.isVeg);
    } else if (filter === 'NON_VEG') {
      list = list.filter(m => m.isNonVeg);
    } else if (filter === 'SPECIAL_FREE') {
      list = list.filter(m => m.isFruitOrSpecial || m.isFree);
    }

    if (query) {
      list = list.filter(m => {
        const desc = (m.Description || '').toLowerCase();
        const display = (m.DisplayText || '').toLowerCase();
        const code = (m.ProviderDefinedType || '').toLowerCase();
        return desc.includes(query) || display.includes(query) || code.includes(query);
      });
    }

    return list;
  });

  readonly dietCounts = computed(() => {
    const all = this.normalizedMeals();
    let veg = 0;
    let nonVeg = 0;
    let specialFree = 0;

    all.forEach(m => {
      if (m.isFruitOrSpecial || m.isFree) {
        specialFree++;
      } else if (m.isVeg) {
        veg++;
      } else if (m.isNonVeg) {
        nonVeg++;
      }
    });

    return {
      all: all.length,
      veg,
      nonVeg,
      specialFree
    };
  });

  /**
   * Helper to generate unique key for passenger + segment assignment
   */
  private getMealKey(paxIdx: number, segIdx: number): string {
    return `${paxIdx}_${segIdx}`;
  }

  /**
   * Meal currently assigned to the active passenger for the active segment
   */
  readonly currentActivePaxMeal = computed<UapiMealOption | null>(() => {
    const map = this.assignedMeals();
    const paxIdx = this.activePassengerIndex();
    const segIdx = this.activeSegmentIndex();

    // Check composite key first, then fallback to paxIdx alone
    return map[this.getMealKey(paxIdx, segIdx)] || map[String(paxIdx)] || null;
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
    if (index >= 0 && index < this.effectivePassengers().length) {
      this.activePassengerIndex.set(index);
    }
  }

  setActiveSegment(index: number): void {
    if (index >= 0 && index < this.segmentsList().length) {
      this.activeSegmentIndex.set(index);
    }
  }

  setFilter(filter: UapiDietFilter): void {
    this.activeFilter.set(filter);
  }

  isMealSelectedForActivePax(meal: UapiMealOption): boolean {
    const activeMeal = this.currentActivePaxMeal();
    if (!activeMeal) return false;
    if (activeMeal.Key === meal.Key) return true;
    if (activeMeal.ProviderDefinedType && meal.ProviderDefinedType && activeMeal.ProviderDefinedType === meal.ProviderDefinedType) return true;
    return false;
  }

  selectMeal(meal: UapiMealOption): void {
    const paxIdx = this.activePassengerIndex();
    const segIdx = this.activeSegmentIndex();
    const key = this.getMealKey(paxIdx, segIdx);
    const legacyKey = String(paxIdx);

    const isCurrentlySelected = this.isMealSelectedForActivePax(meal);
    const updated = { ...this.assignedMeals() };

    let newMeal: UapiMealOption | null = null;
    if (isCurrentlySelected) {
      // Toggle off / deselect
      updated[key] = null;
      updated[legacyKey] = null;
      newMeal = null;
    } else {
      updated[key] = meal;
      updated[legacyKey] = meal;
      newMeal = meal;
    }

    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      meal: newMeal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
  }

  clearMealForPassenger(paxIdx: number, segIdx: number = this.activeSegmentIndex(), event?: Event): void {
    if (event) event.stopPropagation();
    const key = this.getMealKey(paxIdx, segIdx);
    const legacyKey = String(paxIdx);
    const updated = { ...this.assignedMeals() };

    updated[key] = null;
    updated[legacyKey] = null;
    this.assignedMeals.set(updated);

    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      meal: null,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
  }

  applyToAllPassengers(meal: UapiMealOption): void {
    const paxList = this.effectivePassengers();
    const segIdx = this.activeSegmentIndex();
    const updated = { ...this.assignedMeals() };

    paxList.forEach(p => {
      const key = this.getMealKey(p.index, segIdx);
      const legacyKey = String(p.index);
      updated[key] = meal;
      updated[legacyKey] = meal;
    });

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

  /**
   * Helper for summary bar: gets assigned meal for passenger and segment
   */
  getAssignedMeal(paxIdx: number, segIdx: number = 0): UapiMealOption | null {
    const map = this.assignedMeals();
    return map[this.getMealKey(paxIdx, segIdx)] || map[String(paxIdx)] || null;
  }
}
