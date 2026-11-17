import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SsrSeatItem, SeatMapPassengerItem } from '../../models/flight.model';
import { TBO_DEFAULT_SEAT_DYNAMIC } from './tbo-seat-map.data';

/**
 * TBO SeatAvailalblityType enumeration:
 * Notset = 0, Open = 1, Reserved = 3, Blocked = 4, NoSeatAtThisLocation = 5
 */
export enum TboSeatAvailablityType {
  Notset = 0,
  Open = 1,
  Reserved = 3,
  Blocked = 4,
  NoSeatAtThisLocation = 5
}

export function parseTboSeatAvailability(availType: any, code?: string): {
  type: TboSeatAvailablityType;
  name: 'Open' | 'Reserved' | 'Blocked' | 'NoSeatAtThisLocation' | 'Notset';
  isOpen: boolean;
  isReserved: boolean;
  isBlocked: boolean;
  isNoSeat: boolean;
} {
  const num = Number(availType);
  const str = String(availType ?? '').trim().toLowerCase();
  const c = String(code ?? '').trim();

  // If code is NoSeat or avail type indicates no seat
  if (c === 'NoSeat' || !c || num === 5 || str === '5' || str === 'noseat' || str === 'noseatthislocation') {
    return { type: TboSeatAvailablityType.NoSeatAtThisLocation, name: 'NoSeatAtThisLocation', isOpen: false, isReserved: false, isBlocked: false, isNoSeat: true };
  }

  if (num === 0 || str === '0' || str === 'notset') {
    return { type: TboSeatAvailablityType.Notset, name: 'Notset', isOpen: false, isReserved: false, isBlocked: false, isNoSeat: true };
  }

  if (num === 1 || str === '1' || str === 'open') {
    return { type: TboSeatAvailablityType.Open, name: 'Open', isOpen: true, isReserved: false, isBlocked: false, isNoSeat: false };
  }

  if (num === 3 || str === '3' || str === 'reserved') {
    return { type: TboSeatAvailablityType.Reserved, name: 'Reserved', isOpen: false, isReserved: true, isBlocked: false, isNoSeat: false };
  }

  if (num === 4 || str === '4' || str === 'blocked' || num === 2 || str === 'occupied') {
    return { type: TboSeatAvailablityType.Blocked, name: 'Blocked', isOpen: false, isReserved: false, isBlocked: true, isNoSeat: false };
  }

  return { type: TboSeatAvailablityType.Notset, name: 'Notset', isOpen: false, isReserved: false, isBlocked: true, isNoSeat: false };
}

export interface ProcessedSeatSlot {
  code: string;
  seatNo: string;
  rowNo: string;
  price: number;
  currency: string;
  seatType: number;
  availablityType: number | string;
  availabilityName: 'Open' | 'Reserved' | 'Blocked' | 'NoSeatAtThisLocation' | 'Notset';
  isAvailable: boolean; // Open = 1
  isReserved: boolean;  // Reserved = 3
  isBlocked: boolean;   // Blocked = 4
  isOccupied: boolean;  // Reserved (3) or Blocked (4) or any other non-open code
  isFree: boolean;      // Open = 1 && price === 0
  isExtraLegroom: boolean;
  isExitRow: boolean;
  rawSeat: SsrSeatItem;
}

export interface ProcessedSeatRow {
  rowNo: string;
  isExitRow: boolean;
  isBusinessClass: boolean;
  leftSeats: (ProcessedSeatSlot | null)[];
  rightSeats: (ProcessedSeatSlot | null)[];
}

export interface SegmentMeta {
  index: number;
  origin: string;
  destination: string;
  originAirportName: string;
  destinationAirportName: string;
  flightNumber: string;
  airlineCode: string;
  craftType: string;
}

@Component({
  selector: 'app-seat-map',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './seat-map.component.html',
  styleUrl: './seat-map.component.scss'
})
export class SeatMapComponent {
  /**
   * Accepts TBO response at any level:
   * data?.onward?.FlightSSR_Response?.SeatDynamic
   * data?.FlightSSR_Response?.SeatDynamic
   * data?.SeatDynamic
   * or direct array of SegmentSeat / RowSeats
   */
  readonly seatMapData = input<any>(null);
  readonly passengers = input<SeatMapPassengerItem[] | any[]>([]);
  readonly flightMeta = input<{
    airlineName?: string;
    flightNumber?: string;
    aircraft?: string;
    origin?: string;
    destination?: string;
  }>({});

  // Two-way binding for seat assignments: passengerIndex -> SsrSeatItem
  readonly assignedSeats = model<Record<number, SsrSeatItem | null>>({});

  // Active Passenger Index (first passenger selected by default)
  readonly activePassengerIndex = signal<number>(0);

  // Active Flight Sector / Segment for connecting flights (e.g., DEL -> BOM)
  readonly activeSegmentIndex = signal<number>(0);

  // Seat Type Filter (ALL, FREE, WINDOW, AISLE, EXTRA_LEGROOM)
  readonly activeFilter = signal<'ALL' | 'FREE' | 'WINDOW' | 'AISLE' | 'EXTRA_LEGROOM'>('ALL');

  // Output event for seat changes
  readonly seatSelectionChanged = output<{
    passengerIndex: number;
    seat: SsrSeatItem | null;
    allSeats: Record<number, SsrSeatItem | null>;
    totalSeatPrice: number;
  }>();

  /**
   * Normalize and extract SeatDynamic array from raw input or fallback
   */
  readonly extractedSeatDynamic = computed<any[]>(() => {
    const raw = this.seatMapData();
    if (!raw) return TBO_DEFAULT_SEAT_DYNAMIC;

    if (Array.isArray(raw?.onward?.FlightSSR_Response?.SeatDynamic)) {
      return raw.onward.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.data?.onward?.FlightSSR_Response?.SeatDynamic)) {
      return raw.data.onward.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.FlightSSR_Response?.SeatDynamic)) {
      return raw.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.SeatDynamic)) {
      return raw.SeatDynamic;
    }
    if (Array.isArray(raw) && raw.length > 0 && raw[0]?.SegmentSeat) {
      return raw;
    }
    if (Array.isArray(raw) && raw.length > 0 && raw[0]?.RowSeats) {
      return [{ SegmentSeat: raw }];
    }
    if (raw?.SegmentSeat) {
      return [{ SegmentSeat: Array.isArray(raw.SegmentSeat) ? raw.SegmentSeat : [raw.SegmentSeat] }];
    }

    return TBO_DEFAULT_SEAT_DYNAMIC;
  });

  /**
   * Flight Segments list extracted from SegmentSeat (supports multi-sector flights)
   */
  readonly segmentsList = computed<SegmentMeta[]>(() => {
    const dynamicList = this.extractedSeatDynamic();
    if (!Array.isArray(dynamicList) || dynamicList.length === 0) return [];

    return dynamicList.map((segItem: any, idx: number) => {
      const segSeat = segItem.SegmentSeat?.[0] || segItem;
      const originAirport = segSeat?.OriginAirport;
      const destAirport = segSeat?.DestinationAirport;
      const firstRow = segSeat?.RowSeats?.[1]?.Seats?.[0] || segSeat?.RowSeats?.[0]?.Seats?.[0];

      const origin = originAirport?.airport_iata_code || firstRow?.Origin || this.flightMeta().origin || 'DEL';
      const destination = destAirport?.airport_iata_code || firstRow?.Destination || this.flightMeta().destination || 'BOM';
      const originAirportName = originAirport?.airport_name || 'Origin Airport';
      const destinationAirportName = destAirport?.airport_name || 'Destination Airport';
      const airlineCode = firstRow?.AirlineCode || 'IX';
      const flightNumber = firstRow?.FlightNumber ? `${airlineCode} ${firstRow.FlightNumber}` : (this.flightMeta().flightNumber || 'IX 1235');
      const craftType = firstRow?.CraftType ? `Boeing 737 MAX 8 (${firstRow.CraftType})` : (this.flightMeta().aircraft || 'Boeing 737 MAX 8 (7M8)');

      return {
        index: idx,
        origin,
        destination,
        originAirportName,
        destinationAirportName,
        flightNumber,
        airlineCode,
        craftType
      };
    });
  });

  /**
   * Active Flight Segment Meta
   */
  readonly currentSegmentMeta = computed<SegmentMeta | null>(() => {
    const list = this.segmentsList();
    if (list.length === 0) return null;
    const idx = this.activeSegmentIndex();
    return list[idx] || list[0];
  });

  /**
   * Processed Aircraft Rows for current Segment
   */
  readonly aircraftRows = computed<ProcessedSeatRow[]>(() => {
    const dynamicList = this.extractedSeatDynamic();
    if (!Array.isArray(dynamicList) || dynamicList.length === 0) return [];

    const segIdx = this.activeSegmentIndex();
    const segItem = dynamicList[segIdx] || dynamicList[0];
    const segSeat = segItem?.SegmentSeat?.[0] || segItem;
    const rawRows = segSeat?.RowSeats;

    if (!Array.isArray(rawRows) || rawRows.length === 0) return [];

    const processedRows: ProcessedSeatRow[] = [];

    rawRows.forEach((rowObj: any) => {
      const seats: SsrSeatItem[] = rowObj?.Seats || [];
      if (!Array.isArray(seats) || seats.length === 0) return;

      const rowNo = String(seats[0]?.RowNo || '').trim();
      // Skip Row 0 (NoSeat)
      if (rowNo === '0' || seats[0]?.Code === 'NoSeat') return;

      // Identify Exit Rows (Rows 13, 14 or special exit seat types 6, 12, 18)
      const isExitRow = rowNo === '13' || rowNo === '14' || seats.some(s => s.SeatType === 6 || s.SeatType === 12 || s.SeatType === 18);
      // Identify Business / Premium Rows with 2x2 layout (Rows 1 & 2 only have A, C, D, F)
      const hasSeatB = seats.some(s => s.SeatNo === 'B');
      const hasSeatE = seats.some(s => s.SeatNo === 'E');
      const isBusinessClass = !hasSeatB && !hasSeatE && seats.length <= 4;

      const mapSlot = (seatNo: string): ProcessedSeatSlot | null => {
        const found = seats.find(s => s.SeatNo === seatNo);
        if (!found) return null;

        const rawCode = String(found.Code || '').trim();
        const avail = parseTboSeatAvailability(found.AvailablityType, rawCode);

        // If NoSeat or Notset, treat as spacer (null)
        if (avail.isNoSeat) return null;

        const isAvailable = avail.isOpen; // Open = 1
        const isReserved = avail.isReserved; // Reserved = 3
        const isBlocked = avail.isBlocked; // Blocked = 4
        const isOccupied = isReserved || isBlocked || !isAvailable;
        const isFree = isAvailable && (found.Price === 0 || !found.Price);
        const isExtraLegroom = (found.Price || 0) >= 800 || isExitRow || rowNo === '1' || rowNo === '12';

        return {
          code: found.Code,
          seatNo: found.SeatNo || seatNo,
          rowNo: String(found.RowNo || rowNo),
          price: found.Price || 0,
          currency: found.Currency || 'INR',
          seatType: found.SeatType || 0,
          availablityType: found.AvailablityType,
          availabilityName: avail.name,
          isAvailable,
          isReserved,
          isBlocked,
          isOccupied,
          isFree,
          isExtraLegroom,
          isExitRow,
          rawSeat: found
        };
      };

      // 3 Left slots: A (Window), B (Middle), C (Aisle)
      const leftSlots: (ProcessedSeatSlot | null)[] = [
        mapSlot('A'),
        mapSlot('B'),
        mapSlot('C')
      ];

      // 3 Right slots: D (Aisle), E (Middle), F (Window)
      const rightSlots: (ProcessedSeatSlot | null)[] = [
        mapSlot('D'),
        mapSlot('E'),
        mapSlot('F')
      ];

      processedRows.push({
        rowNo,
        isExitRow,
        isBusinessClass,
        leftSeats: leftSlots,
        rightSeats: rightSlots
      });
    });

    return processedRows;
  });

  /**
   * Total seat charges computed from all assigned seats
   */
  readonly totalSeatPrice = computed<number>(() => {
    const seats = this.assignedSeats();
    return Object.values(seats).reduce((sum, s) => sum + (s?.Price || 0), 0);
  });

  /**
   * Seat counts summary by category and TBO availability type
   */
  readonly seatStats = computed(() => {
    const rows = this.aircraftRows();
    let free = 0;
    let standard = 0;
    let extraLegroom = 0;
    let reserved = 0;
    let blocked = 0;
    let total = 0;

    rows.forEach(r => {
      [...r.leftSeats, ...r.rightSeats].forEach(slot => {
        if (!slot) return;
        total++;
        if (slot.isReserved) reserved++;
        else if (slot.isBlocked) blocked++;
        else if (slot.isFree) free++;
        else if (slot.isExtraLegroom) extraLegroom++;
        else if (slot.isAvailable) standard++;
      });
    });

    return { total, free, standard, extraLegroom, reserved, blocked };
  });

  // --- Passenger Navigation ---
  setActivePassenger(index: number): void {
    if (index >= 0 && index < this.passengers().length) {
      this.activePassengerIndex.set(index);
    }
  }

  setActiveSegment(index: number): void {
    this.activeSegmentIndex.set(index);
  }

  setFilter(filter: 'ALL' | 'FREE' | 'WINDOW' | 'AISLE' | 'EXTRA_LEGROOM'): void {
    this.activeFilter.set(filter);
  }

  // --- Seat Assignment Helpers ---
  isSeatAssignedToAny(code: string): { assigned: boolean; passengerIndex: number; passengerName: string } {
    const seats = this.assignedSeats();
    const paxList = this.passengers();

    for (const [idxStr, seat] of Object.entries(seats)) {
      if (seat && seat.Code === code) {
        const idx = Number(idxStr);
        const p = paxList[idx];
        const name = p
          ? `${p.title || p.Prefix || 'Mr'} ${p.firstName || p.First || 'Passenger ' + (idx + 1)} ${p.lastName || p.Last || ''}`.trim()
          : `Passenger ${idx + 1}`;
        return { assigned: true, passengerIndex: idx, passengerName: name };
      }
    }
    return { assigned: false, passengerIndex: -1, passengerName: '' };
  }

  isSeatSelectedByActive(code: string): boolean {
    const currentSeat = this.assignedSeats()[this.activePassengerIndex()];
    return currentSeat?.Code === code;
  }

  selectSeat(slot: ProcessedSeatSlot | null): void {
    if (!slot || !slot.isAvailable || slot.isOccupied || slot.isReserved || slot.isBlocked) return;

    const seat = slot.rawSeat;
    const activeIdx = this.activePassengerIndex();
    const currentAssignments = { ...this.assignedSeats() };
    const check = this.isSeatAssignedToAny(seat.Code);

    if (check.assigned && check.passengerIndex === activeIdx) {
      // Toggle off: remove seat from active passenger
      currentAssignments[activeIdx] = null;
    } else {
      // If already assigned to another passenger, remove it from them first
      if (check.assigned) {
        currentAssignments[check.passengerIndex] = null;
      }
      // Assign to active passenger
      currentAssignments[activeIdx] = seat;

      // Auto-advance to the next passenger without a seat
      const totalPax = this.passengers().length;
      for (let i = 0; i < totalPax; i++) {
        if (!currentAssignments[i]) {
          this.activePassengerIndex.set(i);
          break;
        }
      }
    }

    this.assignedSeats.set(currentAssignments);

    this.seatSelectionChanged.emit({
      passengerIndex: activeIdx,
      seat: currentAssignments[activeIdx] || null,
      allSeats: currentAssignments,
      totalSeatPrice: this.totalSeatPrice()
    });
  }

  clearSeatForPassenger(index: number): void {
    const currentAssignments = { ...this.assignedSeats() };
    currentAssignments[index] = null;
    this.assignedSeats.set(currentAssignments);

    this.seatSelectionChanged.emit({
      passengerIndex: index,
      seat: null,
      allSeats: currentAssignments,
      totalSeatPrice: this.totalSeatPrice()
    });
  }

  clearAllSeats(): void {
    const currentAssignments: Record<number, SsrSeatItem | null> = {};
    const totalPax = this.passengers().length;
    for (let i = 0; i < totalPax; i++) {
      currentAssignments[i] = null;
    }
    this.assignedSeats.set(currentAssignments);

    this.seatSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      seat: null,
      allSeats: currentAssignments,
      totalSeatPrice: 0
    });
  }

  // --- UI Styling Helpers ---
  isSlotFilteredOut(slot: ProcessedSeatSlot | null): boolean {
    if (!slot) return false;
    const filter = this.activeFilter();
    if (filter === 'ALL') return false;
    if (filter === 'FREE') return !slot.isFree;
    if (filter === 'WINDOW') return slot.seatNo !== 'A' && slot.seatNo !== 'F';
    if (filter === 'AISLE') return slot.seatNo !== 'C' && slot.seatNo !== 'D';
    if (filter === 'EXTRA_LEGROOM') return !slot.isExtraLegroom || !slot.isAvailable;
    return false;
  }

  getSeatClass(slot: ProcessedSeatSlot | null): string {
    if (!slot) return 'seat-spacer';

    // 1. Assigned to current or other passenger in current booking
    const check = this.isSeatAssignedToAny(slot.code);
    if (check.assigned) {
      return check.passengerIndex === this.activePassengerIndex() ? 'seat-selected-active' : 'seat-selected-other';
    }

    // 2. Reserved (AvailablityType = 3)
    if (slot.isReserved) {
      return 'seat-reserved';
    }

    // 3. Blocked (AvailablityType = 4)
    if (slot.isBlocked) {
      return 'seat-blocked';
    }

    // 4. Occupied or not available
    if (!slot.isAvailable || slot.isOccupied) {
      return 'seat-occupied';
    }

    // 5. Open bookable seats (AvailablityType = 1)
    if (slot.isFree) return 'seat-free';
    if (slot.isExtraLegroom) return 'seat-legroom';
    return 'seat-standard';
  }

  getSeatTooltip(slot: ProcessedSeatSlot): string {
    const check = this.isSeatAssignedToAny(slot.code);
    if (check.assigned) {
      return `Seat ${slot.code} - Assigned to ${check.passengerName}`;
    }
    if (slot.isReserved) {
      return `Seat ${slot.code} - Reserved (AvailablityType: 3)`;
    }
    if (slot.isBlocked) {
      return `Seat ${slot.code} - Blocked by Airline (AvailablityType: 4)`;
    }
    if (slot.isOccupied) {
      return `Seat ${slot.code} - Occupied`;
    }
    return `Seat ${slot.code} - ${slot.price > 0 ? (slot.currency || '₹') + ' ' + slot.price : 'FREE'} (Open)`;
  }

  getPassengerDisplayName(idx: number): string {
    const p = this.passengers()[idx];
    if (!p) return `Passenger ${idx + 1}`;
    return `${p.title || p.Prefix || 'Mr'} ${p.firstName || p.First || 'Passenger ' + (idx + 1)} ${p.lastName || p.Last || ''}`.trim();
  }
}
