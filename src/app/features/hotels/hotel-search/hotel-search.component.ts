import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DateUtils } from '../../../shared/utils/date.utils';
import { AppValidators } from '../../../shared/utils/validation.utils';
import { ServicesBarComponent } from '../../../shared/components/services-bar/services-bar.component';
import { FeaturedHotelsComponent } from '../featured-hotels/featured-hotels.component';

@Component({
  selector: 'app-hotel-search',
  standalone: true,
  imports: [ReactiveFormsModule, ServicesBarComponent, FeaturedHotelsComponent],
  templateUrl: './hotel-search.component.html',
  styleUrl: './hotel-search.component.scss'
})
export class HotelSearchComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly searchForm: FormGroup = this.fb.group({
    city: ['Goa', Validators.required],
    checkInDate: [DateUtils.formatDate(new Date()), Validators.required],
    checkOutDate: [DateUtils.formatDate(DateUtils.addDays(new Date(), 2)), Validators.required],
    rooms: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
    guests: [2, [Validators.required, Validators.min(1), Validators.max(10)]]
  }, {
    validators: AppValidators.returnDateAfterDepartureDate('checkInDate', 'checkOutDate')
  });

  onSearch(): void {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }

    const { city, checkInDate, checkOutDate, rooms, guests } = this.searchForm.value;
    this.router.navigate(['/hotels/results'], {
      queryParams: { city, checkIn: checkInDate, checkOut: checkOutDate, rooms, guests }
    });
  }
}

