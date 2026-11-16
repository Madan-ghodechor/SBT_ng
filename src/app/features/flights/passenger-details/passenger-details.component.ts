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
  GstDetails
} from '../models/flight.model';
import { BookingRequest } from '../../booking/models/booking.model';
import { PhoneInputComponent } from '../../../shared/components/phone-input/phone-input.component';
import { SeatMapComponent } from '../components/seat-map/seat-map.component';
import { CurrencyFormatPipe } from '../../../shared/pipes/currency-format.pipe';

@Component({
  selector: 'app-passenger-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    JsonPipe,
    PhoneInputComponent,
    SeatMapComponent,
    CurrencyFormatPipe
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

  // Stepper Sub-step state: First take passenger details, then call seat map
  readonly currentStep = signal<'passengers' | 'seats'>('passengers');

  // Seat Map API State (POST https://www.nirixak.com/uapi/api/flights/seatMapRequest)
  readonly showSeatMapSection = signal<boolean>(false);
  readonly isSeatMapLoading = this.flightService.isSeatMapLoading;
  readonly seatMapResponse = this.flightService.seatMapResponse;
  readonly seatMapPayload = signal<SeatMapRequestPayload | null>(null);
  readonly showPayloadJson = signal<boolean>(false);
  readonly showResponseJson = signal<boolean>(false);

  // Seat Assignments map (passengerIndex -> SsrSeatItem)
  readonly assignedSeats = signal<Record<number, SsrSeatItem | null>>({});
  readonly totalSeatCharges = signal<number>(0);

  // Primary Contact Info & GST Details
  readonly primaryCountryCode = signal<string>('91');
  readonly primaryContactPhone = signal<string>('');
  readonly gstDetails = signal<GstDetails | null>(null);

  // Previous Addons & Base Fare
  readonly baseFare = signal<number>(3782);
  readonly taxes = signal<number>(1841);
  readonly otherAddons = signal<number>(0);

  readonly grandTotal = computed(() => {
    return this.baseFare() + this.taxes() + this.otherAddons() + this.totalSeatCharges();
  });

  readonly passengerForm: FormGroup = this.fb.group({
    contactEmail: ['', [Validators.required, Validators.email]],
    passengers: this.fb.array([
      this.createPassengerGroup('ADULT')
    ])
  });

  get passengersArray(): FormArray {
    return this.passengerForm.get('passengers') as FormArray;
  }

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
        selectedSeat: this.assignedSeats()[idx] || null
      };
    });
  });

  readonly flightMeta = computed(() => {
    const f = this.selectedFlight();
    const seg = f?.segments?.[0];
    return {
      airlineName: seg?.airlineName || 'IndiGo',
      flightNumber: seg?.flightNumber || '6E 955',
      aircraft: seg?.aircraft || 'Airbus A320'
    };
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.flightId.set(id);

    // Retrieve state from navigation
    const navState = history.state || {};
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

    if (navState.returnFlight) {
      this.returnFlight.set(navState.returnFlight);
    }

    if (navState.pricing) {
      this.baseFare.set(navState.pricing.baseFare || 3782);
      this.taxes.set(navState.pricing.taxes || 1841);
      this.otherAddons.set(navState.pricing.addonsTotal || 0);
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

    // Hydrate contact info if carried from flight-details
    if (navState.contactEmail) {
      this.passengerForm.patchValue({ contactEmail: navState.contactEmail });
    }
    if (navState.contactPhone) {
      this.primaryContactPhone.set(navState.contactPhone);
    }
    if (navState.contactCountryCode) {
      this.primaryCountryCode.set(navState.contactCountryCode);
    }

    const carriedGst = navState.gstDetails || this.flightService.getGstDetails();
    if (carriedGst) {
      this.gstDetails.set(carriedGst);
    }

    if (navState.generatedKeys?.bookingKey) {
      this.bookingKey.set(navState.generatedKeys.bookingKey);
    }

    const carriedPassengers = navState.passengers;
    const carriedPassengerDetails = navState.passengerDetails || navState.generatedKeys?.passengerDetails || this.flightService.getPassengerDetails();

    if (Array.isArray(carriedPassengers) && carriedPassengers.length > 0) {
      this.passengersArray.clear();
      const carriedKeys: string[] = [];

      carriedPassengers.forEach((p: any, idx: number) => {
        const key = p.passengerKey || carriedPassengerDetails?.[idx]?.Key || '';
        if (key) {
          carriedKeys.push(key);
        }
        const grp = this.fb.group({
          passengerKey: [key],
          title: [p.title || 'Mr', Validators.required],
          firstName: [p.firstName || '', [Validators.required, Validators.minLength(2)]],
          lastName: [p.lastName || '', [Validators.required, Validators.minLength(2)]],
          gender: [p.gender || 'Male', Validators.required],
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

      // If all passengers have valid names and contact info is complete, proceed directly to seat map
      if (this.passengerForm.valid) {
        this.proceedToSeatMap();
        return;
      }
    } else if (Array.isArray(carriedPassengerDetails) && carriedPassengerDetails.length > 0) {
      const keys = carriedPassengerDetails.map((p: any) => p.Key).filter(Boolean);
      if (keys.length > 0) {
        this.backendPassengerKeys.set(keys);
        this.keysLoaded.set(true);
      }
    }

    // Call backend API oninit for unique passenger keys if not already carried
    this.loadPassengerKeysFromApi();
  }

  createPassengerGroup(type = 'ADULT', passengerKey = ''): FormGroup {
    return this.fb.group({
      passengerKey: [passengerKey],
      title: ['Mr', Validators.required],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      gender: ['Male', Validators.required],
      dateOfBirth: ['1990-01-01', Validators.required],
      email: ['', [Validators.email]],
      countryCode: ['91'],
      contactNo: [''],
      passportNumber: [''],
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
      }
    });
  }

  /**
   * Called to request the seat map from the API:
   * POST https://www.nirixak.com/uapi/api/flights/seatMapRequest
   * Pre-requisite: First take passenger details (Prefix, First, Last, Email, ContactNo with Phone Lib, Gender, DOB)
   * Then advance stepper to Seat Selection and call the live seat map API.
   */
  proceedToSeatMap(): void {
    if (this.passengerForm.invalid) {
      this.passengerForm.markAllAsTouched();
      return;
    }

    const formVal = this.passengerForm.value;
    const cleanPrimaryPhone = `${this.primaryCountryCode()}${this.primaryContactPhone()}`.replace(/\D/g, '') || '919191919399';

    // Construct the exact payload requested for seatMapRequest
    const payload: SeatMapRequestPayload = {
      onwardKeys: {
        key: this.ssrPayload()?.onwardKeys?.key || 'aXoTtGsCuDKA0oYcCOAAAA==',
        traceId: this.ssrPayload()?.onwardKeys?.traceId || '6ee1a862-20ae-4531-9a0f-ec99aa0225f9',
        isLCC: this.ssrPayload()?.onwardKeys?.isLCC !== false
      },
      passengerDetails: this.passengersArray.controls.map((ctrl, idx) => {
        const p = ctrl.value;
        const dob = p.dateOfBirth
          ? (p.dateOfBirth.includes('T') ? p.dateOfBirth : `${p.dateOfBirth}T00:00:00`)
          : '1990-01-01T00:00:00';
        const passengerPhone = p.contactNo
          ? `${p.countryCode || this.primaryCountryCode()}${p.contactNo}`.replace(/\D/g, '')
          : cleanPrimaryPhone;

        return {
          Code: 'ADT',
          Key: p.passengerKey || this.backendPassengerKeys()[idx] || 'qfqMC1PXSBsqh0ln2TYAAA==',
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

    this.seatMapPayload.set(payload);
    this.showSeatMapSection.set(true);
    this.currentStep.set('seats');

    // Check if seats are already available from TBO makePriceRequest
    const existingSeats = this.flightService.seatMapResponse();
    const hasExistingSeatDynamic = existingSeats?.SeatDynamic ||
      existingSeats?.onward?.FlightSSR_Response?.SeatDynamic ||
      existingSeats?.FlightSSR_Response?.SeatDynamic;

    const rawSource = this.ssrPayload()?.onwardKeys?.source_type || this.selectedFlight()?.source_type || '';
    const isUapi = String(rawSource).toUpperCase().includes('UAPI');

    // Only make the live POST /seatMapRequest call if it's UAPI or if TBO did not return SeatDynamic
    if (isUapi || !hasExistingSeatDynamic) {
      this.flightService.seatMapRequest(payload).subscribe({
        next: (response) => {
          // SeatMapComponent will automatically pick up seatMapResponse from flightService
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

  backToFlightDetails(): void {
    const flight = this.selectedFlight();
    const flightId = this.flightId() || flight?.id || 'FL-101';
    this.router.navigate(['/flights/details', flightId], {
      state: {
        flight: flight,
        returnFlight: this.returnFlight(),
        ssrPayload: this.ssrPayload() || this.flightService.getSsrPayload(),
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
    if (this.currentStep() === 'seats') {
      this.backToPassengers();
    } else {
      this.backToFlightDetails();
    }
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

  onSeatSelectionChanged(event: {
    passengerIndex: number;
    seat: SsrSeatItem | null;
    allSeats: Record<number, SsrSeatItem | null>;
    totalSeatPrice: number;
  }): void {
    this.assignedSeats.set(event.allSeats);
    this.totalSeatCharges.set(event.totalSeatPrice);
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
  proceedToBooking(): void {
    if (this.passengerForm.invalid) {
      this.passengerForm.markAllAsTouched();
      return;
    }

    const formVal = this.passengerForm.value;
    const cleanPrimaryPhone = `${this.primaryCountryCode()}${this.primaryContactPhone()}`.replace(/\D/g, '');

    const mappedPassengers: Passenger[] = formVal.passengers.map((p: any, idx: number) => {
      const assignedSeat = this.assignedSeats()[idx];
      return {
        passengerKey: p.passengerKey || this.backendPassengerKeys()[idx] || this.generateFallbackKey(idx + 1),
        title: p.title,
        firstName: p.firstName,
        lastName: p.lastName,
        type: p.type,
        dateOfBirth: p.dateOfBirth,
        passportNumber: p.passportNumber,
        passportExpiry: p.passportExpiry,
        seatNumber: assignedSeat ? assignedSeat.Code : undefined
      };
    });

    const bookingDraft: BookingRequest = {
      bookingType: 'FLIGHT',
      referenceId: this.flightId() || 'FL-101',
      bookingKey: this.bookingKey(),
      passengerKeys: mappedPassengers.map((p) => p.passengerKey!),
      passengers: mappedPassengers,
      contactEmail: formVal.contactEmail,
      contactPhone: cleanPrimaryPhone,
      totalAmount: this.grandTotal(),
      currency: this.selectedFlight()?.price?.currency || 'INR'
    };

    this.bookingService.currentBookingDraft.set(bookingDraft);

    this.router.navigate(['/booking'], {
      state: {
        passengerData: formVal,
        bookingDraft,
        ssrPayload: this.ssrPayload() || this.flightService.getSsrPayload(),
        assignedSeats: this.assignedSeats(),
        totalSeatCharges: this.totalSeatCharges(),
        gstDetails: this.gstDetails() || this.flightService.getGstDetails(),
        grandTotal: this.grandTotal()
      }
    });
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
