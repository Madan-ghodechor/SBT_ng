import {
  __spreadValues
} from "./chunk-R7SIHSNF.js";

// src/app/shared/utils/validation.utils.ts
var AppValidators = class _AppValidators {
  // Common Regular Expressions for Indian & Global Flight Booking
  static EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  static PHONE_REGEX = /^[6-9]\d{9}$/;
  static NAME_REGEX = /^[a-zA-Z]+([ '-][a-zA-Z]+)*$/;
  static GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  static COMPANY_NAME_REGEX = /^[a-zA-Z0-9\s.,&'()-]{2,100}$/;
  static COMPANY_ADDRESS_REGEX = /^[a-zA-Z0-9\s.,#\/-]{5,200}$/;
  static PASSPORT_REGEX = /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$|^[A-Za-z0-9]{6,12}$/;
  static PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  static emailValidator() {
    return (control) => {
      if (!control.value) return null;
      return _AppValidators.EMAIL_REGEX.test(String(control.value).trim()) ? null : { invalidEmail: true, pattern: true };
    };
  }
  static phoneNumberValidator() {
    return (control) => {
      if (!control.value) return null;
      const valid = _AppValidators.PHONE_REGEX.test(String(control.value).trim());
      return valid ? null : { invalidPhone: true, pattern: true };
    };
  }
  static nameValidator() {
    return (control) => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      const valid = _AppValidators.NAME_REGEX.test(str) && str.length >= 2;
      return valid ? null : { invalidName: true, pattern: true };
    };
  }
  static gstinValidator() {
    return (control) => {
      if (!control.value) return null;
      const upper = String(control.value).trim().toUpperCase();
      return _AppValidators.GSTIN_REGEX.test(upper) ? null : { invalidGstin: true, pattern: true };
    };
  }
  static companyNameValidator() {
    return (control) => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      return _AppValidators.COMPANY_NAME_REGEX.test(str) ? null : { invalidCompanyName: true, pattern: true };
    };
  }
  static companyAddressValidator() {
    return (control) => {
      if (!control.value) return null;
      const str = String(control.value).trim();
      return _AppValidators.COMPANY_ADDRESS_REGEX.test(str) ? null : { invalidCompanyAddress: true, pattern: true };
    };
  }
  static passportValidator() {
    return (control) => {
      if (!control.value) return null;
      const upper = String(control.value).trim().toUpperCase();
      return _AppValidators.PASSPORT_REGEX.test(upper) ? null : { invalidPassport: true, pattern: true };
    };
  }
  static panCardValidator() {
    return (control) => {
      if (!control.value) return null;
      const valid = _AppValidators.PAN_REGEX.test(String(control.value).trim().toUpperCase());
      return valid ? null : { invalidPan: true, pattern: true };
    };
  }
  static returnDateAfterDepartureDate(departureControlName, returnControlName) {
    return (formGroup) => {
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
      if (returnControl.hasError("returnDateBeforeDeparture")) {
        const errors = __spreadValues({}, returnControl.errors);
        delete errors["returnDateBeforeDeparture"];
        returnControl.setErrors(Object.keys(errors).length ? errors : null);
      }
      return null;
    };
  }
};

export {
  AppValidators
};
//# debugId=aaf59b56-5694-5a90-8d5f-cf8dcab3dd36
//# sourceMappingURL=chunk-CFEFHHGC.js.map
