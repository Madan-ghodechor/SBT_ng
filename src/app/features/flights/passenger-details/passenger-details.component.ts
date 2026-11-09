import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AppValidators } from '../../../shared/utils/validation.utils';
import { FlightService } from '../services/flight.service';
import { BookingService } from '../../booking/services/booking.service';
import { FlightOffer, Passenger, FlightSsrPayload } from '../models/flight.model';
import { BookingRequest } from '../../booking/models/booking.model';

@Component({
  selector: 'app-passenger-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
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
  readonly isLoadingKeys = signal<boolean>(false);
  readonly keysLoaded = signal<boolean>(false);
  readonly bookingKey = signal<string>('');
  readonly backendPassengerKeys = signal<string[]>([]);
  readonly keyGenerationStatus = signal<string | null>(null);
  readonly ssrPayload = signal<FlightSsrPayload | null>(null);

  readonly passengerForm: FormGroup = this.fb.group({
    contactEmail: ['', [Validators.required, Validators.email]],
    contactPhone: ['', [Validators.required, AppValidators.phoneNumberValidator()]],
    passengers: this.fb.array([
      this.createPassengerGroup('ADULT')
    ])
  });

  get passengersArray(): FormArray {
    return this.passengerForm.get('passengers') as FormArray;
  }

  ngOnInit(): void {
    // 1. Get flight context from route
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.flightId.set(id);

    const currentFlight = this.flightService.selectedFlight()
      || this.flightService.searchResults().find(f => f.id === id)
      || null;

    if (currentFlight) {
      this.selectedFlight.set(currentFlight);
    }

    // 2. Retrieve Seat, Meal & Baggage (SSR) payload carried from previous steps
    const navSsrPayload = (history.state?.ssrPayload as FlightSsrPayload) || null;
    if (navSsrPayload) {
      this.ssrPayload.set(navSsrPayload);
      this.flightService.setSsrPayload(navSsrPayload);
    } else {
      const stored = this.flightService.getSsrPayload();
      if (stored) {
        this.ssrPayload.set(stored);
      }
    }

    // 3. Call backend API oninit for unique passenger keys: https://www.nirixak.com/uapi/api/flights/generateKeys
    this.loadPassengerKeysFromApi();
  }

  /**
   * Calls the backend API oninit to generate unique passenger keys
   */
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

    if (adt === 0 && cnn === 0 && inf === 0) {
      adt = 1;
    }

    const payload = { ADT: adt, CNN: cnn, INF: inf };
    const initialCount = adt + cnn + inf;

    this.flightService.generatePassengerKeys(payload).subscribe({
      next: (res) => {
        this.isLoadingKeys.set(false);
        this.keysLoaded.set(true);
        this.bookingKey.set(res.bookingKey);
        this.backendPassengerKeys.set(res.keys);

        // Map unique keys to each passenger in the form
        this.passengersArray.controls.forEach((group, index) => {
          const detail = res.passengerDetails?.[index];
          const key = detail?.Key || res.keys[index] || this.generateFallbackKey(index + 1);
          group.patchValue({ passengerKey: key });
        });

        this.keyGenerationStatus.set(`Unique booking reference and ${res.keys.length} passenger key(s) generated.`);
      },
      error: (err) => {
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

  createPassengerGroup(type = 'ADULT', passengerKey = ''): FormGroup {
    return this.fb.group({
      passengerKey: [passengerKey],
      title: ['Mr', Validators.required],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      type: [type, Validators.required]
    });
  }

  addPassenger(): void {
    if (this.passengersArray.length < 9) {
      const nextIndex = this.passengersArray.length;
      const existingKeys = this.backendPassengerKeys();

      if (existingKeys[nextIndex]) {
        const group = this.createPassengerGroup('ADULT', existingKeys[nextIndex]);
        this.passengersArray.push(group);
      } else {
        // Fetch an additional unique key from backend for this new passenger
        this.flightService.generatePassengerKeys({ ADT: 1, CNN: 0, INF: 0 }).subscribe({
          next: (res) => {
            const detail = res.passengerDetails?.[0];
            const key = detail?.Key || res.keys[0] || this.generateFallbackKey(nextIndex + 1);
            this.backendPassengerKeys.update((keys) => [...keys, key]);
            const group = this.createPassengerGroup('ADULT', key);
            this.passengersArray.push(group);
          },
          error: () => {
            const key = this.generateFallbackKey(nextIndex + 1);
            this.backendPassengerKeys.update((keys) => [...keys, key]);
            const group = this.createPassengerGroup('ADULT', key);
            this.passengersArray.push(group);
          }
        });
      }
    }
  }

  removePassenger(index: number): void {
    if (this.passengersArray.length > 1) {
      this.passengersArray.removeAt(index);
    }
  }

  /**
   * Maps passengers with their unique backend keys and proceeds to booking/payment API
   */
  proceedToBooking(): void {
    if (this.passengerForm.invalid) {
      this.passengerForm.markAllAsTouched();
      return;
    }

    const formVal = this.passengerForm.value;

    // Map passengers ensuring each has their unique passenger key from backend
    const mappedPassengers: Passenger[] = formVal.passengers.map((p: any, idx: number) => ({
      passengerKey: p.passengerKey || this.backendPassengerKeys()[idx] || this.generateFallbackKey(idx + 1),
      title: p.title,
      firstName: p.firstName,
      lastName: p.lastName,
      type: p.type
    }));

    const bookingDraft: BookingRequest = {
      bookingType: 'FLIGHT',
      referenceId: this.flightId() || 'FL-101',
      bookingKey: this.bookingKey(),
      passengerKeys: mappedPassengers.map((p) => p.passengerKey!),
      passengers: mappedPassengers,
      contactEmail: formVal.contactEmail,
      contactPhone: formVal.contactPhone,
      totalAmount: this.selectedFlight()?.price?.total || 5050,
      currency: this.selectedFlight()?.price?.currency || 'INR'
    };

    // Store draft in bookingService so the next API call has all mapped passenger keys
    this.bookingService.currentBookingDraft.set(bookingDraft);

    // Navigate to /booking with complete mapped passenger keys and SSR payload
    this.router.navigate(['/booking'], {
      state: {
        passengerData: formVal,
        bookingDraft,
        ssrPayload: this.ssrPayload() || this.flightService.getSsrPayload()
      }
    });
  }

  private generateFallbackKey(index: number): string {
    if (index === 1) {
      return 'qfqeeHSgkWEzeCKuaUEAAA==';
    }
    const timestamp = Date.now();
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `qfqeeHSgkWEzeCKuaUEAAA==_${index}_${rand}`;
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
