import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SeatMapPassengerItem } from '../../models/flight.model';

export interface ProcessedUapiSlot {
  code: string;
  seatNo: string;
  rowNo: string;
  price: number;
  currency: string;
  isAvailable: boolean;
  isReserved: boolean;
  isBlocked: boolean;
  isOccupied: boolean;
  isFree: boolean;
  isExtraLegroom: boolean;
  isExitRow: boolean;
  fullSeat: any;
}

export interface ProcessedUapiRow {
  rowNo: string;
  isExitRow: boolean;
  isBusinessClass: boolean;
  leftSeats: (ProcessedUapiSlot | null)[];
  rightSeats: (ProcessedUapiSlot | null)[];
}

export interface UapiSegmentMeta {
  index: number;
  segmentKey: string;
  origin: string;
  destination: string;
  originAirportName: string;
  destinationAirportName: string;
  flightNumber: string;
  airlineCode: string;
  craftType: string;
}

export function parseUapiPrice(seat: any): { price: number; currency: string } {
  if (!seat) return { price: 0, currency: 'INR' };
  if (typeof seat.Price === 'number' && !isNaN(seat.Price) && seat.Price > 0) {
    return { price: seat.Price, currency: seat.Currency || 'INR' };
  }
  if (typeof seat.price === 'number' && !isNaN(seat.price) && seat.price > 0) {
    return { price: seat.price, currency: seat.currency || seat.Currency || 'INR' };
  }

  const rawStr = String(
    seat.TotalPrice || seat.ApproximateTotalPrice || seat.BasePrice || seat.Amount || seat.SeatPrice || seat.seatPrice || seat.price || seat.Price || '0'
  ).replace(/,/g, '').trim();
  const match = rawStr.match(/([A-Za-z]+)?\s*([0-9]+(?:\.[0-9]+)?)/);
  if (match) {
    const currency = match[1] || seat.Currency || seat.currency || 'INR';
    const price = parseFloat(match[2]) || 0;
    return { price, currency };
  }
  return { price: 0, currency: 'INR' };
}

@Component({
  selector: 'app-uapi-seat-map',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './uapi-seat-map.component.html',
  styleUrl: './uapi-seat-map.component.scss'
})
export class UapiSeatMapComponent {
  /**
   * Accepts live UAPI seat map response:
   * data?.onwards?.seatsData?.Rows[]?.Segments[]
   * data?.onwards?.seatsData
   * data?.seatsData
   * onwards?.seatsData
   * or direct seatsData object with Rows
   */
  readonly seatMapData = input<any>(null);
  readonly passengers = input<SeatMapPassengerItem[] | any[]>([]);
  readonly flightMeta = input<{
    airlineName?: string;
    flightNumber?: string;
    aircraft?: string;
    origin?: string;
    destination?: string;
    segments?: any[];
  }>({});

  // Two-way binding for seat assignments: supports `${sIdx}_${pIdx}` or `${pIdx}` -> Complete Raw UAPI Seat Object
  readonly assignedSeats = model<Record<string | number, any | null>>({});

  readonly activePassengerIndex = signal<number>(0);
  readonly activeSegmentIndex = signal<number>(0);
  readonly activeFilter = signal<'ALL' | 'FREE' | 'WINDOW' | 'AISLE' | 'EXTRA_LEGROOM'>('ALL');

  readonly seatSelectionChanged = output<{
    passengerIndex: number;
    segmentIndex?: number;
    seat: any | null;
    allSeats: Record<string | number, any | null>;
    totalSeatPrice: number;
  }>();

  /**
   * Extract native UAPI seatsData
   */
  readonly uapiSeatsData = computed<any | null>(() => {
    const raw = this.seatMapData();
    if (!raw) return null;

    return raw?.data?.onwards?.seatsData
      || raw?.onwards?.seatsData
      || raw?.data?.onward?.seatsData
      || raw?.onward?.seatsData
      || raw?.seatsData
      || raw?.UAPISeatMap?.seatsData
      || raw?.FlightSSR_Response?.UAPISeatMap?.seatsData
      || raw?.data?.UAPISeatMap?.seatsData
      || (raw?.Rows ? raw : null);
  });

  /**
   * Resolves the traveller-specific entry from UAPI `data.Rows[]` for a given passenger index.
   * Each entry in `data.Rows` corresponds to a passenger (matched by key/ref or index).
   */
  private getTravellerRowEntry(rawRows: any[], paxIdx: number): any | null {
    if (!Array.isArray(rawRows) || rawRows.length === 0) return null;

    const pax = this.passengers()[paxIdx];
    const paxKey = pax?.key || pax?.BookingTravelerRef || pax?.Key || '';
    if (paxKey) {
      const matched = rawRows.find(
        (r: any) =>
          (r?.Key === paxKey || r?.BookingTravelerRef === paxKey || r?.TravellerRef === paxKey) &&
          Array.isArray(r?.Segments) &&
          r.Segments.length > 0
      );
      if (matched) return matched;
    }

    const byIndex = rawRows[paxIdx];
    if (byIndex && Array.isArray(byIndex.Segments) && byIndex.Segments.length > 0) {
      return byIndex;
    }

    return rawRows.find((r: any) => Array.isArray(r?.Segments) && r.Segments.length > 0) || null;
  }

  /**
   * Multi-sector Flight Segments list extracted from:
   * data?.onwards?.seatsData?.Rows[activePassengerIndex]?.Segments[]
   */
  readonly segmentsList = computed<UapiSegmentMeta[]>(() => {
    const data = this.uapiSeatsData();
    if (!data) return [];

    const rawRows = Array.isArray(data.Rows) ? data.Rows : (data.Rows ? [data.Rows] : []);
    const travellerEntry = this.getTravellerRowEntry(rawRows, this.activePassengerIndex());
    const segs: any[] = travellerEntry?.Segments
      || (Array.isArray(data.Segments) ? data.Segments : []);

    const flightSegments: any[] = (this.flightMeta() as any)?.segments || [];

    if (segs.length === 0) {
      return [{
        index: 0,
        segmentKey: flightSegments[0]?.id || flightSegments[0]?.Key || '',
        origin: this.flightMeta().origin || flightSegments[0]?.departureAirport?.code || 'PNQ',
        destination: this.flightMeta().destination || flightSegments[0]?.arrivalAirport?.code || 'DEL',
        originAirportName: flightSegments[0]?.departureAirport?.name || 'Origin Airport',
        destinationAirportName: flightSegments[0]?.arrivalAirport?.name || 'Destination Airport',
        flightNumber: this.flightMeta().flightNumber || flightSegments[0]?.flightNumber || '6E Flight',
        airlineCode: this.flightMeta().airlineName || flightSegments[0]?.airlineCode || '6E',
        craftType: this.flightMeta().aircraft || flightSegments[0]?.aircraft || 'Airbus A320'
      }];
    }

    return segs.map((s: any, idx: number) => {
      const fSeg = flightSegments[idx];
      const segmentKey = s.Key || s.AirSegmentRef || s.SegmentRef || fSeg?.id || fSeg?.Key || `seg-${idx}`;

      const origin = s.Origin?.airport_iata_code
        || s.Origin?.code
        || (typeof s.Origin === 'string' ? s.Origin : null)
        || fSeg?.departureAirport?.code
        || (idx === 0 ? this.flightMeta().origin : '')
        || 'PNQ';

      const destination = s.Destination?.airport_iata_code
        || s.Destination?.code
        || (typeof s.Destination === 'string' ? s.Destination : null)
        || fSeg?.arrivalAirport?.code
        || (idx === segs.length - 1 ? this.flightMeta().destination : '')
        || 'DEL';

      const originAirportName = s.Origin?.airport_name
        || s.Origin?.name
        || fSeg?.departureAirport?.name
        || `${origin} Airport`;

      const destinationAirportName = s.Destination?.airport_name
        || s.Destination?.name
        || fSeg?.arrivalAirport?.name
        || `${destination} Airport`;

      const airlineCode = s.Carrier || s.SupplierCode || fSeg?.airlineCode || this.flightMeta().airlineName || '6E';
      const flightNumber = s.FlightNumber
        ? (String(s.FlightNumber).startsWith(airlineCode) ? s.FlightNumber : `${airlineCode} ${s.FlightNumber}`.trim())
        : (fSeg?.flightNumber || this.flightMeta().flightNumber || `${airlineCode} Flight`);

      const craftType = s.Equipment
        ? (String(s.Equipment).toLowerCase().includes('atr') ? `ATR 72 (${s.Equipment})` : `Airbus (${s.Equipment})`)
        : (fSeg?.aircraft || this.flightMeta().aircraft || 'Airbus A320');

      return {
        index: idx,
        segmentKey,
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

  readonly currentSegmentMeta = computed<UapiSegmentMeta | null>(() => {
    const list = this.segmentsList();
    if (list.length === 0) return null;
    return list[this.activeSegmentIndex()] || list[0];
  });

  /**
   * Dynamically detect cabin columns for the active segment:
   * e.g. 3-3 (A, B, C | D, E, F) or 2-2 (A, C | D, F) or (A, B | C, D)
   */
  readonly cabinColumns = computed<{
    leftCols: string[];
    rightCols: string[];
    layoutLabel: string;
  }>(() => {
    const data = this.uapiSeatsData();
    if (!data) return { leftCols: ['A', 'B', 'C'], rightCols: ['D', 'E', 'F'], layoutLabel: '3-3 Layout' };

    const segIdx = this.activeSegmentIndex();
    const rawRows = Array.isArray(data.Rows) ? data.Rows : (data.Rows ? [data.Rows] : []);
    const travellerEntry = this.getTravellerRowEntry(rawRows, this.activePassengerIndex());
    const segs: any[] = travellerEntry?.Segments
      || (Array.isArray(data.Segments) ? data.Segments : []);

    const targetSegment = segs[segIdx] || segs[0];
    const segmentRows: any[] = Array.isArray(targetSegment?.Rows)
      ? targetSegment.Rows
      : (Array.isArray(targetSegment?.rows) ? targetSegment.rows : (Array.isArray(data.Rows) && data.Rows[0]?.Seats ? data.Rows : []));

    const colSet = new Set<string>();
    segmentRows.forEach((r: any) => {
      const seats: any[] = r?.Seats || r?.seats || r?.Columns || r?.columns || (Array.isArray(r) ? r : []);
      seats.forEach((s: any) => {
        const letter = String(
          s?.seatLetter || s?.SeatNo || s?.seatNo ||
          (s?.SeatCode ? String(s.SeatCode).split('-')[1] : '') ||
          (s?.seatCode ? String(s.seatCode).split('-')[1] : '')
        ).trim().toUpperCase();
        if (letter && /^[A-Z]$/.test(letter)) {
          colSet.add(letter);
        }
      });
    });

    const sortedCols = Array.from(colSet).sort();
    if (sortedCols.length === 0) {
      return { leftCols: ['A', 'B', 'C'], rightCols: ['D', 'E', 'F'], layoutLabel: '3-3 Layout' };
    }

    // 2-2 Layout (e.g. ATR 72: A, C | D, F or A, B | C, D)
    if (sortedCols.length <= 4) {
      const half = Math.ceil(sortedCols.length / 2);
      return {
        leftCols: sortedCols.slice(0, half),
        rightCols: sortedCols.slice(half),
        layoutLabel: '2-2 Layout'
      };
    }

    // Standard 6-column Layout (3-3)
    if (sortedCols.includes('C') && sortedCols.includes('D')) {
      const cIdx = sortedCols.indexOf('C');
      return {
        leftCols: sortedCols.slice(0, cIdx + 1),
        rightCols: sortedCols.slice(cIdx + 1),
        layoutLabel: '3-3 Layout'
      };
    }

    const half = Math.ceil(sortedCols.length / 2);
    return {
      leftCols: sortedCols.slice(0, half),
      rightCols: sortedCols.slice(half),
      layoutLabel: `${half}-${sortedCols.length - half} Layout`
    };
  });

  /**
   * Processed Aircraft Rows for current Segment directly from UAPI schema:
   * data?.onwards?.seatsData?.Rows[]?.Segments[activeSegmentIndex]?.Rows[]
   */
  readonly aircraftRows = computed<ProcessedUapiRow[]>(() => {
    const data = this.uapiSeatsData();
    if (!data) return [];

    const segIdx = this.activeSegmentIndex();
    const rawRows = Array.isArray(data.Rows) ? data.Rows : (data.Rows ? [data.Rows] : []);
    const travellerEntry = this.getTravellerRowEntry(rawRows, this.activePassengerIndex());
    const segs: any[] = travellerEntry?.Segments
      || (Array.isArray(data.Segments) ? data.Segments : []);

    const targetSegment = segs[segIdx] || segs[0] || null;
    let segmentRows: any[] = [];
    if (targetSegment && Array.isArray(targetSegment.Rows)) {
      segmentRows = targetSegment.Rows;
    } else if (targetSegment && Array.isArray(targetSegment.rows)) {
      segmentRows = targetSegment.rows;
    } else if (rawRows.length > 0 && Array.isArray(rawRows[0]?.Seats)) {
      segmentRows = rawRows;
    }

    if (segmentRows.length === 0) return [];

    const cols = this.cabinColumns();
    const currentSegMeta = this.segmentsList()[segIdx] || this.segmentsList()[0];
    const segmentRefKey = currentSegMeta?.segmentKey || targetSegment?.Key || '';
    const processedRows: ProcessedUapiRow[] = [];

    segmentRows.forEach((rowObj: any) => {
      const seats: any[] = rowObj?.Seats || rowObj?.seats || rowObj?.Columns || rowObj?.columns || (Array.isArray(rowObj) ? rowObj : []);
      if (!Array.isArray(seats) || seats.length === 0) return;

      const rowNo = String(
        rowObj?.Number || rowObj?.number || rowObj?.rowNo || rowObj?.RowNo ||
        seats[0]?.rowNo || seats[0]?.RowNo ||
        (seats[0]?.SeatCode ? String(seats[0].SeatCode).split('-')[0] : '') ||
        (seats[0]?.seatCode ? String(seats[0].seatCode).split('-')[0] : '')
      ).trim();

      if (!rowNo || rowNo === '0') return;

      const isExitRow = rowNo === '12' || rowNo === '13' || rowNo === '14' || seats.some(s => {
        const charVal = String(s?.Characteristic?.["$"]?.Value || s?.Characteristic?.Value || s?.Remark || '').toLowerCase();
        return charVal.includes('exit');
      });

      const isBusinessClass = rowNo === '1' || rowNo === '2';

      const mapSlot = (slotLetter: string): ProcessedUapiSlot | null => {
        const upperSlot = slotLetter.toUpperCase();
        const found = seats.find((s: any) => {
          if (!s) return false;
          if (s.seatLetter && String(s.seatLetter).toUpperCase() === upperSlot) return true;
          if (s.SeatNo && String(s.SeatNo).toUpperCase() === upperSlot) return true;
          if (s.seatNo && String(s.seatNo).toUpperCase() === upperSlot) return true;

          const rawCode = String(s.SeatCode || s.seatCode || s.Code || '').toUpperCase().trim();
          if (rawCode.endsWith(upperSlot)) return true;
          const parts = rawCode.split('-');
          if (parts.length > 1 && parts[1] === upperSlot) return true;
          return false;
        });

        if (!found) return null;

        const rawCode = String(found.SeatCode || found.seatCode || `${rowNo}-${upperSlot}`).trim();

        // UAPI Availability:
        // In Travelport UAPI / ACH, Availability can be "Available", "Blocked", "Occupied", "Unavailable", or "Reserved"
        const uapiAvail = String(found.Availability || '').trim().toLowerCase();
        const isBlocked = uapiAvail === 'blocked' || found.isBlocked === true;
        const isOccupied = uapiAvail === 'occupied' || found.isOccupied === true;
        const isUnavailable = uapiAvail === 'unavailable' || found.isUnavailable === true || isBlocked || isOccupied;
        const isReserved = uapiAvail === 'reserved' || found.isReserved === true;

        // A seat is open/available ONLY if explicitly marked "available", and NOT blocked, occupied, or reserved
        const isAvailable = uapiAvail === 'available' && !isBlocked && !isOccupied && !isUnavailable && !isReserved;

        // UAPI Price: e.g. "INR669.00", "INR0", "669"
        const { price, currency } = parseUapiPrice(found);
        const isFree = isAvailable && price === 0;

        const charVal = String(found.Characteristic?.["$"]?.Value || found.Characteristic?.Value || found.Remark || '').toLowerCase();
        const isExtraLegroom = price >= 800 || isExitRow || rowNo === '1' || charVal.includes('legroom') || charVal.includes('extra');

        // Pure raw seat object directly from seatMapRequest without adding or modifying any keys
        return {
          code: rawCode,
          seatNo: upperSlot,
          rowNo: rowNo,
          price,
          currency,
          isAvailable,
          isReserved,
          isBlocked,
          isOccupied,
          isFree,
          isExtraLegroom,
          isExitRow,
          fullSeat: found
        };
      };

      processedRows.push({
        rowNo,
        isExitRow,
        isBusinessClass,
        leftSeats: cols.leftCols.map(c => mapSlot(c)),
        rightSeats: cols.rightCols.map(c => mapSlot(c))
      });
    });

    return processedRows;
  });

  /**
   * Total price across all selected seats, deduplicated by unique seat key/segment
   */
  readonly totalSeatPrice = computed<number>(() => {
    const seats = this.assignedSeats();
    const seen = new Set<string>();
    let total = 0;

    for (const [k, s] of Object.entries(seats)) {
      if (!s) continue;
      const uid = `${s.SeatCode || s.seatCode}_${s.ServiceData?.$?.AirSegmentRef || k}`;
      if (seen.has(uid)) continue;
      seen.add(uid);
      const { price } = parseUapiPrice(s);
      total += price;
    }

    return total;
  });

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
        if (slot.isOccupied) blocked++;
        else if (slot.isFree) free++;
        else if (slot.isExtraLegroom) extraLegroom++;
        else if (slot.isAvailable) standard++;
      });
    });

    return { total, free, standard, extraLegroom, reserved, blocked };
  });

  /**
   * Whether valid interactive aircraft seat rows are available
   */
  readonly hasSeats = computed<boolean>(() => {
    return this.aircraftRows().length > 0;
  });

  setActivePassenger(index: number): void {
    if (index >= 0 && index < this.passengers().length) {
      this.activePassengerIndex.set(index);
    }
  }

  setActiveSegment(index: number): void {
    if (index >= 0 && index < this.segmentsList().length) {
      this.activeSegmentIndex.set(index);
      // Auto-focus first passenger without a seat on this segment (matches TBO)
      const paxCount = this.passengers().length;
      for (let p = 0; p < paxCount; p++) {
        if (!this.getPassengerSeat(p, index)) {
          this.activePassengerIndex.set(p);
          break;
        }
      }
    }
  }

  setFilter(filter: 'ALL' | 'FREE' | 'WINDOW' | 'AISLE' | 'EXTRA_LEGROOM'): void {
    this.activeFilter.set(filter);
  }

  /**
   * Returns assigned seat for a passenger on a specific segment (defaults to activeSegmentIndex)
   */
  getPassengerSeat(pIdx: number, sIdx?: number): any | null {
    const segIdx = sIdx !== undefined ? sIdx : this.activeSegmentIndex();
    const seats = this.assignedSeats();
    return seats[`${segIdx}_${pIdx}`] || (segIdx === 0 ? seats[pIdx] : null) || null;
  }

  hasAnySeatAssigned(pIdx: number): boolean {
    const seats = this.assignedSeats();
    for (const [k, s] of Object.entries(seats)) {
      if (!s) continue;
      if (k === String(pIdx) || k.endsWith(`_${pIdx}`)) {
        return true;
      }
    }
    return false;
  }

  getPassengerSeatSummary(pIdx: number): string {
    const segs = this.segmentsList();
    if (segs.length <= 1) {
      const s = this.getPassengerSeat(pIdx, 0);
      if (!s) return '';
      const price = parseUapiPrice(s).price;
      return `Seat ${s.SeatCode || s.seatCode || s.Code} (${price > 0 ? '₹' + price : 'FREE'})`;
    }

    const parts: string[] = [];
    segs.forEach(seg => {
      const s = this.getPassengerSeat(pIdx, seg.index);
      if (s) {
        parts.push(`S${seg.index + 1}: ${s.SeatCode || s.seatCode || s.Code}`);
      }
    });

    return parts.length > 0 ? parts.join(' | ') : '';
  }

  getSectorAssignedCount(sIdx: number): number {
    const totalPax = this.passengers().length;
    let count = 0;
    for (let p = 0; p < totalPax; p++) {
      if (this.getPassengerSeat(p, sIdx)) count++;
    }
    return count;
  }

  isSeatAssignedToAny(code: string, sIdx?: number): { assigned: boolean; passengerIndex: number; passengerName: string } {
    const segIdx = sIdx !== undefined ? sIdx : this.activeSegmentIndex();
    const seats = this.assignedSeats();
    const paxList = this.passengers();
    const normTarget = String(code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

    for (const [keyStr, seat] of Object.entries(seats)) {
      if (!seat) continue;
      const seatCode = String(seat.SeatCode || seat.seatCode || seat.Code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
      if (seatCode && seatCode === normTarget) {
        let pIdx = 0;
        let sKeyIdx = 0;
        if (keyStr.includes('_')) {
          const parts = keyStr.split('_');
          sKeyIdx = Number(parts[0]) || 0;
          pIdx = Number(parts[1]) || 0;
        } else {
          pIdx = Number(keyStr) || 0;
          sKeyIdx = 0;
        }

        if (sKeyIdx === segIdx) {
          const p = paxList[pIdx];
          const name = p
            ? `${p.title || p.Prefix || 'Mr'} ${p.firstName || p.First || 'Passenger ' + (pIdx + 1)} ${p.lastName || p.Last || ''}`.trim()
            : `Passenger ${pIdx + 1}`;
          return { assigned: true, passengerIndex: pIdx, passengerName: name };
        }
      }
    }
    return { assigned: false, passengerIndex: -1, passengerName: '' };
  }

  isSeatSelectedByActive(code: string): boolean {
    const currentSeat = this.getPassengerSeat(this.activePassengerIndex(), this.activeSegmentIndex());
    if (!currentSeat) return false;
    const normTarget = String(code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const seatCode = String(currentSeat.SeatCode || currentSeat.seatCode || currentSeat.Code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    return !!seatCode && seatCode === normTarget;
  }

  isSeatSelectedByOther(code: string): boolean {
    const check = this.isSeatAssignedToAny(code, this.activeSegmentIndex());
    return check.assigned && check.passengerIndex !== this.activePassengerIndex();
  }

  readonly hasActivePaxSelectedOnSegment = computed<boolean>(() => {
    return !!this.getPassengerSeat(this.activePassengerIndex(), this.activeSegmentIndex());
  });

  isSeatDisabledForActivePax(slot: ProcessedUapiSlot | null): boolean {
    if (!slot || !slot.isAvailable || slot.isOccupied || slot.isBlocked) return true;
    if (this.isSeatSelectedByOther(slot.code)) return true;
    if (this.hasActivePaxSelectedOnSegment() && !this.isSeatSelectedByActive(slot.code)) {
      return true;
    }
    return false;
  }

  selectSeat(slot: ProcessedUapiSlot | null): void {
    if (!slot || this.isSeatDisabledForActivePax(slot)) return;

    const sIdx = this.activeSegmentIndex();
    const pIdx = this.activePassengerIndex();
    const compositeKey = `${sIdx}_${pIdx}`;
    const seat = slot.fullSeat;

    const currentAssignments = { ...this.assignedSeats() };
    const check = this.isSeatAssignedToAny(slot.code, sIdx);

    if (check.assigned && check.passengerIndex === pIdx) {
      // Deselect if already selected by this passenger on this segment
      currentAssignments[compositeKey] = null;
      if (sIdx === 0) currentAssignments[pIdx] = null;
      this.assignedSeats.set(currentAssignments);
    } else {
      currentAssignments[compositeKey] = seat;
      if (sIdx === 0) currentAssignments[pIdx] = seat;
      this.assignedSeats.set(currentAssignments);

      // Auto-advance focus to the next passenger without a seat on this segment (matches TBO)
      const totalPax = this.passengers().length;
      for (let i = 0; i < totalPax; i++) {
        if (!this.getPassengerSeat(i, sIdx)) {
          this.activePassengerIndex.set(i);
          break;
        }
      }
    }

    this.seatSelectionChanged.emit({
      passengerIndex: pIdx,
      segmentIndex: sIdx,
      seat: currentAssignments[compositeKey] || null,
      allSeats: currentAssignments,
      totalSeatPrice: this.totalSeatPrice()
    });
  }

  clearSeatForPassenger(pIdx: number, sIdx?: number): void {
    const segIdx = sIdx !== undefined ? sIdx : this.activeSegmentIndex();
    const currentAssignments = { ...this.assignedSeats() };
    currentAssignments[`${segIdx}_${pIdx}`] = null;
    if (segIdx === 0) currentAssignments[pIdx] = null;

    this.assignedSeats.set(currentAssignments);

    this.seatSelectionChanged.emit({
      passengerIndex: pIdx,
      segmentIndex: segIdx,
      seat: null,
      allSeats: currentAssignments,
      totalSeatPrice: this.totalSeatPrice()
    });
  }

  clearAllSeatsForPassenger(pIdx: number): void {
    const currentAssignments = { ...this.assignedSeats() };
    this.segmentsList().forEach(seg => {
      currentAssignments[`${seg.index}_${pIdx}`] = null;
    });
    currentAssignments[pIdx] = null;

    this.assignedSeats.set(currentAssignments);

    this.seatSelectionChanged.emit({
      passengerIndex: pIdx,
      segmentIndex: this.activeSegmentIndex(),
      seat: null,
      allSeats: currentAssignments,
      totalSeatPrice: this.totalSeatPrice()
    });
  }

  isSlotFilteredOut(slot: ProcessedUapiSlot | null): boolean {
    if (!slot) return false;
    const filter = this.activeFilter();
    if (filter === 'ALL') return false;
    if (filter === 'FREE') return !slot.isFree;
    if (filter === 'WINDOW') return slot.seatNo !== 'A' && slot.seatNo !== 'F';
    if (filter === 'AISLE') return slot.seatNo !== 'C' && slot.seatNo !== 'D';
    if (filter === 'EXTRA_LEGROOM') return !slot.isExtraLegroom || !slot.isAvailable;
    return false;
  }

  getSeatClass(slot: ProcessedUapiSlot | null): string {
    if (!slot) return 'seat-spacer';

    const check = this.isSeatAssignedToAny(slot.code, this.activeSegmentIndex());
    if (check.assigned) {
      return check.passengerIndex === this.activePassengerIndex() ? 'seat-selected-active' : 'seat-selected-other';
    }

    if (slot.isBlocked) return 'seat-occupied seat-blocked';
    if (slot.isOccupied || !slot.isAvailable) return 'seat-occupied';
    if (slot.isFree) return 'seat-free';
    if (slot.isExtraLegroom) return 'seat-legroom';
    return 'seat-standard';
  }

  getSeatTooltip(slot: ProcessedUapiSlot): string {
    const check = this.isSeatAssignedToAny(slot.code, this.activeSegmentIndex());
    if (check.assigned) {
      return check.passengerIndex === this.activePassengerIndex()
        ? `Seat ${slot.code} - Assigned to ${check.passengerName} (Click to deselect)`
        : `Seat ${slot.code} - Already selected by ${check.passengerName} (Blocked)`;
    }
    if (slot.isBlocked) {
      return `Seat ${slot.code} - Blocked by Airline (Not Available)`;
    }
    if (slot.isOccupied || !slot.isAvailable) {
      return `Seat ${slot.code} - Occupied / Unavailable`;
    }
    if (this.hasActivePaxSelectedOnSegment()) {
      return `Seat ${slot.code} - Deselect your current seat on this sector to select another`;
    }
    return `Seat ${slot.code} - ${slot.price > 0 ? (slot.currency || '₹') + ' ' + slot.price : 'FREE'} (Available)`;
  }

  getPassengerDisplayName(idx: number): string {
    const p = this.passengers()[idx];
    if (!p) return `Passenger ${idx + 1}`;
    return `${p.title || p.Prefix || 'Mr'} ${p.firstName || p.First || 'Passenger ' + (idx + 1)} ${p.lastName || p.Last || ''}`.trim();
  }

  getSeatPriceNumber(seat: any): number {
    return parseUapiPrice(seat).price;
  }
}
