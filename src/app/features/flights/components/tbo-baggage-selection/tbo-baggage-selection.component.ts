import { Component, input, model, signal, computed, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { SsrBaggageOption, MealSelectionPassenger } from '../../models/flight.model';

@Component({
  selector: 'app-tbo-baggage-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  templateUrl: './tbo-baggage-selection.component.html',
  styleUrl: './tbo-baggage-selection.component.scss'
})
export class TboBaggageSelectionComponent {
  private readonly snackbar = inject(SnackbarService);

  /**
   * Raw or normalized TBO baggage data (from FlightSSR_Response.Baggage).
   */
  readonly baggageData = input<any[] | null>([]);

  /**
   * List of passengers for multi-traveller excess baggage assignment.
   */
  readonly passengers = input<MealSelectionPassenger[]>([]);

  /**
   * Base ticket included baggage (check-in and cabin).
   */
  readonly includedBaggage = input<{ checkIn: string; cabin: string }>({
    checkIn: 'Not available at the moment',
    cabin: 'Not available at the moment'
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
   * Loading indicator while fetching live baggage from TBO.
   */
  readonly isLoading = input<boolean>(false);

  /**
   * Two-way bound map of passenger index -> selected baggage option.
   */
  readonly assignedBaggage = model<Record<number, SsrBaggageOption | null>>({});

  /**
   * Active passenger index currently selected in the tab strip.
   */
  readonly activePassengerIndex = signal<number>(0);

  /**
   * Search query for filtering baggage options by weight, description, or code.
   */
  readonly searchQuery = signal<string>('');

  /**
   * Emitted whenever baggage is selected, cleared or applied to all passengers.
   */
  readonly baggageSelectionChanged = output<{
    passengerIndex: number;
    baggage: SsrBaggageOption | null;
    allBaggage: Record<number, SsrBaggageOption | null>;
    totalBaggagePrice: number;
  }>();

  /**
   * Normalized baggage options parsed strictly from TBO FlightSSR_Response.Baggage schema.
   */
  readonly baggageOptions = computed<SsrBaggageOption[]>(() => {
    const raw = this.baggageData();
    if (!raw || !Array.isArray(raw)) return [];

    // TBO API can return [[{...}, {...}]] or [{...}, {...}]
    const list: any[] = Array.isArray(raw[0]) ? raw[0] : raw;

    const seen = new Set<string>();
    const options: SsrBaggageOption[] = [];

    list
      .filter((b: any) => {
        if (!b || typeof b !== 'object') return false;
        const code = String(b.Code || '').trim().toUpperCase();
        const weight = Number(b.Weight) || 0;
        // Skip TBO's dummy "NoBaggage" (0 kg) - standard allowance is shown in the banner above
        if (code === 'NOBAGGAGE' || code === 'NO_BAGGAGE' || weight <= 0) return false;
        return Boolean(b.Code || b.Weight !== undefined);
      })
      .forEach((b: any) => {
        const weight = Number(b.Weight) || 0;
        const price = Number(b.Price) || 0;
        const code = (b.Code || `BAG-${weight}`).trim().toUpperCase();

        // Strong deduplication: deduplicate by weight so repeating sectors/rules are unified
        const dedupKey = weight > 0 ? `WT-${weight}` : `CODE-${code}-P-${price}`;
        if (seen.has(dedupKey)) return;
        seen.add(dedupKey);

        options.push({
          AirlineCode: b.AirlineCode || this.flightMeta().airlineCode || this.flightMeta().airlineName || '',
          FlightNumber: b.FlightNumber || this.flightMeta().flightNumber || '',
          WayType: b.WayType,
          Code: code,
          Description: b.Description,
          Weight: weight,
          Currency: b.Currency || 'INR',
          Price: price,
          Origin: b.Origin || this.flightMeta().origin || '',
          Destination: b.Destination || this.flightMeta().destination || '',
          Text: b.Text || `+${weight} Kg Extra Baggage`
        });
      });

    return options.sort((a, b) => {
      if (a.Weight > 0 && b.Weight > 0) return a.Weight - b.Weight;
      return a.Price - b.Price;
    });
  });

  readonly filteredBaggageOptions = computed<SsrBaggageOption[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const list = this.baggageOptions();
    if (!query) return list;
    return list.filter((b) => {
      const weightText = b.Weight > 0 ? `${b.Weight} kg +${b.Weight}kg` : '';
      return (
        (b.Code || '').toLowerCase().includes(query) ||
        (b.Text || '').toLowerCase().includes(query) ||
        weightText.toLowerCase().includes(query)
      );
    });
  });

  readonly activePassenger = computed<MealSelectionPassenger | null>(() => {
    const list = this.passengers();
    const idx = this.activePassengerIndex();
    if (list && list.length > idx && list[idx]) {
      return list[idx];
    }
    return list?.[0] || { index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT' };
  });

  readonly currentActivePaxBaggage = computed<SsrBaggageOption | null>(() => {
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
    if (index >= 0 && index < (this.passengers().length || 1)) {
      this.activePassengerIndex.set(index);
    }
  }

  isBaggageSelectedForActivePax(bag: SsrBaggageOption): boolean {
    const activeBag = this.currentActivePaxBaggage();
    if (!activeBag) return false;
    if (activeBag.Code === bag.Code) return true;
    if (activeBag.Weight > 0 && bag.Weight > 0 && activeBag.Weight === bag.Weight && activeBag.Price === bag.Price) return true;
    return false;
  }

  selectBaggage(bag: SsrBaggageOption): void {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedBaggage()[activeIdx];
    const updated = { ...this.assignedBaggage() };

    let newBag: SsrBaggageOption | null = null;
    const isCurrentlySelected = this.isBaggageSelectedForActivePax(bag);

    if (isCurrentlySelected) {
      // Deselect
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
    const bagLabel = bag.Weight > 0 ? `+${bag.Weight} Kg` : (bag.Code || 'Excess Baggage');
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

      const paxCount = this.passengers().length || 1;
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
      const bagLabel = previous.Weight > 0 ? `+${previous.Weight} Kg` : (previous.Code || 'Excess Baggage');
      this.snackbar.show({
        tone: 'info',
        icon: '✕',
        message: `Baggage removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: bagLabel
      });
    }
  }

  applyToAllPassengers(bag: SsrBaggageOption, event?: Event): void {
    if (event) event.stopPropagation();
    const paxList = this.passengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated: Record<number, SsrBaggageOption | null> = {};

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

    const bagLabel = bag.Weight > 0 ? `+${bag.Weight} Kg` : (bag.Code || 'Excess Baggage');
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
    return this.passengers()[index]?.name || `Passenger ${index + 1}`;
  }
}
