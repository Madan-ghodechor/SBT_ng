import {
  isPlatformBrowser
} from "./chunk-ZCV7UMIS.js";
import {
  Injectable,
  PLATFORM_ID,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-R7SIHSNF.js";

// src/app/core/services/storage.service.ts
var StorageService = class _StorageService {
  platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  getItem(key) {
    if (!this.isBrowser) {
      return null;
    }
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }
  setItem(key, value) {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }
  removeItem(key) {
    if (!this.isBrowser) {
      return;
    }
    localStorage.removeItem(key);
  }
  clear() {
    if (!this.isBrowser) {
      return;
    }
    localStorage.clear();
  }
  getSessionItem(key) {
    if (!this.isBrowser) {
      return null;
    }
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }
  setSessionItem(key, value) {
    if (!this.isBrowser) {
      return;
    }
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }
  removeSessionItem(key) {
    if (!this.isBrowser) {
      return;
    }
    try {
      sessionStorage.removeItem(key);
    } catch {
    }
  }
  static \u0275fac = function StorageService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StorageService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StorageService, factory: _StorageService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StorageService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  StorageService
};
//# debugId=c045aebb-b281-54bb-9504-d4a58f86b9b2
//# sourceMappingURL=chunk-L5FZKIJX.js.map
