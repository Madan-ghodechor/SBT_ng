import {
  StorageService
} from "./chunk-L5FZKIJX.js";
import {
  API_ENDPOINTS,
  ApiService,
  Router
} from "./chunk-4G7NO3WO.js";
import {
  Injectable,
  computed,
  inject,
  of,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-R7SIHSNF.js";

// src/app/core/constants/app.constants.ts
var APP_CONSTANTS = {
  STORAGE_KEYS: {
    AUTH_TOKEN: "ttp_auth_token",
    REFRESH_TOKEN: "ttp_refresh_token",
    USER_PROFILE: "ttp_user_profile",
    RECENT_SEARCHES: "ttp_recent_searches",
    SELECTED_CURRENCY: "ttp_currency"
  },
  DATE_FORMATS: {
    API_DATE: "YYYY-MM-DD",
    DISPLAY_DATE: "dd MMM, yyyy",
    DISPLAY_DATE_TIME: "dd MMM yyyy, hh:mm a",
    DAY_DATE: "EEE, dd MMM"
  },
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 20, 50]
  },
  CURRENCIES: ["INR", "USD", "EUR", "GBP", "AED"],
  DEFAULT_CURRENCY: "INR"
};

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  apiService = inject(ApiService);
  storageService = inject(StorageService);
  router = inject(Router);
  // Angular Signal reactive state
  currentUser = signal(
    this.storageService.getItem(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE),
    ...ngDevMode ? [{ debugName: "currentUser" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAuthenticated = computed(
    () => this.currentUser() !== null,
    ...ngDevMode ? [{ debugName: "isAuthenticated" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAdmin = computed(
    () => this.currentUser()?.role === "ADMIN",
    ...ngDevMode ? [{ debugName: "isAdmin" }] : (
      /* istanbul ignore next */
      []
    )
  );
  userRole = computed(
    () => this.currentUser()?.role ?? null,
    ...ngDevMode ? [{ debugName: "userRole" }] : (
      /* istanbul ignore next */
      []
    )
  );
  getAccessToken() {
    return this.storageService.getItem(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN);
  }
  getRefreshToken() {
    return this.storageService.getItem(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
  }
  login(credentials) {
    return this.apiService.post(API_ENDPOINTS.AUTH.LOGIN, credentials).pipe(tap((response) => {
      if (response?.data?.tokens && response?.data?.user) {
        this.setSession(response.data);
      }
    }));
  }
  register(payload) {
    return this.apiService.post(API_ENDPOINTS.AUTH.REGISTER, payload).pipe(tap((response) => {
      if (response?.data?.tokens && response?.data?.user) {
        this.setSession(response.data);
      }
    }));
  }
  logout() {
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN);
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE);
    this.currentUser.set(null);
    this.router.navigate(["/auth/login"]);
    return of(true);
  }
  setSession(authData) {
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN, authData.tokens.accessToken);
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN, authData.tokens.refreshToken);
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE, authData.user);
    this.currentUser.set(authData.user);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AuthService
};
//# debugId=d54c7345-1eb1-5e72-b6de-0d50ddea9a21
//# sourceMappingURL=chunk-XLAHQPVK.js.map
