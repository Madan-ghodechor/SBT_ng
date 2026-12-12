import {
  API_ENDPOINTS,
  ApiService
} from "./chunk-4G7NO3WO.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-R7SIHSNF.js";

// src/app/features/booking/services/booking.service.ts
var BookingService = class _BookingService {
  apiService = inject(ApiService);
  currentBookingDraft = signal(
    null,
    ...ngDevMode ? [{ debugName: "currentBookingDraft" }] : (
      /* istanbul ignore next */
      []
    )
  );
  lastConfirmedBooking = signal(
    null,
    ...ngDevMode ? [{ debugName: "lastConfirmedBooking" }] : (
      /* istanbul ignore next */
      []
    )
  );
  createBooking(request) {
    return this.apiService.post(API_ENDPOINTS.BOOKINGS.CREATE, request);
  }
  getBookingDetails(id) {
    return this.apiService.get(API_ENDPOINTS.BOOKINGS.GET_BY_ID(id));
  }
  getMyTrips() {
    return this.apiService.get(API_ENDPOINTS.BOOKINGS.MY_TRIPS);
  }
  cancelBooking(id) {
    return this.apiService.post(API_ENDPOINTS.BOOKINGS.CANCEL(id), {});
  }
  static \u0275fac = function BookingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BookingService, factory: _BookingService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  BookingService
};
//# debugId=683b4822-f469-5953-9b62-2a06365c9119
//# sourceMappingURL=chunk-HBQIEWVA.js.map
