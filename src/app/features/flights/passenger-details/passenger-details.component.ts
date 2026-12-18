import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { FlightService } from '../services/flight.service';
import { BookingService } from '../../booking/services/booking.service';
import {
  FlightOffer,
  Passenger,
  FlightSsrPayload,
  SeatMapRequestPayload,
  SeatMapPassengerItem,
  SsrSeatItem,
  GstDetails,
  MakePriceKeys
} from '../models/flight.model';
import { BookingRequest } from '../../booking/models/booking.model';
import { SeatMapComponent } from '../components/seat-map/seat-map.component';
import { UapiSeatMapComponent } from '../components/uapi-seat-map/uapi-seat-map.component';
import {
  FareSummarySidebarComponent,
  FareSeatSummaryItem,
  FareAddonSegmentGroup
} from '../../../shared/components/fare-summary-sidebar/fare-summary-sidebar.component';
import { PhoneInputComponent } from '../../../shared/components/phone-input/phone-input.component';
import { AppValidators } from '../../../shared/utils/validation.utils';
import { ClickOutsideDirective } from '../../../shared/directives/click-outside.directive';

@Component({
  selector: 'app-passenger-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    JsonPipe,
    SeatMapComponent,
    UapiSeatMapComponent,
    FareSummarySidebarComponent,
    PhoneInputComponent,
    ClickOutsideDirective
  ],
  templateUrl: './passenger-details.component.html',
  styleUrl: './passenger-details.component.scss'
})
export class PassengerDetailsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly flightService = inject(FlightService);
  protected readonly bookingService = inject(BookingService);

  // Custom DOB Calendar State
  readonly openSelectKey = signal<string | null>(null);
  readonly dobViewMode = signal<'days' | 'months' | 'years'>('days');
  readonly dobYears: number[] = Array.from({ length: 87 }, (_, i) => 2026 - i);
  readonly dobDecades = [2020, 2010, 2000, 1990, 1980, 1970, 1960, 1950];
  readonly dobMonths: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  readonly dobViewYear = signal<number>(1990);
  readonly dobViewMonth = signal<number>(0);

  readonly dobDaysCells = computed(() => {
    const year = this.dobViewYear();
    const month = this.dobViewMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const todayY = today.getFullYear();
    const todayM = today.getMonth();
    const todayD = today.getDate();
    const endOfToday = new Date(todayY, todayM, todayD, 23, 59, 59, 999);

    const cells: { dayNumber: number | null; fullDateString: string; isToday: boolean; isDisabled: boolean }[] = [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({ dayNumber: null, fullDateString: '', isToday: false, isDisabled: true });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      const isFuture = dateObj > endOfToday;
      const isToday = year === todayY && month === todayM && d === todayD;
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const fullDate = `${year}-${mm}-${dd}`;
      cells.push({ dayNumber: d, fullDateString: fullDate, isToday, isDisabled: isFuture });
    }

    return cells;
  });

  openDobCalendar(index: number, currentDate: string | undefined, event: Event): void {
    event.stopPropagation();
    const key = 'dob-' + index;
    if (this.openSelectKey() === key) {
      this.openSelectKey.set(null);
      return;
    }

    this.dobViewMode.set('days');

    if (currentDate && currentDate.includes('-')) {
      const parts = currentDate.split('-');
      if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        if (!isNaN(y) && !isNaN(m)) {
          this.dobViewYear.set(y);
          this.dobViewMonth.set(Math.max(0, Math.min(11, m)));
        }
      }
    } else {
      const ctrl = this.passengersArray.at(index);
      const paxType = ctrl?.get('type')?.value;
      const defaultYear = paxType === 'CHILD' ? 2016 : (paxType === 'INFANT' ? 2024 : 1990);
      this.dobViewYear.set(defaultYear);
      this.dobViewMonth.set(0);
    }

    this.openSelectKey.set(key);
  }

  closeSelectIfOpen(key: string): void {
    if (this.openSelectKey() === key) {
      this.openSelectKey.set(null);
    }
  }

  closeSelects(): void {
    this.openSelectKey.set(null);
  }

  setDobViewMode(mode: 'days' | 'months' | 'years', event?: Event): void {
    if (event) event.stopPropagation();
    this.dobViewMode.set(mode);
  }

  pickDobMonth(monthIdx: number, event: Event): void {
    event.stopPropagation();
    this.dobViewMonth.set(monthIdx);
    this.dobViewMode.set('days');
  }

  pickDobYear(year: number, event: Event): void {
    event.stopPropagation();
    this.dobViewYear.set(year);
    this.dobViewMode.set('days');
  }

  jumpDobDecade(decade: number, event: Event): void {
    event.stopPropagation();
    this.dobViewYear.set(decade);
  }

  clearDob(index: number, event: Event): void {
    event.stopPropagation();
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get('dateOfBirth')?.setValue('');
      ctrl.get('dateOfBirth')?.markAsDirty();
      ctrl.get('dateOfBirth')?.updateValueAndValidity();
    }
  }

  getDobAge(dateStr: string | undefined): string | null {
    if (!dateStr) return null;
    let y: number | null = null;
    let m: number | null = null;
    let d: number | null = null;

    const cleanStr = String(dateStr).trim().split('T')[0];

    if (cleanStr.includes('-')) {
      const parts = cleanStr.split('-');
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          y = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          d = parseInt(parts[2], 10);
        } else if (parts[2].length === 4) {
          d = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          y = parseInt(parts[2], 10);
        }
      }
    } else if (cleanStr.includes('/')) {
      const parts = cleanStr.split('/');
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          y = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          d = parseInt(parts[2], 10);
        } else if (parts[2].length === 4) {
          d = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          y = parseInt(parts[2], 10);
        }
      }
    }

    if (y === null || m === null || d === null || isNaN(y) || isNaN(m) || isNaN(d)) {
      const parsed = new Date(dateStr);
      if (isNaN(parsed.getTime())) return null;
      y = parsed.getFullYear();
      m = parsed.getMonth();
      d = parsed.getDate();
    }

    const today = new Date();
    let age = today.getFullYear() - y;
    const mDiff = today.getMonth() - m;
    if (mDiff < 0 || (mDiff === 0 && today.getDate() < d)) {
      age--;
    }

    if (age < 0) return null;
    if (age === 0) {
      let months = (today.getFullYear() - y) * 12 + (today.getMonth() - m);
      if (today.getDate() < d) months--;
      return months > 0 ? `${months} mos` : '0 yrs';
    }
    return `${age} yrs`;
  }

  getYearAge(year: number): string {
    const today = new Date();
    const age = today.getFullYear() - year;
    return age > 0 ? `${age} yrs` : (age === 0 ? '0 yrs' : '');
  }

  getDecadeAgeRange(decade: number): string {
    const currentY = new Date().getFullYear();
    const minAge = Math.max(0, currentY - (decade + 9));
    const maxAge = Math.max(0, currentY - decade);
    return `${minAge}-${maxAge}y`;
  }

  canDobGoNext(): boolean {
    const today = new Date();
    if (this.dobViewYear() > today.getFullYear()) return false;
    if (this.dobViewYear() === today.getFullYear() && this.dobViewMonth() >= today.getMonth()) return false;
    return true;
  }

  formatDobDisplay(val: string | undefined): string {
    if (!val) return 'DD/MM/YYYY';
    const cleanStr = String(val).trim().split('T')[0];
    if (cleanStr.includes('-')) {
      const parts = cleanStr.split('-');
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          return `${parts[2].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[0]}`;
        }
        return `${parts[0].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[2]}`;
      }
    } else if (cleanStr.includes('/')) {
      const parts = cleanStr.split('/');
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          return `${parts[2].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[0]}`;
        }
        return `${parts[0].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[2]}`;
      }
    }
    return val;
  }

  prevDobMonth(event: Event): void {
    event.stopPropagation();
    let m = this.dobViewMonth() - 1;
    let y = this.dobViewYear();
    if (m < 0) {
      m = 11;
      y -= 1;
    }
    this.dobViewMonth.set(m);
    this.dobViewYear.set(y);
  }

  nextDobMonth(event: Event): void {
    event.stopPropagation();
    if (!this.canDobGoNext()) return;
    let m = this.dobViewMonth() + 1;
    let y = this.dobViewYear();
    if (m > 11) {
      m = 0;
      y += 1;
    }
    this.dobViewMonth.set(m);
    this.dobViewYear.set(y);
  }

  selectDobDate(index: number, dateString: string): void {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get('dateOfBirth')?.setValue(dateString);
      ctrl.get('dateOfBirth')?.markAsDirty();
      ctrl.get('dateOfBirth')?.updateValueAndValidity();
    }
    this.closeSelects();
  }

  isDobSelected(index: number, dateString: string): boolean {
    const ctrl = this.passengersArray.at(index);
    return ctrl?.get('dateOfBirth')?.value === dateString;
  }

  // Flight & Keys State
  readonly flightId = signal<string>('');
  readonly selectedFlight = signal<FlightOffer | null>(null);
  readonly returnFlight = signal<FlightOffer | null>(null);
  readonly isLoadingKeys = signal<boolean>(false);
  readonly keysLoaded = signal<boolean>(false);
  readonly bookingKey = signal<string>('');
  readonly backendPassengerKeys = signal<string[]>([]);
  readonly keyGenerationStatus = signal<string | null>(null);
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);
  readonly makePriceResponse = signal<any | null>(null);

  // Stepper state: 'passengers' for entering details, 'seats' for interactive seat map
  readonly currentStep = signal<'passengers' | 'seats'>('passengers');

  // Seat Map API State (POST https://www.nirixak.com/uapi/api/flights/seatMapRequest)
  readonly showSeatMapSection = signal<boolean>(false);
  readonly isSeatMapLoading = this.flightService.isSeatMapLoading;
  readonly seatMapResponse = this.flightService.seatMapResponse;
  readonly seatMapPayload = signal<SeatMapRequestPayload | null>(null);
  readonly showPayloadJson = signal<boolean>(false);
  readonly showResponseJson = signal<boolean>(false);

  readonly selectedTier = signal<any | null>(null);

  readonly isUapi = computed<boolean>(() => {
    // 1. Highest priority: Selected tier from searchPrices!
    const tier = this.selectedTier() || this.flightService.getSelectedFareTier() || history.state?.selectedTier;
    const tierSource = String(tier?.source || tier?.source_type || tier?._source || '').toUpperCase();
    if (tierSource.includes('TBO')) {
      return false;
    }
    if (tierSource.includes('UAPI')) {
      return true;
    }

    // 2. Direct check: If source explicitly contains TBO in payload or flight, it is strictly TBO, NEVER UAPI
    const rawSource = this.ssrPayload()?.onwardKeys?.source_type
      || this.selectedFlight()?.source_type
      || (this.selectedFlight() as any)?.source
      || (this.selectedFlight() as any)?.supplier
      || '';
    const upperSource = String(rawSource).toUpperCase();
    if (upperSource.includes('TBO')) {
      return false;
    }

    // 3. Check for definitive TBO markers in responses (FlightSSR_Response, FareQuote_Response, SeatDynamic)
    const sm = this.seatMapResponse();
    const mp = this.makePriceResponse() || this.flightService.getMakePriceRequestResponse();
    const historyPriceResp = history.state?.priceRequestResponse;

    const hasTboMarkers = Boolean(
      sm?.FlightSSR_Response ||
      sm?.FareQuote_Response ||
      sm?.SeatDynamic ||
      sm?.onward?.FlightSSR_Response ||
      sm?.onward?.FareQuote_Response ||
      sm?.data?.FlightSSR_Response ||
      sm?.data?.FareQuote_Response ||
      mp?.FlightSSR_Response ||
      mp?.FareQuote_Response ||
      mp?.Response?.ResponseStatus ||
      mp?.onward?.FlightSSR_Response ||
      mp?.onward?.FareQuote_Response ||
      mp?.data?.FlightSSR_Response ||
      mp?.data?.FareQuote_Response ||
      historyPriceResp?.FlightSSR_Response ||
      historyPriceResp?.FareQuote_Response ||
      historyPriceResp?.Response?.ResponseStatus ||
      historyPriceResp?.onward?.FlightSSR_Response ||
      historyPriceResp?.onward?.FareQuote_Response
    );
    if (hasTboMarkers) {
      return false;
    }

    // 4. Check for definitive UAPI markers
    const hasUapiMarkers = Boolean(
      mp?.AirPriceResult ||
      mp?.OptionalServices ||
      mp?.priceRequestResponse?.AirPriceResult ||
      mp?.priceRequestResponse?.OptionalServices ||
      historyPriceResp?.AirPriceResult ||
      historyPriceResp?.OptionalServices ||
      historyPriceResp?.priceRequestResponse?.AirPriceResult ||
      sm?.data?.onwards?.seatsData ||
      sm?.onwards?.seatsData ||
      sm?.data?.onward?.seatsData ||
      sm?.onward?.seatsData ||
      sm?.seatsData ||
      sm?.UAPISeatMap ||
      sm?.data?.UAPISeatMap
    );
    if (hasUapiMarkers) {
      return true;
    }

    // 5. Check trace_option / key format
    const keyStr = String(this.ssrPayload()?.onwardKeys?.key || (this.selectedFlight() as any)?.trace_option || '').toUpperCase();
    if (keyStr.includes('[TBO]')) {
      return false;
    }
    if (keyStr.includes('[UAPI]')) {
      return true;
    }

    return upperSource.includes('UAPI') ||
      upperSource.includes('ACH') ||
      upperSource.includes('1G');
  });

  readonly isOnwardUapi = computed<boolean>(() => this.isUapi());

  readonly isReturnUapi = computed<boolean>(() => {
    const rf = this.returnFlight();
    const returnKeys = this.ssrPayload()?.returnKeys;
    const rawSource = String(
      rf?.source_type ||
      (rf as any)?.source ||
      (rf as any)?.supplier ||
      (rf as any)?.ProviderCode ||
      (rf as any)?.providerCode ||
      returnKeys?.source_type ||
      (returnKeys as any)?.source ||
      ''
    ).toUpperCase();
    if (rawSource.includes('TBO')) return false;
    if (rawSource.includes('UAPI') || rawSource.includes('ACH') || rawSource.includes('1G')) return true;

    const sm = this.seatMapResponse();
    const mp = this.makePriceResponse() || this.flightService.getMakePriceRequestResponse();
    if (
      sm?.return?.FlightSSR_Response ||
      sm?.returns?.FlightSSR_Response ||
      sm?.data?.return?.FlightSSR_Response ||
      sm?.data?.returns?.FlightSSR_Response ||
      mp?.return?.FlightSSR_Response ||
      mp?.returns?.FlightSSR_Response ||
      mp?.data?.return?.FlightSSR_Response ||
      mp?.data?.returns?.FlightSSR_Response
    ) {
      return false;
    }
    if (
      sm?.data?.returns?.seatsData ||
      sm?.returns?.seatsData ||
      sm?.data?.return?.seatsData ||
      sm?.return?.seatsData ||
      mp?.return?.AirPriceResult ||
      mp?.return?.OptionalServices
    ) {
      return true;
    }

    const retKey = String(returnKeys?.key || (rf as any)?.trace_option || '').toUpperCase();
    if (retKey.includes('[TBO]')) return false;
    if (retKey.includes('[UAPI]')) return true;

    return this.isUapi();
  });

  readonly onwardSeatMapData = computed<any>(() => {
    const sm = this.seatMapResponse();
    const mp = this.makePriceResponse() || this.flightService.getMakePriceRequestResponse();

    if (this.isOnwardUapi()) {
      const seatsData = sm?.data?.onwards?.seatsData
        || sm?.onwards?.seatsData
        || sm?.data?.onward?.seatsData
        || sm?.onward?.seatsData
        || sm?.seatsData
        || sm?.UAPISeatMap?.seatsData
        || sm?.FlightSSR_Response?.UAPISeatMap?.seatsData
        || sm?.data?.UAPISeatMap?.seatsData
        || (sm?.Rows ? sm : null);
      return seatsData ? { seatsData } : sm;
    }

    const seatDynamic = sm?.onward?.FlightSSR_Response?.SeatDynamic
      || sm?.data?.onward?.FlightSSR_Response?.SeatDynamic
      || sm?.FlightSSR_Response?.SeatDynamic
      || sm?.SeatDynamic
      || sm?.data?.SeatDynamic
      || mp?.onward?.FlightSSR_Response?.SeatDynamic
      || mp?.data?.onward?.FlightSSR_Response?.SeatDynamic
      || mp?.FlightSSR_Response?.SeatDynamic
      || mp?.data?.FlightSSR_Response?.SeatDynamic;

    return Array.isArray(seatDynamic) ? { FlightSSR_Response: { SeatDynamic: seatDynamic } } : sm;
  });

  readonly returnSeatMapData = computed<any>(() => {
    if (!this.returnFlight()) return null;
    const sm = this.seatMapResponse();
    const mp = this.makePriceResponse() || this.flightService.getMakePriceRequestResponse();

    if (this.isReturnUapi()) {
      const seatsData = sm?.data?.returns?.seatsData
        || sm?.returns?.seatsData
        || sm?.data?.return?.seatsData
        || sm?.return?.seatsData
        || sm?.returnSeatsData
        || sm?.data?.returnSeatsData
        || sm?.return?.UAPISeatMap?.seatsData
        || sm?.returns?.UAPISeatMap?.seatsData
        || null;
      return seatsData ? { seatsData } : null;
    }

    const seatDynamic = sm?.return?.FlightSSR_Response?.SeatDynamic
      || sm?.returns?.FlightSSR_Response?.SeatDynamic
      || sm?.data?.return?.FlightSSR_Response?.SeatDynamic
      || sm?.data?.returns?.FlightSSR_Response?.SeatDynamic
      || mp?.return?.FlightSSR_Response?.SeatDynamic
      || mp?.returns?.FlightSSR_Response?.SeatDynamic
      || mp?.data?.return?.FlightSSR_Response?.SeatDynamic
      || mp?.data?.returns?.FlightSSR_Response?.SeatDynamic
      || null;

    return Array.isArray(seatDynamic) ? { FlightSSR_Response: { SeatDynamic: seatDynamic } } : null;
  });

  private checkSeatsAvailableForData(isUapiLeg: boolean, data: any): boolean {
    if (!data) return false;
    if (isUapiLeg) {
      const seatsData = data?.seatsData || (data?.Rows ? data : null);
      if (!seatsData) return false;
      const rawRows = Array.isArray(seatsData.Rows) ? seatsData.Rows : (seatsData.Rows ? [seatsData.Rows] : []);
      if (rawRows.length === 0) return false;
      const firstTravellerWithSegs = rawRows.find((r: any) => Array.isArray(r?.Segments) && r.Segments.length > 0);
      const segs: any[] = firstTravellerWithSegs?.Segments || (Array.isArray(seatsData.Segments) ? seatsData.Segments : []);
      if (segs.length > 0) {
        return segs.some((seg: any) => {
          const rows = Array.isArray(seg?.Rows) ? seg.Rows : (Array.isArray(seg?.rows) ? seg.rows : []);
          return rows.some((r: any) => {
            const seats = r?.Seats || r?.seats || r?.Columns || r?.columns;
            return Array.isArray(seats) && seats.length > 0;
          });
        });
      }
      return rawRows.some((r: any) => {
        const seats = r?.Seats || r?.seats || r?.Columns || r?.columns;
        return Array.isArray(seats) && seats.length > 0;
      });
    }

    const dynamicList = data?.SeatDynamic || data?.FlightSSR_Response?.SeatDynamic;
    if (!Array.isArray(dynamicList) || dynamicList.length === 0) return false;
    return dynamicList.some((item: any) => {
      const segSeats = Array.isArray(item?.SegmentSeat)
        ? item.SegmentSeat
        : (item?.SegmentSeat ? [item.SegmentSeat] : (item?.RowSeats ? [item] : []));
      return segSeats.some((seg: any) => {
        const rows = Array.isArray(seg?.RowSeats) ? seg.RowSeats : [];
        return rows.some((r: any) => {
          const seats = r?.Seats;
          return Array.isArray(seats) && seats.some((s: any) => s?.Code && s?.Code !== 'NoSeat');
        });
      });
    });
  }

  readonly hasOnwardSeatsAvailable = computed<boolean>(() => {
    if (this.isSeatMapLoading()) return true;
    return this.checkSeatsAvailableForData(this.isOnwardUapi(), this.onwardSeatMapData());
  });

  readonly hasReturnSeatsAvailable = computed<boolean>(() => {
    if (!this.returnFlight()) return false;
    if (this.isSeatMapLoading()) return true;
    return this.checkSeatsAvailableForData(this.isReturnUapi(), this.returnSeatMapData());
  });

  readonly hasActiveSectorSeatsAvailable = computed<boolean>(() => {
    return this.activeSeatSector() === 'return' && this.returnFlight()
      ? this.hasReturnSeatsAvailable()
      : this.hasOnwardSeatsAvailable();
  });

  /**
   * Evaluates whether real, bookable aircraft seats are actually available.
   * If false, UI immediately renders "Seat Selection is Not Available" without loading or mock seats.
   */
  readonly hasSeatsAvailable = computed<boolean>(() => {
    if (this.isSeatMapLoading()) return true;
    return this.hasOnwardSeatsAvailable() || this.hasReturnSeatsAvailable();
  });

  // Seat Assignments map (passengerIndex or `${segIdx}_${paxIdx}` -> Full raw seat object)
  readonly activeSeatSector = signal<'onward' | 'return'>('onward');
  readonly assignedSeats = signal<Record<string | number, any | null>>({});
  readonly totalSeatCharges = signal<number>(0);
  readonly assignedReturnSeats = signal<Record<string | number, any | null>>({});
  readonly totalReturnSeatCharges = signal<number>(0);
  readonly totalCombinedSeatCharges = computed(() => this.totalSeatCharges() + this.totalReturnSeatCharges());

  // Primary Contact Info & GST Details
  readonly primaryCountryCode = signal<string>('91');
  readonly primaryContactPhone = signal<string>('9309804106');
  readonly gstDetails = signal<GstDetails | null>(null);

  // Previous Addons & Base Fare
  readonly baseFare = signal<number>(3782);
  readonly taxes = signal<number>(1841);
  readonly otherAddons = signal<number>(0);

  readonly grandTotal = computed(() => {
    return this.baseFare() + this.taxes() + this.otherAddons() + this.totalCombinedSeatCharges();
  });

  readonly passengerForm: FormGroup = this.fb.group({
    contactEmail: ['', [Validators.required, Validators.pattern(AppValidators.EMAIL_REGEX)]],
    passengers: this.fb.array([
      this.createPassengerGroup('ADULT')
    ])
  });

  isPhoneValid(phone: string): boolean {
    return AppValidators.PHONE_REGEX.test((phone || '').trim());
  }

  get passengersArray(): FormArray {
    return this.passengerForm.get('passengers') as FormArray;
  }

  readonly isPassengerFormValid = computed<boolean>(() => {
    const emailCtrl = this.passengerForm.get('contactEmail');
    const emailVal = emailCtrl?.value ? String(emailCtrl.value).trim() : '';
    const phoneVal = this.primaryContactPhone() ? String(this.primaryContactPhone()).trim() : '';

    if (!emailVal || emailCtrl?.invalid || !phoneVal || !this.isPhoneValid(phoneVal)) {
      return false;
    }

    const paxes = this.passengersArray;
    if (!paxes || paxes.length === 0) {
      return false;
    }
    for (let i = 0; i < paxes.length; i++) {
      const p = paxes.at(i);
      if (!p || p.invalid) {
        return false;
      }
      const title = p.get('title')?.value ? String(p.get('title')?.value).trim() : '';
      const fn = p.get('firstName')?.value ? String(p.get('firstName')?.value).trim() : '';
      const ln = p.get('lastName')?.value ? String(p.get('lastName')?.value).trim() : '';
      const gender = p.get('gender')?.value ? String(p.get('gender')?.value).trim() : '';
      const dob = p.get('dateOfBirth')?.value ? String(p.get('dateOfBirth')?.value).trim() : '';

      if (!title || !fn || !ln || !gender || !dob) {
        return false;
      }
    }

    return true;
  });

  // Passenger list formatted for the Seat Map Component
  readonly passengersForSeatMap = computed<SeatMapPassengerItem[]>(() => {
    return this.passengersArray.controls.map((group, idx) => {
      const val = group.value;
      const dob = val.dateOfBirth
        ? (val.dateOfBirth.includes('T') ? val.dateOfBirth : `${val.dateOfBirth}T00:00:00`)
        : '1990-01-01T00:00:00';
      const phone = `${val.countryCode || this.primaryCountryCode()}${val.contactNo || this.primaryContactPhone()}`.replace(/\D/g, '');
      return {
        Code: 'ADT',
        Key: val.passengerKey || this.backendPassengerKeys()[idx] || '',
        Prefix: val.title || 'Mr',
        First: val.firstName || `Traveller ${idx + 1}`,
        Last: val.lastName || '',
        Gender: val.gender || 'Male',
        DateOfBirth: dob,
        ContactNo: phone,
        Email: val.email || this.passengerForm.get('contactEmail')?.value || '',
        PassportExpiry: val.passportExpiry || '',
        PassportNo: val.passportNumber || '',
        selectedSeat: this.assignedSeats()[idx] || this.assignedSeats()[`0_${idx}`] || null
      };
    });
  });

  readonly flightMeta = computed(() => {
    const f = this.selectedFlight();
    const seg = f?.segments?.[0];
    const lastSeg = f?.segments?.[f.segments.length - 1];
    return {
      airlineName: seg?.airlineName || 'IndiGo',
      flightNumber: seg?.flightNumber || '6E 955',
      aircraft: seg?.aircraft || 'Airbus A320',
      origin: seg?.departureAirport?.code || 'PNQ',
      destination: lastSeg?.arrivalAirport?.code || 'DEL',
      segments: f?.segments || []
    };
  });

  readonly returnFlightMeta = computed(() => {
    const rf = this.returnFlight();
    const seg = rf?.segments?.[0];
    const lastSeg = rf?.segments?.[rf.segments.length - 1];
    return {
      airlineName: seg?.airlineName || 'IndiGo',
      flightNumber: seg?.flightNumber || '6E 956',
      aircraft: seg?.aircraft || 'Airbus A320',
      origin: seg?.departureAirport?.code || 'DEL',
      destination: lastSeg?.arrivalAirport?.code || 'PNQ',
      segments: rf?.segments || []
    };
  });

  readonly addonSegmentsList = computed<FareAddonSegmentGroup[]>(() => {
    const segMap = new Map<string, FareAddonSegmentGroup>();
    const flightSegs = this.selectedFlight()?.segments || [];
    const defaultSector = flightSegs.length > 0
      ? `${flightSegs[0].departureAirport?.code || 'ORIG'} → ${flightSegs[flightSegs.length - 1].arrivalAirport?.code || 'DEST'}`
      : 'Flight Sector';
    const retSegs = this.returnFlight()?.segments || [];
    const defaultReturnSector = retSegs.length > 0
      ? `${retSegs[0].departureAirport?.code || 'ORIG'} → ${retSegs[retSegs.length - 1].arrivalAirport?.code || 'DEST'}`
      : 'Return Sector';

    const pushItem = (
      sector: string,
      category: 'Baggage' | 'Meal' | 'Seat' | 'Service',
      label: string,
      price: number
    ) => {
      if (!segMap.has(sector)) {
        segMap.set(sector, { sector, items: [], subtotal: 0 });
      }
      const group = segMap.get(sector)!;
      group.items.push({ category, label, price });
      group.subtotal += price;
    };

    const resolveSector = (item: any, fallback?: string): string => {
      if (item?.Origin && item?.Destination) {
        return `${item.Origin} → ${item.Destination}`;
      }
      return fallback || defaultSector;
    };

    const hasReturnFlight = Boolean(this.returnFlight());
    const legPrefix = (leg: 'Onward' | 'Return', sector: string): string =>
      hasReturnFlight ? `${leg} · ${sector}` : sector;

    const ssr: any = this.flightService.getSsrSelections();
    const paxList = this.passengersForSeatMap();
    const paxLabel = (idx: number) => {
      const p = paxList[idx];
      const fullName = [p?.Prefix, p?.First, p?.Last].filter(Boolean).join(' ').trim();
      return fullName || `Passenger ${idx + 1}`;
    };

    const isUapiMealItem = (m: any): boolean =>
      Boolean(m?.Key || m?.DisplayText || m?.ProviderDefinedType);
    const resolveMealPaxIdx = (key: string, m: any): number => {
      if (!key.includes('_')) return Number(key) || 0;
      const parts = key.split('_');
      return Number(isUapiMealItem(m) ? parts[0] : parts[1]) || 0;
    };
    const resolveMealSegIdx = (key: string, m: any): number => {
      if (!key.includes('_')) return 0;
      const parts = key.split('_');
      return Number(isUapiMealItem(m) ? parts[1] : parts[0]) || 0;
    };
    const resolveSegmentSector = (segs: any[], segIdx: number, item: any, fallback?: string): string => {
      if (item?.Origin && item?.Destination) {
        return `${item.Origin} → ${item.Destination}`;
      }
      const seg = segs?.[segIdx];
      if (seg?.departureAirport?.code && seg?.arrivalAirport?.code) {
        return `${seg.departureAirport.code} → ${seg.arrivalAirport.code}`;
      }
      return fallback || defaultSector;
    };

    if (ssr?.baggages) {
      Object.entries(ssr.baggages).forEach(([idx, b]: [string, any]) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(legPrefix('Onward', resolveSector(b)), 'Baggage', `${paxLabel(Number(idx))} · ${desc}`, Number(b.Price || 0));
      });
    } else if (ssr?.baggage && !String(ssr.baggage.Code || '').toUpperCase().includes('NOBAG')) {
      const b = ssr.baggage;
      const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
      pushItem(legPrefix('Onward', resolveSector(b)), 'Baggage', `${paxLabel(0)} · ${desc}`, Number(b.Price || 0));
    }

    if (ssr?.returnBaggages) {
      Object.entries(ssr.returnBaggages).forEach(([idx, b]: [string, any]) => {
        if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
        const desc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
        pushItem(legPrefix('Return', resolveSector(b, defaultReturnSector)), 'Baggage', `${paxLabel(Number(idx))} · ${desc}`, Number(b.Price || 0));
      });
    }

    if (ssr?.meals) {
      Object.entries(ssr.meals).forEach(([key, m]: [string, any]) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        const paxIdx = resolveMealPaxIdx(key, m);
        const segIdx = resolveMealSegIdx(key, m);
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
        pushItem(legPrefix('Onward', resolveSegmentSector(flightSegs, segIdx, m)), 'Meal', `${paxLabel(paxIdx)} · ${desc}`, Number(m.Price || 0));
      });
    } else if (ssr?.meal && !String(ssr.meal.Code || '').toUpperCase().includes('NOMEAL')) {
      const m = ssr.meal;
      const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
      pushItem(legPrefix('Onward', resolveSector(m)), 'Meal', `${paxLabel(0)} · ${desc}`, Number(m.Price || 0));
    }

    if (ssr?.returnMeals) {
      Object.entries(ssr.returnMeals).forEach(([key, m]: [string, any]) => {
        if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
        const paxIdx = resolveMealPaxIdx(key, m);
        const segIdx = resolveMealSegIdx(key, m);
        const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
        pushItem(legPrefix('Return', resolveSegmentSector(retSegs, segIdx, m, defaultReturnSector)), 'Meal', `${paxLabel(paxIdx)} · ${desc}`, Number(m.Price || 0));
      });
    }

    if (Array.isArray(ssr?.specialServices)) {
      ssr.specialServices.forEach((srv: any) => {
        pushItem(legPrefix('Onward', resolveSector(srv)), 'Service', srv.Text || srv.Code || 'Special Service', Number(srv.Price || 0));
      });
    }

    const extractSeatPrice = (seat: any): number => {
      if (!seat) return 0;
      if (typeof seat.Price === 'number' && !isNaN(seat.Price) && seat.Price > 0) return seat.Price;
      if (typeof seat.price === 'number' && !isNaN(seat.price) && seat.price > 0) return seat.price;
      const raw = String(
        seat.TotalPrice || seat.ApproximateTotalPrice || seat.BasePrice || seat.Amount || seat.price || seat.Price || '0'
      ).replace(/,/g, '').trim();
      const m = raw.match(/([0-9]+(?:\.[0-9]+)?)/);
      return m ? (parseFloat(m[1]) || 0) : 0;
    };

    // Seats grouped by segment (Onward + Return)
    paxList.forEach((p, idx) => {
      this.getPassengerSeatsSummary(idx).forEach(item => {
        if (item.seat) {
          const seatCode = item.seat.SeatCode || item.seat.seatCode || item.seat.Code || '';
          const seatPrice = extractSeatPrice(item.seat);
          const sector = item.seat.Origin && item.seat.Destination
            ? `${item.seat.Origin} → ${item.seat.Destination}`
            : (item.sector === 'Flight Sector' ? defaultSector : item.sector);
          pushItem(legPrefix('Onward', sector), 'Seat', `${paxLabel(idx)} · Seat ${seatCode}`, seatPrice);
        }
      });

      if (this.returnFlight()) {
        this.getPassengerReturnSeatsSummary(idx).forEach(item => {
          if (item.seat) {
            const seatCode = item.seat.SeatCode || item.seat.seatCode || item.seat.Code || '';
            const seatPrice = extractSeatPrice(item.seat);
            const sector = item.seat.Origin && item.seat.Destination
              ? `${item.seat.Origin} → ${item.seat.Destination}`
              : item.sector;
            pushItem(legPrefix('Return', sector), 'Seat', `${paxLabel(idx)} · Seat ${seatCode}`, seatPrice);
          }
        });
      }
    });

    return Array.from(segMap.values());
  });

  readonly assignedSeatsSummaryList = computed<FareSeatSummaryItem[]>(() => {
    const items: FareSeatSummaryItem[] = [];
    this.passengersForSeatMap().forEach((p, idx) => {
      this.getPassengerSeatsSummary(idx).forEach(item => {
        if (item.seat) {
          items.push({
            label: `${p.First || 'Pax ' + (idx + 1)} (${item.sector})`,
            seatCode: item.seat.SeatCode || item.seat.seatCode || item.seat.Code,
            price: item.seat.Price || 0
          });
        }
      });
      if (this.returnFlight()) {
        this.getPassengerReturnSeatsSummary(idx).forEach(item => {
          if (item.seat) {
            items.push({
              label: `${p.First || 'Pax ' + (idx + 1)} (${item.sector})`,
              seatCode: item.seat.SeatCode || item.seat.seatCode || item.seat.Code,
              price: item.seat.Price || 0
            });
          }
        });
      }
    });
    return items;
  });

  getPassengerReturnSeatsSummary(paxIdx: number): { segIdx: number; sector: string; seat: any | null }[] {
    const rf = this.returnFlight();
    const segments = rf?.segments || [];
    const seats = this.assignedReturnSeats();

    if (segments.length <= 1) {
      const s = seats[`0_${paxIdx}`] || seats[paxIdx] || null;
      const sector = segments[0]
        ? `${segments[0].departureAirport?.code || 'ORIG'} → ${segments[0].arrivalAirport?.code || 'DEST'}`
        : 'Return Sector';
      return [{ segIdx: 0, sector, seat: s }];
    }

    return segments.map((seg, sIdx) => {
      const s = seats[`${sIdx}_${paxIdx}`] || (sIdx === 0 ? seats[paxIdx] : null) || null;
      return {
        segIdx: sIdx,
        sector: `${seg.departureAirport?.code || 'ORIG'} → ${seg.arrivalAirport?.code || 'DEST'}`,
        seat: s
      };
    });
  }

  getPassengerSeatsSummary(paxIdx: number): { segIdx: number; sector: string; seat: any | null }[] {
    const flight = this.selectedFlight();
    const segments = flight?.segments || [];
    const seats = this.assignedSeats();

    if (segments.length <= 1) {
      const s = seats[`0_${paxIdx}`] || seats[paxIdx] || null;
      return [{ segIdx: 0, sector: 'Flight Sector', seat: s }];
    }

    return segments.map((seg, sIdx) => {
      const s = seats[`${sIdx}_${paxIdx}`] || (sIdx === 0 ? seats[paxIdx] : null) || null;
      return {
        segIdx: sIdx,
        sector: `${seg.departureAirport?.code || 'ORIG'} → ${seg.arrivalAirport?.code || 'DEST'}`,
        seat: s
      };
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.flightId.set(id);

    // Retrieve state from navigation (or persisted seat-map return state when coming back from Payments)
    const navState = history.state || {};
    const qStep = this.route.snapshot.queryParamMap.get('step');
    const wantsSeatStep = qStep === 'seats' || navState.openSeatMap === true;
    let storedReturnState: any = null;
    if (typeof sessionStorage !== 'undefined') {
      try {
        const rawReturn = sessionStorage.getItem('SEAT_MAP_RETURN_STATE');
        if (rawReturn) {
          storedReturnState = JSON.parse(rawReturn);
        }
      } catch (e) {
        // ignore storage errors
      }
    }

    if (navState.flight) {
      this.selectedFlight.set(navState.flight);
    } else {
      const currentFlight = this.flightService.selectedFlight()
        || this.flightService.searchResults().find(f => f.id === id)
        || null;
      if (currentFlight) {
        this.selectedFlight.set(currentFlight);
      }
    }

    const resolvedReturnFlight =
      navState.returnFlight ||
      (wantsSeatStep ? (storedReturnState?.returnFlight || this.flightService.getSelectedReturnFlight()) : null) ||
      null;
    if (resolvedReturnFlight) {
      this.returnFlight.set(resolvedReturnFlight);
    } else {
      this.returnFlight.set(null);
    }

    // Hydrate selected price tier from searchPrices
    const navTier = (navState.selectedTier as any) || this.flightService.getSelectedFareTier() || null;
    if (navTier) {
      this.selectedTier.set(navTier);
      this.flightService.setSelectedFareTier(navTier);
    }

    if (navState.pricing) {
      this.baseFare.set(navState.pricing.baseFare || 3782);
      this.taxes.set(navState.pricing.taxes || 1841);
      this.otherAddons.set(navState.pricing.addonsTotal || 0);
    } else if (wantsSeatStep && storedReturnState?.pricing) {
      this.baseFare.set(storedReturnState.pricing.baseFare || 3782);
      this.taxes.set(storedReturnState.pricing.taxes || 1841);
      this.otherAddons.set(storedReturnState.pricing.addonsTotal || 0);
    } else if (this.selectedFlight()?.price) {
      this.baseFare.set(this.selectedFlight()!.price.basePrice || 3782);
      this.taxes.set(this.selectedFlight()!.price.taxes || 1841);
    }

    // Retrieve Seat, Meal & Baggage (SSR) payload
    const navSsrPayload = (navState.ssrPayload as FlightSsrPayload) || null;
    if (navSsrPayload) {
      this.ssrPayload.set(navSsrPayload);
      this.flightService.setSsrPayload(navSsrPayload);
    } else {
      const stored = this.flightService.getSsrPayload();
      if (stored) {
        this.ssrPayload.set(stored);
      }
    }

    if (navState.seatMapData && !this.flightService.seatMapResponse()) {
      this.flightService.seatMapResponse.set(navState.seatMapData);
    }

    if (navState.selections) {
      this.flightService.setSsrSelections(navState.selections);
    }

    // Hydrate contact info if carried from flight-details or returning from payments
    const carriedEmail = navState.contactEmail || (wantsSeatStep ? storedReturnState?.contactEmail : '');
    const carriedPhone = navState.contactPhone || (wantsSeatStep ? storedReturnState?.contactPhone : '');
    const carriedCountryCode = navState.contactCountryCode || (wantsSeatStep ? storedReturnState?.contactCountryCode : '');

    if (carriedEmail) {
      this.passengerForm.patchValue({ contactEmail: carriedEmail });
    }
    if (carriedPhone) {
      this.primaryContactPhone.set(carriedPhone);
    }
    if (carriedCountryCode) {
      this.primaryCountryCode.set(carriedCountryCode);
    }

    if (storedReturnState?.assignedSeats) {
      this.assignedSeats.set(storedReturnState.assignedSeats);
      this.totalSeatCharges.set(storedReturnState.totalSeatCharges || 0);
    }
    if (storedReturnState?.assignedReturnSeats) {
      this.assignedReturnSeats.set(storedReturnState.assignedReturnSeats);
      this.totalReturnSeatCharges.set(storedReturnState.totalReturnSeatCharges || 0);
    }

    const carriedGst = navState.gstDetails || this.flightService.getGstDetails();
    if (carriedGst) {
      this.gstDetails.set(carriedGst);
    }

    // Retrieve makePriceRequest response and official keys
    const priceResp = navState.priceRequestResponse || this.flightService.getMakePriceRequestResponse() || this.flightService.makePriceRequestResponse();
    if (priceResp) {
      this.makePriceResponse.set(priceResp);
    }

    const isUapi = this.isUapi();
    const tboSsr = priceResp?.onward?.FlightSSR_Response || priceResp?.FlightSSR_Response || priceResp?.data?.FlightSSR_Response;
    if (!isUapi) {
      if (tboSsr?.SeatDynamic && Array.isArray(tboSsr.SeatDynamic) && tboSsr.SeatDynamic.length > 0) {
        this.flightService.seatMapResponse.set(tboSsr);
      } else {
        this.flightService.seatMapResponse.set(null);
      }
      this.flightService.isSeatMapLoading.set(false);
    } else {
      if (navState.seatMapData) {
        this.flightService.seatMapResponse.set(navState.seatMapData);
      } else {
        this.flightService.seatMapResponse.set(null);
      }
    }

    const officialKeys = this.flightService.getMakePriceKeys()
      || this.flightService.extractMakePriceKeys(priceResp)
      || this.flightService.extractMakePriceKeys(navState.priceRequestResponse);

    if (officialKeys?.traceId) {
      this.flightService.setMakePriceKeys(officialKeys);
    }

    const makePriceTraceId = officialKeys?.traceId
      || (isUapi ? '' : (navState.generatedKeys?.traceId || this.ssrPayload()?.onwardKeys?.traceId || ''));

    const makePriceKey = officialKeys ? officialKeys.key : (navState.generatedKeys?.onwardKey !== undefined
      ? navState.generatedKeys.onwardKey
      : (this.ssrPayload()?.onwardKeys?.key || ''));

    const isLcc = officialKeys ? officialKeys.isLCC : (navState.generatedKeys?.isLCC !== undefined
      ? navState.generatedKeys.isLCC
      : (this.ssrPayload()?.onwardKeys?.isLCC ?? true));

    // Extract makePriceRequest passenger keys directly from makePriceRequest response
    const makePricePaxKeys = officialKeys?.passengerKeys || this.getMakePricePassengerKeys();

    if (makePriceTraceId) {
      const currentSsr = this.ssrPayload();
      if (currentSsr && currentSsr.onwardKeys) {
        this.ssrPayload.set({
          ...currentSsr,
          onwardKeys: {
            ...currentSsr.onwardKeys,
            traceId: makePriceTraceId,
            key: makePriceKey,
            isLCC: isLcc,
            source_type: isUapi ? 'Uapi' : 'Tbo'
          }
        });
      }
    }

    if (makePriceKey || navState.generatedKeys?.bookingKey) {
      this.bookingKey.set(makePriceKey || navState.generatedKeys?.bookingKey);
    }

    const carriedPassengers =
      (Array.isArray(navState.passengers) && navState.passengers.length > 0 ? navState.passengers : null) ||
      (wantsSeatStep && Array.isArray(storedReturnState?.passengers) && storedReturnState.passengers.length > 0
        ? storedReturnState.passengers
        : null);
    const carriedPassengerDetails = navState.passengerDetails || navState.generatedKeys?.passengerDetails || this.flightService.getPassengerDetails();

    if (Array.isArray(carriedPassengers) && carriedPassengers.length > 0) {
      this.passengersArray.clear();
      const carriedKeys: string[] = [];

      carriedPassengers.forEach((p: any, idx: number) => {
        const key = makePricePaxKeys[idx]
          || p.passengerKey
          || carriedPassengerDetails?.[idx]?.Key
          || '';
        if (key) {
          carriedKeys.push(key);
        }
        const grp = this.fb.group({
          passengerKey: [key],
          title: [p.title || '', Validators.required],
          firstName: [p.firstName || '', [Validators.required, Validators.minLength(2)]],
          lastName: [p.lastName || '', [Validators.required, Validators.minLength(2)]],
          gender: [p.gender || '', Validators.required],
          dateOfBirth: [p.dateOfBirth || '1990-01-01', Validators.required],
          email: [p.email || navState.contactEmail || '', [Validators.email]],
          countryCode: [p.countryCode || navState.contactCountryCode || '91'],
          contactNo: [p.contactNo || navState.contactPhone || ''],
          passportNumber: [p.passportNumber || ''],
          passportExpiry: [p.passportExpiry || ''],
          type: [p.type || 'ADULT', Validators.required]
        });
        this.passengersArray.push(grp);
      });

      if (carriedKeys.length > 0) {
        this.backendPassengerKeys.set(carriedKeys);
        this.keysLoaded.set(true);
      }

      // Check if all passengers have valid names and primary contact info is complete
      const allFilled = this.passengersArray.controls.every(c =>
        c.get('firstName')?.value?.trim() &&
        c.get('lastName')?.value?.trim() &&
        c.get('firstName')?.valid &&
        c.get('lastName')?.valid
      );
      const emailValid = !this.passengerForm.get('contactEmail')?.invalid && !!this.passengerForm.get('contactEmail')?.value;
      const phoneValid = !!this.primaryContactPhone();

      if ((wantsSeatStep || (allFilled && emailValid && phoneValid && this.passengerForm.valid))) {
        this.currentStep.set('seats');
        this.proceedToSeatMap();
        return;
      } else {
        this.currentStep.set('passengers');
      }
    } else if (wantsSeatStep) {
      this.currentStep.set('seats');
      this.proceedToSeatMap();
      return;
    } else if (makePricePaxKeys.length > 0) {
      this.currentStep.set('passengers');
      this.backendPassengerKeys.set(makePricePaxKeys);
      this.keysLoaded.set(true);
      makePricePaxKeys.forEach((key, idx) => {
        if (this.passengersArray.at(idx)) {
          this.passengersArray.at(idx).patchValue({ passengerKey: key });
        } else {
          this.passengersArray.push(this.createPassengerGroup('ADULT', key));
        }
      });
    } else if (Array.isArray(carriedPassengerDetails) && carriedPassengerDetails.length > 0) {
      this.currentStep.set('passengers');
      const keys = carriedPassengerDetails.map((p: any) => p.Key).filter(Boolean);
      if (keys.length > 0) {
        this.backendPassengerKeys.set(keys);
        this.keysLoaded.set(true);
      }
    } else {
      this.currentStep.set('passengers');
    }

    if (isUapi) {
      // For UAPI, keys are strictly from makePriceRequest. Never call /generateKeys!
      this.keysLoaded.set(true);
      this.keyGenerationStatus.set(`Using official keys from makePriceRequest (TraceId: ${makePriceTraceId})`);
      return;
    }

    // Call backend API oninit for unique passenger keys only for non-UAPI flights if not already carried
    this.loadPassengerKeysFromApi();
  }

  createPassengerGroup(type = 'ADULT', passengerKey = ''): FormGroup {
    return this.fb.group({
      passengerKey: [passengerKey],
      title: ['', Validators.required],
      firstName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(AppValidators.NAME_REGEX)
      ]],
      lastName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(AppValidators.NAME_REGEX)
      ]],
      gender: ['', Validators.required],
      dateOfBirth: ['1990-01-01', Validators.required],
      email: ['', [Validators.pattern(AppValidators.EMAIL_REGEX)]],
      countryCode: ['91'],
      contactNo: ['', [Validators.pattern(AppValidators.PHONE_REGEX)]],
      passportNumber: ['', [Validators.pattern(AppValidators.PASSPORT_REGEX)]],
      passportExpiry: [''],
      type: [type, Validators.required]
    });
  }

  loadPassengerKeysFromApi(): void {
    this.isLoadingKeys.set(true);
    this.keyGenerationStatus.set('Requesting unique passenger keys from backend (https://www.nirixak.com/uapi/api/flights/generateKeys)...');

    let adt = 0;
    let cnn = 0;
    let inf = 0;

    this.passengersArray.controls.forEach((group) => {
      const type = (group.get('type')?.value || 'ADULT').toUpperCase();
      if (type.includes('CHILD') || type === 'CNN' || type === 'CHD') {
        cnn++;
      } else if (type.includes('INFANT') || type === 'INF') {
        inf++;
      } else {
        adt++;
      }
    });

    if (adt === 0 && cnn === 0 && inf === 0) adt = 1;

    const payload = { ADT: adt, CNN: cnn, INF: inf };
    const initialCount = adt + cnn + inf;

    this.flightService.generatePassengerKeys(payload).subscribe({
      next: (res) => {
        this.isLoadingKeys.set(false);
        this.keysLoaded.set(true);
        this.bookingKey.set(res.bookingKey);
        this.backendPassengerKeys.set(res.keys);

        this.passengersArray.controls.forEach((group, index) => {
          const detail = res.passengerDetails?.[index];
          const key = detail?.Key || res.keys[index] || this.generateFallbackKey(index + 1);
          group.patchValue({ passengerKey: key });
        });

        this.keyGenerationStatus.set(`Unique booking reference and ${res.keys.length} passenger key(s) generated.`);
        this.proceedToSeatMap();
      },
      error: () => {
        this.isLoadingKeys.set(false);
        this.keysLoaded.set(true);
        const fallback = this.generateFallbackKeySet(initialCount);
        this.bookingKey.set(fallback.bookingKey);
        this.backendPassengerKeys.set(fallback.keys);

        this.passengersArray.controls.forEach((group, index) => {
          group.patchValue({ passengerKey: fallback.keys[index] });
        });

        this.keyGenerationStatus.set('Local fallback keys created for uniqueness.');
        this.proceedToSeatMap();
      }
    });
  }

  /**
   * Retrieves official passenger keys strictly originating from the makePriceRequest session.
   * Eliminates random generated keys and fallback dummies.
   */
  getMakePricePassengerKeys(): string[] {
    const priceResp = this.makePriceResponse()
      || this.flightService.getMakePriceRequestResponse()
      || this.flightService.makePriceRequestResponse();
    const onwardPrice = priceResp?.onward || priceResp?.data?.onward || priceResp?.data || priceResp;

    const keys: string[] = [];

    // 1. From onwardPrice.passengerDetails or priceResp.passengerDetails
    const pDetails = onwardPrice?.passengerDetails || priceResp?.passengerDetails || priceResp?.data?.passengerDetails;
    if (Array.isArray(pDetails) && pDetails.length > 0) {
      pDetails.forEach((p: any) => {
        const k = p?.Key || p?.key;
        if (k && !keys.includes(k)) keys.push(k);
      });
      if (keys.length > 0) return keys;
    }

    // 2. From OptionalServices BookingTravelerRef
    const optServices = onwardPrice?.priceRequestResponse?.AirPriceResult?.OptionalServices
      || onwardPrice?.AirPriceResult?.OptionalServices
      || priceResp?.AirPriceResult?.OptionalServices
      || onwardPrice?.OptionalServices
      || onwardPrice?.Optional_services;
    if (Array.isArray(optServices) && optServices.length > 0) {
      optServices.forEach((p: any) => {
        const k = p?.Key || p?.BookingTravelerRef || p?.traveller?.[0]?.BookingTravelerRef || p?.ServiceData?.['$']?.BookingTravelerRef;
        if (k && !keys.includes(k)) keys.push(k);
      });
      if (keys.length > 0) return keys;
    }

    // 3. From AirPricingInfo PassengerType BookingTravelerRef
    const pricingInfo = onwardPrice?.priceRequestResponse?.AirPriceResult?.AirPricingInfo
      || onwardPrice?.AirPriceResult?.AirPricingInfo
      || priceResp?.AirPriceResult?.AirPricingInfo
      || onwardPrice?.AirPricingInfo;
    const infoList = Array.isArray(pricingInfo) ? pricingInfo : (pricingInfo ? [pricingInfo] : []);
    infoList.forEach((info: any) => {
      const pTypes = info?.['air:PassengerType'] || info?.PassengerType;
      const pList = Array.isArray(pTypes) ? pTypes : (pTypes ? [pTypes] : []);
      pList.forEach((pt: any) => {
        const k = pt?.BookingTravelerRef || pt?.['$']?.BookingTravelerRef || pt?.Key || pt?.['$']?.Key;
        if (k && !keys.includes(k)) keys.push(k);
      });
    });
    if (keys.length > 0) return keys;

    // 4. From history.state generatedKeys.passengerKeys
    if (Array.isArray(history.state?.generatedKeys?.passengerKeys) && history.state.generatedKeys.passengerKeys.length > 0) {
      return history.state.generatedKeys.passengerKeys.filter(Boolean);
    }

    // 5. From history.state passengerDetails
    if (Array.isArray(history.state?.passengerDetails) && history.state.passengerDetails.length > 0) {
      const stateKeys = history.state.passengerDetails.map((p: any) => p?.Key).filter(Boolean);
      if (stateKeys.length > 0) return stateKeys;
    }

    // 6. From current ssrPayload passengerDetails (sent to makePriceRequest)
    const ssrPax = this.ssrPayload()?.passengerDetails;
    if (Array.isArray(ssrPax) && ssrPax.length > 0) {
      const ssrKeys = ssrPax.map((p: any) => p?.Key).filter(Boolean);
      if (ssrKeys.length > 0) return ssrKeys;
    }

    // 7. From backendPassengerKeys signal
    if (this.backendPassengerKeys().length > 0) {
      return this.backendPassengerKeys();
    }

    return [];
  }

  /**
   * Called to request the seat map from the API:
   * POST https://www.nirixak.com/uapi/api/flights/seatMapRequest
   * STRICTLY passes the key, traceId, isLCC, and passenger keys from makePriceRequest!
   * NEVER sends keys or traceId from searchPrices!
   */
  proceedToSeatMap(): void {
    if (this.passengerForm.invalid || !this.primaryContactPhone() || !this.isPhoneValid(this.primaryContactPhone())) {
      this.passengerForm.markAllAsTouched();
      return;
    }

    const formVal = this.passengerForm.value;
    const cleanPrimaryPhone = `${this.primaryCountryCode()}${this.primaryContactPhone()}`.replace(/\D/g, '') || '919191919399';
    const isUapi = this.isUapi() || (Boolean(this.returnFlight()) && this.isReturnUapi());

    if (!isUapi) {
      // Strictly TBO: All SSR data (SeatDynamic, Meal, Baggage) is already returned in makePriceRequest!
      // NEVER set isSeatMapLoading to true and NEVER call seatMapRequest API!
      this.flightService.isSeatMapLoading.set(false);
      this.showSeatMapSection.set(true);
      this.currentStep.set('seats');

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // 1. Retrieve the official makePriceRequest keys (strictly from makePriceRequest for UAPI!)
    let officialKeys = this.flightService.getMakePriceKeys()
      || this.flightService.extractMakePriceKeys(this.makePriceResponse())
      || this.flightService.extractMakePriceKeys(this.flightService.getMakePriceRequestResponse())
      || this.flightService.extractMakePriceKeys(history.state?.priceRequestResponse);

    // If UAPI and officialKeys are missing, invoke makePriceRequest first to get the official traceId!
    if (isUapi && (!officialKeys || !officialKeys.traceId)) {
      console.warn('⚠️ [seatMapRequest] Official makePriceRequest keys not present in state. Calling makePriceRequest first to get official traceId...');
      const ssrPayload = this.ssrPayload() || this.flightService.getSsrPayload();
      if (ssrPayload) {
        this.flightService.makePriceRequest(ssrPayload).subscribe({
          next: (freshPriceResp) => {
            const freshKeys = this.flightService.extractMakePriceKeys(freshPriceResp);
            if (freshKeys?.traceId) {
              this.flightService.setMakePriceKeys(freshKeys);
              this.makePriceResponse.set(freshPriceResp);
              this.dispatchSeatMapCallWithKeys(freshKeys, cleanPrimaryPhone, formVal);
            } else {
              console.error('❌ [seatMapRequest] makePriceRequest failed to return official traceId:', freshPriceResp);
            }
          },
          error: (err) => {
            console.error('❌ [seatMapRequest] Error calling makePriceRequest before seatMapRequest:', err);
          }
        });
        return;
      }
    }

    const keysToUse: MakePriceKeys = officialKeys || {
      traceId: !isUapi ? String(history.state?.generatedKeys?.traceId || this.ssrPayload()?.onwardKeys?.traceId || '') : '',
      key: !isUapi ? String(history.state?.generatedKeys?.onwardKey || this.ssrPayload()?.onwardKeys?.key || '') : '',
      isLCC: typeof this.ssrPayload()?.onwardKeys?.isLCC === 'boolean' ? Boolean(this.ssrPayload()!.onwardKeys.isLCC) : true,
      passengerKeys: this.getMakePricePassengerKeys()
    };

    this.dispatchSeatMapCallWithKeys(keysToUse, cleanPrimaryPhone, formVal);
  }

  private dispatchSeatMapCallWithKeys(
    keys: MakePriceKeys,
    cleanPrimaryPhone: string,
    formVal: any
  ): void {
    const isUapi = this.isUapi() || (Boolean(this.returnFlight()) && this.isReturnUapi());
    const effectivePaxKeys = keys.passengerKeys || this.getMakePricePassengerKeys();

    const returnKeys = this.flightService.getMakePriceReturnKeys() || this.ssrPayload()?.returnKeys;
    const payload: SeatMapRequestPayload = {
      onwardKeys: {
        key: keys.key,
        traceId: keys.traceId,
        isLCC: keys.isLCC
      },
      ...(returnKeys?.traceId
        ? {
            returnKeys: {
              key: returnKeys.key,
              traceId: returnKeys.traceId,
              isLCC: Boolean(returnKeys.isLCC)
            }
          }
        : {}),
      passengerDetails: this.passengersArray.controls.map((ctrl, idx) => {
        const p = ctrl.value;
        const dob = p.dateOfBirth
          ? (p.dateOfBirth.includes('T') ? p.dateOfBirth : `${p.dateOfBirth}T00:00:00`)
          : '1990-01-01T00:00:00';
        const passengerPhone = p.contactNo
          ? `${p.countryCode || this.primaryCountryCode()}${p.contactNo}`.replace(/\D/g, '')
          : cleanPrimaryPhone;

        const passengerKey = effectivePaxKeys[idx]
          || p.passengerKey
          || this.backendPassengerKeys()[idx]
          || '';

        return {
          Code: p.type === 'CHILD' || p.type === 'CNN' ? 'CNN' : (p.type === 'INFANT' || p.type === 'INF' ? 'INF' : 'ADT'),
          Key: passengerKey,
          Prefix: p.title || 'Mr',
          First: p.firstName,
          Last: p.lastName,
          Gender: p.gender || 'Male',
          DateOfBirth: dob,
          ContactNo: passengerPhone,
          Email: p.email || formVal.contactEmail,
          PassportExpiry: p.passportExpiry || '',
          PassportNo: p.passportNumber || ''
        };
      })
    };

    console.log('✈️ [seatMapRequest] DISPATCHING with official makePriceRequest keys:', {
      traceId: payload.onwardKeys.traceId,
      key: payload.onwardKeys.key,
      isLCC: payload.onwardKeys.isLCC,
      passengerCount: payload.passengerDetails?.length
    });

    this.seatMapPayload.set(payload);
    this.showSeatMapSection.set(true);
    this.currentStep.set('seats');

    // Check if seats are already available from TBO makePriceRequest or previous call
    const existingSeats = this.flightService.seatMapResponse();
    const hasExistingSeatDynamic = existingSeats?.SeatDynamic ||
      existingSeats?.onward?.FlightSSR_Response?.SeatDynamic ||
      existingSeats?.FlightSSR_Response?.SeatDynamic ||
      existingSeats?.seatsData ||
      existingSeats?.onwards?.seatsData ||
      existingSeats?.data?.onwards?.seatsData ||
      existingSeats?.UAPISeatMap;

    // seatMapRequest API is strictly for UAPI flights. Never call it for TBO flights!
    if (isUapi) {
      this.flightService.seatMapRequest(payload).subscribe({
        next: (response) => {
          console.log('✈️ [seatMapRequest] Received response:', response);
        },
        error: (err) => {
          console.error('❌ [seatMapRequest] Error received:', err);
        }
      });
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  backToPassengers(): void {
    this.currentStep.set('passengers');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  backToFlightDetails(openAddons = true): void {
    this.persistSeatStateToStorage();
    const flight = this.selectedFlight();
    const flightId = this.flightId() || flight?.id || 'FL-101';
    const isRoundTrip = Boolean(this.returnFlight() || this.ssrPayload()?.returnKeys);
    const targetRoute = isRoundTrip ? '/flights/round-trip-details' : '/flights/details';
    this.router.navigate([targetRoute, flightId], {
      queryParams: openAddons ? { step: 'addons', tab: 'rules' } : { step: 'review' },
      queryParamsHandling: 'merge',
      state: {
        openAddons,
        flight: flight,
        returnFlight: this.returnFlight(),
        ssrPayload: this.ssrPayload() || this.flightService.getSsrPayload(),
        selections: this.flightService.getSsrSelections(),
        priceRequestResponse: this.flightService.getMakePriceRequestResponse(),
        selectedTier: this.flightService.getSelectedFareTier(),
        passengers: this.passengersArray.value,
        contactEmail: this.passengerForm.get('contactEmail')?.value,
        contactPhone: this.primaryContactPhone(),
        contactCountryCode: this.primaryCountryCode(),
        gstDetails: this.gstDetails() || this.flightService.getGstDetails(),
        passengerDetails: this.flightService.getPassengerDetails(),
        pricing: {
          baseFare: this.baseFare(),
          taxes: this.taxes(),
          addonsTotal: this.otherAddons(),
          grandTotal: this.grandTotal()
        }
      }
    });
  }

  onPrevStep(): void {
    this.backToFlightDetails(true);
  }

  onNextStep(): void {
    if (this.currentStep() === 'passengers') {
      this.proceedToSeatMap();
    } else {
      this.proceedToBooking();
    }
  }

  openSeatMap(): void {
    this.proceedToSeatMap();
  }

  private persistSeatStateToStorage(): void {
    if (typeof sessionStorage === 'undefined') return;
    try {
      const existingRaw = sessionStorage.getItem('SEAT_MAP_RETURN_STATE');
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      sessionStorage.setItem(
        'SEAT_MAP_RETURN_STATE',
        JSON.stringify({
          ...existing,
          passengers: this.passengersArray.value || existing.passengers || [],
          contactEmail: this.passengerForm.get('contactEmail')?.value || existing.contactEmail || '',
          contactPhone: this.primaryContactPhone() || existing.contactPhone || '',
          contactCountryCode: this.primaryCountryCode() || existing.contactCountryCode || '91',
          assignedSeats: this.assignedSeats(),
          totalSeatCharges: this.totalSeatCharges(),
          assignedReturnSeats: this.assignedReturnSeats(),
          totalReturnSeatCharges: this.totalReturnSeatCharges(),
          returnFlight: this.returnFlight() || existing.returnFlight || null,
          pricing: {
            baseFare: this.baseFare(),
            taxes: this.taxes(),
            addonsTotal: this.otherAddons()
          }
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  onSeatSelectionChanged(event: {
    passengerIndex: number;
    segmentIndex?: number;
    seat: any | null;
    allSeats: Record<string | number, any | null>;
    totalSeatPrice: number;
  }): void {
    this.assignedSeats.set(event.allSeats);
    this.totalSeatCharges.set(event.totalSeatPrice);
    this.persistSeatStateToStorage();
  }

  onReturnSeatSelectionChanged(event: {
    passengerIndex: number;
    segmentIndex?: number;
    seat: any | null;
    allSeats: Record<string | number, any | null>;
    totalSeatPrice: number;
  }): void {
    this.assignedReturnSeats.set(event.allSeats);
    this.totalReturnSeatCharges.set(event.totalSeatPrice);
    this.persistSeatStateToStorage();
  }

  togglePayloadJson(): void {
    this.showPayloadJson.update(v => !v);
  }

  toggleResponseJson(): void {
    this.showResponseJson.update(v => !v);
  }

  /**
   * Final Proceed to Booking / Payment with all traveller details + selected seats
   */
  /**
   * Final Proceed to Payment with all flight details, traveller details, baggage, meals & selected seats.
   * Compiles the complete flight booking payload, logs it to console, and navigates to Payment step.
   */
  proceedToBooking(): void {
    this.proceedToPayment();
  }

  proceedToPayment(): void {
    if (this.passengerForm.invalid) {
      this.passengerForm.markAllAsTouched();
      return;
    }

    const formVal = this.passengerForm.value;
    const cleanPrimaryPhone = `${this.primaryCountryCode()}${this.primaryContactPhone()}`.replace(/\D/g, '') || '918600692219';
    const ssrSelections = this.flightService.getSsrSelections() || history.state?.selections;

    const selectedFl = this.selectedFlight();
    const seg = selectedFl?.segments?.[0];
    const lastSeg = selectedFl?.segments?.[(selectedFl?.segments?.length || 1) - 1] || seg;
    const isLccFlight = this.ssrPayload()?.onwardKeys?.isLCC !== false;

    // GST details
    const gst = this.gstDetails() || this.flightService.getGstDetails();
    const gstAddress = (gst as any)?.companyAddress || (gst as any)?.registeredAddress || '1 1075 1 2 GF 4/Mehrauli/New Delhi/110030';
    const gstPhone = (gst as any)?.contactNumber || (gst as any)?.companyPhone || '7887301699';
    const gstName = (gst as any)?.companyName || 'BAI INFOSOLUTIONS PRIVATE LIMITED';
    const gstNumber = (gst as any)?.gstNumber || (gst as any)?.gstin || '37AAFCA6343J1ZJ';
    const gstEmail = (gst as any)?.companyEmail || (gst as any)?.email || 'ashok.kadam@taxivaxi.com';

    // Per passenger fare split
    const totalPax = formVal.passengers?.length || 1;
    const perPaxBaseFare = Math.round(this.baseFare() / totalPax) || 14085;
    const perPaxTax = Math.round(this.taxes() / totalPax) || 3636;
    const perPaxYqTax = 1197;

    // 1. Root passengerDetails array (Matches TBO specification)
    const passengerDetails = formVal.passengers.map((p: any, idx: number) => {
      const pKey = p.passengerKey || this.backendPassengerKeys()[idx] || this.generateFallbackKey(idx + 1);
      const isChild = p.type === 'CHILD' || p.type === 'CNN' || p.type === 'CHD';
      const isInfant = p.type === 'INFANT' || p.type === 'INF';
      const pCode = isChild ? 'CHD' : (isInfant ? 'INF' : 'ADT');
      const isFemale = p.gender === 'Female' || p.gender === 'F' || p.gender === 2 || p.title === 'Mrs' || p.title === 'Ms';
      const pGender = isFemale ? 'F' : 'M';

      let dob = p.dateOfBirth || '2002-12-04';
      if (!dob.includes('T')) {
        dob = `${dob}T00:00:00`;
      }
      const age = this.calculateAge(dob);

      const rawPhone = p.contactNo ? `${p.countryCode || this.primaryCountryCode()}${p.contactNo}`.replace(/\D/g, '') : cleanPrimaryPhone;
      const formattedPhone = rawPhone.startsWith('+') ? rawPhone : (rawPhone.startsWith('91') ? `+${rawPhone}` : `+91${rawPhone}`);
      const email = p.email || formVal.contactEmail || 'flight@cotrav.co';

      return {
        Key: pKey,
        Code: pCode,
        Prefix: p.title || (isFemale ? 'Mrs' : 'Mr'),
        First: p.firstName || '',
        Last: p.lastName || '',
        Gender: pGender,
        Number: formattedPhone,
        EmailID: email,
        Dob: dob,
        Age: age,
        PassportNo: p.passportNumber || '',
        PassportExpiry: p.passportExpiry || '',
        Address1: p.address1 || p.addressLine1 || formVal.addressLine1 || '',
        Address2: p.address2 || p.addressLine2 || formVal.addressLine2 || '',
        City: p.city || formVal.city || ''
      };
    });

    // 2. onwardKeys.Passengers array (Matches TBO specification)
    const onwardPassengers = formVal.passengers.map((p: any, idx: number) => {
      const isChild = p.type === 'CHILD' || p.type === 'CNN' || p.type === 'CHD';
      const isInfant = p.type === 'INFANT' || p.type === 'INF';
      const paxType = isChild ? 2 : (isInfant ? 3 : 1);
      const isFemale = p.gender === 'Female' || p.gender === 'F' || p.gender === 2 || p.title === 'Mrs' || p.title === 'Ms';
      const genderNum = isFemale ? 2 : 1;

      let dob = p.dateOfBirth || '2002-12-04';
      if (!dob.includes('T')) {
        dob = `${dob}T00:00:00`;
      }
      const age = this.calculateAge(dob);

      const rawPhone = p.contactNo ? `${p.countryCode || this.primaryCountryCode()}${p.contactNo}`.replace(/\D/g, '') : cleanPrimaryPhone;
      const formattedPhone = rawPhone.startsWith('+') ? rawPhone : (rawPhone.startsWith('91') ? `+${rawPhone}` : `+91${rawPhone}`);
      const email = p.email || formVal.contactEmail || 'flight@cotrav.co';

      // Build SeatDynamic array across all flight segments for this passenger
      const flightSegments = this.selectedFlight()?.segments || [];
      const segmentsCount = flightSegments.length > 0 ? flightSegments.length : 1;
      const seatDynamic: any[] = [];

      for (let sIdx = 0; sIdx < segmentsCount; sIdx++) {
        const segObj = flightSegments[sIdx];
        const assignedSeat = this.assignedSeats()[`${sIdx}_${idx}`] || (sIdx === 0 ? this.assignedSeats()[idx] : null);
        const hasRealSeat = assignedSeat
          && assignedSeat.Code
          && String(assignedSeat.Code).trim().toUpperCase() !== 'NOSEAT'
          && String(assignedSeat.Code).trim().toUpperCase() !== 'NO_SEAT';

        if (hasRealSeat) {
          seatDynamic.push({
            AirlineCode: assignedSeat.AirlineCode || segObj?.airlineCode || seg?.airlineCode || 'IX',
            FlightNumber: assignedSeat.FlightNumber || segObj?.flightNumber || seg?.flightNumber || '2874',
            CraftType: assignedSeat.CraftType || segObj?.aircraft || seg?.aircraft || '7M8',
            Origin: assignedSeat.Origin || segObj?.departureAirport?.code || seg?.departureAirport?.code || 'PNQ',
            Destination: assignedSeat.Destination || segObj?.arrivalAirport?.code || lastSeg?.arrivalAirport?.code || 'BLR',
            AvailablityType: assignedSeat.AvailablityType ?? 1,
            Description: assignedSeat.Description ?? 2,
            Code: assignedSeat.Code,
            RowNo: String(assignedSeat.RowNo),
            SeatNo: assignedSeat.SeatNo || (assignedSeat.Code ? assignedSeat.Code.replace(/^\d+/, '') : 'A'),
            SeatType: assignedSeat.SeatType ?? 3,
            SeatWayType: assignedSeat.SeatWayType ?? (sIdx + 1),
            Compartment: assignedSeat.Compartment ?? 2,
            Deck: assignedSeat.Deck ?? 1,
            Currency: assignedSeat.Currency || 'INR',
            Price: assignedSeat.Price || 0
          });
        }
      }

      const assignedBaggage = ssrSelections?.baggages?.[idx] || (idx === 0 ? ssrSelections?.baggage : null) || null;
      const assignedMealsForPax: any[] = [];
      if (ssrSelections?.meals) {
        Object.entries(ssrSelections.meals).forEach(([key, m]: [string, any]) => {
          const matchesPax = key === String(idx) || key.endsWith(`_${idx}`);
          if (matchesPax && m && m.Code && !['NOMEAL', 'NO_MEAL'].includes(String(m.Code).trim().toUpperCase())) {
            assignedMealsForPax.push(m);
          }
        });
      } else if (idx === 0 && ssrSelections?.meal) {
        const m = ssrSelections.meal;
        if (m.Code && !['NOMEAL', 'NO_MEAL'].includes(String(m.Code).trim().toUpperCase())) {
          assignedMealsForPax.push(m);
        }
      }

      const mealDynamic = assignedMealsForPax.map((assignedMeal: any) => ({
        AirlineCode: assignedMeal.AirlineCode || seg?.airlineCode || 'SG',
        FlightNumber: assignedMeal.FlightNumber || seg?.flightNumber || '612',
        WayType: assignedMeal.WayType ?? 2,
        Code: assignedMeal.Code,
        Description: assignedMeal.Description ?? 2,
        AirlineDescription: assignedMeal.AirlineDescription || assignedMeal.Code,
        Quantity: Number(assignedMeal.Quantity) || 1,
        Currency: assignedMeal.Currency || 'INR',
        Price: assignedMeal.Price || 0,
        Origin: assignedMeal.Origin || seg?.departureAirport?.code || 'DEL',
        Destination: assignedMeal.Destination || lastSeg?.arrivalAirport?.code || 'BOM'
      }));

      const hasRealBaggage = assignedBaggage
        && String(assignedBaggage.Code || '').trim().toUpperCase() !== 'NOBAGGAGE'
        && String(assignedBaggage.Code || '').trim().toUpperCase() !== 'NO_BAGGAGE'
        && Number(assignedBaggage.Weight || 0) > 0;

      const baggage = hasRealBaggage ? [{
        AirlineCode: assignedBaggage.AirlineCode || seg?.airlineCode || 'IX',
        FlightNumber: assignedBaggage.FlightNumber || seg?.flightNumber || '2874',
        WayType: assignedBaggage.WayType ?? 1,
        Code: assignedBaggage.Code,
        Description: assignedBaggage.Description ?? 2,
        Weight: assignedBaggage.Weight || 0,
        Currency: assignedBaggage.Currency || 'INR',
        Price: assignedBaggage.Price || 0,
        Origin: assignedBaggage.Origin || seg?.departureAirport?.code || 'PNQ',
        Destination: assignedBaggage.Destination || lastSeg?.arrivalAirport?.code || 'BLR'
      }] : [];

      return {
        source_type: 'Tbo',
        isLCC: isLccFlight,
        passengerIndex: idx,
        Title: p.title || (isFemale ? 'Mrs' : 'Mr'),
        FirstName: p.firstName || '',
        LastName: p.lastName || '',
        PaxType: paxType,
        Gender: genderNum,
        DateOfBirth: dob,
        ContactNo: formattedPhone,
        Age: age,
        Email: email,
        AddressLine1: p.address1 || p.addressLine1 || formVal.addressLine1 || 'baner',
        AddressLine2: p.address2 || p.addressLine2 || formVal.addressLine2 || 'pune',
        IsLeadPax: idx === 0,
        City: p.city || formVal.city || 'pune',
        PassportExpiry: p.passportExpiry || '',
        PassportNo: p.passportNumber || '',
        CountryCode: p.countryCode || 'IN',
        CountryName: p.countryName || 'India',
        Nationality: p.nationality || 'IN',
        FFAirlineCode: null,
        FFNumber: null,
        Baggage: baggage,
        SeatDynamic: seatDynamic,
        MealDynamic: mealDynamic,
        Fare: {
          BaseFare: perPaxBaseFare,
          Tax: perPaxTax,
          YQTax: perPaxYqTax,
          AdditionalTxnFeePub: 0,
          AdditionalTxnFeeOfrd: 0,
          OtherCharges: 0
        },
        GSTCompanyAddress: gstAddress,
        GSTCompanyContactNumber: gstPhone,
        GSTCompanyName: gstName,
        GSTNumber: gstNumber,
        GSTCompanyEmail: gstEmail
      };
    });

    const resultIndex = this.ssrPayload()?.onwardKeys?.key
      || this.bookingKey()
      || 'OB3[TBO]ItZpbKnVu/a6u1WFrIVTBGoYnMutd4SPJ/76BOHpxYBMrx50jSnGWYNwKKbYHvFc6e6EJh06nWHyXd6axvFasENr4MR076a7GK09AcGSsrkSHi1S5GYHizCYSL4JCkRXM77ZtVb1coqEbIUmoU0Yb9ykOtR28NcnrDVNrAMT0ikT5Fzd+a/6e0idfeo9sPCZgKct9dRBFLC1G6hiUr+KMRdT0bUvshRFCr8ZKtr/7MyU/6DyWpigb+TGt5pc0JD6ocAeVLst0Vg7p4r8UztmEM9b2ODejD28Itaz0/sG+pgQAG71MLUbTOrOr0reyylb0fQt9K9fl5CJyxqTvMfO6scFbNVOuT9McO/ugdJJUso2u8PXJWLKf4um9XwvXkrTZ1zdHtaVfMe5E9bzasc371tA0suhsIWTpI9N3LWRVQ8SUSdj7F0sLqUlyZGbLc6uZ/wOVWX93bk6e62fQxkFAJttm7DohsvqLlxZQTmUmBYt3t9Z5XkrpeOTuGwjevLGlhdQgZgG7sTdovBR4Lrz8IQ5BHuH1aa0dVu3ivlEAqZOf7TJwWiY7PW/A8yWTxaOCAjngcVoE3Jax1swRNYQo1zXIcK5EZlNRJz8AEuoCUKdo2HKE1ztkMqDn5p+aKsGuBcjh69u4goW9HJR7WdMu912tw7Bk0ax3RTILuGEkgHnTGK5GRQ7bZnAEOMx12BsOguWUxsIEBO4tOLQFGmz2C9i2AzzRj20vj4wwFBLpNgu4DCF1nuFB3kBtGwt++cOOK/kthuYNai4IKPWfplUWYJ4gGFMVevyCgxFvH9+sM5OiZTIMC/UkXbcEk0wMlJ/YjiiNaS42TseYVHW7uAJ+Q==';

    const traceId = this.ssrPayload()?.onwardKeys?.traceId
      || (this.ssrPayload()?.onwardKeys as any)?.TraceId
      || 'af58204e-d189-4a1f-abe9-361274b90ffc';

    // Check if supplier is UAPI
    const isUapi = this.isUapi();

    let fullBookingPayload: any;

    if (isUapi) {
      const priceResp = this.makePriceResponse() || this.flightService.getMakePriceRequestResponse() || this.flightService.makePriceRequestResponse();
      const onwardPrice = priceResp?.onward || priceResp?.data?.onward || priceResp?.data || priceResp;

      // Extract official makePriceRequest traceId, key & isLCC for UAPI
      const officialBookingKeys = this.flightService.getMakePriceKeys()
        || this.flightService.extractMakePriceKeys(this.makePriceResponse());

      const uapiTraceId = officialBookingKeys?.traceId
        || onwardPrice?.traceId
        || this.ssrPayload()?.onwardKeys?.traceId
        || (this.ssrPayload()?.onwardKeys as any)?.TraceId
        || traceId;

      const uapiKey = officialBookingKeys ? officialBookingKeys.key
        : (onwardPrice?.key !== undefined
            ? onwardPrice.key
            : (this.ssrPayload()?.onwardKeys?.key || ''));

      const isLccFlight = officialBookingKeys ? officialBookingKeys.isLCC
        : (onwardPrice?.isLCC !== undefined
            ? onwardPrice.isLCC
            : (this.ssrPayload()?.onwardKeys?.isLCC ?? true));

      // Extract official passenger keys from makePriceRequest response
      const makePricePaxKeys = officialBookingKeys?.passengerKeys || this.getMakePricePassengerKeys();

      // 1. UAPI Passenger Details format (exact schema: Key, Code, Prefix, First, Last, Gender, Number, EmailID, Dob, Age, PassportNo, PassportExpiry, Address1, Address2, City)
      const uapiPassengerDetails = formVal.passengers.map((p: any, idx: number) => {
        const pKey = makePricePaxKeys[idx]
          || p.passengerKey
          || this.backendPassengerKeys()[idx]
          || '';
        const isChild = p.type === 'CHILD' || p.type === 'CNN' || p.type === 'CHD';
        const isInfant = p.type === 'INFANT' || p.type === 'INF';
        const pCode = isChild ? 'CHD' : (isInfant ? 'INF' : 'ADT');
        const isFemale = p.gender === 'Female' || p.gender === 'F' || p.gender === 2 || p.title === 'Mrs' || p.title === 'Ms';
        const pGender = isFemale ? 'F' : 'M';

        let dob = p.dateOfBirth || '2002-12-04';
        if (!dob.includes('T')) {
          dob = `${dob}T00:00:00`;
        }
        const age = Number(this.calculateAge(dob)) || 25;

        const rawPhone = p.contactNo ? `${p.countryCode || this.primaryCountryCode()}${p.contactNo}`.replace(/\D/g, '') : cleanPrimaryPhone;
        const phoneDigits = rawPhone.replace(/\D/g, '');
        const number = phoneDigits.length > 10 && phoneDigits.startsWith('91') ? phoneDigits.substring(2) : phoneDigits;
        const email = p.email || formVal.contactEmail || 'flight@cotrav.co';

        return {
          Key: pKey,
          Code: pCode,
          Prefix: p.title || (isFemale ? 'Mrs' : 'Mr'),
          First: p.firstName || '',
          Last: p.lastName || '',
          Gender: pGender,
          Number: number,
          EmailID: email,
          Dob: dob,
          Age: age,
          PassportNo: p.passportNumber || '',
          PassportExpiry: p.passportExpiry || '',
          Address1: p.address1 || 'NA',
          Address2: p.address2 || 'NA',
          City: p.city || 'NA'
        };
      });

      // 2. UAPI Optional_services array: [{ service_traceId, service_index }]
      const uapiOptionalServices: Array<{ service_traceId: string; service_index: string }> = [];
      const pushOptionalServicesMap = (mapObj: Record<string, any> | undefined | null) => {
        if (!mapObj) return;
        Object.entries(mapObj).forEach(([mapKey, item]) => {
          if (!item) return;
          // Skip legacy unsegmented key (e.g. "0") if composite key ("0_0") already exists
          if (!mapKey.includes('_') && mapObj[`${mapKey}_0`]) return;
          const sIndex = item.Key || item.raw?.Key || item.service_index || item.Code;
          const sTrace = item.traceId || item.raw?.traceId || uapiTraceId;
          if (sIndex) {
            uapiOptionalServices.push({
              service_traceId: sTrace,
              service_index: sIndex
            });
          }
        });
      };

      // Baggages (Onward & Return)
      pushOptionalServicesMap(ssrSelections?.baggages);
      if (uapiOptionalServices.length === 0 && ssrSelections?.baggage) {
        const bag: any = ssrSelections.baggage;
        const sIndex = bag.Key || bag.raw?.Key || bag.service_index || bag.Code;
        const sTrace = bag.traceId || bag.raw?.traceId || uapiTraceId;
        if (sIndex) {
          uapiOptionalServices.push({
            service_traceId: sTrace,
            service_index: sIndex
          });
        }
      }
      pushOptionalServicesMap((ssrSelections as any)?.returnBaggages);

      // Meals (Onward & Return)
      pushOptionalServicesMap(ssrSelections?.meals);
      if (!ssrSelections?.meals && ssrSelections?.meal) {
        const meal: any = ssrSelections.meal;
        const sIndex = meal.Key || meal.raw?.Key || meal.service_index || meal.Code;
        const sTrace = meal.traceId || meal.raw?.traceId || uapiTraceId;
        if (sIndex) {
          uapiOptionalServices.push({
            service_traceId: sTrace,
            service_index: sIndex
          });
        }
      }
      pushOptionalServicesMap((ssrSelections as any)?.returnMeals);

      // 3. UAPI Seats_services array: send simple seat object as it is from seatMapRequest without extra keys
      const mapUapiSeats = (seatsObj: Record<string | number, any | null>) => {
        const seenServiceKeys = new Set<string>();
        return Object.values(seatsObj || {})
          .filter((s: any) => !!s && (s as any).Code !== 'NoSeat')
          .map((s: any) => {
            const raw = (s as any).fullSeat || (s as any).rawSeat || (s as any).raw || s;
            const seatObj: any = { ...raw };

            delete seatObj.fullSeat;
            delete seatObj.rawSeat;
            delete seatObj.service_traceId;
            delete seatObj.Service_traceId;

            return seatObj;
          })
          .filter((seat: any) => {
            const dedupeKey = `${seat.SeatCode || seat.seatCode || seat.Key}_${seat.Key || ''}`;
            if (seenServiceKeys.has(dedupeKey)) return false;
            seenServiceKeys.add(dedupeKey);
            return true;
          });
      };

      const uapiSeatsServices = mapUapiSeats(this.assignedSeats());
      const uapiReturnSeatsServices = mapUapiSeats(this.assignedReturnSeats());

      const origin = this.selectedFlight()?.segments[0]?.departureAirport?.code
        || this.ssrPayload()?.onwardKeys?.origin
        || 'PNQ';
      const destination = this.selectedFlight()?.segments[this.selectedFlight()!.segments.length - 1]?.arrivalAirport?.code
        || this.ssrPayload()?.onwardKeys?.destination
        || 'DEL';

      fullBookingPayload = {
        passengerDetails: uapiPassengerDetails,
        onwardKeys: {
          source_type: 'Uapi',
          traceId: uapiTraceId,
          key: uapiKey,
          origin,
          destination,
          isLCC: isLccFlight,
          Optional_services: uapiOptionalServices,
          Seats_services: uapiSeatsServices
        }
      };

      if (this.returnFlight() || this.ssrPayload()?.returnKeys) {
        const retFl = this.returnFlight();
        const retSeg = retFl?.segments?.[0];
        const retLastSeg = retFl?.segments?.[(retFl?.segments?.length || 1) - 1] || retSeg;
        const retKeys = this.flightService.getMakePriceReturnKeys() || this.ssrPayload()?.returnKeys;
        const retOptServices: Array<{ service_traceId: string; service_index: string }> = [];
        const pushRetOpt = (mapObj: Record<string, any> | undefined | null) => {
          if (!mapObj) return;
          Object.entries(mapObj).forEach(([mapKey, item]) => {
            if (!item) return;
            if (!mapKey.includes('_') && mapObj[`${mapKey}_0`]) return;
            const sIndex = item.Key || item.raw?.Key || item.service_index || item.Code;
            const sTrace = item.traceId || item.raw?.traceId || retKeys?.traceId || uapiTraceId;
            if (sIndex) {
              retOptServices.push({ service_traceId: sTrace, service_index: sIndex });
            }
          });
        };
        pushRetOpt((ssrSelections as any)?.returnBaggages);
        pushRetOpt((ssrSelections as any)?.returnMeals);

        fullBookingPayload.returnKeys = {
          source_type: this.isReturnUapi() ? 'Uapi' : (this.ssrPayload()?.returnKeys?.source_type || 'Tbo'),
          traceId: retKeys?.traceId || uapiTraceId,
          key: retKeys?.key || '',
          origin: retSeg?.departureAirport?.code || destination,
          destination: retLastSeg?.arrivalAirport?.code || origin,
          isLCC: retKeys?.isLCC !== false,
          Optional_services: retOptServices,
          Seats_services: uapiReturnSeatsServices
        };
      }
    } else {
      // 3. Exact TBO Root Payload Structure
      fullBookingPayload = {
        passengerDetails,
        onwardKeys: {
          source_type: this.ssrPayload()?.onwardKeys?.source_type || 'Tbo',
          TraceId: traceId,
          isLCC: isLccFlight,
          ResultIndex: resultIndex,
          origin: seg?.departureAirport?.code || 'DEL',
          destination: lastSeg?.arrivalAirport?.code || 'BOM',
          airlineCode: seg?.airlineCode || 'SG',
          flightNumber: seg?.flightNumber || '612',
          Passengers: onwardPassengers
        }
      };

      if (this.returnFlight() || this.ssrPayload()?.returnKeys) {
        const retFl = this.returnFlight();
        const retSeg = retFl?.segments?.[0];
        const retLastSeg = retFl?.segments?.[(retFl?.segments?.length || 1) - 1] || retSeg;
        const retSegments = retFl?.segments || [];
        const retSegCount = retSegments.length > 0 ? retSegments.length : 1;

        const returnPassengers = onwardPassengers.map((basePax: any, idx: number) => {
          const retSeatDynamic: any[] = [];
          for (let sIdx = 0; sIdx < retSegCount; sIdx++) {
            const segObj = retSegments[sIdx];
            const assignedSeat = this.assignedReturnSeats()[`${sIdx}_${idx}`] || (sIdx === 0 ? this.assignedReturnSeats()[idx] : null);
            const hasRealSeat = assignedSeat
              && assignedSeat.Code
              && String(assignedSeat.Code).trim().toUpperCase() !== 'NOSEAT'
              && String(assignedSeat.Code).trim().toUpperCase() !== 'NO_SEAT';

            if (hasRealSeat) {
              retSeatDynamic.push({
                AirlineCode: assignedSeat.AirlineCode || segObj?.airlineCode || retSeg?.airlineCode || 'IX',
                FlightNumber: assignedSeat.FlightNumber || segObj?.flightNumber || retSeg?.flightNumber || '2874',
                CraftType: assignedSeat.CraftType || segObj?.aircraft || retSeg?.aircraft || '7M8',
                Origin: assignedSeat.Origin || segObj?.departureAirport?.code || retSeg?.departureAirport?.code || 'BLR',
                Destination: assignedSeat.Destination || segObj?.arrivalAirport?.code || retLastSeg?.arrivalAirport?.code || 'PNQ',
                AvailablityType: assignedSeat.AvailablityType ?? 1,
                Description: assignedSeat.Description ?? 2,
                Code: assignedSeat.Code,
                RowNo: String(assignedSeat.RowNo),
                SeatNo: assignedSeat.SeatNo || (assignedSeat.Code ? assignedSeat.Code.replace(/^\d+/, '') : 'A'),
                SeatType: assignedSeat.SeatType ?? 3,
                SeatWayType: assignedSeat.SeatWayType ?? (sIdx + 1),
                Compartment: assignedSeat.Compartment ?? 2,
                Deck: assignedSeat.Deck ?? 1,
                Currency: assignedSeat.Currency || 'INR',
                Price: assignedSeat.Price || 0
              });
            }
          }

          const retBaggage = (ssrSelections as any)?.returnBaggages?.[idx] || null;
          const hasRealRetBag = retBaggage
            && String(retBaggage.Code || '').trim().toUpperCase() !== 'NOBAGGAGE'
            && String(retBaggage.Code || '').trim().toUpperCase() !== 'NO_BAGGAGE'
            && Number(retBaggage.Weight || 0) > 0;

          const retBaggageArr = hasRealRetBag ? [{
            AirlineCode: retBaggage.AirlineCode || retSeg?.airlineCode || 'IX',
            FlightNumber: retBaggage.FlightNumber || retSeg?.flightNumber || '2874',
            WayType: retBaggage.WayType ?? 1,
            Code: retBaggage.Code,
            Description: retBaggage.Description ?? 2,
            Weight: retBaggage.Weight || 0,
            Currency: retBaggage.Currency || 'INR',
            Price: retBaggage.Price || 0,
            Origin: retBaggage.Origin || retSeg?.departureAirport?.code || 'BLR',
            Destination: retBaggage.Destination || retLastSeg?.arrivalAirport?.code || 'PNQ'
          }] : [];

          const retMealsForPax: any[] = [];
          const retMealsMap = (ssrSelections as any)?.returnMeals;
          if (retMealsMap) {
            Object.entries(retMealsMap).forEach(([key, m]: [string, any]) => {
              const matchesPax = key === String(idx) || key.endsWith(`_${idx}`);
              if (matchesPax && m && m.Code && !['NOMEAL', 'NO_MEAL'].includes(String(m.Code).trim().toUpperCase())) {
                retMealsForPax.push(m);
              }
            });
          }

          const retMealDynamic = retMealsForPax.map((assignedMeal: any) => ({
            AirlineCode: assignedMeal.AirlineCode || retSeg?.airlineCode || 'SG',
            FlightNumber: assignedMeal.FlightNumber || retSeg?.flightNumber || '613',
            WayType: assignedMeal.WayType ?? 2,
            Code: assignedMeal.Code,
            Description: assignedMeal.Description ?? 2,
            AirlineDescription: assignedMeal.AirlineDescription || assignedMeal.Code,
            Quantity: Number(assignedMeal.Quantity) || 1,
            Currency: assignedMeal.Currency || 'INR',
            Price: assignedMeal.Price || 0,
            Origin: assignedMeal.Origin || retSeg?.departureAirport?.code || 'BOM',
            Destination: assignedMeal.Destination || retLastSeg?.arrivalAirport?.code || 'DEL'
          }));

          return {
            ...basePax,
            Baggage: retBaggageArr,
            SeatDynamic: retSeatDynamic,
            MealDynamic: retMealDynamic
          };
        });

        fullBookingPayload.returnKeys = {
          source_type: this.ssrPayload()?.returnKeys?.source_type || 'Tbo',
          TraceId: this.ssrPayload()?.returnKeys?.traceId || (this.ssrPayload()?.returnKeys as any)?.TraceId || traceId,
          isLCC: this.ssrPayload()?.returnKeys?.isLCC !== false,
          ResultIndex: this.ssrPayload()?.returnKeys?.key || resultIndex,
          origin: retSeg?.departureAirport?.code || lastSeg?.arrivalAirport?.code || 'BOM',
          destination: retLastSeg?.arrivalAirport?.code || seg?.departureAirport?.code || 'DEL',
          airlineCode: retSeg?.airlineCode || seg?.airlineCode || 'SG',
          flightNumber: retSeg?.flightNumber || '613',
          Passengers: returnPassengers
        };
      }
    }

    // 4. PRINT PAYLOAD TO CONSOLE AS REQUESTED
    console.log('========================================================================');
    console.log(isUapi
      ? '✈️ [UAPI FLIGHT BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:'
      : '✈️ [TBO FLIGHT BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:');
    console.log(JSON.stringify(fullBookingPayload, null, 2));
    console.log('========================================================================');

    // 5. Persist in storage & BookingService
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem('LAST_COLLECTED_BOOKING_PAYLOAD', JSON.stringify(fullBookingPayload));
      } catch (e) {
        // ignore storage errors
      }
    }

    const effectivePaxKeys = isUapi
      ? (fullBookingPayload.passengerDetails || []).map((p: any) => p.Key)
      : passengerDetails.map((p: any) => p.Key);

    const bookingDraft: BookingRequest = {
      bookingType: 'FLIGHT',
      referenceId: this.flightId() || 'FL-101',
      bookingKey: isUapi ? (fullBookingPayload.onwardKeys?.key || fullBookingPayload.onwardKeys?.traceId || resultIndex) : resultIndex,
      passengerKeys: effectivePaxKeys,
      passengers: (isUapi ? fullBookingPayload.passengerDetails : passengerDetails).map((p: any, idx: number) => ({
        passengerKey: p.Key,
        title: p.Prefix || 'Mr',
        firstName: p.First || '',
        lastName: p.Last || '',
        type: p.Code === 'CHD' ? 'CHILD' : (p.Code === 'INF' ? 'INFANT' : 'ADULT'),
        dateOfBirth: p.Dob || formVal.passengers?.[idx]?.dateOfBirth || '1990-01-01',
        passportNumber: p.PassportNo || formVal.passengers?.[idx]?.passportNumber || '',
        passportExpiry: p.PassportExpiry || formVal.passengers?.[idx]?.passportExpiry || '',
        seatNumber: onwardPassengers[idx]?.SeatDynamic?.[0]?.Code
      })),
      contactEmail: formVal.contactEmail || 'flight@cotrav.co',
      contactPhone: cleanPrimaryPhone,
      totalAmount: this.grandTotal(),
      currency: this.selectedFlight()?.price?.currency || 'INR'
    };

    this.bookingService.currentBookingDraft.set(bookingDraft);

    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem(
          'SEAT_MAP_RETURN_STATE',
          JSON.stringify({
            passengers: formVal.passengers || [],
            contactEmail: formVal.contactEmail || '',
            contactPhone: this.primaryContactPhone(),
            contactCountryCode: this.primaryCountryCode(),
            assignedSeats: this.assignedSeats(),
            totalSeatCharges: this.totalSeatCharges(),
            assignedReturnSeats: this.assignedReturnSeats(),
            totalReturnSeatCharges: this.totalReturnSeatCharges(),
            returnFlight: this.returnFlight() || null,
            pricing: {
              baseFare: this.baseFare(),
              taxes: this.taxes(),
              addonsTotal: this.otherAddons()
            }
          })
        );
      } catch (e) {
        // ignore storage errors
      }
    }

    // 6. Navigate directly to Payment Step (Step 5)
    this.router.navigate(['/payments'], {
      queryParams: {
        amount: this.grandTotal(),
        ref: (isUapi ? (fullBookingPayload.onwardKeys?.traceId || resultIndex) : resultIndex).substring(0, 36)
      },
      state: {
        bookingPayload: fullBookingPayload,
        bookingDraft,
        passengerData: formVal,
        ssrPayload: this.ssrPayload() || this.flightService.getSsrPayload(),
        assignedSeats: this.assignedSeats(),
        totalSeatCharges: this.totalCombinedSeatCharges(),
        assignedReturnSeats: this.assignedReturnSeats(),
        totalReturnSeatCharges: this.totalReturnSeatCharges(),
        gstDetails: this.gstDetails() || this.flightService.getGstDetails(),
        pricing: {
          baseFare: this.baseFare(),
          taxes: this.taxes(),
          addonsTotal: this.otherAddons(),
          seatCharges: this.totalCombinedSeatCharges(),
          grandTotal: this.grandTotal()
        },
        grandTotal: this.grandTotal()
      }
    });
  }

  private calculateAge(dobStr: string): number {
    if (!dobStr) return 23;
    const clean = dobStr.split('T')[0];
    const birthDate = new Date(clean);
    if (isNaN(birthDate.getTime())) return 23;
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age > 0 ? age : 23;
  }

  private generateFallbackKey(index: number): string {
    if (index === 1) return 'qfqMC1PXSBsqh0ln2TYAAA==';
    const timestamp = Date.now();
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `qfqMC1PXSBsqh0ln2TYAAA==_${index}_${rand}`;
  }

  private generateFallbackKeySet(count: number): { keys: string[]; bookingKey: string } {
    const keys: string[] = [];
    const timestamp = Date.now();
    for (let i = 1; i <= count; i++) {
      keys.push(this.generateFallbackKey(i));
    }
    const bookingKey = `BK-KEY-${timestamp}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    return { keys, bookingKey };
  }
}
