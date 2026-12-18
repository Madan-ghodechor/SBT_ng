import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, merge } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { FlightService, POPULAR_AIRPORTS_FALLBACK } from '../services/flight.service';
import { EnvironmentService } from '../../../core/services';
import {
  FlightOffer,
  FlightSsrPayload,
  SsrSeatItem,
  SsrBaggageOption,
  SsrMealOption,
  SsrSpecialService,
  MiniFareRuleItem,
  GstDetails,
  MealSelectionPassenger
} from '../models/flight.model';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PhoneInputComponent } from '../../../shared/components/phone-input/phone-input.component';
import {
  FareSummarySidebarComponent,
  FareAddonSegmentGroup
} from '../../../shared/components/fare-summary-sidebar/fare-summary-sidebar.component';
import { AppValidators } from '../../../shared/utils/validation.utils';
import { ClickOutsideDirective } from '../../../shared/directives/click-outside.directive';
import { TboBaggageSelectionComponent } from '../components/tbo-baggage-selection/tbo-baggage-selection.component';
import { UapiBaggageSelectionComponent } from '../components/uapi-baggage-selection/uapi-baggage-selection.component';
import { TboMealSelectionComponent } from '../components/tbo-meal-selection/tbo-meal-selection.component';
import { UapiMealSelectionComponent } from '../components/uapi-meal-selection/uapi-meal-selection.component';

export interface ProcessedSeatRow {
  rowNo: string;
  isExitRow: boolean;
  leftSeats: SsrSeatItem[];
  rightSeats: SsrSeatItem[];
}

export type AddonTab = 'baggage' | 'meals' | 'rules';

@Component({
  selector: 'app-round-trip-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    CurrencyFormatPipe,
    DurationPipe,
    LoadingSpinnerComponent,
    PhoneInputComponent,
    FareSummarySidebarComponent,
    ClickOutsideDirective,
    TboBaggageSelectionComponent,
    UapiBaggageSelectionComponent,
    TboMealSelectionComponent,
    UapiMealSelectionComponent
  ],
  templateUrl: './round-trip-details.component.html',
  styleUrl: './round-trip-details.component.scss'
})
export class RoundTripDetailsComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);
  private readonly fb = inject(FormBuilder);
  readonly envService = inject(EnvironmentService);
  readonly isTestMode = this.envService.showTestButtons;
  readonly currentEnv = this.envService.currentEnv;

  readonly flightId = signal<string>('');
  readonly flight = signal<FlightOffer | null>(null);
  readonly selectedTier = signal<any | null>(null);
  readonly returnFlight = signal<FlightOffer | null>(null);
  readonly isLoading = signal<boolean>(false);

  // Seat, Meal & Baggage (SSR) payload & generated keys carried from results page
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);
  readonly generatedKeys = signal<any | null>(null);
  readonly showSsrPayloadJson = signal<boolean>(false);

  // Primary Contact Info for Booking
  readonly primaryCountryCode = signal<string>('91');
  readonly primaryContactPhone = signal<string>('');
  readonly passengerFormSubmitted = signal<boolean>(false);

  // Collapsible sections state
  readonly isTravellerInfoCollapsed = signal<boolean>(false);
  readonly isGstDetailsCollapsed = signal<boolean>(true);

  toggleTravellerInfoCollapse(): void {
    this.isTravellerInfoCollapsed.update((v) => !v);
  }

  toggleGstDetailsCollapse(): void {
    this.isGstDetailsCollapsed.update((v) => !v);
  }

  // Grouped Passenger Form mapped to Carried Generated Keys
  readonly passengerForm: FormGroup = this.fb.group({
    contactEmail: ['', [Validators.required, Validators.pattern(AppValidators.EMAIL_REGEX)]],
    passengers: this.fb.array([])
  });

  isPhoneValid(phone: string): boolean {
    return AppValidators.PHONE_REGEX.test((phone || '').trim());
  }

  get passengersArray(): FormArray {
    return this.passengerForm.get('passengers') as FormArray;
  }

  // Reactive Form Validity Tracking
  readonly formValidityTick = signal<number>(0);
  private formSub?: Subscription;

  readonly isReviewFormValid = computed<boolean>(() => {
    this.formValidityTick();

    // 1. Primary Booking Contact
    const emailCtrl = this.passengerForm.get('contactEmail');
    const emailVal = emailCtrl?.value ? String(emailCtrl.value).trim() : '';
    const phoneVal = this.primaryContactPhone() ? String(this.primaryContactPhone()).trim() : '';

    if (!emailVal || emailCtrl?.invalid || !phoneVal || !this.isPhoneValid(phoneVal)) {
      return false;
    }

    // 2. All Passengers (Title, First Name, Last Name, Gender, Date of Birth)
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

    // 3. GST Details (GSTIN, Company Name, Address, Contact)
    const gstin = this.gstForm.get('gstin')?.value ? String(this.gstForm.get('gstin')?.value).trim() : '';
    const compName = this.gstForm.get('companyName')?.value ? String(this.gstForm.get('companyName')?.value).trim() : '';
    const compAddr = this.gstForm.get('companyAddress')?.value ? String(this.gstForm.get('companyAddress')?.value).trim() : '';
    const gstContact = (this.gstContactPhone() || '').trim();

    if (this.gstForm.invalid || !gstin || !compName || !compAddr || !gstContact || !this.isPhoneValid(gstContact)) {
      return false;
    }

    return true;
  });

  // Custom Select Dropdowns & DOB Calendar State
  readonly openSelectKey = signal<string | null>(null);
  readonly genderOptions = ['Male', 'Female', 'Other'];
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

    // Empty cells before first day of month
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({ dayNumber: null, fullDateString: '', isToday: false, isDisabled: true });
    }

    // Days of current month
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

  getTitleOptions(paxType: string | undefined): string[] {
    return paxType === 'CHILD' || paxType === 'INFANT' ? ['Master', 'Miss'] : ['Mr', 'Mrs', 'Ms'];
  }

  toggleSelect(key: string, event: Event): void {
    event.stopPropagation();
    const current = this.openSelectKey();
    if (current && (current.startsWith('title-') || current.startsWith('gender-'))) {
      const idx = parseInt(current.replace('title-', '').replace('gender-', ''), 10);
      const field = current.startsWith('title-') ? 'title' : 'gender';
      this.passengersArray.at(idx)?.get(field)?.markAsTouched();
    }
    this.openSelectKey.set(current === key ? null : key);
  }

  closeSelectIfOpen(key: string): void {
    if (this.openSelectKey() === key) {
      if (key.startsWith('title-')) {
        const idx = parseInt(key.replace('title-', ''), 10);
        this.passengersArray.at(idx)?.get('title')?.markAsTouched();
      } else if (key.startsWith('gender-')) {
        const idx = parseInt(key.replace('gender-', ''), 10);
        this.passengersArray.at(idx)?.get('gender')?.markAsTouched();
      }
      this.openSelectKey.set(null);
      this.formValidityTick.update((v) => v + 1);
    }
  }

  closeSelects(): void {
    this.openSelectKey.set(null);
  }

  selectTitle(index: number, val: string): void {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get('title')?.setValue(val);
      ctrl.get('title')?.markAsDirty();
      ctrl.get('title')?.markAsTouched();
      ctrl.get('title')?.updateValueAndValidity();
    }
    this.closeSelects();
    this.formValidityTick.update((v) => v + 1);
  }

  selectGender(index: number, val: string): void {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get('gender')?.setValue(val);
      ctrl.get('gender')?.markAsDirty();
      ctrl.get('gender')?.markAsTouched();
      ctrl.get('gender')?.updateValueAndValidity();
    }
    this.closeSelects();
    this.formValidityTick.update((v) => v + 1);
  }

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
    this.formValidityTick.update((v) => v + 1);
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

  setDobYear(y: any): void {
    const num = Number(y);
    if (!isNaN(num)) {
      this.dobViewYear.set(num);
    }
  }

  setDobMonth(m: any): void {
    const num = Number(m);
    if (!isNaN(num)) {
      this.dobViewMonth.set(num);
    }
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
    this.formValidityTick.update((v) => v + 1);
  }

  isDobSelected(index: number, dateString: string): boolean {
    const ctrl = this.passengersArray.at(index);
    return ctrl?.get('dateOfBirth')?.value === dateString;
  }

  // GST Details Form for Corporate & Business Booking
  readonly gstFormSubmitted = signal<boolean>(false);
  readonly gstContactPhone = signal<string>('');
  readonly gstContactCountryCode = signal<string>('91');

  readonly gstForm: FormGroup = this.fb.group({
    gstin: ['', [
      Validators.required,
      Validators.minLength(15),
      Validators.maxLength(15),
      Validators.pattern(AppValidators.GSTIN_REGEX)
    ]],
    companyName: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.pattern(AppValidators.COMPANY_NAME_REGEX)
    ]],
    companyAddress: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.pattern(AppValidators.COMPANY_ADDRESS_REGEX)
    ]],
    contactNumber: ['', [
      Validators.required,
      Validators.pattern(AppValidators.PHONE_REGEX)
    ]]
  });

  onGstinInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input) {
      const upper = input.value.toUpperCase().replace(/[^0-9A-Z]/g, '');
      input.value = upper;
      this.gstForm.patchValue({ gstin: upper }, { emitEvent: true });
    }
    this.formValidityTick.update((v) => v + 1);
  }

  readonly isPrimaryPhoneTouched = signal<boolean>(false);

  onPrimaryPhoneChange(phone: string): void {
    this.primaryContactPhone.set(phone);
    this.isPrimaryPhoneTouched.set(true);
    this.formValidityTick.update((v) => v + 1);
  }

  onPrimaryPhoneBlur(): void {
    this.isPrimaryPhoneTouched.set(true);
    this.formValidityTick.update((v) => v + 1);
  }

  onGstPhoneChange(phone: string): void {
    const sanitized = (phone || '').replace(/\D/g, '');
    this.gstContactPhone.set(sanitized);
    const ctrl = this.gstForm.get('contactNumber');
    if (ctrl) {
      ctrl.setValue(sanitized);
      ctrl.markAsDirty();
    }
    this.formValidityTick.update((v) => v + 1);
  }

  onGstPhoneBlur(): void {
    const ctrl = this.gstForm.get('contactNumber');
    if (ctrl) {
      ctrl.markAsTouched();
    }
    this.formValidityTick.update((v) => v + 1);
  }

  // Group carried generated keys into Adults, Children, and Infants
  readonly groupedPassengerKeys = computed(() => {
    const details: any[] = this.generatedKeys()?.passengerDetails
      || this.ssrPayload()?.passengerDetails
      || this.flightService.getPassengerDetails()
      || [{ Code: 'ADT', Key: '' }];

    const adults = details.filter((p: any) => p.Code === 'ADT' || p.Code === 'ADULT');
    const children = details.filter((p: any) => p.Code === 'CNN' || p.Code === 'CHD' || p.Code === 'CHILD');
    const infants = details.filter((p: any) => p.Code === 'INF' || p.Code === 'INFANT');

    return {
      all: details,
      adults,
      children,
      infants,
      totalCount: details.length,
      adultCount: Math.max(1, adults.length),
      childCount: children.length,
      infantCount: infants.length
    };
  });

  // Normalized passenger list for multi-traveller add-on assignments (Baggage, Meals, Seats)
  readonly passengersList = computed<MealSelectionPassenger[]>(() => {
    this.formValidityTick();
    const formPassengers = this.passengersArray?.value;
    const carried = this.groupedPassengerKeys().all;
    if (Array.isArray(formPassengers) && formPassengers.length > 0) {
      return formPassengers.map((p: any, idx: number) => {
        const matchingCarried = Array.isArray(carried) ? carried[idx] : null;
        const firstName = String(p.firstName || '').trim();
        const lastName = String(p.lastName || '').trim();
        const hasRealName = Boolean(firstName || lastName);
        const fullName = [p.title, firstName, lastName]
          .map((part) => String(part || '').trim())
          .filter(Boolean)
          .join(' ');
        return {
          index: idx,
          name: hasRealName ? fullName : `Passenger ${idx + 1}`,
          title: p.title || 'Mr',
          type: p.type || 'ADULT',
          key: p.passengerKey || matchingCarried?.Key || matchingCarried?.key || '',
          code: p.passengerCode || matchingCarried?.Code || matchingCarried?.code || 'ADT'
        };
      });
    }
    if (Array.isArray(carried) && carried.length > 0) {
      return carried.map((p: any, idx: number) => ({
        index: idx,
        name: `${p.Prefix || ''} ${p.First || ('Passenger ' + (idx + 1))} ${p.Last || ''}`.trim(),
        title: p.Prefix,
        type: p.Code,
        key: p.Key || p.key || '',
        code: p.Code || p.code || 'ADT'
      }));
    }
    return [{ index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT', key: '', code: 'ADT' }];
  });

  createPassengerGroup(type = 'ADULT', key = '', code = 'ADT', index = 0): FormGroup {
    const isChild = type === 'CHILD' || code === 'CNN';
    const isInfant = type === 'INFANT' || code === 'INF';
    const defaultTitle = isChild || isInfant ? 'Master' : '';
    const defaultDob = isChild ? '2016-01-01' : (isInfant ? '' : '');

    return this.fb.group({
      passengerKey: [key],
      passengerCode: [code],
      type: [type, Validators.required],
      title: [defaultTitle, Validators.required],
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
      dateOfBirth: [defaultDob, Validators.required],
      email: ['', [Validators.pattern(AppValidators.EMAIL_REGEX)]],
      countryCode: ['91'],
      contactNo: ['', [Validators.pattern(AppValidators.PHONE_REGEX)]]
    });
  }

  populatePassengerFormFromKeys(): void {
    const navState = history.state || {};
    if (Array.isArray(navState.passengers) && navState.passengers.length > 0) {
      this.passengersArray.clear();
      navState.passengers.forEach((p: any, idx: number) => {
        const grp = this.createPassengerGroup(p.type || 'ADULT', p.passengerKey || '', p.passengerCode || 'ADT', idx);
        grp.patchValue({
          title: p.title || (p.type === 'CHILD' || p.type === 'INFANT' ? 'Master' : ''),
          firstName: p.firstName || '',
          lastName: p.lastName || '',
          gender: p.gender || '',
          dateOfBirth: p.dateOfBirth || '1990-01-01',
          email: p.email || (idx === 0 ? navState.contactEmail : '') || '',
          countryCode: p.countryCode || (idx === 0 ? navState.contactCountryCode : '91') || '91',
          contactNo: p.contactNo || (idx === 0 ? navState.contactPhone : '') || ''
        });
        this.passengersArray.push(grp);
      });
      return;
    }

    const details = this.groupedPassengerKeys().all;
    const arr = this.passengersArray;
    arr.clear();

    details.forEach((p: any, idx: number) => {
      const type = (p.Code === 'CNN' || p.Code === 'CHD') ? 'CHILD' : (p.Code === 'INF' ? 'INFANT' : 'ADULT');
      arr.push(this.createPassengerGroup(type, p.Key, p.Code, idx));
    });

    if (arr.length === 0) {
      arr.push(this.createPassengerGroup('ADULT', '', 'ADT', 0));
    }
  }

  fillAllTestData(): void {
    // 1. Fill Primary Booking Contact
    this.passengerForm.patchValue({ contactEmail: 'test.traveller@example.com' });
    this.primaryContactPhone.set('9876543210');
    this.primaryCountryCode.set('91');

    // 2. Fill All Passenger Details (Title, Name, Gender, DOB)
    const sampleNames = [
      { title: 'Mr', firstName: 'Rahul', lastName: 'Sharma', gender: 'Male', dob: '1992-05-15' },
      { title: 'Mrs', firstName: 'Priya', lastName: 'Sharma', gender: 'Female', dob: '1994-08-20' },
      { title: 'Master', firstName: 'Aarav', lastName: 'Sharma', gender: 'Male', dob: '2018-03-10' },
      { title: 'Ms', firstName: 'Ananya', lastName: 'Verma', gender: 'Female', dob: '1996-11-22' }
    ];

    if (this.passengersArray.length === 0) {
      this.passengersArray.push(this.createPassengerGroup('ADULT', '', 'ADT', 0));
    }

    this.passengersArray.controls.forEach((ctrl, idx) => {
      const sample = sampleNames[idx % sampleNames.length];
      const type = ctrl.get('type')?.value || 'ADULT';
      const title = type === 'CHILD' || type === 'INFANT' ? 'Master' : sample.title;

      ctrl.patchValue({
        title,
        firstName: sample.firstName,
        lastName: sample.lastName,
        gender: sample.gender,
        dateOfBirth: sample.dob,
        email: idx === 0 ? 'test.traveller@example.com' : '',
        countryCode: '91',
        contactNo: idx === 0 ? '9876543210' : ''
      });
      ctrl.markAsUntouched();
    });

    // 3. Fill GST Information
    this.gstForm.patchValue({
      gstin: '07AAAAA0000A1Z5',
      companyName: 'Acme Test Corp Pvt Ltd',
      companyAddress: 'Building 4, Sector 62, Noida, UP',
      contactNumber: '9876543210'
    });
    this.gstContactPhone.set('9876543210');
    this.gstContactCountryCode.set('91');
    this.gstFormSubmitted.set(false);
    this.isGstDetailsCollapsed.set(false);

    // 4. Update validity and clear any error messages
    this.tabValidationMessage.set(null);
    this.formValidityTick.update((v) => v + 1);
  }

  private updateSsrPayloadWithCurrentPassengers(): void {
    const pDetails = this.passengersArray.controls.map((ctrl) => ({
      Code: ctrl.get('passengerCode')?.value || 'ADT',
      Key: ctrl.get('passengerKey')?.value || ''
    }));
    this.flightService.setPassengerDetails(pDetails);

    const payload = this.ssrPayload();
    if (payload) {
      payload.passengerDetails = pDetails;
      this.ssrPayload.set({ ...payload });
      this.flightService.setSsrPayload(payload);
    }
  }

  formatKeyDisplay(key?: string): string {
    if (!key) return 'GDS-KEY-PENDING';
    if (key.length <= 16) return key;
    return `${key.substring(0, 8)}...${key.substring(key.length - 6)}`;
  }

  // makePriceRequest API State
  readonly isPriceRequestLoading = this.flightService.isMakePriceRequestLoading;
  readonly priceRequestResponse = this.flightService.makePriceRequestResponse;
  readonly showPriceResponseJson = signal<boolean>(false);

  // 5-Minute Fare Lock Countdown Timer
  readonly priceLockRemainingSeconds = signal<number>(0);
  readonly isPriceTimerActive = computed(() => this.flightService.makePriceCacheExpiresAt() !== null);
  readonly isPriceTimerExpired = computed(
    () => this.isPriceTimerActive() && this.priceLockRemainingSeconds() <= 0
  );
  readonly isPriceTimerUrgent = computed(
    () => this.priceLockRemainingSeconds() > 0 && this.priceLockRemainingSeconds() <= 60
  );
  readonly formattedPriceLockTime = computed(() => {
    const total = Math.max(0, this.priceLockRemainingSeconds());
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });
  private priceTimerInterval: ReturnType<typeof setInterval> | null = null;

  // Fare verification failure / Session Expired Modal
  readonly showFareFailedModal = signal<boolean>(false);
  readonly fareFailedErrorMessage = signal<string>('');
  readonly redirectCountdown = signal<number>(8);
  private redirectTimer: any = null;

  // Main Stepper Step: Step 2 ('review' - Review Itinerary & Travellers) vs Step 3 ('addons' - Add-on Services)
  readonly activeMainStep = signal<'review' | 'addons'>('review');

  // MakeMyTrip Add-ons Navigation Tab (Mandatory to review before proceeding to passenger details)
  readonly ADDON_TABS: readonly AddonTab[] = ['baggage', 'meals', 'rules'];
  readonly activeTab = signal<AddonTab>('baggage');
  readonly visitedTabs = signal<Record<AddonTab, boolean>>({
    baggage: true,
    meals: false,
    rules: false
  });
  readonly tabValidationMessage = signal<string | null>(null);

  readonly visitedTabCount = computed(() => {
    const v = this.visitedTabs();
    return (v.baggage ? 1 : 0) + (v.meals ? 1 : 0) + (v.rules ? 1 : 0);
  });

  readonly allAddonTabsVisited = computed(() => {
    const v = this.visitedTabs();
    return v.baggage && v.meals && v.rules;
  });

  readonly firstUnvisitedTab = computed<AddonTab | null>(() => {
    const v = this.visitedTabs();
    for (const tab of this.ADDON_TABS) {
      if (!v[tab]) return tab;
    }
    return null;
  });

  switchAddonTab(tab: AddonTab): void {
    this.activeTab.set(tab);
    this.activeAddonSector.set('onward');
    this.visitedTabs.update(v => ({ ...v, [tab]: true }));
    if (this.allAddonTabsVisited()) {
      this.tabValidationMessage.set(null);
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  goToNextAddonTab(tab: AddonTab): void {
    this.switchAddonTab(tab);
    this.scrollToAddons();
  }

  scrollToAddons(): void {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('addons-container-card');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  // SSR Booking Selections (Multi-traveller support for Baggage, Meals, and Seats)
  readonly selectedSeat = signal<SsrSeatItem | null>(null);
  readonly activeBaggagePassengerIndex = signal<number>(0);
  readonly selectedBaggageMap = signal<Record<number, any>>({});
  readonly selectedMealMap = signal<Record<number, any>>({});
  readonly selectedReturnBaggageMap = signal<Record<number, any>>({});
  readonly selectedReturnMealMap = signal<Record<string, any>>({});

  // Active sector tab for Add-ons (Round-trip)
  readonly activeAddonSector = signal<'onward' | 'return'>('onward');
  readonly activeItinerarySector = signal<'onward' | 'return'>('onward');

  // Supplier Detection for Onward & Return flights
  readonly isOnwardUapi = computed<boolean>(() => {
    // 1. Highest priority: Selected fare tier from searchPrices
    const tier = this.selectedTier() || this.flightService.getSelectedFareTier() || history.state?.selectedTier;
    const tierSource = String(tier?.source || tier?.source_type || tier?._source || '').toUpperCase();
    if (tierSource.includes('TBO')) {
      return false;
    }
    if (tierSource.includes('UAPI')) {
      return true;
    }

    // 2. Flight & OnwardKeys source_type / supplier
    const f = this.flight();
    const onwardKeys = this.ssrPayload()?.onwardKeys;
    const sourceType = String(
      f?.source_type ||
      (f as any)?.source ||
      (f as any)?.supplier ||
      (f as any)?.ProviderCode ||
      (f as any)?.providerCode ||
      onwardKeys?.source_type ||
      (onwardKeys as any)?.source ||
      ''
    ).toUpperCase();
    if (sourceType.includes('TBO')) {
      return false;
    }
    if (sourceType.includes('UAPI') || sourceType.includes('ACH') || sourceType === '1G') {
      return true;
    }

    // 3. Check trace_option / key format
    const optionStr = String(onwardKeys?.key || (onwardKeys as any)?.ResultIndex || f?.trace_option || f?.traceOption || '').toUpperCase();
    if (optionStr.includes('[TBO]')) {
      return false;
    }
    if (optionStr.includes('[UAPI]')) {
      return true;
    }

    // 4. Check price response structure (FlightSSR_Response or FareQuote_Response is strictly TBO)
    const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
    const hasTboResponse = Boolean(
      priceResp?.FlightSSR_Response ||
      priceResp?.onward?.FlightSSR_Response ||
      priceResp?.data?.FlightSSR_Response ||
      priceResp?.FareQuote_Response ||
      priceResp?.onward?.FareQuote_Response ||
      priceResp?.data?.FareQuote_Response
    );
    if (hasTboResponse) {
      return false;
    }

    const hasUapiResponse = Boolean(
      priceResp?.priceRequestResponse?.AirPriceResult ||
      priceResp?.AirPriceResult ||
      priceResp?.onward?.priceRequestResponse?.AirPriceResult ||
      priceResp?.data?.onward?.priceRequestResponse?.AirPriceResult
    );
    if (hasUapiResponse) {
      return true;
    }

    return Boolean(this.onwardUapiOptionalServices());
  });

  readonly isReturnUapi = computed<boolean>(() => {
    const rf = this.returnFlight();
    const returnKeys = this.ssrPayload()?.returnKeys;
    const sourceType = String(
      rf?.source_type ||
      (rf as any)?.source ||
      (rf as any)?.supplier ||
      (rf as any)?.ProviderCode ||
      (rf as any)?.providerCode ||
      returnKeys?.source_type ||
      (returnKeys as any)?.source ||
      ''
    ).toUpperCase();
    if (sourceType.includes('TBO')) {
      return false;
    }
    if (sourceType.includes('UAPI') || sourceType.includes('ACH') || sourceType === '1G') {
      return true;
    }

    const optionStr = String(returnKeys?.key || (returnKeys as any)?.ResultIndex || rf?.trace_option || rf?.traceOption || '').toUpperCase();
    if (optionStr.includes('[TBO]')) {
      return false;
    }
    if (optionStr.includes('[UAPI]')) {
      return true;
    }

    const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
    const hasTboResponse = Boolean(
      priceResp?.return?.FlightSSR_Response ||
      priceResp?.data?.return?.FlightSSR_Response ||
      priceResp?.return?.FareQuote_Response ||
      priceResp?.data?.return?.FareQuote_Response
    );
    if (hasTboResponse) {
      return false;
    }

    return Boolean(this.returnUapiOptionalServices());
  });

  readonly isUapiFlight = computed<boolean>(() => {
    return this.isOnwardUapi();
  });

  // Active baggage passenger details
  readonly activeBaggagePassenger = computed<MealSelectionPassenger>(() => {
    const list = this.passengersList();
    const idx = this.activeBaggagePassengerIndex();
    if (list && list.length > idx && list[idx]) {
      return list[idx];
    }
    return list?.[0] || { index: 0, name: 'Passenger 1', title: 'Mr', type: 'ADULT' };
  });

  // Single-item accessors for backward compatibility
  readonly selectedBaggage = computed<any>(() => {
    return this.selectedBaggageMap()[this.activeBaggagePassengerIndex()]
      || this.selectedBaggageMap()[0]
      || null;
  });
  readonly selectedMeal = computed<any>(() => {
    return this.selectedMealMap()[0] || null;
  });
  readonly selectedSpecialServices = signal<SsrSpecialService[]>([]);

  // Promo Code State
  readonly couponInput = signal<string>('');
  readonly appliedCoupon = signal<string | null>(null);
  readonly couponDiscount = signal<number>(0);
  readonly couponMessage = signal<string | null>(null);

  // Tax breakdown toggle in fare summary
  readonly showTaxBreakup = signal<boolean>(false);

  // Computed API Extraction
  readonly onwardData = computed(() => {
    const res = this.priceRequestResponse();
    return res?.onward || res?.data?.onward || null;
  });

  readonly returnData = computed(() => {
    const res = this.priceRequestResponse();
    return res?.return || res?.data?.return || null;
  });

  readonly returnFlightSsr = computed(() => {
    return this.returnData()?.FlightSSR_Response || null;
  });

  readonly returnIncludedBaggage = computed(() => {
    const rf = this.returnFlight();
    const checkIn = (rf?.baggageAllowance?.checkIn || '').trim();
    const cabin = (rf?.baggageAllowance?.cabin || '').trim();
    return {
      checkIn: checkIn ? checkIn : 'Not available at the moment',
      cabin: cabin ? cabin : 'Not available at the moment'
    };
  });

  readonly onwardUapiOptionalServices = computed(() => {
    const onward = this.onwardData();
    const res = this.priceRequestResponse();
    return (
      onward?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      onward?.AirPriceResult?.OptionalServices ||
      onward?.OptionalServices ||
      onward?.AirPriceResult?.AirPricingSolution?.['air:OptionalServices'] ||
      res?.data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      res?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      res?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      res?.AirPriceResult?.OptionalServices ||
      res?.data?.OptionalServices ||
      res?.OptionalServices ||
      null
    );
  });

  readonly returnUapiOptionalServices = computed(() => {
    const ret = this.returnData();
    const res = this.priceRequestResponse();
    return (
      ret?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      ret?.AirPriceResult?.OptionalServices ||
      ret?.OptionalServices ||
      ret?.AirPriceResult?.AirPricingSolution?.['air:OptionalServices'] ||
      res?.data?.return?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      res?.return?.priceRequestResponse?.AirPriceResult?.OptionalServices ||
      null
    );
  });

  readonly fareQuote = computed(() => {
    return this.onwardData()?.FareQuote_Response || null;
  });

  readonly fareRule = computed(() => {
    return this.onwardData()?.FareRule_Response || null;
  });

  readonly returnFareQuote = computed(() => {
    return this.returnData()?.FareQuote_Response || null;
  });

  readonly returnFareRule = computed(() => {
    return this.returnData()?.FareRule_Response || null;
  });

  readonly activeRulesFlight = computed(() => {
    return this.activeAddonSector() === 'return' && this.returnFlight()
      ? this.returnFlight()!
      : this.flight();
  });

  readonly activeFareQuote = computed(() => {
    return this.activeAddonSector() === 'return' && this.returnFlight()
      ? this.returnFareQuote()
      : this.fareQuote();
  });

  readonly activeFareRule = computed(() => {
    return this.activeAddonSector() === 'return' && this.returnFlight()
      ? this.returnFareRule()
      : this.fareRule();
  });

  readonly flightSsr = computed(() => {
    const res = this.priceRequestResponse();
    return this.onwardData()?.FlightSSR_Response || res?.FlightSSR_Response || res?.data?.FlightSSR_Response || null;
  });

  readonly confirmedSegment = computed(() => {
    return this.fareQuote()?.Results?.Segments?.[0]?.[0] || null;
  });

  readonly confirmedFare = computed(() => {
    return this.fareQuote()?.Results?.Fare || null;
  });

  // Real Included Ticket Baggage directly from API / Flight Data
  readonly includedBaggage = computed(() => {
    const f = this.flight();
    const seg = this.confirmedSegment();
    const checkIn = (seg?.Baggage || f?.baggageAllowance?.checkIn || '').trim();
    const cabin = (seg?.CabinBaggage || f?.baggageAllowance?.cabin || '').trim();
    return {
      checkIn: checkIn ? checkIn : 'Not available at the moment',
      cabin: cabin ? cabin : 'Not available at the moment'
    };
  });

  // Excess Baggage Options strictly from live API response (FlightSSR_Response.Baggage)
  readonly baggageOptions = computed<SsrBaggageOption[]>(() => {
    const rawBaggage = this.flightSsr()?.Baggage;
    if (!rawBaggage) return [];

    // API can return [[{...}, {...}]] or [{...}, {...}]
    const list: any[] = Array.isArray(rawBaggage[0]) ? rawBaggage[0] : (Array.isArray(rawBaggage) ? rawBaggage : []);

    const seen = new Set<string>();
    const options: SsrBaggageOption[] = [];

    list
      .filter((b: any) => {
        if (!b || typeof b !== 'object') return false;
        const code = String(b.Code || '').trim().toUpperCase();
        const weight = Number(b.Weight) || 0;
        if (code === 'NOBAGGAGE' || code === 'NO_BAGGAGE' || weight <= 0) return false;
        return Boolean(b.Code || b.Weight !== undefined);
      })
      .forEach((b: any) => {
        const weight = Number(b.Weight) || 0;
        const price = Number(b.Price) || 0;
        const code = (b.Code || `BAG-${weight}`).trim().toUpperCase();

        const dedupKey = weight > 0 ? `WT-${weight}` : `CODE-${code}-P-${price}`;
        if (seen.has(dedupKey)) return;
        seen.add(dedupKey);

        options.push({
          AirlineCode: b.AirlineCode || this.flight()?.segments[0]?.airlineCode || '',
          FlightNumber: b.FlightNumber || this.flight()?.segments[0]?.flightNumber || '',
          WayType: b.WayType,
          Code: code,
          Description: b.Description,
          Weight: weight,
          Currency: b.Currency || 'INR',
          Price: price,
          Origin: b.Origin || '',
          Destination: b.Destination || '',
          Text: b.Text || `+${weight} Kg Baggage`
        });
      });

    return options.sort((a, b) => {
      if (a.Weight > 0 && b.Weight > 0) return a.Weight - b.Weight;
      return a.Price - b.Price;
    });
  });

  // In-flight Meal Options directly from FlightSSR_Response (MealDynamic or Meal)
  readonly mealOptions = computed<SsrMealOption[]>(() => {
    const ssr = this.flightSsr();
    if (!ssr) return [];
    const rawMeals = ssr.MealDynamic?.[0] || ssr.Meal?.[0] || ssr.MealDynamic || ssr.Meal;
    if (!Array.isArray(rawMeals)) return [];

    const parsed: SsrMealOption[] = [];
    rawMeals.forEach((item: any) => {
      const m = item?.Meal || item;
      if (m && m.Code) {
        const isNoMeal = String(m.Code).trim().toUpperCase() === 'NOMEAL' || String(m.Code).trim().toUpperCase() === 'NO_MEAL';
        if (isNoMeal) return;

        const desc = `${m.AirlineDescription || ''} ${m.Description || ''} ${m.Code || ''}`.toUpperCase();
        const nonVegRegex = /\b(NON-VEG|NON\s+VEG|NONVEG|CHICKEN|MUTTON|LAMB|FISH|SEAFOOD|PRAWN|PRAWNS|SALMON|TUNA|SHRIMP|BEEF|PORK|HAM|BACON|MEAT|EGGS?|OMELETTE?|BHURJI|TURKEY|DUCK|SAUSAGE)\b/;
        const isNonVeg = ['NVML', 'HNML', 'OMML', 'SFML'].includes(String(m.Code).toUpperCase().trim()) ||
          String(m.Code).toUpperCase().includes('NV') ||
          nonVegRegex.test(desc);
        const isVeg = !isNonVeg;

        parsed.push({
          AirlineCode: m.AirlineCode || this.flight()?.segments[0]?.airlineCode || '',
          FlightNumber: m.FlightNumber || this.flight()?.segments[0]?.flightNumber || '',
          WayType: m.WayType,
          Code: m.Code,
          Description: m.Description,
          AirlineDescription: m.AirlineDescription || m.Code,
          Quantity: m.Quantity || 1,
          Price: Number(m.Price) || 0,
          Currency: m.Currency || 'INR',
          Origin: m.Origin,
          Destination: m.Destination,
          isVeg
        });
      }
    });
    return parsed;
  });

  // Special Services directly from FlightSSR_Response.SpecialServices
  readonly specialServiceOptions = computed<SsrSpecialService[]>(() => {
    const rawServices = this.flightSsr()?.SpecialServices?.[0]?.SegmentSpecialService?.[0]?.SSRService;
    return Array.isArray(rawServices) ? rawServices : [];
  });

  // Mini Fare Rules directly from FareQuote_Response or FareRule_Response for active sector (Onward/Return)
  readonly miniFareRules = computed<MiniFareRuleItem[]>(() => {
    const activeFlight = this.activeRulesFlight();
    const rawMini = this.activeFareQuote()?.Results?.MiniFareRules?.[0];
    if (Array.isArray(rawMini) && rawMini.length > 0) {
      return rawMini;
    }
    const rulesFromFareRule = this.activeFareRule()?.FareRules?.[0]?.MiniFareRules?.Rules;
    if (Array.isArray(rulesFromFareRule) && rulesFromFareRule.length > 0) {
      return rulesFromFareRule.map((r: any) => ({
        JourneyPoints: `${activeFlight?.segments[0]?.departureAirport?.code}-${activeFlight?.segments[0]?.arrivalAirport?.code}`,
        Type: r.Type === 0 ? 'Cancellation' : 'Reissue',
        From: r.FromDuration || '3',
        To: r.ToDuration || '',
        Unit: 'HOURS',
        Details: `INR ${r.PaxPenalties?.[0]?.AirlineFee || 0}`
      }));
    }
    return [];
  });

  // Raw HTML fare rule detail from FareRule_Response (table format with sector penalties)
  readonly fareRuleDetailHtml = computed<string>(() => {
    const rules = this.activeFareRule()?.FareRules;
    if (Array.isArray(rules) && rules.length > 0) {
      return rules.map((r: any) => r.FareRuleDetail).filter(Boolean).join('<br/><hr/><br/>');
    }
    return '';
  });

  readonly cancellationRules = computed(() => {
    return this.miniFareRules().filter(r => (r.Type || '').toLowerCase().includes('cancel'));
  });

  readonly reissueRules = computed(() => {
    return this.miniFareRules().filter(r => (r.Type || '').toLowerCase().includes('reissue') || (r.Type || '').toLowerCase().includes('change'));
  });

  // Tax Breakup directly from FareQuote_Response.Results.Fare.TaxBreakup
  readonly taxBreakup = computed(() => {
    return this.confirmedFare()?.TaxBreakup || [];
  });

  // Dynamic Pricing Calculation
  readonly baseFare = computed(() => {
    const flPrice = this.flight()?.price;
    if (flPrice?.basePrice) {
      return flPrice.basePrice + (this.returnFlight()?.price?.basePrice || 0);
    }
    if (this.confirmedFare()?.BaseFare) {
      return Number(this.confirmedFare().BaseFare);
    }
    return 4191;
  });

  readonly taxes = computed(() => {
    const flPrice = this.flight()?.price;
    if (flPrice?.taxes) {
      return flPrice.taxes + (this.returnFlight()?.price?.taxes || 0);
    }
    if (this.confirmedFare()?.Tax) {
      return Number(this.confirmedFare().Tax);
    }
    return 1048;
  });

  readonly baggagePrice = computed(() => {
    const map = this.selectedBaggageMap();
    const retMap = this.selectedReturnBaggageMap();
    const onSum = Object.values(map).reduce((sum, b: any) => sum + (b?.Price || 0), 0);
    const retSum = Object.values(retMap).reduce((sum, b: any) => sum + (b?.Price || 0), 0);
    return onSum + retSum;
  });
  readonly mealPrice = computed(() => {
    const map = this.selectedMealMap();
    const retMap = this.selectedReturnMealMap();
    const onSum = Object.values(map).reduce((sum, m: any) => sum + (m?.Price || 0), 0);
    const retSum = Object.values(retMap).reduce((sum, m: any) => sum + (m?.Price || 0), 0);
    return onSum + retSum;
  });
  readonly selectedBaggageCount = computed(() => {
    return Object.values(this.selectedBaggageMap()).filter(Boolean).length +
      Object.values(this.selectedReturnBaggageMap()).filter(Boolean).length;
  });
  readonly selectedMealCount = computed(() => {
    return Object.values(this.selectedMealMap()).filter(Boolean).length +
      Object.values(this.selectedReturnMealMap()).filter(Boolean).length;
  });
  readonly servicesPrice = computed(() => {
    return this.selectedSpecialServices().reduce((sum, s) => sum + (s.Price || 0), 0);
  });

  readonly totalAddons = computed(() => {
    return this.baggagePrice() + this.mealPrice() + this.servicesPrice();
  });

  readonly addonSegmentsList = computed<FareAddonSegmentGroup[]>(() => {
    const segMap = new Map<string, FareAddonSegmentGroup>();
    const flightSegs = this.flight()?.segments || [];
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

    const paxList = this.passengersList();
    const paxLabel = (idx: number): string => paxList[idx]?.name || `Passenger ${idx + 1}`;
    const resolveMealPaxIdx = (key: string, isUapi: boolean): number => {
      if (!key.includes('_')) return Number(key) || 0;
      const parts = key.split('_');
      return Number(isUapi ? parts[0] : parts[1]) || 0;
    };
    const resolveMealSegIdx = (key: string, isUapi: boolean): number => {
      if (!key.includes('_')) return 0;
      const parts = key.split('_');
      return Number(isUapi ? parts[1] : parts[0]) || 0;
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

    Object.entries(this.selectedBaggageMap()).forEach(([paxIdx, b]: [string, any]) => {
      if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
      const weightOrDesc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
      pushItem(legPrefix('Onward', resolveSector(b)), 'Baggage', `${paxLabel(Number(paxIdx))} · ${weightOrDesc}`, Number(b.Price || 0));
    });

    Object.entries(this.selectedReturnBaggageMap()).forEach(([paxIdx, b]: [string, any]) => {
      if (!b || String(b.Code || '').toUpperCase().includes('NOBAG')) return;
      const weightOrDesc = b.Weight ? `${b.Weight} Kg` : (b.DisplayText || b.Description || b.Code || 'Excess Baggage');
      pushItem(legPrefix('Return', resolveSector(b, defaultReturnSector)), 'Baggage', `${paxLabel(Number(paxIdx))} · ${weightOrDesc}`, Number(b.Price || 0));
    });

    Object.entries(this.selectedMealMap()).forEach(([key, m]: [string, any]) => {
      if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
      const isUapi = this.isOnwardUapi();
      const paxIdx = resolveMealPaxIdx(key, isUapi);
      const segIdx = resolveMealSegIdx(key, isUapi);
      const mealName = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
      pushItem(legPrefix('Onward', resolveSegmentSector(flightSegs, segIdx, m)), 'Meal', `${paxLabel(paxIdx)} · ${mealName}`, Number(m.Price || 0));
    });

    Object.entries(this.selectedReturnMealMap()).forEach(([key, m]: [string, any]) => {
      if (!m || String(m.Code || '').toUpperCase().includes('NOMEAL')) return;
      const isUapi = this.isReturnUapi();
      const paxIdx = resolveMealPaxIdx(key, isUapi);
      const segIdx = resolveMealSegIdx(key, isUapi);
      const mealName = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || 'In-flight Meal';
      pushItem(legPrefix('Return', resolveSegmentSector(retSegs, segIdx, m, defaultReturnSector)), 'Meal', `${paxLabel(paxIdx)} · ${mealName}`, Number(m.Price || 0));
    });

    this.selectedSpecialServices().forEach((srv: any) => {
      pushItem(resolveSector(srv), 'Service', srv.Text || srv.Code || 'Special Service', Number(srv.Price || 0));
    });

    return Array.from(segMap.values());
  });

  readonly grandTotal = computed(() => {
    const gross = this.baseFare() + this.taxes() + this.totalAddons();
    return Math.max(0, gross - this.couponDiscount());
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'FL-101';
    this.flightId.set(id);

    // Track Form status changes reactively to disable/enable proceed buttons
    this.formSub = merge(
      this.passengerForm.valueChanges,
      this.passengerForm.statusChanges,
      this.gstForm.valueChanges,
      this.gstForm.statusChanges
    ).subscribe(() => {
      this.formValidityTick.update((v) => v + 1);
    });

    const qStep = this.route.snapshot.queryParamMap.get('step');
    const qTab = this.route.snapshot.queryParamMap.get('tab') as AddonTab | null;
    if (history.state?.openAddons || qStep === 'addons') {
      this.activeMainStep.set('addons');
      if (qTab && this.ADDON_TABS.includes(qTab)) {
        this.activeTab.set(qTab);
      } else {
        this.activeTab.set('rules');
      }
      this.visitedTabs.set({ baggage: true, meals: true, rules: true });
    }

    // 1. Retrieve and persist Seat, Meal & Baggage (SSR) payload and carried keys from results page
    const qParams = this.route.snapshot.queryParamMap;
    const qKey = qParams.get('key');
    const qTraceId = qParams.get('traceId');
    const qIsLcc = qParams.get('isLCC');
    const qReturnKey = qParams.get('returnKey');
    const qReturnTraceId = qParams.get('returnTraceId');
    const qPassengerKey = qParams.get('passengerKey');

    const stateGeneratedKeys = history.state?.generatedKeys;
    const statePassengerDetails = history.state?.passengerDetails || stateGeneratedKeys?.passengerDetails;
    if (statePassengerDetails && statePassengerDetails.length > 0) {
      this.flightService.setPassengerDetails(statePassengerDetails);
    }

    let activePayload: FlightSsrPayload | null = (history.state?.ssrPayload as FlightSsrPayload) || null;
    if (!activePayload) {
      activePayload = this.flightService.getSsrPayload();
    }

    if (activePayload) {
      if (!activePayload.onwardKeys.key && qKey) {
        activePayload.onwardKeys.key = qKey;
      }
      if (!activePayload.onwardKeys.traceId && qTraceId) {
        activePayload.onwardKeys.traceId = qTraceId;
      }
      if (qIsLcc !== null && activePayload.onwardKeys) {
        activePayload.onwardKeys.isLCC = qIsLcc === 'true';
      }
      if (qReturnKey && (!activePayload.returnKeys || !activePayload.returnKeys.key)) {
        const qRetSource = qParams.get('returnSource') || activePayload.onwardKeys.source_type || 'Tbo';
        const qRetIsLcc = qParams.get('returnIsLCC');
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || activePayload.onwardKeys.traceId,
          source_type: qRetSource,
          origin: qParams.get('returnOrigin') || activePayload.onwardKeys.destination,
          destination: qParams.get('returnDest') || activePayload.onwardKeys.origin,
          isLCC: qRetIsLcc !== null ? qRetIsLcc === 'true' : activePayload.onwardKeys.isLCC
        };
      }
      if (!activePayload.passengerDetails || activePayload.passengerDetails.length === 0) {
        activePayload.passengerDetails = statePassengerDetails || (qPassengerKey ? [{ Code: 'ADT', Key: qPassengerKey }] : this.flightService.getPassengerDetails());
      }
      this.ssrPayload.set(activePayload);
      this.flightService.setSsrPayload(activePayload);
    } else if (qKey || qTraceId) {
      const pDetails = statePassengerDetails || (qPassengerKey ? [{ Code: 'ADT', Key: qPassengerKey }] : this.flightService.getPassengerDetails());
      activePayload = {
        onwardKeys: {
          key: qKey || '',
          traceId: qTraceId || '',
          source_type: qParams.get('source') || 'Tbo',
          origin: qParams.get('origin') || 'DEL',
          destination: qParams.get('dest') || 'BOM',
          isLCC: qIsLcc !== null ? qIsLcc === 'true' : undefined
        },
        passengerDetails: pDetails
      };
      if (qReturnKey) {
        const qRetSource = qParams.get('returnSource') || qParams.get('source') || 'Tbo';
        const qRetIsLcc = qParams.get('returnIsLCC');
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || qTraceId || '',
          source_type: qRetSource,
          origin: qParams.get('returnOrigin') || qParams.get('dest') || 'BOM',
          destination: qParams.get('returnDest') || qParams.get('origin') || 'DEL',
          isLCC: qRetIsLcc !== null ? qRetIsLcc === 'true' : (qIsLcc !== null ? qIsLcc === 'true' : undefined)
        };
      }
      this.ssrPayload.set(activePayload);
      this.flightService.setSsrPayload(activePayload);
    }

    const carriedKeys = stateGeneratedKeys || {
      onwardKey: activePayload?.onwardKeys?.key || qKey || '',
      traceId: activePayload?.onwardKeys?.traceId || qTraceId || '',
      returnKey: activePayload?.returnKeys?.key || qReturnKey || '',
      returnTraceId: activePayload?.returnKeys?.traceId || qReturnTraceId || '',
      passengerDetails: activePayload?.passengerDetails || (qPassengerKey ? [{ Code: 'ADT', Key: qPassengerKey }] : this.flightService.getPassengerDetails()),
      passengerKeys: activePayload?.passengerDetails?.map((p: any) => p.Key) || (qPassengerKey ? [qPassengerKey] : []),
      bookingKey: stateGeneratedKeys?.bookingKey || ''
    };
    this.generatedKeys.set(carriedKeys);
    this.populatePassengerFormFromKeys();
    if (history.state?.contactEmail) {
      this.passengerForm.patchValue({ contactEmail: history.state.contactEmail });
    }
    if (history.state?.contactPhone) {
      this.primaryContactPhone.set(history.state.contactPhone);
    }
    if (history.state?.contactCountryCode) {
      this.primaryCountryCode.set(history.state.contactCountryCode);
    }

    // Hydrate GST details when returning to Add-on Services / Review from a later step
    const carriedGst =
      history.state?.gstDetails ||
      ((history.state?.openAddons || qStep === 'addons') ? this.flightService.getGstDetails() : null);
    if (carriedGst) {
      const gstNum = (carriedGst.contactNumber || '').trim();
      this.gstForm.patchValue({
        gstin: (carriedGst.gstin || '').toUpperCase(),
        companyName: carriedGst.companyName || '',
        companyAddress: carriedGst.companyAddress || '',
        contactNumber: gstNum
      });
      if (gstNum) {
        this.gstContactPhone.set(gstNum);
      }
      if (carriedGst.countryCode) {
        this.gstContactCountryCode.set(carriedGst.countryCode);
      }
    }
    this.formValidityTick.update((v) => v + 1);

    const returnId = this.route.snapshot.queryParamMap.get('returnFlightId');
    if (returnId) {
      const retCached = this.flightService.returnSearchResults().find(f => f.id === returnId)
        || this.flightService.getSelectedReturnFlight();
      if (retCached) {
        this.returnFlight.set(retCached);
      }
    } else if (this.flightService.getSelectedReturnFlight()) {
      this.returnFlight.set(this.flightService.getSelectedReturnFlight());
    }

    this.loadDetails(id);

    // Restore previously selected meals, baggages & special services when returning from Seat Selection
    const savedSelections = history.state?.selections || this.flightService.getSsrSelections();
    if (savedSelections) {
      if (savedSelections.baggages) this.selectedBaggageMap.set(savedSelections.baggages);
      if (savedSelections.returnBaggages) this.selectedReturnBaggageMap.set(savedSelections.returnBaggages);
      if (savedSelections.meals) this.selectedMealMap.set(savedSelections.meals);
      if (savedSelections.returnMeals) this.selectedReturnMealMap.set(savedSelections.returnMeals);
      if (savedSelections.specialServices) this.selectedSpecialServices.set(savedSelections.specialServices);
    }

    // 2. Call makePriceRequest API on details page with the generated payload
    const payloadToRun = this.ssrPayload() || activePayload;
    if (payloadToRun) {
      this.executeMakePriceRequest(payloadToRun);
    }
  }

  executeMakePriceRequest(payload: FlightSsrPayload): void {
    if (!payload?.onwardKeys) {
      return;
    }

    const cacheKey = this.getMakePriceCacheKey(payload);
    const cached = this.flightService.getValidMakePriceCache(cacheKey);
    if (cached) {
      this.applyMakePriceSuccessResponse(cached.response);
      this.startPriceLockTimer(cached.expiresAt);
      return;
    }

    // Reuse existing makePriceRequest response when returning from Seat Selection (Add-ons/Review)
    const isReturningToStep = Boolean(history.state?.openAddons || history.state?.priceRequestResponse || this.route.snapshot.queryParamMap.get('step'));
    const existingResp = history.state?.priceRequestResponse || this.flightService.getMakePriceRequestResponse();
    if (
      isReturningToStep &&
      existingResp &&
      !existingResp.isFailed &&
      existingResp.status !== false &&
      (existingResp.onward || existingResp.data?.onward)
    ) {
      this.flightService.makePriceRequestResponse.set(existingResp);
      this.applyMakePriceSuccessResponse(existingResp);
      const expiresAt = this.flightService.makePriceCacheExpiresAt() || (Date.now() + 5 * 60 * 1000);
      this.startPriceLockTimer(expiresAt);
      return;
    }

    const currentFlight = this.flight();
    const isUapi = this.isOnwardUapi();

    // Verify whether the key is carried from /searchPrices:
    // 1. It came from an explicit selected tier from searchPrices: this.selectedTier()?.key === payload.onwardKeys.key
    // 2. OR it differs from the initial search option key (currentFlight?.trace_option) and is non-empty
    const hasTierFromSearchPrices = Boolean(this.selectedTier()?.key && this.selectedTier()?.key === payload.onwardKeys.key);
    const keyMatchesSearchResult = Boolean(currentFlight?.trace_option && payload.onwardKeys.key === currentFlight.trace_option);
    const needsFreshSearchPrices = !hasTierFromSearchPrices && (keyMatchesSearchResult || !payload.onwardKeys.key || isUapi);

    if (needsFreshSearchPrices && currentFlight) {
      // Need to fetch fresh key, traceId and isLCC from /searchPrices API first!
      this.flightService.fetchFlightPriceDetails(currentFlight).subscribe({
        next: (priceResp) => {
          if (priceResp && priceResp.status !== false && !priceResp.isSessionExpired) {
            const firstTier = priceResp.fareTiers?.[0];
            const freshKey = firstTier?.key || firstTier?.resultIndex || priceResp.key || priceResp.traceOption;
            const freshTraceId = firstTier?.traceId || firstTier?.trace_id || priceResp.traceId || priceResp.tracePrice;
            const tierSource = String(firstTier?.source || firstTier?.source_type || firstTier?._source || '').toUpperCase();
            const tierIsUapi = tierSource ? tierSource.includes('UAPI') : isUapi;

            const freshIsLCC = typeof firstTier?.isLCC === 'boolean'
              ? firstTier.isLCC
              : (typeof priceResp.isLCC === 'boolean' ? priceResp.isLCC : (tierIsUapi ? false : true));

            if (freshKey) {
              payload.onwardKeys.key = freshKey;
            }
            if (freshTraceId) {
              payload.onwardKeys.traceId = freshTraceId;
            }
            payload.onwardKeys.isLCC = freshIsLCC;
            payload.onwardKeys.source_type = tierIsUapi ? 'Uapi' : 'Tbo';

            if (firstTier) {
              this.selectedTier.set(firstTier);
              this.flightService.setSelectedFareTier(firstTier);
            }

            this.ssrPayload.set({ ...payload });
            this.flightService.setSsrPayload(payload);

            this.dispatchMakePriceRequestCall(payload);
          } else {
            const msg = priceResp?.message || 'Session expired. Search again.';
            this.triggerFareFailedModal(msg);
          }
        },
        error: (err) => {
          console.warn('Error fetching price details from searchPrices:', err);
          this.triggerFareFailedModal('Session expired. Search again.');
        }
      });
      return;
    }

    this.dispatchMakePriceRequestCall(payload);
  }

  dispatchMakePriceRequestCall(payload: FlightSsrPayload): void {
    if (!payload?.onwardKeys?.key) {
      return;
    }

    const cacheKey = this.getMakePriceCacheKey(payload);

    this.flightService.makePriceRequest(payload).subscribe({
      next: (response) => {
        // Detect if API returned failure or onward is null (e.g. {"data": {"onward": null}})
        const isFailed =
          !response ||
          response.isFailed === true ||
          response.status === false ||
          (response.data && 'onward' in response.data && (response.data.onward === null || response.data.onward === undefined)) ||
          (response && 'onward' in response && (response.onward === null || (response.onward === undefined && !response.FareQuote_Response)));

        if (isFailed) {
          this.flightService.clearMakePriceCache();
          this.stopPriceLockTimer();
          const rawMsg = response?.message;
          const msg = (!rawMsg || rawMsg.toLowerCase().includes('data fetched') || rawMsg.toLowerCase().includes('success'))
            ? 'Session expired. Search again.'
            : rawMsg;
          this.triggerFareFailedModal(msg);
          return;
        }

        const expiresAt = this.flightService.saveMakePriceCache(cacheKey, response);
        this.applyMakePriceSuccessResponse(response);
        this.startPriceLockTimer(expiresAt);
      },
      error: () => {
        this.flightService.clearMakePriceCache();
        this.stopPriceLockTimer();
        this.triggerFareFailedModal('Session expired. Search again.');
      }
    });
  }

  private getMakePriceCacheKey(payload: FlightSsrPayload): string {
    const qParams = this.route.snapshot.queryParamMap;
    return this.flightService.buildMakePriceCacheKey(
      payload,
      this.flightId(),
      qParams.get('returnFlightId') || undefined,
      qParams.get('fareClass') || undefined
    );
  }

  private startPriceLockTimer(expiresAt: number): void {
    this.stopPriceLockTimer();
    const updateRemaining = () => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      this.priceLockRemainingSeconds.set(remaining);
      if (remaining <= 0) {
        this.flightService.clearMakePriceCache();
        this.stopPriceLockTimer();
      }
    };

    updateRemaining();
    this.priceTimerInterval = setInterval(updateRemaining, 1000);
  }

  private stopPriceLockTimer(): void {
    if (this.priceTimerInterval) {
      clearInterval(this.priceTimerInterval);
      this.priceTimerInterval = null;
    }
  }

  private applyMakePriceSuccessResponse(response: any): void {
    const officialKeys = this.flightService.extractMakePriceKeys(response);
    if (officialKeys?.traceId) {
      this.flightService.setMakePriceKeys(officialKeys);
      const currentGen = this.generatedKeys() || {};
      const uapiPaxKeys = officialKeys.passengerKeys || [];

      const updatedKeys = {
        ...currentGen,
        traceId: officialKeys.traceId,
        onwardKey: officialKeys.key !== undefined ? officialKeys.key : currentGen.onwardKey,
        bookingKey: officialKeys.key || officialKeys.traceId || currentGen.bookingKey,
        isLCC: officialKeys.isLCC,
        passengerKeys: uapiPaxKeys.length > 0 ? uapiPaxKeys : currentGen.passengerKeys
      };
      this.generatedKeys.set(updatedKeys);

      if (uapiPaxKeys.length > 0) {
        this.passengersArray.controls.forEach((ctrl, idx) => {
          if (uapiPaxKeys[idx]) {
            ctrl.patchValue({ passengerKey: uapiPaxKeys[idx] });
          }
        });
        this.updateSsrPayloadWithCurrentPassengers();
      }

      const currentPayload = this.ssrPayload();
      if (currentPayload && currentPayload.onwardKeys) {
        const updatedPayload: FlightSsrPayload = {
          ...currentPayload,
          onwardKeys: {
            ...currentPayload.onwardKeys,
            traceId: officialKeys.traceId,
            key: officialKeys.key !== undefined ? officialKeys.key : currentPayload.onwardKeys.key,
            isLCC: officialKeys.isLCC,
            source_type: this.isOnwardUapi() ? 'Uapi' : 'Tbo'
          }
        };
        this.ssrPayload.set(updatedPayload);
        this.flightService.setSsrPayload(updatedPayload);
      }
    }
    const onward = response?.onward || response?.data?.onward || response;
    const fq = onward?.FareQuote_Response || response?.FareQuote_Response;
    const segList = fq?.Results?.Segments?.[0];
    const firstSeg = Array.isArray(segList) ? segList[0] : null;
    const lastSeg = Array.isArray(segList) && segList.length > 0 ? segList[segList.length - 1] : firstSeg;
    const currentFlight = this.flight();

    if (currentFlight && firstSeg) {
      const responseOrigin = firstSeg?.Origin?.Airport?.AirportCode;
      const responseDest = lastSeg?.Destination?.Airport?.AirportCode;
      const currentOrigin = currentFlight?.segments[0]?.departureAirport?.code;
      const currentDest = currentFlight?.segments[currentFlight.segments.length - 1]?.arrivalAirport?.code;

      const isMatchingRoute = !responseOrigin || !currentOrigin ||
        (responseOrigin.toUpperCase() === currentOrigin.toUpperCase() &&
         responseDest?.toUpperCase() === currentDest?.toUpperCase());

      if (isMatchingRoute) {
        if (firstSeg.Airline?.AirlineName) currentFlight.segments[0].airlineName = firstSeg.Airline.AirlineName;
        if (firstSeg.Airline?.FlightNumber) {
          const code = firstSeg.Airline.AirlineCode || '';
          currentFlight.segments[0].flightNumber = `${code} ${firstSeg.Airline.FlightNumber}`.trim();
        }
        if (firstSeg.Craft) currentFlight.segments[0].aircraft = `Airbus A${firstSeg.Craft}`;
        if (firstSeg.Baggage) currentFlight.baggageAllowance.checkIn = firstSeg.Baggage;
        if (firstSeg.CabinBaggage) currentFlight.baggageAllowance.cabin = firstSeg.CabinBaggage;
        this.flight.set({ ...currentFlight });
      }
    }
  }

  triggerFareFailedModal(message?: string): void {
    const fallbackMsg = 'Session expired. Search again.';
    const finalMsg = message && !message.toLowerCase().includes('data fetched') && !message.toLowerCase().includes('success')
      ? message
      : fallbackMsg;
    this.fareFailedErrorMessage.set(finalMsg);
    this.showFareFailedModal.set(true);
    this.redirectCountdown.set(8);

    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
    }

    this.redirectTimer = setInterval(() => {
      const remaining = this.redirectCountdown() - 1;
      if (remaining <= 0) {
        clearInterval(this.redirectTimer);
        this.redirectTimer = null;
        this.returnToSearch();
      } else {
        this.redirectCountdown.set(remaining);
      }
    }, 1000);
  }

  returnToSearch(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(['/flights/results'], {
      queryParams: this.getCurrentSearchQueryParams()
    });
  }

  goToNewSearch(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(['/flights/search'], {
      queryParams: this.getCurrentSearchQueryParams()
    });
  }

  private getCurrentSearchQueryParams(): Record<string, string | number | undefined> {
    const qParams = this.route.snapshot.queryParamMap;
    const ssr = this.ssrPayload() || this.flightService.getSsrPayload();
    const fl = this.flight();
    const todayIso = new Date().toISOString().split('T')[0];

    const origin =
      qParams.get('origin') ||
      ssr?.onwardKeys?.origin ||
      fl?.segments?.[0]?.departureAirport?.code ||
      'DEL';
    const dest =
      qParams.get('dest') ||
      ssr?.onwardKeys?.destination ||
      fl?.segments?.[fl.segments.length - 1]?.arrivalAirport?.code ||
      'BOM';
    const depDate = qParams.get('depDate') || fl?.segments?.[0]?.departureTime?.split('T')?.[0] || todayIso;
    const retDate =
      qParams.get('retDate') ||
      this.returnFlight()?.segments?.[0]?.departureTime?.split('T')?.[0] ||
      undefined;
    const trip = qParams.get('trip') || (retDate || this.returnFlight() ? 'ROUND_TRIP' : 'ONE_WAY');

    const paxList = this.passengersList();
    const adultsCount = qParams.get('adults')
      || (paxList.length > 0 ? paxList.filter(p => p.type === 'ADULT').length || 1 : 1);
    const childrenCount = qParams.get('children')
      || (paxList.filter(p => p.type === 'CHILD').length || undefined);
    const infantsCount = qParams.get('infants')
      || (paxList.filter(p => p.type === 'INFANT').length || undefined);

    return {
      origin,
      dest,
      depDate,
      retDate: trip === 'ROUND_TRIP' && retDate ? retDate : undefined,
      trip,
      adults: adultsCount,
      children: childrenCount,
      infants: infantsCount,
      cabin: qParams.get('cabin') || 'Economy',
      fare: (qParams.get('fare') || 'regular').toLowerCase()
    };
  }

  ngOnDestroy(): void {
    this.stopPriceLockTimer();
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    if (this.formSub) {
      this.formSub.unsubscribe();
    }
  }

  // Excess Baggage Handlers (Multi-passenger supported)
  setActiveBaggagePassenger(index: number): void {
    if (index >= 0 && index < this.passengersList().length) {
      this.activeBaggagePassengerIndex.set(index);
    }
  }

  selectBaggageForPax(passengerIndex: number, baggage: SsrBaggageOption): void {
    const current = this.selectedBaggageMap()[passengerIndex];
    const updated = { ...this.selectedBaggageMap() };

    if (current?.Code === baggage.Code) {
      updated[passengerIndex] = null;
    } else {
      updated[passengerIndex] = baggage;
    }
    this.selectedBaggageMap.set(updated);
  }

  getBaggageForPax(passengerIndex: number): SsrBaggageOption | null {
    return this.selectedBaggageMap()[passengerIndex] || null;
  }

  clearBaggageForPax(passengerIndex: number, event?: Event): void {
    if (event) event.stopPropagation();
    const updated = { ...this.selectedBaggageMap() };
    updated[passengerIndex] = null;
    this.selectedBaggageMap.set(updated);
  }

  applyBaggageToAllPassengers(baggage: SsrBaggageOption, event?: Event): void {
    if (event) event.stopPropagation();
    const paxList = this.passengersList();
    const updated: Record<number, SsrBaggageOption | null> = {};
    paxList.forEach(p => {
      updated[p.index] = baggage;
    });
    this.selectedBaggageMap.set(updated);
  }

  clearAllBaggage(): void {
    this.selectedBaggageMap.set({});
  }

  selectBaggage(baggage: SsrBaggageOption): void {
    this.selectBaggageForPax(this.activeBaggagePassengerIndex(), baggage);
  }

  // TBO and UAPI Baggage Selection Handlers
  onTboBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }

  onUapiBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }

  onReturnTboBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }

  onReturnUapiBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }

  // TBO and UAPI Meal Selection Handlers
  onTboMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }

  onUapiMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }

  onReturnTboMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }

  onReturnUapiMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }

  private persistSsrSelections(): void {
    this.flightService.setSsrSelections({
      seat: null,
      baggage: this.selectedBaggage(),
      meal: this.selectedMeal(),
      baggages: this.selectedBaggageMap(),
      meals: this.selectedMealMap(),
      returnBaggages: this.selectedReturnBaggageMap(),
      returnMeals: this.selectedReturnMealMap(),
      specialServices: this.selectedSpecialServices()
    });
  }

  // Meal Selection Handlers (Integrated with reusable MealSelectionComponent)
  onMealSelectionChanged(event: {
    passengerIndex: number;
    meal: SsrMealOption | null;
    allMeals: Record<number, SsrMealOption | null>;
    totalMealPrice: number;
  }): void {
    this.selectedMealMap.set(event.allMeals);
  }

  selectMeal(meal: SsrMealOption): void {
    const current = this.selectedMealMap()[0];
    const updated = { ...this.selectedMealMap() };
    if (current?.Code === meal.Code) {
      updated[0] = null;
    } else {
      updated[0] = meal;
    }
    this.selectedMealMap.set(updated);
  }

  // Special Service Handlers
  toggleSpecialService(service: SsrSpecialService): void {
    const current = this.selectedSpecialServices();
    const idx = current.findIndex(s => s.Code === service.Code);
    if (idx >= 0) {
      this.selectedSpecialServices.set(current.filter(s => s.Code !== service.Code));
    } else {
      this.selectedSpecialServices.set([...current, service]);
    }
  }

  isServiceSelected(code: string): boolean {
    return this.selectedSpecialServices().some(s => s.Code === code);
  }

  // Promo Code Handlers
  applyCoupon(codeToApply?: string): void {
    const code = (codeToApply || this.couponInput()).trim().toUpperCase();
    if (!code) return;

    if (code === 'MMTFLY' || code === 'FLIGHT400' || code === 'MMTSBT') {
      this.appliedCoupon.set(code);
      this.couponDiscount.set(350);
      this.couponMessage.set(`Awesome! Promo code ${code} applied. You saved ₹350!`);
    } else {
      this.appliedCoupon.set(null);
      this.couponDiscount.set(0);
      this.couponMessage.set('Invalid promo code. Try MMTFLY for ₹350 off!');
    }
  }

  removeCoupon(): void {
    this.appliedCoupon.set(null);
    this.couponDiscount.set(0);
    this.couponMessage.set(null);
    this.couponInput.set('');
  }

  toggleTaxBreakup(): void {
    this.showTaxBreakup.update(v => !v);
  }

  toggleSsrJson(): void {
    this.showSsrPayloadJson.update((v) => !v);
  }

  togglePriceResponseJson(): void {
    this.showPriceResponseJson.update((v) => !v);
  }

  validatePassengerAndGstForms(): boolean {
    // Auto-sync primary contact with passenger 1 if either is filled
    const firstPaxCtrl = this.passengersArray.at(0);
    if (firstPaxCtrl) {
      if (!firstPaxCtrl.get('email')?.value && this.passengerForm.get('contactEmail')?.value) {
        firstPaxCtrl.patchValue({ email: this.passengerForm.get('contactEmail')?.value });
      }
      if (!firstPaxCtrl.get('contactNo')?.value && this.primaryContactPhone()) {
        firstPaxCtrl.patchValue({
          contactNo: this.primaryContactPhone(),
          countryCode: this.primaryCountryCode()
        });
      }
      if (!this.passengerForm.get('contactEmail')?.value && firstPaxCtrl.get('email')?.value) {
        this.passengerForm.patchValue({ contactEmail: firstPaxCtrl.get('email')?.value });
      }
      if (!this.primaryContactPhone() && firstPaxCtrl.get('contactNo')?.value) {
        this.primaryContactPhone.set(firstPaxCtrl.get('contactNo')?.value);
        this.primaryCountryCode.set(firstPaxCtrl.get('countryCode')?.value || '91');
      }
    }

    // 1. Validate Traveller Form & Primary Contact details
    this.passengerFormSubmitted.set(true);
    this.isPrimaryPhoneTouched.set(true);
    this.passengerForm.markAllAsTouched();
    if (this.passengerForm.invalid || !this.primaryContactPhone()) {
      this.isTravellerInfoCollapsed.set(false);
      this.tabValidationMessage.set(
        'Please enter all required passenger names and contact details in the Traveller Details section.'
      );
      if (typeof document !== 'undefined') {
        const el = document.getElementById('passenger-details-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return false;
    }

    // 2. Validate GST Details directly (GSTIN*, Name*, GST Address*, GST Contact*)
    this.gstFormSubmitted.set(true);
    this.gstForm.markAllAsTouched();
    const contactVal = (this.gstContactPhone() || '').trim();
    const contactCtrl = this.gstForm.get('contactNumber');
    if (contactCtrl && contactCtrl.value !== contactVal) {
      contactCtrl.setValue(contactVal);
    }
    if (this.gstForm.invalid || !contactVal || !this.isPhoneValid(contactVal)) {
      this.isGstDetailsCollapsed.set(false);
      this.tabValidationMessage.set(
        'Please enter all required GST details (GSTIN, Name, GST Address, and a valid 10-digit GST Contact) in the GST section.'
      );
      if (typeof document !== 'undefined') {
        const el = document.getElementById('gst-details-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return false;
    }

    return true;
  }

  goToReviewStep(): void {
    this.activeMainStep.set('review');
    this.tabValidationMessage.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { step: 'review' },
      queryParamsHandling: 'merge',
      replaceUrl: false
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  goToAddonsStep(): void {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }

    if (!this.isReviewFormValid()) {
      this.validatePassengerAndGstForms();
      return;
    }

    this.tabValidationMessage.set(null);
    this.updateSsrPayloadWithCurrentPassengers();
    this.activeMainStep.set('addons');
    this.activeTab.set('baggage');
    this.visitedTabs.update((v) => ({ ...v, baggage: true }));

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { step: 'addons', tab: 'baggage' },
      queryParamsHandling: 'merge',
      replaceUrl: false
    });

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  proceedToPassengerDetails(): void {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }

    if (!this.isReviewFormValid() || !this.validatePassengerAndGstForms()) {
      this.activeMainStep.set('review');
      return;
    }

    this.tabValidationMessage.set(null);
    this.updateSsrPayloadWithCurrentPassengers();

    const payload = this.ssrPayload() || this.flightService.getSsrPayload();
    const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
    const onwardPrice = priceResp?.onward || priceResp?.data?.onward || priceResp?.data || priceResp;
    const isUapi = this.isOnwardUapi();

    const officialKeys = this.flightService.getMakePriceKeys()
      || this.flightService.extractMakePriceKeys(priceResp);

    const makePriceTraceId = officialKeys?.traceId
      || (isUapi ? '' : (this.generatedKeys()?.traceId || payload?.onwardKeys?.traceId || ''));
    const makePriceKey = officialKeys ? officialKeys.key : (this.generatedKeys()?.onwardKey !== undefined ? this.generatedKeys().onwardKey : (payload?.onwardKeys?.key || ''));
    const isLcc = officialKeys ? officialKeys.isLCC : (this.generatedKeys()?.isLCC !== undefined ? this.generatedKeys().isLCC : (payload?.onwardKeys?.isLCC ?? true));

    let makePricePaxKeys: string[] = officialKeys?.passengerKeys || [];
    if (makePricePaxKeys.length === 0) {
      const optServices = onwardPrice?.priceRequestResponse?.AirPriceResult?.OptionalServices
        || onwardPrice?.AirPriceResult?.OptionalServices
        || priceResp?.AirPriceResult?.OptionalServices;
      if (Array.isArray(optServices) && optServices.length > 0) {
        makePricePaxKeys = optServices.map((p: any) => p?.Key || p?.BookingTravelerRef || p?.traveller?.[0]?.BookingTravelerRef).filter(Boolean);
      }
      if (makePricePaxKeys.length === 0) {
        const pricingInfo = onwardPrice?.priceRequestResponse?.AirPriceResult?.AirPricingInfo
          || onwardPrice?.AirPriceResult?.AirPricingInfo;
        const infoList = Array.isArray(pricingInfo) ? pricingInfo : (pricingInfo ? [pricingInfo] : []);
        infoList.forEach((info: any) => {
          const pTypes = info?.['air:PassengerType'] || info?.PassengerType;
          const pList = Array.isArray(pTypes) ? pTypes : (pTypes ? [pTypes] : []);
          pList.forEach((pt: any) => {
            const k = pt?.BookingTravelerRef || pt?.['$']?.BookingTravelerRef || pt?.Key || pt?.['$']?.Key;
            if (k && !makePricePaxKeys.includes(k)) makePricePaxKeys.push(k);
          });
        });
      }
    }

    const officialReturn = this.flightService.getMakePriceReturnKeys();
    const effectivePayload: FlightSsrPayload = {
      ...(payload || {
        onwardKeys: {
          key: makePriceKey,
          traceId: makePriceTraceId,
          source_type: isUapi ? 'Uapi' : 'Tbo',
          origin: this.flight()?.segments[0]?.departureAirport?.code || 'DEL',
          destination: this.flight()?.segments[this.flight()!.segments.length - 1]?.arrivalAirport?.code || 'BOM'
        },
        passengerDetails: []
      }),
      onwardKeys: {
        ...(payload?.onwardKeys || {
          key: makePriceKey,
          traceId: makePriceTraceId,
          source_type: isUapi ? 'Uapi' : 'Tbo',
          origin: this.flight()?.segments[0]?.departureAirport?.code || 'DEL',
          destination: this.flight()?.segments[this.flight()!.segments.length - 1]?.arrivalAirport?.code || 'BOM'
        }),
        source_type: isUapi ? 'Uapi' : 'Tbo',
        ...(makePriceTraceId ? { traceId: makePriceTraceId, key: makePriceKey, isLCC: isLcc } : {})
      },
      ...(payload?.returnKeys || officialReturn
        ? {
            returnKeys: {
              ...(payload?.returnKeys || {
                key: officialReturn?.key || '',
                traceId: officialReturn?.traceId || '',
                source_type: this.isReturnUapi() ? 'Uapi' : 'Tbo',
                origin: this.returnFlight()?.segments[0]?.departureAirport?.code || 'BOM',
                destination: this.returnFlight()?.segments[this.returnFlight()!.segments.length - 1]?.arrivalAirport?.code || 'DEL'
              }),
              ...(officialReturn?.traceId
                ? {
                    traceId: officialReturn.traceId,
                    key: officialReturn.key,
                    isLCC: officialReturn.isLCC
                  }
                : {})
            }
          }
        : {})
    };
    this.ssrPayload.set(effectivePayload);
    this.flightService.setSsrPayload(effectivePayload);

    const effectiveGeneratedKeys = {
      ...(this.generatedKeys() || {}),
      onwardKey: makePriceKey,
      traceId: makePriceTraceId,
      returnKey: officialReturn?.key || effectivePayload.returnKeys?.key || this.generatedKeys()?.returnKey || '',
      returnTraceId: officialReturn?.traceId || effectivePayload.returnKeys?.traceId || this.generatedKeys()?.returnTraceId || '',
      bookingKey: makePriceKey || makePriceTraceId || '',
      isLCC: isLcc,
      passengerKeys: makePricePaxKeys.length > 0 ? makePricePaxKeys : (this.generatedKeys()?.passengerKeys || payload?.passengerDetails?.map((p: any) => p.Key))
    };
    this.generatedKeys.set(effectiveGeneratedKeys);

    const selections = {
      seat: null,
      baggage: this.selectedBaggage(),
      meal: this.selectedMeal(),
      baggages: this.selectedBaggageMap(),
      meals: this.selectedMealMap(),
      returnBaggages: this.selectedReturnBaggageMap(),
      returnMeals: this.selectedReturnMealMap(),
      specialServices: this.selectedSpecialServices()
    };
    this.flightService.setSsrSelections(selections);

    const gstData: GstDetails = {
      useGst: true,
      gstin: (this.gstForm.get('gstin')?.value || '').trim().toUpperCase(),
      companyName: (this.gstForm.get('companyName')?.value || '').trim(),
      companyAddress: (this.gstForm.get('companyAddress')?.value || '').trim(),
      contactNumber: (this.gstContactPhone() || '').trim(),
      countryCode: this.gstContactCountryCode() || '91'
    };

    this.flightService.setGstDetails(gstData);

    const ssrData = this.flightSsr();

    this.router.navigate(['/flights/passenger-details', this.flightId()], {
      state: {
        ssrPayload: effectivePayload,
        selectedTier: this.selectedTier() || this.flightService.getSelectedFareTier(),
        seatMapData: ssrData?.SeatDynamic ? ssrData : (this.flightService.seatMapResponse() || null),
        flight: this.flight(),
        returnFlight: this.returnFlight(),
        selections,
        passengers: this.passengersArray.value,
        contactEmail: this.passengerForm.get('contactEmail')?.value,
        contactPhone: this.primaryContactPhone(),
        contactCountryCode: this.primaryCountryCode(),
        gstDetails: gstData,
        priceRequestResponse: priceResp,
        generatedKeys: effectiveGeneratedKeys,
        passengerDetails: effectivePayload.passengerDetails,
        pricing: {
          baseFare: this.baseFare(),
          taxes: this.taxes(),
          addonsTotal: this.totalAddons(),
          discount: this.couponDiscount(),
          grandTotal: this.grandTotal()
        }
      }
    });
  }

  backToResults(): void {
    this.returnToSearch();
  }

  onPrevStep(): void {
    if (this.activeMainStep() === 'review') {
      this.backToResults();
      return;
    }

    // When in Add-on Services: move backwards tab-by-tab strictly one by one
    switch (this.activeTab()) {
      case 'baggage':
        this.goToReviewStep();
        break;
      case 'meals':
        this.goToNextAddonTab('baggage');
        break;
      case 'rules':
      default:
        this.goToNextAddonTab('meals');
        break;
    }
  }

  onNextStep(): void {
    if (this.activeMainStep() === 'review') {
      if (!this.isReviewFormValid()) {
        this.validatePassengerAndGstForms();
        return;
      }
      this.goToAddonsStep();
      return;
    }

    // When in Add-on Services: proceed tab-by-tab strictly one by one
    switch (this.activeTab()) {
      case 'baggage':
        this.goToNextAddonTab('meals');
        break;
      case 'meals':
        this.goToNextAddonTab('rules');
        break;
      case 'rules':
      default:
        this.proceedToPassengerDetails();
        break;
    }
  }

  getNextStepLabel(): string {
    if (this.activeMainStep() === 'review') {
      return 'Continue to Add-on Services';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'Continue to Meals';
      case 'meals':
        return 'Continue to Fare Rules';
      case 'rules':
      default:
        return 'Proceed to Seat Selection';
    }
  }

  getSidebarNextLabel(): string {
    if (this.activeMainStep() === 'review') {
      return 'CONTINUE TO ADD-ONS';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'NEXT: MEALS';
      case 'meals':
        return 'NEXT: FARE RULES';
      case 'rules':
      default:
        return 'SEAT SELECTION';
    }
  }

  getNextStepTitle(): string {
    if (this.activeMainStep() === 'review') {
      return !this.isReviewFormValid()
        ? 'Please fill all required traveller and GST details to proceed'
        : 'Continue to Add-on Services';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'Proceed to In-flight Dining (Meals)';
      case 'meals':
        return 'Proceed to Airline Fare Rules';
      case 'rules':
      default:
        return 'Proceed to Seat Selection';
    }
  }

  getPrevStepLabel(): string {
    if (this.activeMainStep() === 'review') {
      return 'Back to Flight Selection';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'Back to Review Itinerary';
      case 'meals':
        return 'Back to Excess Baggage';
      case 'rules':
      default:
        return 'Back to In-flight Meals';
    }
  }

  getPrevStepShortLabel(): string {
    if (this.activeMainStep() === 'review') {
      return 'Results';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'Itinerary';
      case 'meals':
        return 'Baggage';
      case 'rules':
      default:
        return 'Meals';
    }
  }

  getPrevStepTitle(): string {
    if (this.activeMainStep() === 'review') {
      return 'Back to Flight Selection (Results)';
    }
    switch (this.activeTab()) {
      case 'baggage':
        return 'Back to Review Itinerary & Travellers';
      case 'meals':
        return 'Back to Excess Baggage';
      case 'rules':
      default:
        return 'Back to In-flight Meals';
    }
  }

  getAddonStepPillText(): string {
    switch (this.activeTab()) {
      case 'baggage':
        return 'Step 3 of 5 • Add-ons (Baggage)';
      case 'meals':
        return 'Step 3 of 5 • Add-ons (Meals)';
      case 'rules':
      default:
        return 'Step 3 of 5 • Add-ons (Fare Rules)';
    }
  }

  private loadDetails(id: string): void {
    const qParams = this.route.snapshot.queryParamMap;
    const qKey = qParams.get('key');
    const qFareClass = qParams.get('fareClass');
    const qPrice = Number(qParams.get('price'));
    const qSource = qParams.get('source');
    const qTraceId = qParams.get('traceId');
    const qOrigin = qParams.get('origin') || 'DEL';
    const qDest = qParams.get('dest') || 'BOM';
    const qFlightNo = qParams.get('flightNumber');
    const qAirlineCode = qParams.get('airlineCode');
    const qAirlineName = qParams.get('airlineName');
    const qDepTime = qParams.get('depTime');
    const qArrTime = qParams.get('arrTime');
    const qDuration = Number(qParams.get('duration'));

    // 1. Check history.state?.selectedTier or stored tier
    const stateTier = history.state?.selectedTier || this.flightService.getSelectedFareTier();
    if (stateTier) {
      this.selectedTier.set(stateTier);
    }

    // 2. Check history.state?.flight
    let flightToLoad: FlightOffer | null = (history.state?.flight as FlightOffer) || null;

    // 3. Check flightService.selectedFlight()
    if (!flightToLoad) {
      flightToLoad = this.flightService.selectedFlight();
    }

    // 4. Check flightService.getSelectedFlight() (persisted in session/local storage)
    if (!flightToLoad) {
      flightToLoad = this.flightService.getSelectedFlight();
    }

    // 5. Check flightService.searchResults() by id or unique_id
    if (!flightToLoad) {
      const cleanId = id.replace(/^(ON|RET)-/, '');
      flightToLoad = this.flightService.searchResults().find(f => 
        f.id === id || f.unique_id === id || f.unique_id === cleanId || f.id.replace(/^(ON|RET)-/, '') === cleanId
      ) || null;
    }

    // 6. Check cached searches in searchCache
    if (!flightToLoad) {
      flightToLoad = this.flightService.findFlightInSearchCache(id);
    }

    if (flightToLoad) {
      const cloned: FlightOffer = JSON.parse(JSON.stringify(flightToLoad));
      if (qFareClass) cloned.fareClass = qFareClass;
      if (qPrice && qPrice > 0) {
        cloned.price.total = qPrice;
        cloned.price.basePrice = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(qPrice * 0.8);
        cloned.price.taxes = stateTier?.taxes ? Number(stateTier.taxes) : (qPrice - cloned.price.basePrice);
      }
      if (qSource) cloned.source_type = qSource;
      if (qKey) {
        cloned.trace_option = qKey;
        cloned.traceOption = qKey;
      }
      if (qTraceId) {
        cloned.tracePrice = qTraceId;
        cloned.traceSearch = qTraceId;
      }
      const qIsLcc = qParams.get('isLCC');
      if (qIsLcc !== null) {
        cloned.isLCC = qIsLcc === 'true';
      }
      this.flight.set(cloned);
      this.flightService.setSelectedFlight(cloned);
      this.isLoading.set(false);

      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(
          cloned,
          stateTier || undefined,
          this.generatedKeys()?.passengerDetails || undefined,
          this.returnFlight() || undefined
        );
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
      }
      return;
    }

    // 7. Fallback constructed specifically from the URL query parameters
    const originAirport = POPULAR_AIRPORTS_FALLBACK.find(a => a.code === qOrigin) || { code: qOrigin, city: qOrigin === 'DEL' ? 'Delhi' : qOrigin, airport: `${qOrigin} Airport`, country: 'India' };
    const destAirport = POPULAR_AIRPORTS_FALLBACK.find(a => a.code === qDest) || { code: qDest, city: qDest === 'BOM' ? 'Mumbai' : qDest, airport: `${qDest} Airport`, country: 'India' };
    const total = qPrice || 5239;
    const base = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(total * 0.8);
    const taxes = stateTier?.taxes ? Number(stateTier.taxes) : (total - base);

    const fallbackFlight: FlightOffer = {
      id,
      unique_id: id.replace(/^(ON|RET)-/, ''),
      segments: [{
        flightNumber: qFlightNo || '6E 204',
        airlineCode: qAirlineCode || '6E',
        airlineName: qAirlineName || 'IndiGo',
        departureAirport: {
          code: originAirport.code,
          name: originAirport.airport,
          city: originAirport.city,
          country: originAirport.country,
          terminal: '1D'
        },
        arrivalAirport: {
          code: destAirport.code,
          name: destAirport.airport,
          city: destAirport.city,
          country: destAirport.country,
          terminal: '2'
        },
        departureTime: qDepTime || '07:15',
        arrivalTime: qArrTime || '09:30',
        durationMinutes: qDuration || 135,
        aircraft: 'Airbus A320'
      }],
      totalDurationMinutes: qDuration || 135,
      stops: 0,
      cabinClass: (qParams.get('cabin') as any) || 'ECONOMY',
      fareClass: qFareClass || 'Corporate Value',
      price: { basePrice: base, taxes, total, currency: 'INR' },
      availableSeats: 9,
      refundable: true,
      baggageAllowance: { cabin: '', checkIn: '' },
      source_type: qSource || 'TBO',
      tracePrice: qTraceId || '',
      traceSearch: qTraceId || '',
      trace_option: qKey || '',
      traceOption: qKey || ''
    };

    this.flight.set(fallbackFlight);
    this.flightService.setSelectedFlight(fallbackFlight);
    if (!this.ssrPayload()) {
      const payload = this.flightService.createSsrPayload(
        fallbackFlight,
        stateTier || undefined,
        this.generatedKeys()?.passengerDetails || undefined
      );
      this.ssrPayload.set(payload);
      this.flightService.setSsrPayload(payload);
    }
    this.isLoading.set(false);
  }

  formatRuleTimeframe(rule: MiniFareRuleItem): string {
    const unit = (rule.Unit || 'HOURS').toLowerCase();
    if (rule.From && rule.To) {
      return `${rule.From} to ${rule.To} ${unit} before departure`;
    }
    if (rule.From && !rule.To) {
      return `More than ${rule.From} ${unit} before departure`;
    }
    return 'Before departure';
  }

  formatTerminal(terminal?: string): string {
    if (!terminal || !terminal.trim()) return '';
    const t = terminal.trim();
    if (t.toLowerCase().startsWith('terminal')) {
      return t;
    }
    if (t.toLowerCase().startsWith('t-') || t.toLowerCase().startsWith('t ')) {
      return `Terminal ${t.substring(2).trim()}`;
    }
    return `Terminal ${t}`;
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (target) {
      target.style.display = 'none';
      const fallback = target.nextElementSibling as HTMLElement | null;
      if (fallback) {
        fallback.style.display = 'flex';
      }
    }
  }
}
