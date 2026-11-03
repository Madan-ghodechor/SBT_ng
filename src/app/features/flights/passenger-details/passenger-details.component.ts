import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AppValidators } from '../../../shared/utils/validation.utils';

@Component({
  selector: 'app-passenger-details',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './passenger-details.component.html',
  styleUrl: './passenger-details.component.scss'
})
export class PassengerDetailsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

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

  createPassengerGroup(type = 'ADULT'): FormGroup {
    return this.fb.group({
      title: ['Mr', Validators.required],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      type: [type, Validators.required]
    });
  }

  addPassenger(): void {
    if (this.passengersArray.length < 9) {
      this.passengersArray.push(this.createPassengerGroup());
    }
  }

  removePassenger(index: number): void {
    if (this.passengersArray.length > 1) {
      this.passengersArray.removeAt(index);
    }
  }

  proceedToBooking(): void {
    if (this.passengerForm.invalid) {
      this.passengerForm.markAllAsTouched();
      return;
    }
    this.router.navigate(['/booking'], {
      state: { passengerData: this.passengerForm.value }
    });
  }
}

