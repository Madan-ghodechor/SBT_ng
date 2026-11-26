import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class AppValidators {
  // Common Regular Expressions for Indian & Global Flight Booking
  static readonly EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  static readonly PHONE_REGEX = /^[6-9]\d{9}$/;
  static readonly NAME_REGEX = /^[a-zA-Z]+([ '-][a-zA-Z]+)*$/;
  static readonly GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  static readonly COMPANY_NAME_REGEX = /^[a-zA-Z0-9\s.,&'()-]{2,100}$/;
  static readonly COMPANY_ADDRESS_REGEX = /^[a-zA-Z0-9\s.,#\/-]{5,200}$/;
  static readonly PASSPORT_REGEX = /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$|^[A-Za-z0-9]{6,12}$/;
  static readonly PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  static emailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      return AppValidators.EMAIL_REGEX.test(String(control.value).trim()) ? null : { invalidEmail: true, pattern: true };
    };
  }

  static phoneNumberValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const valid = AppValidators.PHONE_REGEX.test(String(control.value).trim());
      return valid ? null : { invalidPhone: true, pattern: true };
    };
  }

  static nameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      const valid = AppValidators.NAME_REGEX.test(str) && str.length >= 2;
      return valid ? null : { invalidName: true, pattern: true };
    };
  }

  static gstinValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const upper = String(control.value).trim().toUpperCase();
      return AppValidators.GSTIN_REGEX.test(upper) ? null : { invalidGstin: true, pattern: true };
    };
  }

  static companyNameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      return AppValidators.COMPANY_NAME_REGEX.test(str) ? null : { invalidCompanyName: true, pattern: true };
    };
  }

  static companyAddressValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      return AppValidators.COMPANY_ADDRESS_REGEX.test(str) ? null : { invalidCompanyAddress: true, pattern: true };
    };
  }

  static passportValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const upper = String(control.value).trim().toUpperCase();
      return AppValidators.PASSPORT_REGEX.test(upper) ? null : { invalidPassport: true, pattern: true };
    };
  }

  static panCardValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const valid = AppValidators.PAN_REGEX.test(String(control.value).trim().toUpperCase());
      return valid ? null : { invalidPan: true, pattern: true };
    };
  }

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
}
