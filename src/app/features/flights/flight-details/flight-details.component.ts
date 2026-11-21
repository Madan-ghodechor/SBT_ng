import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { FlightService, POPULAR_AIRPORTS_FALLBACK } from '../services/flight.service';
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

export type AddonTab = 'baggage' | 'meals' | 'services' | 'rules';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    JsonPipe,
    CurrencyFormatPipe,
    DurationPipe,
    LoadingSpinnerComponent,
    PhoneInputComponent,
    TboBaggageSelectionComponent,
    UapiBaggageSelectionComponent,
    TboMealSelectionComponent,
    UapiMealSelectionComponent
  ],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.scss'
})
export class FlightDetailsComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly flightService = inject(FlightService);
  private readonly fb = inject(FormBuilder);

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

  // Grouped Passenger Form mapped to Carried Generated Keys
  readonly passengerForm: FormGroup = this.fb.group({
    contactEmail: ['madan.ghodechor@cotrav.co', [Validators.required, Validators.email]],
    passengers: this.fb.array([])
  });

  get passengersArray(): FormArray {
    return this.passengerForm.get('passengers') as FormArray;
  }

  // GST Details Form for Corporate & Business Booking
  readonly gstFormSubmitted = signal<boolean>(false);
  readonly gstContactPhone = signal<string>('');
  readonly gstContactCountryCode = signal<string>('91');

  readonly gstForm: FormGroup = this.fb.group({
    gstin: ['01DNRPG5170A1Z5', [Validators.required, Validators.minLength(15), Validators.maxLength(15)]],
    companyName: ['BAI', [Validators.required, Validators.minLength(2)]],
    companyAddress: ['Baner pune', [Validators.required, Validators.minLength(5)]],
    contactNumber: ['9309804106']
  });

  onGstinInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input) {
      const upper = input.value.toUpperCase().replace(/[^0-9A-Z]/g, '');
      input.value = upper;
      this.gstForm.patchValue({ gstin: upper }, { emitEvent: false });
    }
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
    const formPassengers = this.passengersArray?.value;
    const carried = this.groupedPassengerKeys().all;
    if (Array.isArray(formPassengers) && formPassengers.length > 0) {
      return formPassengers.map((p: any, idx: number) => {
        const matchingCarried = Array.isArray(carried) ? carried[idx] : null;
        return {
          index: idx,
          name: `${p.title || 'Mr'} ${p.firstName || ('Passenger ' + (idx + 1))} ${p.lastName || ''}`.trim(),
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
    const defaultTitle = isChild || isInfant ? 'Master' : 'Mr';
    const defaultDob = isChild ? '2016-01-01' : (isInfant ? '2024-01-01' : '1990-01-01');

    return this.fb.group({
      passengerKey: [key],
      passengerCode: [code],
      type: [type, Validators.required],
      title: [defaultTitle, Validators.required],
      firstName: ['Madan', [Validators.required, Validators.minLength(2)]],
      lastName: ['Ghodechor', [Validators.required, Validators.minLength(2)]],
      gender: ['Male', Validators.required],
      dateOfBirth: [defaultDob, Validators.required],
      email: ['madan.ghodechor@cotrav.co', [Validators.email]],
      countryCode: ['91'],
      contactNo: ['9309804106']
    });
  }

  populatePassengerFormFromKeys(): void {
    const navState = history.state || {};
    if (Array.isArray(navState.passengers) && navState.passengers.length > 0) {
      this.passengersArray.clear();
      navState.passengers.forEach((p: any, idx: number) => {
        const grp = this.createPassengerGroup(p.type || 'ADULT', p.passengerKey || '', p.passengerCode || 'ADT', idx);
        grp.patchValue({
          title: p.title || 'Mr',
          firstName: p.firstName || '',
          lastName: p.lastName || '',
          gender: p.gender || 'Male',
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

  // Fare verification failure / Session Expired Modal
  readonly showFareFailedModal = signal<boolean>(false);
  readonly fareFailedErrorMessage = signal<string>('');
  readonly redirectCountdown = signal<number>(8);
  private redirectTimer: any = null;

  // Main Stepper Step: Step 2 ('review' - Review Itinerary & Travellers) vs Step 3 ('addons' - Add-on Services)
  readonly activeMainStep = signal<'review' | 'addons'>('review');

  // MakeMyTrip Add-ons Navigation Tab (Mandatory to review before proceeding to passenger details)
  readonly ADDON_TABS: readonly AddonTab[] = ['baggage', 'meals', 'services', 'rules'];
  readonly activeTab = signal<AddonTab>('baggage');
  readonly visitedTabs = signal<Record<AddonTab, boolean>>({
    baggage: true,
    meals: false,
    services: false,
    rules: false
  });
  readonly tabValidationMessage = signal<string | null>(null);

  readonly visitedTabCount = computed(() => {
    const v = this.visitedTabs();
    return (v.baggage ? 1 : 0) + (v.meals ? 1 : 0) + (v.services ? 1 : 0) + (v.rules ? 1 : 0);
  });

  readonly allAddonTabsVisited = computed(() => {
    const v = this.visitedTabs();
    return v.baggage && v.meals && v.services && v.rules;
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
    this.visitedTabs.update(v => ({ ...v, [tab]: true }));
    if (this.allAddonTabsVisited()) {
      this.tabValidationMessage.set(null);
    }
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
  readonly selectedReturnMealMap = signal<Record<number, any>>({});

  // Active sector tab for Add-ons (Round-trip)
  readonly activeAddonSector = signal<'onward' | 'return'>('onward');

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

        const desc = String(m.AirlineDescription || m.Code).toUpperCase();
        const isVeg = desc.includes('VEG') || desc.includes('JAIN') || desc.includes('VEGAN') ||
          ['AVML', 'VJML', 'VGML', 'VLML', 'VOML', 'HNML', 'DBML', 'GFML', 'KSML', 'LCML', 'LFML', 'LSML'].includes(m.Code);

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

  // Mini Fare Rules directly from FareQuote_Response or FareRule_Response
  readonly miniFareRules = computed<MiniFareRuleItem[]>(() => {
    const rawMini = this.fareQuote()?.Results?.MiniFareRules?.[0];
    if (Array.isArray(rawMini) && rawMini.length > 0) {
      return rawMini;
    }
    const rulesFromFareRule = this.fareRule()?.FareRules?.[0]?.MiniFareRules?.Rules;
    if (Array.isArray(rulesFromFareRule) && rulesFromFareRule.length > 0) {
      return rulesFromFareRule.map((r: any) => ({
        JourneyPoints: `${this.flight()?.segments[0]?.departureAirport?.code}-${this.flight()?.segments[0]?.arrivalAirport?.code}`,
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
    const rules = this.fareRule()?.FareRules;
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

  readonly grandTotal = computed(() => {
    const gross = this.baseFare() + this.taxes() + this.totalAddons();
    return Math.max(0, gross - this.couponDiscount());
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || 'FL-101';
    this.flightId.set(id);

    if (history.state?.openAddons) {
      this.activeMainStep.set('addons');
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
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || activePayload.onwardKeys.traceId,
          source_type: activePayload.onwardKeys.source_type || 'Tbo',
          origin: activePayload.onwardKeys.destination,
          destination: activePayload.onwardKeys.origin,
          isLCC: activePayload.onwardKeys.isLCC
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
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || qTraceId || '',
          source_type: qParams.get('source') || 'Tbo',
          origin: qParams.get('dest') || 'BOM',
          destination: qParams.get('origin') || 'DEL',
          isLCC: qIsLcc !== null ? qIsLcc === 'true' : undefined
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

    // Hydrate GST Details if present
    const carriedGst = history.state?.gstDetails || this.flightService.getGstDetails();
    if (carriedGst) {
      this.gstForm.patchValue({
        gstin: carriedGst.gstin || '',
        companyName: carriedGst.companyName || '',
        companyAddress: carriedGst.companyAddress || '',
        contactNumber: carriedGst.contactNumber || ''
      });
      if (carriedGst.contactNumber) {
        this.gstContactPhone.set(carriedGst.contactNumber);
      }
      if (carriedGst.countryCode) {
        this.gstContactCountryCode.set(carriedGst.countryCode);
      }
    }

    const returnId = this.route.snapshot.queryParamMap.get('returnFlightId');
    if (returnId) {
      const retCached = this.flightService.returnSearchResults().find(f => f.id === returnId)
        || this.flightService.selectedReturnFlight();
      if (retCached) {
        this.returnFlight.set(retCached);
      }
    }

    this.loadDetails(id);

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
          const rawMsg = response?.message;
          const msg = (!rawMsg || rawMsg.toLowerCase().includes('data fetched') || rawMsg.toLowerCase().includes('success'))
            ? 'Session expired. Search again.'
            : rawMsg;
          this.triggerFareFailedModal(msg);
          return;
        }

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
      },
      error: () => {
        this.triggerFareFailedModal('Session expired. Search again.');
      }
    });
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

    const qParams = this.route.snapshot.queryParamMap;
    const origin = qParams.get('origin') || this.flight()?.segments[0]?.departureAirport?.code || 'DEL';
    const dest = qParams.get('dest') || this.flight()?.segments[this.flight()!.segments.length - 1]?.arrivalAirport?.code || 'BOM';
    const depDate = qParams.get('depDate') || '2026-11-10';

    this.router.navigate(['/flights/results'], {
      queryParams: {
        origin,
        dest,
        depDate,
        trip: qParams.get('trip') || 'ONE_WAY',
        adults: qParams.get('adults') || 1,
        cabin: qParams.get('cabin') || 'ECONOMY',
        fare: qParams.get('fare') || 'REGULAR'
      }
    });
  }

  goToNewSearch(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(['/flights/search']);
  }

  ngOnDestroy(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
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
    }
  }

  onUapiBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedBaggageMap.set(event.allBaggage);
    }
  }

  onReturnTboBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
    }
  }

  onReturnUapiBaggageChanged(event: any): void {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
    }
  }

  // TBO and UAPI Meal Selection Handlers
  onTboMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
    }
  }

  onUapiMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
    }
  }

  onReturnTboMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
    }
  }

  onReturnUapiMealChanged(event: any): void {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
    }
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
    if (this.passengerForm.invalid || !this.primaryContactPhone()) {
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
    const contactVal = this.gstForm.get('contactNumber')?.value || this.gstContactPhone();
    if (this.gstForm.invalid || !contactVal) {
      this.tabValidationMessage.set(
        'Please enter all required GST details (GSTIN, Name, GST Address, and GST Contact) in the GST section.'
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
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  goToAddonsStep(): void {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }

    this.tabValidationMessage.set(null);
    this.updateSsrPayloadWithCurrentPassengers();
    this.activeMainStep.set('addons');

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  proceedToPassengerDetails(): void {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }

    if (!this.validatePassengerAndGstForms()) {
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
      }
    };
    this.ssrPayload.set(effectivePayload);
    this.flightService.setSsrPayload(effectivePayload);

    const effectiveGeneratedKeys = {
      ...(this.generatedKeys() || {}),
      onwardKey: makePriceKey,
      traceId: makePriceTraceId,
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
      contactNumber: (this.gstForm.get('contactNumber')?.value || this.gstContactPhone() || '').trim(),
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
    if (this.activeMainStep() === 'addons') {
      this.goToReviewStep();
    } else {
      this.backToResults();
    }
  }

  onNextStep(): void {
    if (this.activeMainStep() === 'review') {
      this.goToAddonsStep();
    } else {
      this.proceedToPassengerDetails();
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
