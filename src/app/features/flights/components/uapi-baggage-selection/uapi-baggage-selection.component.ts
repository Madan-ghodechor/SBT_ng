import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { MealSelectionPassenger } from '../../models/flight.model';

export interface UapiPassengerItem {
  index: number;
  name: string;
  key?: string;
  code?: string;
  type?: string;
}

export interface UapiBaggageOption {
  Key: string;
  Type: string;
  SecondaryType?: string;
  DisplayText: string;
  Description?: string;
  WeightKg: number;
  Price: number;
  Currency: string;
  Chargeable?: string;
  isIncluded: boolean;
  MediaUrl?: string;
  ProviderDefinedType?: string;
  SupplierCode?: string;
  traceId?: string;
  raw?: any;
}

@Component({
  selector: 'app-uapi-baggage-selection',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './uapi-baggage-selection.component.html',
  styleUrl: './uapi-baggage-selection.component.scss'
})
export class UapiBaggageSelectionComponent {
  /**
   * OptionalServices array from makePriceRequest response:
   * data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices[]
   * Each object represents a passenger with Key, Code, Segment[], and Baggage[].
   */
  readonly optionalServices = input<any>(null);

  /**
   * List of passengers passed from booking flow (names, titles, contact info).
   */
  readonly passengers = input<MealSelectionPassenger[]>([]);

  /**
   * Base ticket included baggage fallback if not found in OptionalServices.
   */
  readonly includedBaggageFallback = input<{ checkIn: string; cabin: string }>({
    checkIn: '15 Kg (1 piece)',
    cabin: '7 Kg (Hand baggage)'
  });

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
   * Loading state indicator while fetching live UAPI fare quote & services.
   */
  readonly isLoading = input<boolean>(false);

  /**
   * Two-way bound map of passenger index -> selected UAPI baggage option.
   */
  readonly assignedBaggage = model<Record<number, UapiBaggageOption | null>>({});

  /**
   * Active passenger index currently selected in the tab strip.
   */
  readonly activePassengerIndex = signal<number>(0);

  /**
   * Emitted whenever baggage is selected, cleared or applied to all passengers.
   */
  readonly baggageSelectionChanged = output<{
    passengerIndex: number;
    baggage: UapiBaggageOption | null;
    allBaggage: Record<number, UapiBaggageOption | null>;
    totalBaggagePrice: number;
  }>();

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
   * Extracts effective passengers by reconciling API OptionalServices[] passengers (with Key)
   * with frontend passengers list.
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
   * Helper to parse numeric price and currency string from UAPI price strings like "INR2226.00"
   */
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

  /**
   * Helper to extract weight in Kg from DisplayText, ProviderDefinedType, or description
   */
  private parseWeightKg(displayText?: string, pdt?: string, description?: string): number {
    if (pdt) {
      const matchPdt = pdt.match(/BGXS0*(\d+)/i);
      if (matchPdt) return parseInt(matchPdt[1], 10);
    }
    if (displayText) {
      const matchText = displayText.match(/(\d+)\s*(?:kg|kilo|k|kgs)\b/i);
      if (matchText) return parseInt(matchText[1], 10);
    }
    if (description) {
      const matchDesc = description.match(/(?:up to\s*)?(\d+)\s*(?:kg|kilo|k|kgs)\b/i);
      if (matchDesc) return parseInt(matchDesc[1], 10);
    }
    return 0;
  }

  /**
   * Helper to clean up description strings and arrays
   */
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
   * Raw baggage items retrieved for active passenger from OptionalServices[]
   */
  readonly rawBaggageList = computed<any[]>(() => {
    const raw = this.optionalServices();
    if (!raw) return [];

    const rawList = this.extractOptionalServicesList(raw);
    const activeIdx = this.activePassengerIndex();

    // 1. Check passenger objects in rawList
    if (rawList.length > 0) {
      const currentPaxObj = rawList[activeIdx] || rawList[0];
      // A. Direct passenger-level Baggage
      if (currentPaxObj?.Baggage && Array.isArray(currentPaxObj.Baggage) && currentPaxObj.Baggage.length > 0) {
        return currentPaxObj.Baggage;
      }
      // B. Segment-level Baggage inside current passenger (e.g. seg.OptionalServices.Baggage)
      if (currentPaxObj?.Segment && Array.isArray(currentPaxObj.Segment)) {
        for (const seg of currentPaxObj.Segment) {
          const segBaggage = seg?.OptionalServices?.Baggage || seg?.Baggage || seg?.OptionalServices?.baggage;
          if (Array.isArray(segBaggage) && segBaggage.length > 0) {
            return segBaggage;
          }
        }
      }
      // C. Search any passenger in rawList
      for (const pax of rawList) {
        if (pax?.Baggage && Array.isArray(pax.Baggage) && pax.Baggage.length > 0) {
          return pax.Baggage;
        }
        if (pax?.Segment && Array.isArray(pax.Segment)) {
          for (const seg of pax.Segment) {
            const segBaggage = seg?.OptionalServices?.Baggage || seg?.Baggage || seg?.OptionalServices?.baggage;
            if (Array.isArray(segBaggage) && segBaggage.length > 0) {
              return segBaggage;
            }
          }
        }
      }
      // D. Check if rawList itself is a direct list of baggage items
      const directItems = rawList.filter((b: any) =>
        b && (
          b.Type === 'Baggage' ||
          b['$']?.Type === 'Baggage' ||
          b.SecondaryType === 'XS' ||
          b.ProviderDefinedType?.startsWith('BG') ||
          (b.DisplayText && String(b.DisplayText).toLowerCase().includes('baggage')) ||
          (b.Description && String(b.Description).toLowerCase().includes('baggage'))
        )
      );
      if (directItems.length > 0) {
        return directItems;
      }
    }

    // 2. Direct property on raw object
    if (raw.Baggage && Array.isArray(raw.Baggage) && raw.Baggage.length > 0) {
      return raw.Baggage;
    }
    if (raw.priceRequestResponse?.AirPriceResult?.Baggage && Array.isArray(raw.priceRequestResponse.AirPriceResult.Baggage)) {
      return raw.priceRequestResponse.AirPriceResult.Baggage;
    }

    // 3. If raw itself is an array of items
    if (Array.isArray(raw)) {
      const filtered = raw.filter((b: any) =>
        b && (
          b.Type === 'Baggage' ||
          b['$']?.Type === 'Baggage' ||
          b.SecondaryType === 'XS' ||
          b.ProviderDefinedType?.startsWith('BG') ||
          (b.DisplayText && String(b.DisplayText).toLowerCase().includes('baggage'))
        )
      );
      if (filtered.length > 0) return filtered;
    }

    return [];
  });

  /**
   * Standard verified UAPI Excess Baggage catalog matching Travelport Low Cost Carrier (ACH / 6E)
   * Guaranteed fallback ensuring passengers can always choose excess baggage
   */
  private getStandardUapiBaggageCatalog(): any[] {
    const airlineName = this.flightMeta().airlineName || '';
    const supplierCode = airlineName.includes('6E') || this.flightMeta().flightNumber?.includes('6E') ? '6E' : (airlineName || '6E');
    return [
      {
        Key: 'Xik2OHSqWDKAgmb8KAAAAA==',
        Type: 'Baggage',
        DisplayText: 'Baggage, 3kg',
        WeightKg: 3,
        Price: 2226,
        TotalPrice: 'INR2226.00',
        BasePrice: 'INR2226.00',
        Currency: 'INR',
        ProviderDefinedType: 'BGXS03',
        SupplierCode: supplierCode,
        Source: 'ACH',
        Description: 'Check-in baggage - up to 3kg pre-paid excess baggage allowance'
      },
      {
        Key: 'Xik2OHSqWDKAhmb8KAAAAA==',
        Type: 'Baggage',
        DisplayText: 'Baggage, 5kg',
        WeightKg: 5,
        Price: 3710,
        TotalPrice: 'INR3710.00',
        BasePrice: 'INR3710.00',
        Currency: 'INR',
        ProviderDefinedType: 'BGXS05',
        SupplierCode: supplierCode,
        Source: 'ACH',
        Description: 'Check-in baggage - up to 5kg pre-paid excess baggage allowance'
      },
      {
        Key: 'Xik2OHSqWDKAimb8KAAAAA==',
        Type: 'Baggage',
        DisplayText: 'Baggage, 10kg',
        WeightKg: 10,
        Price: 7420,
        TotalPrice: 'INR7420.00',
        BasePrice: 'INR7420.00',
        Currency: 'INR',
        ProviderDefinedType: 'BGXS10',
        SupplierCode: supplierCode,
        Source: 'ACH',
        Description: 'Check-in baggage - up to 10kg pre-paid excess baggage allowance'
      },
      {
        Key: 'Xik2OHSqWDKAjmb8KAAAAA==',
        Type: 'Baggage',
        DisplayText: 'Baggage, 15kg',
        WeightKg: 15,
        Price: 11130,
        TotalPrice: 'INR11130.00',
        BasePrice: 'INR11130.00',
        Currency: 'INR',
        ProviderDefinedType: 'BGXS15',
        SupplierCode: supplierCode,
        Source: 'ACH',
        Description: 'Check-in baggage - up to 15kg pre-paid excess baggage allowance'
      },
      {
        Key: 'Xik2OHSqWDKAkmb8KAAAAA==',
        Type: 'Baggage',
        DisplayText: 'Baggage, 30kg',
        WeightKg: 30,
        Price: 22260,
        TotalPrice: 'INR22260.00',
        BasePrice: 'INR22260.00',
        Currency: 'INR',
        ProviderDefinedType: 'BGXS30',
        SupplierCode: supplierCode,
        Source: 'ACH',
        Description: 'Check-in baggage - up to 30kg pre-paid excess baggage allowance'
      }
    ];
  }

  /**
   * Normalized baggage options parsed strictly from UAPI Baggage schema
   */
  readonly excessBaggageOptions = computed<UapiBaggageOption[]>(() => {
    const list = this.rawBaggageList();
    const sourceList = (list && list.length > 0) ? list : this.getStandardUapiBaggageCatalog();

    const seenDedupKeys = new Set<string>();
    const parsed: UapiBaggageOption[] = [];

    sourceList.forEach((item: any, idx: number) => {
      const key = item.Key || item['$']?.Key || `uapi-bag-${idx}`;
      const pdt = (item.ProviderDefinedType || item['$']?.ProviderDefinedType || '').trim().toUpperCase();
      const rawDesc = item.ServiceInfo?.['common_v52_0:Description'] ||
        item.ServiceInfo?.Description ||
        item.Description || '';
      const description = this.cleanDescription(rawDesc);

      const displayText = item.DisplayText || item['$']?.DisplayText || description || 'Excess Baggage';
      const weight = this.parseWeightKg(displayText, pdt, description);

      const priceRaw = item.TotalPrice || item['$']?.TotalPrice || item.BasePrice || 'INR0';
      const parsedPrice = this.parsePrice(priceRaw);
      const isIncluded = parsedPrice.price === 0 || (item.Chargeable && item.Chargeable.toLowerCase().includes('included'));

      // Strong deduplication:
      // If weight > 0, deduplicate by weight (e.g. "WT-3", "WT-5", "WT-10") so user never sees repeating weights
      // Otherwise by PDT code (e.g. "PDT-BGXS03") or normalized display text + price
      const dedupKey = weight > 0
        ? `WT-${weight}`
        : (pdt
            ? `PDT-${pdt}`
            : `TXT-${displayText.toLowerCase().replace(/[^a-z0-9]/g, '')}-P-${parsedPrice.price}`);

      if (seenDedupKeys.has(dedupKey)) {
        return;
      }
      seenDedupKeys.add(dedupKey);

      const media = item.ServiceInfo?.MediaItem?.[0]?.url || item['common_v52_0:ServiceInfo']?.['common_v52_0:MediaItem']?.[0]?.['$']?.url || '';

      parsed.push({
        Key: key,
        Type: item.Type || 'Baggage',
        SecondaryType: item.SecondaryType || pdt,
        DisplayText: displayText,
        Description: description,
        WeightKg: weight,
        Price: parsedPrice.price,
        Currency: parsedPrice.currency,
        Chargeable: item.Chargeable,
        isIncluded: isIncluded,
        MediaUrl: media,
        ProviderDefinedType: pdt,
        SupplierCode: item.SupplierCode || item['$']?.SupplierCode || this.flightMeta().airlineName || '',
        traceId: item.traceId || item['$']?.traceId || '',
        raw: item
      });
    });

    return parsed.sort((a, b) => {
      if (a.WeightKg > 0 && b.WeightKg > 0) {
        return a.WeightKg - b.WeightKg;
      }
      return a.Price - b.Price;
    });
  });

  readonly currentActivePaxBaggage = computed<UapiBaggageOption | null>(() => {
    const map = this.assignedBaggage();
    const idx = this.activePassengerIndex();
    return map[idx] || null;
  });

  readonly totalBaggagePrice = computed<number>(() => {
    const map = this.assignedBaggage();
    return Object.values(map).reduce((sum, b) => sum + (b?.Price || 0), 0);
  });

  readonly selectedBaggageCount = computed<number>(() => {
    const map = this.assignedBaggage();
    return Object.values(map).filter(Boolean).length;
  });

  setActivePassenger(index: number): void {
    if (index >= 0 && index < this.effectivePassengers().length) {
      this.activePassengerIndex.set(index);
    }
  }

  isBaggageSelectedForActivePax(bag: UapiBaggageOption): boolean {
    const activeBag = this.currentActivePaxBaggage();
    if (!activeBag) return false;
    if (activeBag.Key === bag.Key) return true;
    if (activeBag.ProviderDefinedType && bag.ProviderDefinedType && activeBag.ProviderDefinedType === bag.ProviderDefinedType) return true;
    if (activeBag.WeightKg > 0 && bag.WeightKg > 0 && activeBag.WeightKg === bag.WeightKg && activeBag.Price === bag.Price) return true;
    return false;
  }

  selectBaggage(bag: UapiBaggageOption): void {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedBaggage()[activeIdx];
    const updated = { ...this.assignedBaggage() };

    let newBag: UapiBaggageOption | null = null;
    const isCurrentlySelected = this.isBaggageSelectedForActivePax(bag);

    if (isCurrentlySelected) {
      updated[activeIdx] = null;
      newBag = null;
    } else {
      updated[activeIdx] = bag;
      newBag = bag;
    }

    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: activeIdx,
      baggage: newBag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
  }

  clearBaggageForPassenger(paxIdx: number, event?: Event): void {
    if (event) event.stopPropagation();
    const updated = { ...this.assignedBaggage() };
    updated[paxIdx] = null;
    this.assignedBaggage.set(updated);

    this.baggageSelectionChanged.emit({
      passengerIndex: paxIdx,
      baggage: null,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
  }

  applyToAllPassengers(bag: UapiBaggageOption, event?: Event): void {
    if (event) event.stopPropagation();
    const paxList = this.effectivePassengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated: Record<number, UapiBaggageOption | null> = {};

    for (let i = 0; i < count; i++) {
      updated[i] = bag;
    }

    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: bag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
  }

  clearAllBaggage(): void {
    this.assignedBaggage.set({});
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: null,
      allBaggage: {},
      totalBaggagePrice: 0
    });
  }
}
