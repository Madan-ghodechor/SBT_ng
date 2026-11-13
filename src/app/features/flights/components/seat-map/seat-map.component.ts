import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SsrSeatItem, SeatMapPassengerItem } from '../../models/flight.model';

export interface ProcessedSeatRow {
  rowNo: string;
  isExitRow: boolean;
  leftSeats: SsrSeatItem[];
  rightSeats: SsrSeatItem[];
}

@Component({
  selector: 'app-seat-map',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './seat-map.component.html',
  styleUrl: './seat-map.component.scss'
})
export class SeatMapComponent {
  readonly seatMapData = input<any>(null);
  readonly passengers = input<SeatMapPassengerItem[]>([]);
  readonly flightMeta = input<{ airlineName?: string; flightNumber?: string; aircraft?: string }>({});

  // Map of passenger index -> selected seat
  readonly assignedSeats = model<Record<number, SsrSeatItem | null>>({});

  // Active passenger for whom seat is currently being selected
  readonly activePassengerIndex = signal<number>(0);

  // Seat selection changed output event
  readonly seatSelectionChanged = output<{
    passengerIndex: number;
    seat: SsrSeatItem | null;
    allSeats: Record<number, SsrSeatItem | null>;
    totalSeatPrice: number;
  }>();

  // Active sector / flight segment (for multi-leg / connecting journeys like DEL -> AMD -> BOM)
  readonly activeSegmentIndex = signal<number>(0);

  // Flight segments list extracted from SeatDynamic
  readonly segmentsList = computed<Array<{ index: number; origin: string; destination: string; flightNumber: string; craft: string }>>(() => {
    const data = this.seatMapData();
    if (!data) return [];
    const seatDynamic = data.SeatDynamic || data.onward?.FlightSSR_Response?.SeatDynamic || data.FlightSSR_Response?.SeatDynamic;
    if (!Array.isArray(seatDynamic) || seatDynamic.length <= 1) return [];

    return seatDynamic.map((seg: any, idx: number) => {
      const firstSeat = seg.SegmentSeat?.[0]?.RowSeats?.[1]?.Seats?.[0] || seg.SegmentSeat?.[0]?.RowSeats?.[0]?.Seats?.[0];
      const origin = seg.SegmentSeat?.[0]?.OriginAirport?.airport_iata_code || firstSeat?.Origin || `Sector ${idx + 1}`;
      const destination = seg.SegmentSeat?.[0]?.DestinationAirport?.airport_iata_code || firstSeat?.Destination || '';
      const flightNumber = firstSeat?.FlightNumber ? `${firstSeat.AirlineCode || ''} ${firstSeat.FlightNumber}`.trim() : '';
      const craft = firstSeat?.CraftType ? `A${firstSeat.CraftType}` : '';
      return { index: idx, origin, destination, flightNumber, craft };
    });
  });

  // Parse Seat Rows from seatMapRequest response (or from active segment in SeatDynamic)
  readonly aircraftRows = computed<ProcessedSeatRow[]>(() => {
    const data = this.seatMapData();
    if (!data) return [];

    const segIdx = this.activeSegmentIndex();
    let rawRows: any[] = [];
    const seatDynamic = data.SeatDynamic || data.onward?.FlightSSR_Response?.SeatDynamic || data.FlightSSR_Response?.SeatDynamic;

    if (Array.isArray(seatDynamic) && seatDynamic[segIdx]?.SegmentSeat?.[0]?.RowSeats) {
      rawRows = seatDynamic[segIdx].SegmentSeat[0].RowSeats;
    } else if (Array.isArray(seatDynamic) && seatDynamic[0]?.SegmentSeat?.[0]?.RowSeats) {
      rawRows = seatDynamic[0].SegmentSeat[0].RowSeats;
    } else if (data.SegmentSeat?.[0]?.RowSeats) {
      rawRows = data.SegmentSeat[0].RowSeats;
    } else if (Array.isArray(data.RowSeats)) {
      rawRows = data.RowSeats;
    } else if (Array.isArray(data)) {
      rawRows = data;
    }

    if (!Array.isArray(rawRows) || rawRows.length === 0) {
      return [];
    }

    const processed: ProcessedSeatRow[] = [];
    rawRows.forEach((rowObj: any) => {
      const seats: SsrSeatItem[] = rowObj?.Seats || [];
      if (!seats || seats.length === 0) return;
      const rowNo = String(seats[0]?.RowNo || '').trim();
      if (rowNo === '0' || seats[0]?.Code === 'NoSeat') return;

      const isExitRow = rowNo === '1' || rowNo === '12' || rowNo === '13';
      const leftSeats = seats.filter(s => s.SeatNo === 'A' || s.SeatNo === 'B' || s.SeatNo === 'C');
      const rightSeats = seats.filter(s => s.SeatNo === 'D' || s.SeatNo === 'E' || s.SeatNo === 'F');

      processed.push({
        rowNo,
        isExitRow,
        leftSeats,
        rightSeats
      });
    });

    return processed;
  });

  readonly totalSeatPrice = computed<number>(() => {
    const seats = this.assignedSeats();
    return Object.values(seats).reduce((sum, s) => sum + (s?.Price || 0), 0);
  });

  setActivePassenger(index: number): void {
    if (index >= 0 && index < this.passengers().length) {
      this.activePassengerIndex.set(index);
    }
  }

  setActiveSegment(index: number): void {
    this.activeSegmentIndex.set(index);
  }

  isSeatAssignedToAny(code: string): { assigned: boolean; passengerIndex: number; passengerName: string } {
    const seats = this.assignedSeats();
    const pax = this.passengers();
    for (const [idxStr, seat] of Object.entries(seats)) {
      if (seat && seat.Code === code) {
        const idx = Number(idxStr);
        const name = pax[idx] ? `${pax[idx].Prefix} ${pax[idx].First} ${pax[idx].Last}` : `Passenger ${idx + 1}`;
        return { assigned: true, passengerIndex: idx, passengerName: name };
      }
    }
    return { assigned: false, passengerIndex: -1, passengerName: '' };
  }

  isSeatSelectedByActive(code: string): boolean {
    const currentSeat = this.assignedSeats()[this.activePassengerIndex()];
    return currentSeat?.Code === code;
  }

  selectSeat(seat: SsrSeatItem): void {
    if (!seat.Code || seat.Code === 'NoSeat' || seat.AvailablityType === 0) {
      return;
    }

    const activeIdx = this.activePassengerIndex();
    const currentAssignments = { ...this.assignedSeats() };
    const check = this.isSeatAssignedToAny(seat.Code);

    if (check.assigned && check.passengerIndex === activeIdx) {
      // Toggle off current passenger's seat
      currentAssignments[activeIdx] = null;
    } else {
      // If previously assigned to another passenger, unassign them first
      if (check.assigned) {
        currentAssignments[check.passengerIndex] = null;
      }
      currentAssignments[activeIdx] = seat;

      // Auto-advance to next passenger without a seat
      const paxCount = this.passengers().length;
      for (let i = 0; i < paxCount; i++) {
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

  getSeatClass(seat: SsrSeatItem): string {
    if (!seat.Code || seat.Code === 'NoSeat' || seat.AvailablityType === 0) return 'seat-empty-aisle';
    const check = this.isSeatAssignedToAny(seat.Code);
    if (check.assigned) {
      return check.passengerIndex === this.activePassengerIndex() ? 'seat-selected-active' : 'seat-selected-other';
    }
    if (seat.Price === 0) return 'seat-free';
    if (seat.Price >= 1200 || seat.SeatType === 20 || seat.SeatType === 22 || seat.RowNo === '1' || seat.RowNo === '12' || seat.RowNo === '13') {
      return 'seat-legroom';
    }
    return 'seat-standard';
  }
}
