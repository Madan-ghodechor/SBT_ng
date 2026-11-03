import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class AppValidators {
  static returnDateAfterDepartureDate(departureControlName: string, returnControlName: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const departureControl = formGroup.get(departureControlName);
      const returnControl = formGroup.get(returnControlName);

      if (!departureControl || !returnControl || !returnControl.value) {
        return null;
      }

      const depDate = new Date(departureControl.value).getTime();
      const retDate = new Date(returnControl.value).getTime();

      if (retDate < depDate) {
        returnControl.setErrors({ returnDateBeforeDeparture: true });
        return { returnDateBeforeDeparture: true };
      }

      if (returnControl.hasError('returnDateBeforeDeparture')) {
        const errors = { ...returnControl.errors };
        delete errors['returnDateBeforeDeparture'];
        returnControl.setErrors(Object.keys(errors).length ? errors : null);
      }

      return null;
    };
  }

  static phoneNumberValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const valid = /^[6-9]\d{9}$/.test(control.value);
      return valid ? null : { invalidPhone: true };
    };
  }

  static panCardValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const valid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(control.value.toUpperCase());
      return valid ? null : { invalidPan: true };
    };
  }
}

