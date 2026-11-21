import { Component, input, model, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';
import { SsrSeatItem, SeatMapPassengerItem } from '../../models/flight.model';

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

/**
 * Robust price parser supporting both numeric TBO Price and UAPI TotalPrice strings (e.g. "INR669.00", "INR0", 669)
 */
export function parseSeatPrice(seat: any): { price: number; currency: string } {
  if (!seat) return { price: 0, currency: 'INR' };
  if (typeof seat.Price === 'number' && !isNaN(seat.Price)) return { price: seat.Price, currency: seat.Currency || 'INR' };
  if (typeof seat.price === 'number' && !isNaN(seat.price)) return { price: seat.price, currency: seat.currency || seat.Currency || 'INR' };

  const rawPriceStr = String(seat.TotalPrice || seat.BasePrice || seat.price || seat.Price || '0').trim();
  const match = rawPriceStr.match(/([A-Za-z]+)?\s*([0-9]+(?:\.[0-9]+)?)/);
  if (match) {
    const currency = match[1] || seat.Currency || 'INR';
    const price = parseFloat(match[2]) || 0;
    return { price, currency };
  }
  return { price: 0, currency: 'INR' };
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
  rawSeat: any;
  fullSeat: any;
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

  // Two-way binding for seat assignments: passengerIndex -> Full raw seat object
  readonly assignedSeats = model<Record<number, any | null>>({});

  // Active Passenger Index (first passenger selected by default)
  readonly activePassengerIndex = signal<number>(0);

  // Active Flight Sector / Segment for connecting flights (e.g., DEL -> BOM)
  readonly activeSegmentIndex = signal<number>(0);

  // Seat Type Filter (ALL, FREE, WINDOW, AISLE, EXTRA_LEGROOM)
  readonly activeFilter = signal<'ALL' | 'FREE' | 'WINDOW' | 'AISLE' | 'EXTRA_LEGROOM'>('ALL');

  // Output event for seat changes
  readonly seatSelectionChanged = output<{
    passengerIndex: number;
    seat: any | null;
    allSeats: Record<number, any | null>;
    totalSeatPrice: number;
  }>();

  /**
   * Normalize and extract SeatDynamic array from raw input or return empty array.
   * Strictly avoids any fake/mock layout fallback so flights without seats cleanly display "Seat Selection Not Available".
   * Seamlessly handles both TBO SeatDynamic formats and live UAPI seatsData payloads.
   */
  readonly extractedSeatDynamic = computed<any[]>(() => {
    const raw = this.seatMapData();
    if (!raw) return [];

    // 1. Direct TBO paths at various nesting levels
    if (Array.isArray(raw?.onward?.FlightSSR_Response?.SeatDynamic)) {
      return raw.onward.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.data?.onward?.FlightSSR_Response?.SeatDynamic)) {
      return raw.data.onward.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.data?.onwards?.FlightSSR_Response?.SeatDynamic)) {
      return raw.data.onwards.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.FlightSSR_Response?.SeatDynamic)) {
      return raw.FlightSSR_Response.SeatDynamic;
    }
    if (Array.isArray(raw?.SeatDynamic)) {
      return raw.SeatDynamic;
    }
    if (Array.isArray(raw?.data?.SeatDynamic)) {
      return raw.data.SeatDynamic;
    }

    // 2. Direct segment arrays
    if (Array.isArray(raw) && raw.length > 0 && raw[0]?.SegmentSeat) {
      return raw;
    }
    if (Array.isArray(raw) && raw.length > 0 && raw[0]?.RowSeats) {
      return [{ SegmentSeat: raw }];
    }
    if (raw?.SegmentSeat) {
      return [{ SegmentSeat: Array.isArray(raw.SegmentSeat) ? raw.SegmentSeat : [raw.SegmentSeat] }];
    }

    // 3. UAPI seatsData ingestion (from live POST /seatMapRequest, addUapiSeatMapResponse, UAPISeatMap, etc.)
    const seatsData =
      raw?.data?.onwards?.seatsData ||
      raw?.onwards?.seatsData ||
      raw?.data?.onward?.seatsData ||
      raw?.onward?.seatsData ||
      raw?.seatsData ||
      raw?.UAPISeatMap?.seatsData ||
      raw?.FlightSSR_Response?.UAPISeatMap?.seatsData ||
      raw?.data?.UAPISeatMap?.seatsData;

    if (seatsData) {
      const segmentMap = new Map<string, any>();
      const rowsList = Array.isArray(seatsData.Rows) ? seatsData.Rows : (seatsData.Rows ? [seatsData.Rows] : []);

      for (const item of rowsList) {
        // Case A: item is traveller with Segments array
        if (item && Array.isArray(item.Segments)) {
          for (const seg of item.Segments) {
            const segKey = String(seg?.Key || seg?.SegmentRef || 'seg-0');
            if (!segmentMap.has(segKey)) {
              segmentMap.set(segKey, {
                OriginAirport: seg.Origin,
                DestinationAirport: seg.Destination,
                FlightNumber: seg.FlightNumber,
                Carrier: seg.Carrier,
                Equipment: seg.Equipment,
                RowSeats: Array.isArray(seg.Rows) ? seg.Rows : (seg.Rows ? [seg.Rows] : [])
              });
            }
          }
        }
        // Case B: item is a Row object directly with Seats
        else if (item && (item.Seats || item.Number !== undefined || item.RowNo !== undefined)) {
          const segKey = 'seg-0';
          if (!segmentMap.has(segKey)) {
            segmentMap.set(segKey, {
              RowSeats: []
            });
          }
          segmentMap.get(segKey).RowSeats.push(item);
        }
      }

      // Check if seatsData has top-level Segments
      if (segmentMap.size === 0 && Array.isArray(seatsData.Segments)) {
        seatsData.Segments.forEach((seg: any, idx: number) => {
          segmentMap.set(String(seg?.Key || idx), {
            OriginAirport: seg.Origin,
            DestinationAirport: seg.Destination,
            FlightNumber: seg.FlightNumber,
            Carrier: seg.Carrier,
            Equipment: seg.Equipment,
            RowSeats: Array.isArray(seg.Rows) ? seg.Rows : (seg.Rows ? [seg.Rows] : [])
          });
        });
      }

      if (segmentMap.size > 0) {
        return [{ SegmentSeat: Array.from(segmentMap.values()) }];
      }
    }

    return [];
  });

  /**
   * Whether valid interactive aircraft seat rows are available
   */
  readonly hasSeats = computed<boolean>(() => {
    return this.aircraftRows().length > 0;
  });

  /**
   * Flight Segments list extracted from SegmentSeat (supports multi-sector flights)
   */
  readonly segmentsList = computed<SegmentMeta[]>(() => {
    const dynamicList = this.extractedSeatDynamic();
    if (!Array.isArray(dynamicList) || dynamicList.length === 0) return [];

    const allSegments: any[] = [];
    dynamicList.forEach((item: any) => {
      if (Array.isArray(item?.SegmentSeat)) {
        allSegments.push(...item.SegmentSeat);
      } else if (item?.SegmentSeat) {
        allSegments.push(item.SegmentSeat);
      } else {
        allSegments.push(item);
      }
    });

    return allSegments.map((segSeat: any, idx: number) => {
      const originAirport = segSeat?.OriginAirport;
      const destAirport = segSeat?.DestinationAirport;
      const firstRow = segSeat?.RowSeats?.[1]?.Seats?.[0] || segSeat?.RowSeats?.[0]?.Seats?.[0];

      const origin = originAirport?.airport_iata_code || originAirport?.code || firstRow?.Origin || this.flightMeta().origin || 'DEL';
      const destination = destAirport?.airport_iata_code || destAirport?.code || firstRow?.Destination || this.flightMeta().destination || 'BOM';
      const originAirportName = originAirport?.airport_name || originAirport?.name || 'Origin Airport';
      const destinationAirportName = destAirport?.airport_name || destAirport?.name || 'Destination Airport';
      const airlineCode = segSeat?.Carrier || firstRow?.Carrier || firstRow?.SupplierCode || firstRow?.AirlineCode || this.flightMeta().airlineName || '6E';
      const flightNumber = segSeat?.FlightNumber || firstRow?.FlightNumber ? `${airlineCode} ${segSeat?.FlightNumber || firstRow?.FlightNumber}`.trim() : (this.flightMeta().flightNumber || '6E 123');
      const craftType = segSeat?.Equipment ? `Airbus A320 (${segSeat.Equipment})` : (firstRow?.CraftType ? `Boeing 737 MAX 8 (${firstRow.CraftType})` : (this.flightMeta().aircraft || 'Airbus A320'));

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
    const allSegments: any[] = [];
    dynamicList.forEach((item: any) => {
      if (Array.isArray(item?.SegmentSeat)) {
        allSegments.push(...item.SegmentSeat);
      } else if (item?.SegmentSeat) {
        allSegments.push(item.SegmentSeat);
      } else {
        allSegments.push(item);
      }
    });

    const currentSeg = allSegments[segIdx] || allSegments[0];
    const rawRows = currentSeg?.RowSeats;

    if (!Array.isArray(rawRows) || rawRows.length === 0) return [];

    const processedRows: ProcessedSeatRow[] = [];

    rawRows.forEach((rowObj: any) => {
      const seats: any[] = rowObj?.Seats || [];
      if (!Array.isArray(seats) || seats.length === 0) return;

      const rowNo = String(
        rowObj?.Number || rowObj?.rowNo || rowObj?.RowNo ||
        seats[0]?.RowNo || seats[0]?.rowNo ||
        (seats[0]?.SeatCode ? String(seats[0].SeatCode).split('-')[0] : '') ||
        (seats[0]?.seatCode ? String(seats[0].seatCode).split('-')[0] : '') ||
        (seats[0]?.Code ? String(seats[0].Code).replace(/[A-Za-z]/g, '') : '')
      ).trim();

      // Skip Row 0 (NoSeat)
      if (!rowNo || rowNo === '0' || seats[0]?.Code === 'NoSeat') return;

      // Identify Exit Rows (Rows 13, 14 or special exit seat types 6, 12, 18 or exit characteristics)
      const isExitRow = rowNo === '13' || rowNo === '14' || seats.some(s => {
        const charVal = String(s?.Characteristic?.["$"]?.Value || s?.Characteristic?.Value || s?.Remark || '').toLowerCase();
        return s?.SeatType === 6 || s?.SeatType === 12 || s?.SeatType === 18 || charVal.includes('exit');
      });

      // Identify Business / Premium Rows with 2x2 layout (Rows 1 & 2 only have A, C, D, F)
      const hasSeatB = seats.some(s => {
        const letter = String(s.seatLetter || s.SeatNo || s.seatNo || (s.SeatCode ? s.SeatCode.split('-')[1] : '')).toUpperCase();
        return letter === 'B';
      });
      const hasSeatE = seats.some(s => {
        const letter = String(s.seatLetter || s.SeatNo || s.seatNo || (s.SeatCode ? s.SeatCode.split('-')[1] : '')).toUpperCase();
        return letter === 'E';
      });
      const isBusinessClass = !hasSeatB && !hasSeatE && seats.length <= 4;

      const mapSlot = (slotLetter: string): ProcessedSeatSlot | null => {
        const upperSlot = slotLetter.toUpperCase();
        const found = seats.find((s: any) => {
          if (!s) return false;
          if (s.seatLetter && String(s.seatLetter).toUpperCase() === upperSlot) return true;
          if (s.SeatNo && String(s.SeatNo).toUpperCase() === upperSlot) return true;
          if (s.seatNo && String(s.seatNo).toUpperCase() === upperSlot) return true;

          const rawCode = String(s.SeatCode || s.seatCode || s.Code || '').toUpperCase().trim();
          if (rawCode.endsWith(upperSlot)) return true;
          const codeParts = rawCode.split('-');
          if (codeParts.length > 1 && codeParts[1] === upperSlot) return true;

          return false;
        });

        if (!found) return null;

        const rawCode = String(found.Code || found.SeatCode || found.seatCode || `${rowNo}-${upperSlot}`).trim();

        // Availability evaluation for both UAPI and TBO
        const uapiAvail = String(found.Availability || '').trim().toLowerCase();
        const isUapiUnavailable = found.isUnavailable === true || uapiAvail === 'unavailable' || uapiAvail === 'occupied';
        const isUapiAvailable = !isUapiUnavailable && (uapiAvail === 'available' || found.Paid !== undefined);

        const tboAvail = parseTboSeatAvailability(found.AvailablityType, rawCode);

        // If explicitly NoSeat at this location
        if (tboAvail.isNoSeat || rawCode.toLowerCase() === 'noseat') return null;

        const isAvailable = isUapiAvailable || tboAvail.isOpen;
        const isReserved = !isAvailable && (tboAvail.isReserved || uapiAvail === 'reserved');
        const isBlocked = !isAvailable && (tboAvail.isBlocked || isUapiUnavailable);
        const isOccupied = isReserved || isBlocked || !isAvailable;

        // Pricing extraction
        const { price, currency } = parseSeatPrice(found);
        const isFree = isAvailable && price === 0;

        // Extra Legroom & features
        const charVal = String(found.Characteristic?.["$"]?.Value || found.Characteristic?.Value || found.Remark || '').toLowerCase();
        const isExtraLegroom = price >= 800 || isExitRow || rowNo === '1' || rowNo === '12' || charVal.includes('legroom') || charVal.includes('extra');

        // Build full seat object keeping the complete raw data intact alongside convenience keys
        const formattedPriceStr = price > 0 ? `${currency}${price.toFixed(2)}` : `${currency}0`;
        const fullSeatObject: any = {
          ...found,
          Type: found.Type || 'PreReservedSeatAssignment',
          SeatCode: found.SeatCode || found.seatCode || rawCode,
          Availability: found.Availability || (isAvailable ? 'Available' : 'Unavailable'),
          Paid: found.Paid !== undefined ? String(found.Paid) : 'true',
          OptionalServiceRef: found.OptionalServiceRef || found.Key || '',
          TotalPrice: found.TotalPrice || formattedPriceStr,
          SupplierCode: found.SupplierCode || '6E',
          PurchaseWindow: found.PurchaseWindow || 'BookingOnly',
          CreateDate: found.CreateDate || new Date().toISOString(),
          Key: found.Key || found.OptionalServiceRef || '',
          InclusiveOfTax: found.InclusiveOfTax !== undefined ? String(found.InclusiveOfTax) : 'false',
          InterlineSettlementAllowed: found.InterlineSettlementAllowed !== undefined ? String(found.InterlineSettlementAllowed) : 'false',
          Source: found.Source || 'ACH',
          Quantity: found.Quantity || '1',
          ProviderDefinedType: found.ProviderDefinedType || 'SA__X0ZD',
          BasePrice: found.BasePrice || found.TotalPrice || formattedPriceStr,
          ApproximateTotalPrice: found.ApproximateTotalPrice || found.TotalPrice || formattedPriceStr,
          Taxes: found.Taxes || `${currency}0`,
          IsRepriceRequired: found.IsRepriceRequired !== undefined ? String(found.IsRepriceRequired) : 'false',
          ServiceData: found.ServiceData || {
            $: {
              BookingTravelerRef: '',
              AirSegmentRef: currentSeg?.Key || ''
            }
          },
          ServiceInfo: found.ServiceInfo || {
            'common_v52_0:Description': 'Standard Seat'
          },
          BrandingInfo: found.BrandingInfo || {
            $: {
              Key: '13',
              ServiceSubCode: 'SSC',
              ServiceType: 'X',
              CommercialName: 'Standard Seat'
            },
            'air:Title': {
              '': 'Standard Seat',
              $: {
                Type: 'External',
                LanguageCode: 'EN'
              }
            },
            'air:AirSegmentRef': {
              $: {
                Key: currentSeg?.Key || ''
              }
            }
          },
          Characteristic: found.Characteristic || {
            $: {
              Value: slotLetter === 'A' || slotLetter === 'F' ? 'Window' : (slotLetter === 'C' || slotLetter === 'D' ? 'Aisle' : 'Middle'),
              PADISCode: slotLetter === 'A' || slotLetter === 'F' ? 'W' : (slotLetter === 'C' || slotLetter === 'D' ? 'A' : 'M')
            }
          },
          Remark: found.Remark || 'Standard Seat Assignment',
          rowNo: rowNo,
          seatLetter: upperSlot,
          seatCode: rawCode,
          price: found.TotalPrice || found.price || formattedPriceStr,
          isUnavailable: isOccupied || !isAvailable,
          // Compatibility fields for templates and TBO helpers
          Code: rawCode,
          SeatNo: upperSlot,
          RowNo: rowNo,
          Price: price,
          Currency: currency
        };

        return {
          code: rawCode,
          seatNo: upperSlot,
          rowNo: rowNo,
          price,
          currency,
          seatType: found.SeatType || 0,
          availablityType: found.AvailablityType || (isAvailable ? 1 : 4),
          availabilityName: isAvailable ? 'Open' : (isReserved ? 'Reserved' : 'Blocked'),
          isAvailable,
          isReserved,
          isBlocked,
          isOccupied,
          isFree,
          isExtraLegroom,
          isExitRow,
          rawSeat: fullSeatObject,
          fullSeat: fullSeatObject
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
    return Object.values(seats).reduce((sum, s) => {
      if (!s) return sum;
      const { price } = parseSeatPrice(s);
      return sum + price;
    }, 0);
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
    const normTarget = String(code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

    for (const [idxStr, seat] of Object.entries(seats)) {
      if (!seat) continue;
      const s = seat as any;
      const seatCode = String(s.Code || s.SeatCode || s.seatCode || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
      if (seatCode && seatCode === normTarget) {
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
    const currentSeat = this.assignedSeats()[this.activePassengerIndex()] as any;
    if (!currentSeat) return false;
    const normTarget = String(code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const seatCode = String(currentSeat.Code || currentSeat.SeatCode || currentSeat.seatCode || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    return !!seatCode && seatCode === normTarget;
  }

  selectSeat(slot: ProcessedSeatSlot | null): void {
    if (!slot || !slot.isAvailable || slot.isOccupied || slot.isReserved || slot.isBlocked) return;

    const seat = slot.fullSeat || slot.rawSeat;
    const activeIdx = this.activePassengerIndex();
    const currentAssignments = { ...this.assignedSeats() };
    const check = this.isSeatAssignedToAny(slot.code);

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
