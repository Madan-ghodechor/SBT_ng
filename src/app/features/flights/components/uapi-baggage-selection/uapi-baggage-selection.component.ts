import { Component, inject, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { MealSelectionPassenger } from '../../models/flight.model';
import { SnackbarService } from '../../../../core/services/snackbar.service';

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
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './uapi-baggage-selection.component.html',
  styleUrl: './uapi-baggage-selection.component.scss'
})
export class UapiBaggageSelectionComponent {
  private readonly snackbar = inject(SnackbarService);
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
   * Search filter for baggage options.
   */
  readonly searchQuery = signal<string>('');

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
   * Normalizes a Baggage field (array or single object) into an array.
   */
  private toBaggageArray(val: any): any[] {
    if (!val) return [];
    return Array.isArray(val) ? val : [val];
  }

  /**
   * Finds the passenger object in `OptionalServices[]` by matching the user's `Key`
   * against the object's `Key` (or `BookingTravelerRef`), falling back to array index.
   */
  private findPassengerServiceObject(rawList: any[], paxIdx: number): any | null {
    if (!Array.isArray(rawList) || rawList.length === 0) return null;

    const effPax = this.effectivePassengers()[paxIdx];
    const passedPax = this.passengers()[paxIdx];
    const paxKey = effPax?.key || passedPax?.key || (passedPax as any)?.Key || (passedPax as any)?.BookingTravelerRef || '';

    if (paxKey) {
      const matched = rawList.find(
        (item: any) =>
          item?.Key === paxKey ||
          item?.['$']?.Key === paxKey ||
          item?.BookingTravelerRef === paxKey
      );
      if (matched) return matched;
    }

    return rawList[paxIdx] || null;
  }

  /**
   * Extracts all raw baggage items for a specific passenger object from `OptionalServices[]`.
   */
  private extractBaggageFromPaxObj(paxObj: any): any[] {
    if (!paxObj) return [];

    // A. Direct passenger-level Baggage array/object
    const directBag = this.toBaggageArray(paxObj.Baggage);
    if (directBag.length > 0) {
      return directBag;
    }

    // B. Segment-level Baggage inside current passenger (e.g. seg.OptionalServices.Baggage)
    if (Array.isArray(paxObj.Segment)) {
      const collected: any[] = [];
      for (const seg of paxObj.Segment) {
        const segBaggage = this.toBaggageArray(
          seg?.OptionalServices?.Baggage || seg?.Baggage || seg?.OptionalServices?.baggage
        );
        if (segBaggage.length > 0) {
          collected.push(...segBaggage);
        }
      }
      if (collected.length > 0) {
        return collected;
      }
    }

    return [];
  }

  /**
   * Extracts all BookingTravelerRef values from a UAPI OptionalService item
   * (supports `traveller[]`, `ServiceData[]`, or single object forms).
   */
  private getServiceTravelerRefs(item: any): string[] {
    if (!item) return [];
    const refs: string[] = [];

    const travellers = Array.isArray(item.traveller) ? item.traveller : (item.traveller ? [item.traveller] : []);
    for (const t of travellers) {
      const ref = t?.BookingTravelerRef || t?.Key || t?.['$']?.BookingTravelerRef;
      if (ref) refs.push(String(ref));
    }

    const svcData = Array.isArray(item.ServiceData) ? item.ServiceData : (item.ServiceData ? [item.ServiceData] : []);
    for (const sd of svcData) {
      const ref = sd?.BookingTravelerRef || sd?.['$']?.BookingTravelerRef;
      if (ref) refs.push(String(ref));
    }

    return Array.from(new Set(refs));
  }

  /**
   * Resolves the BookingTravelerRef / Key for a given passenger index,
   * falling back to unique traveler refs found in flat OptionalServices items.
   */
  private resolvePassengerKey(rawList: any[], paxIdx: number): string {
    const effPax = this.effectivePassengers()[paxIdx];
    const passedPax = this.passengers()[paxIdx];
    const directKey = effPax?.key || passedPax?.key || (passedPax as any)?.Key || (passedPax as any)?.BookingTravelerRef || '';
    if (directKey) return String(directKey);

    const uniqueRefs: string[] = [];
    for (const item of rawList) {
      for (const ref of this.getServiceTravelerRefs(item)) {
        if (!uniqueRefs.includes(ref)) {
          uniqueRefs.push(ref);
        }
      }
    }
    return uniqueRefs[paxIdx] || '';
  }

  /**
   * Filters a flat list of UAPI baggage items to only those belonging to `paxIdx`.
   */
  private filterFlatBaggageForPassenger(flatItems: any[], rawList: any[], paxIdx: number): any[] {
    const hasAnyRefs = flatItems.some(item => this.getServiceTravelerRefs(item).length > 0);
    if (!hasAnyRefs) return flatItems;

    const paxKey = this.resolvePassengerKey(rawList, paxIdx);
    if (!paxKey) return flatItems;

    return flatItems.filter(item => {
      const refs = this.getServiceTravelerRefs(item);
      return refs.length === 0 || refs.includes(paxKey);
    });
  }

  /**
   * Raw baggage items retrieved for active passenger from OptionalServices[]
   * matched by passenger Key.
   */
  readonly rawBaggageList = computed<any[]>(() => {
    const raw = this.optionalServices();
    if (!raw) return [];

    const rawList = this.extractOptionalServicesList(raw);
    const activeIdx = this.activePassengerIndex();

    // 1. Check passenger objects in rawList matched by user Key
    if (rawList.length > 0) {
      const currentPaxObj = this.findPassengerServiceObject(rawList, activeIdx);

      if (currentPaxObj && (currentPaxObj.Baggage !== undefined || currentPaxObj.Segment !== undefined)) {
        return this.extractBaggageFromPaxObj(currentPaxObj);
      }

      // C. Check if rawList itself is a direct flat list of baggage items (filter by BookingTravelerRef)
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
        return this.filterFlatBaggageForPassenger(directItems, rawList, activeIdx);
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
   * Normalized baggage options parsed strictly from UAPI Baggage schema
   */
  readonly excessBaggageOptions = computed<UapiBaggageOption[]>(() => {
    const sourceList = this.rawBaggageList();
    if (!Array.isArray(sourceList) || sourceList.length === 0) {
      return [];
    }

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

  readonly filteredBaggageOptions = computed<UapiBaggageOption[]>(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const list = this.excessBaggageOptions();
    if (!q) return list;
    return list.filter((bag) =>
      String(bag.DisplayText || '').toLowerCase().includes(q) ||
      String(bag.Description || '').toLowerCase().includes(q) ||
      String(bag.ProviderDefinedType || '').toLowerCase().includes(q) ||
      String(bag.Key || '').toLowerCase().includes(q) ||
      `${bag.WeightKg} kg`.includes(q)
    );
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

    const paxName = this.getPassengerLabel(activeIdx);
    const bagLabel = bag.WeightKg > 0 ? `+${bag.WeightKg} Kg` : (bag.DisplayText || 'Excess Baggage');
    if (newBag) {
      const priceLabel = bag.Price > 0 ? `${bag.Currency || 'INR'} ${bag.Price}` : 'FREE';
      this.snackbar.show({
        tone: 'success',
        icon: '🧳',
        message: `Baggage selected for ${paxName}`,
        annotation: `${bagLabel} • ${priceLabel}`,
        actionLabel: 'Undo',
        onAction: () => this.clearBaggageForPassenger(activeIdx)
      });

      const paxCount = this.effectivePassengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (activeIdx + offset) % paxCount;
          if (!updated[nextIdx]) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: 'info',
        icon: '✕',
        message: `Baggage removed for ${paxName}`,
        annotation: bagLabel
      });
    }
  }

  clearBaggageForPassenger(paxIdx: number, event?: Event): void {
    if (event) event.stopPropagation();
    const previous = this.assignedBaggage()[paxIdx];
    const updated = { ...this.assignedBaggage() };
    updated[paxIdx] = null;
    this.assignedBaggage.set(updated);

    this.baggageSelectionChanged.emit({
      passengerIndex: paxIdx,
      baggage: null,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });

    if (previous) {
      const bagLabel = previous.WeightKg > 0 ? `+${previous.WeightKg} Kg` : (previous.DisplayText || 'Excess Baggage');
      this.snackbar.show({
        tone: 'info',
        icon: '✕',
        message: `Baggage removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: bagLabel
      });
    }
  }

  private findMatchingBaggageForPassenger(paxIdx: number, targetBag: UapiBaggageOption): UapiBaggageOption {
    const rawList = this.extractOptionalServicesList(this.optionalServices());
    const paxObj = this.findPassengerServiceObject(rawList, paxIdx);
    let paxBaggage = this.extractBaggageFromPaxObj(paxObj);

    if (paxBaggage.length === 0 && rawList.length > 0) {
      const flatItems = rawList.filter((b: any) =>
        b && (
          b.Type === 'Baggage' ||
          b['$']?.Type === 'Baggage' ||
          b.SecondaryType === 'XS' ||
          b.ProviderDefinedType?.startsWith('BG') ||
          (b.DisplayText && String(b.DisplayText).toLowerCase().includes('baggage')) ||
          (b.Description && String(b.Description).toLowerCase().includes('baggage'))
        )
      );
      if (flatItems.length > 0) {
        paxBaggage = this.filterFlatBaggageForPassenger(flatItems, rawList, paxIdx);
      }
    }

    const targetPdt = (targetBag.ProviderDefinedType || '').trim().toUpperCase();
    const targetTitle = (targetBag.DisplayText || '').trim().toLowerCase();
    const targetWeight = targetBag.WeightKg || 0;

    const matchedRaw = paxBaggage.find((b: any) => {
      const pdt = (b?.ProviderDefinedType || b?.['$']?.ProviderDefinedType || '').trim().toUpperCase();
      const title = (b?.DisplayText || b?.['$']?.DisplayText || '').trim().toLowerCase();
      const desc = this.cleanDescription(b?.ServiceInfo?.['common_v52_0:Description'] || b?.Description || '');
      const weight = this.parseWeightKg(title, pdt, desc);

      if (targetPdt && pdt && targetPdt === pdt) return true;
      if (targetWeight > 0 && weight > 0 && targetWeight === weight) return true;
      return !!targetTitle && !!title && targetTitle === title;
    });

    if (!matchedRaw) return targetBag;

    return {
      ...targetBag,
      Key: matchedRaw.Key || matchedRaw['$']?.Key || targetBag.Key,
      traceId: matchedRaw.traceId || matchedRaw['$']?.traceId || targetBag.traceId,
      raw: matchedRaw
    };
  }

  applyToAllPassengers(bag: UapiBaggageOption, event?: Event): void {
    if (event) event.stopPropagation();
    const paxList = this.effectivePassengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated: Record<number, UapiBaggageOption | null> = {};

    for (let i = 0; i < count; i++) {
      updated[i] = this.findMatchingBaggageForPassenger(i, bag);
    }

    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: bag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });

    const bagLabel = bag.WeightKg > 0 ? `+${bag.WeightKg} Kg` : (bag.DisplayText || 'Excess Baggage');
    this.snackbar.show({
      tone: 'success',
      icon: '🧳',
      message: `Baggage applied to all ${count} travellers`,
      annotation: bagLabel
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

    this.snackbar.show({
      tone: 'info',
      icon: '🧹',
      message: 'Cleared all baggage selections'
    });
  }

  private getPassengerLabel(index: number): string {
    return this.effectivePassengers()[index]?.name || `Passenger ${index + 1}`;
  }
}
