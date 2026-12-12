import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-R7SIHSNF.js";

// src/app/shared/utils/format.utils.ts
var FormatUtils = class {
  static formatCurrency(amount, currencyCode = "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 0
    }).format(amount);
  }
  static formatMinutesToHoursMinutes(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) {
      return `${mins}m`;
    }
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }
  static truncateText(text, maxLength) {
    if (!text || text.length <= maxLength) {
      return text;
    }
    return `${text.substring(0, maxLength)}...`;
  }
};

// src/app/shared/pipes/currency-format.pipe.ts
var CurrencyFormatPipe = class _CurrencyFormatPipe {
  transform(value, currencyCode = "INR") {
    if (value === null || value === void 0 || isNaN(value)) {
      return "";
    }
    return FormatUtils.formatCurrency(value, currencyCode);
  }
  static \u0275fac = function CurrencyFormatPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CurrencyFormatPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "currencyFormat", type: _CurrencyFormatPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurrencyFormatPipe, [{
    type: Pipe,
    args: [{
      name: "currencyFormat",
      standalone: true
    }]
  }], null, null);
})();

export {
  FormatUtils,
  CurrencyFormatPipe
};
//# debugId=24b94e1e-bfcf-5525-8aa0-b1d1784d4255
//# sourceMappingURL=chunk-TK2NVON2.js.map
