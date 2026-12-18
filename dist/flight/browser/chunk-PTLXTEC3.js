import {
  SnackbarService
} from "./chunk-RWVE36FT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-VHJWPRVI.js";
import {
  CurrencyFormatPipe,
  FormatUtils
} from "./chunk-TK2NVON2.js";
import {
  CommonModule
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  Pipe,
  ViewChild,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-R7SIHSNF.js";

// src/app/shared/directives/click-outside.directive.ts
var ClickOutsideDirective = class _ClickOutsideDirective {
  elementRef = inject(ElementRef);
  clickOutside = new EventEmitter();
  onDocumentClick(event) {
    const targetElement = event.target;
    if (targetElement && !this.elementRef.nativeElement.contains(targetElement)) {
      this.clickOutside.emit(event);
    }
  }
  static \u0275fac = function ClickOutsideDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClickOutsideDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _ClickOutsideDirective, selectors: [["", "appClickOutside", ""]], hostBindings: function ClickOutsideDirective_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function ClickOutsideDirective_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, \u0275\u0275resolveDocument);
    }
  }, outputs: { clickOutside: "clickOutside" } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClickOutsideDirective, [{
    type: Directive,
    args: [{
      selector: "[appClickOutside]",
      standalone: true
    }]
  }], null, { clickOutside: [{
    type: Output
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();

// src/app/shared/pipes/duration.pipe.ts
var DurationPipe = class _DurationPipe {
  transform(minutes) {
    if (minutes === null || minutes === void 0 || isNaN(minutes)) {
      return "";
    }
    return FormatUtils.formatMinutesToHoursMinutes(minutes);
  }
  static \u0275fac = function DurationPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DurationPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "duration", type: _DurationPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DurationPipe, [{
    type: Pipe,
    args: [{
      name: "duration",
      standalone: true
    }]
  }], null, null);
})();

// src/app/shared/components/phone-input/countries.data.ts
var ALL_COUNTRIES = [
  // Top Popular Destinations Pinned
  { name: "India", code: "91", iso: "IN", flag: "\u{1F1EE}\u{1F1F3}", formatHint: "10-digit mobile" },
  { name: "United States", code: "1", iso: "US", flag: "\u{1F1FA}\u{1F1F8}", formatHint: "10-digit number" },
  { name: "United Kingdom", code: "44", iso: "GB", flag: "\u{1F1EC}\u{1F1E7}", formatHint: "10-digit number" },
  { name: "United Arab Emirates", code: "971", iso: "AE", flag: "\u{1F1E6}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Singapore", code: "65", iso: "SG", flag: "\u{1F1F8}\u{1F1EC}", formatHint: "8-digit number" },
  { name: "Saudi Arabia", code: "966", iso: "SA", flag: "\u{1F1F8}\u{1F1E6}", formatHint: "9-digit number" },
  { name: "Canada", code: "1", iso: "CA", flag: "\u{1F1E8}\u{1F1E6}", formatHint: "10-digit number" },
  { name: "Australia", code: "61", iso: "AU", flag: "\u{1F1E6}\u{1F1FA}", formatHint: "9-digit number" },
  { name: "Qatar", code: "974", iso: "QA", flag: "\u{1F1F6}\u{1F1E6}", formatHint: "8-digit number" },
  { name: "Kuwait", code: "965", iso: "KW", flag: "\u{1F1F0}\u{1F1FC}", formatHint: "8-digit number" },
  { name: "Oman", code: "968", iso: "OM", flag: "\u{1F1F4}\u{1F1F2}", formatHint: "8-digit number" },
  { name: "Bahrain", code: "973", iso: "BH", flag: "\u{1F1E7}\u{1F1ED}", formatHint: "8-digit number" },
  { name: "Germany", code: "49", iso: "DE", flag: "\u{1F1E9}\u{1F1EA}", formatHint: "10-digit number" },
  { name: "France", code: "33", iso: "FR", flag: "\u{1F1EB}\u{1F1F7}", formatHint: "9-digit number" },
  { name: "Malaysia", code: "60", iso: "MY", flag: "\u{1F1F2}\u{1F1FE}", formatHint: "9-digit number" },
  { name: "Thailand", code: "66", iso: "TH", flag: "\u{1F1F9}\u{1F1ED}", formatHint: "9-digit number" },
  // Complete Global Directory (A-Z)
  { name: "Afghanistan", code: "93", iso: "AF", flag: "\u{1F1E6}\u{1F1EB}", formatHint: "9-digit number" },
  { name: "Albania", code: "355", iso: "AL", flag: "\u{1F1E6}\u{1F1F1}", formatHint: "9-digit number" },
  { name: "Algeria", code: "213", iso: "DZ", flag: "\u{1F1E9}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Andorra", code: "376", iso: "AD", flag: "\u{1F1E6}\u{1F1E9}", formatHint: "6-digit number" },
  { name: "Angola", code: "244", iso: "AO", flag: "\u{1F1E6}\u{1F1F4}", formatHint: "9-digit number" },
  { name: "Antigua and Barbuda", code: "1", iso: "AG", flag: "\u{1F1E6}\u{1F1EC}", formatHint: "7-digit number" },
  { name: "Argentina", code: "54", iso: "AR", flag: "\u{1F1E6}\u{1F1F7}", formatHint: "10-digit number" },
  { name: "Armenia", code: "374", iso: "AM", flag: "\u{1F1E6}\u{1F1F2}", formatHint: "8-digit number" },
  { name: "Austria", code: "43", iso: "AT", flag: "\u{1F1E6}\u{1F1F9}", formatHint: "10-digit number" },
  { name: "Azerbaijan", code: "994", iso: "AZ", flag: "\u{1F1E6}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Bahamas", code: "1", iso: "BS", flag: "\u{1F1E7}\u{1F1F8}", formatHint: "7-digit number" },
  { name: "Bangladesh", code: "880", iso: "BD", flag: "\u{1F1E7}\u{1F1E9}", formatHint: "10-digit number" },
  { name: "Barbados", code: "1", iso: "BB", flag: "\u{1F1E7}\u{1F1E7}", formatHint: "7-digit number" },
  { name: "Belarus", code: "375", iso: "BY", flag: "\u{1F1E7}\u{1F1FE}", formatHint: "9-digit number" },
  { name: "Belgium", code: "32", iso: "BE", flag: "\u{1F1E7}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Belize", code: "501", iso: "BZ", flag: "\u{1F1E7}\u{1F1FF}", formatHint: "7-digit number" },
  { name: "Benin", code: "229", iso: "BJ", flag: "\u{1F1E7}\u{1F1EF}", formatHint: "8-digit number" },
  { name: "Bhutan", code: "975", iso: "BT", flag: "\u{1F1E7}\u{1F1F9}", formatHint: "8-digit number" },
  { name: "Bolivia", code: "591", iso: "BO", flag: "\u{1F1E7}\u{1F1F4}", formatHint: "8-digit number" },
  { name: "Bosnia and Herzegovina", code: "387", iso: "BA", flag: "\u{1F1E7}\u{1F1E6}", formatHint: "8-digit number" },
  { name: "Botswana", code: "267", iso: "BW", flag: "\u{1F1E7}\u{1F1FC}", formatHint: "8-digit number" },
  { name: "Brazil", code: "55", iso: "BR", flag: "\u{1F1E7}\u{1F1F7}", formatHint: "11-digit number" },
  { name: "Brunei", code: "673", iso: "BN", flag: "\u{1F1E7}\u{1F1F3}", formatHint: "7-digit number" },
  { name: "Bulgaria", code: "359", iso: "BG", flag: "\u{1F1E7}\u{1F1EC}", formatHint: "9-digit number" },
  { name: "Burkina Faso", code: "226", iso: "BF", flag: "\u{1F1E7}\u{1F1EB}", formatHint: "8-digit number" },
  { name: "Burundi", code: "257", iso: "BI", flag: "\u{1F1E7}\u{1F1EE}", formatHint: "8-digit number" },
  { name: "Cambodia", code: "855", iso: "KH", flag: "\u{1F1F0}\u{1F1ED}", formatHint: "9-digit number" },
  { name: "Cameroon", code: "237", iso: "CM", flag: "\u{1F1E8}\u{1F1F2}", formatHint: "9-digit number" },
  { name: "Cape Verde", code: "238", iso: "CV", flag: "\u{1F1E8}\u{1F1FB}", formatHint: "7-digit number" },
  { name: "Central African Republic", code: "236", iso: "CF", flag: "\u{1F1E8}\u{1F1EB}", formatHint: "8-digit number" },
  { name: "Chad", code: "235", iso: "TD", flag: "\u{1F1F9}\u{1F1E9}", formatHint: "8-digit number" },
  { name: "Chile", code: "56", iso: "CL", flag: "\u{1F1E8}\u{1F1F1}", formatHint: "9-digit number" },
  { name: "China", code: "86", iso: "CN", flag: "\u{1F1E8}\u{1F1F3}", formatHint: "11-digit number" },
  { name: "Colombia", code: "57", iso: "CO", flag: "\u{1F1E8}\u{1F1F4}", formatHint: "10-digit number" },
  { name: "Comoros", code: "269", iso: "KM", flag: "\u{1F1F0}\u{1F1F2}", formatHint: "7-digit number" },
  { name: "Congo", code: "242", iso: "CG", flag: "\u{1F1E8}\u{1F1EC}", formatHint: "9-digit number" },
  { name: "Congo (DRC)", code: "243", iso: "CD", flag: "\u{1F1E8}\u{1F1E9}", formatHint: "9-digit number" },
  { name: "Costa Rica", code: "506", iso: "CR", flag: "\u{1F1E8}\u{1F1F7}", formatHint: "8-digit number" },
  { name: "Croatia", code: "385", iso: "HR", flag: "\u{1F1ED}\u{1F1F7}", formatHint: "9-digit number" },
  { name: "Cuba", code: "53", iso: "CU", flag: "\u{1F1E8}\u{1F1FA}", formatHint: "8-digit number" },
  { name: "Cyprus", code: "357", iso: "CY", flag: "\u{1F1E8}\u{1F1FE}", formatHint: "8-digit number" },
  { name: "Czech Republic", code: "420", iso: "CZ", flag: "\u{1F1E8}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Denmark", code: "45", iso: "DK", flag: "\u{1F1E9}\u{1F1F0}", formatHint: "8-digit number" },
  { name: "Djibouti", code: "253", iso: "DJ", flag: "\u{1F1E9}\u{1F1EF}", formatHint: "8-digit number" },
  { name: "Dominica", code: "1", iso: "DM", flag: "\u{1F1E9}\u{1F1F2}", formatHint: "7-digit number" },
  { name: "Dominican Republic", code: "1", iso: "DO", flag: "\u{1F1E9}\u{1F1F4}", formatHint: "10-digit number" },
  { name: "Ecuador", code: "593", iso: "EC", flag: "\u{1F1EA}\u{1F1E8}", formatHint: "9-digit number" },
  { name: "Egypt", code: "20", iso: "EG", flag: "\u{1F1EA}\u{1F1EC}", formatHint: "10-digit number" },
  { name: "El Salvador", code: "503", iso: "SV", flag: "\u{1F1F8}\u{1F1FB}", formatHint: "8-digit number" },
  { name: "Equatorial Guinea", code: "240", iso: "GQ", flag: "\u{1F1EC}\u{1F1F6}", formatHint: "9-digit number" },
  { name: "Eritrea", code: "291", iso: "ER", flag: "\u{1F1EA}\u{1F1F7}", formatHint: "7-digit number" },
  { name: "Estonia", code: "372", iso: "EE", flag: "\u{1F1EA}\u{1F1EA}", formatHint: "8-digit number" },
  { name: "Eswatini", code: "268", iso: "SZ", flag: "\u{1F1F8}\u{1F1FF}", formatHint: "8-digit number" },
  { name: "Ethiopia", code: "251", iso: "ET", flag: "\u{1F1EA}\u{1F1F9}", formatHint: "9-digit number" },
  { name: "Fiji", code: "679", iso: "FJ", flag: "\u{1F1EB}\u{1F1EF}", formatHint: "7-digit number" },
  { name: "Finland", code: "358", iso: "FI", flag: "\u{1F1EB}\u{1F1EE}", formatHint: "10-digit number" },
  { name: "Gabon", code: "241", iso: "GA", flag: "\u{1F1EC}\u{1F1E6}", formatHint: "8-digit number" },
  { name: "Gambia", code: "220", iso: "GM", flag: "\u{1F1EC}\u{1F1F2}", formatHint: "7-digit number" },
  { name: "Georgia", code: "995", iso: "GE", flag: "\u{1F1EC}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Ghana", code: "233", iso: "GH", flag: "\u{1F1EC}\u{1F1ED}", formatHint: "9-digit number" },
  { name: "Greece", code: "30", iso: "GR", flag: "\u{1F1EC}\u{1F1F7}", formatHint: "10-digit number" },
  { name: "Grenada", code: "1", iso: "GD", flag: "\u{1F1EC}\u{1F1E9}", formatHint: "7-digit number" },
  { name: "Guatemala", code: "502", iso: "GT", flag: "\u{1F1EC}\u{1F1F9}", formatHint: "8-digit number" },
  { name: "Guinea", code: "224", iso: "GN", flag: "\u{1F1EC}\u{1F1F3}", formatHint: "9-digit number" },
  { name: "Guinea-Bissau", code: "245", iso: "GW", flag: "\u{1F1EC}\u{1F1FC}", formatHint: "7-digit number" },
  { name: "Guyana", code: "592", iso: "GY", flag: "\u{1F1EC}\u{1F1FE}", formatHint: "7-digit number" },
  { name: "Haiti", code: "509", iso: "HT", flag: "\u{1F1ED}\u{1F1F9}", formatHint: "8-digit number" },
  { name: "Honduras", code: "504", iso: "HN", flag: "\u{1F1ED}\u{1F1F3}", formatHint: "8-digit number" },
  { name: "Hong Kong", code: "852", iso: "HK", flag: "\u{1F1ED}\u{1F1F0}", formatHint: "8-digit number" },
  { name: "Hungary", code: "36", iso: "HU", flag: "\u{1F1ED}\u{1F1FA}", formatHint: "9-digit number" },
  { name: "Iceland", code: "354", iso: "IS", flag: "\u{1F1EE}\u{1F1F8}", formatHint: "7-digit number" },
  { name: "Indonesia", code: "62", iso: "ID", flag: "\u{1F1EE}\u{1F1E9}", formatHint: "10-12 digit number" },
  { name: "Iran", code: "98", iso: "IR", flag: "\u{1F1EE}\u{1F1F7}", formatHint: "10-digit number" },
  { name: "Iraq", code: "964", iso: "IQ", flag: "\u{1F1EE}\u{1F1F6}", formatHint: "10-digit number" },
  { name: "Ireland", code: "353", iso: "IE", flag: "\u{1F1EE}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Israel", code: "972", iso: "IL", flag: "\u{1F1EE}\u{1F1F1}", formatHint: "9-digit number" },
  { name: "Italy", code: "39", iso: "IT", flag: "\u{1F1EE}\u{1F1F9}", formatHint: "10-digit number" },
  { name: "Ivory Coast", code: "225", iso: "CI", flag: "\u{1F1E8}\u{1F1EE}", formatHint: "10-digit number" },
  { name: "Jamaica", code: "1", iso: "JM", flag: "\u{1F1EF}\u{1F1F2}", formatHint: "7-digit number" },
  { name: "Japan", code: "81", iso: "JP", flag: "\u{1F1EF}\u{1F1F5}", formatHint: "10-digit number" },
  { name: "Jordan", code: "962", iso: "JO", flag: "\u{1F1EF}\u{1F1F4}", formatHint: "9-digit number" },
  { name: "Kazakhstan", code: "7", iso: "KZ", flag: "\u{1F1F0}\u{1F1FF}", formatHint: "10-digit number" },
  { name: "Kenya", code: "254", iso: "KE", flag: "\u{1F1F0}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Kiribati", code: "686", iso: "KI", flag: "\u{1F1F0}\u{1F1EE}", formatHint: "8-digit number" },
  { name: "Kyrgyzstan", code: "996", iso: "KG", flag: "\u{1F1F0}\u{1F1EC}", formatHint: "9-digit number" },
  { name: "Laos", code: "856", iso: "LA", flag: "\u{1F1F1}\u{1F1E6}", formatHint: "10-digit number" },
  { name: "Latvia", code: "371", iso: "LV", flag: "\u{1F1F1}\u{1F1FB}", formatHint: "8-digit number" },
  { name: "Lebanon", code: "961", iso: "LB", flag: "\u{1F1F1}\u{1F1E7}", formatHint: "8-digit number" },
  { name: "Lesotho", code: "266", iso: "LS", flag: "\u{1F1F1}\u{1F1F8}", formatHint: "8-digit number" },
  { name: "Liberia", code: "231", iso: "LR", flag: "\u{1F1F1}\u{1F1F7}", formatHint: "8-digit number" },
  { name: "Libya", code: "218", iso: "LY", flag: "\u{1F1F1}\u{1F1FE}", formatHint: "9-digit number" },
  { name: "Liechtenstein", code: "423", iso: "LI", flag: "\u{1F1F1}\u{1F1EE}", formatHint: "7-digit number" },
  { name: "Lithuania", code: "370", iso: "LT", flag: "\u{1F1F1}\u{1F1F9}", formatHint: "8-digit number" },
  { name: "Luxembourg", code: "352", iso: "LU", flag: "\u{1F1F1}\u{1F1FA}", formatHint: "9-digit number" },
  { name: "Macau", code: "853", iso: "MO", flag: "\u{1F1F2}\u{1F1F4}", formatHint: "8-digit number" },
  { name: "Madagascar", code: "261", iso: "MG", flag: "\u{1F1F2}\u{1F1EC}", formatHint: "9-digit number" },
  { name: "Malawi", code: "265", iso: "MW", flag: "\u{1F1F2}\u{1F1FC}", formatHint: "9-digit number" },
  { name: "Maldives", code: "960", iso: "MV", flag: "\u{1F1F2}\u{1F1FB}", formatHint: "7-digit number" },
  { name: "Mali", code: "223", iso: "ML", flag: "\u{1F1F2}\u{1F1F1}", formatHint: "8-digit number" },
  { name: "Malta", code: "356", iso: "MT", flag: "\u{1F1F2}\u{1F1F9}", formatHint: "8-digit number" },
  { name: "Marshall Islands", code: "692", iso: "MH", flag: "\u{1F1F2}\u{1F1ED}", formatHint: "7-digit number" },
  { name: "Mauritania", code: "222", iso: "MR", flag: "\u{1F1F2}\u{1F1F7}", formatHint: "8-digit number" },
  { name: "Mauritius", code: "230", iso: "MU", flag: "\u{1F1F2}\u{1F1FA}", formatHint: "8-digit number" },
  { name: "Mexico", code: "52", iso: "MX", flag: "\u{1F1F2}\u{1F1FD}", formatHint: "10-digit number" },
  { name: "Micronesia", code: "691", iso: "FM", flag: "\u{1F1EB}\u{1F1F2}", formatHint: "7-digit number" },
  { name: "Moldova", code: "373", iso: "MD", flag: "\u{1F1F2}\u{1F1E9}", formatHint: "8-digit number" },
  { name: "Monaco", code: "377", iso: "MC", flag: "\u{1F1F2}\u{1F1E8}", formatHint: "8-digit number" },
  { name: "Mongolia", code: "976", iso: "MN", flag: "\u{1F1F2}\u{1F1F3}", formatHint: "8-digit number" },
  { name: "Montenegro", code: "382", iso: "ME", flag: "\u{1F1F2}\u{1F1EA}", formatHint: "8-digit number" },
  { name: "Morocco", code: "212", iso: "MA", flag: "\u{1F1F2}\u{1F1E6}", formatHint: "9-digit number" },
  { name: "Mozambique", code: "258", iso: "MZ", flag: "\u{1F1F2}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Myanmar", code: "95", iso: "MM", flag: "\u{1F1F2}\u{1F1F2}", formatHint: "9-digit number" },
  { name: "Namibia", code: "264", iso: "NA", flag: "\u{1F1F3}\u{1F1E6}", formatHint: "9-digit number" },
  { name: "Nauru", code: "674", iso: "NR", flag: "\u{1F1F3}\u{1F1F7}", formatHint: "7-digit number" },
  { name: "Nepal", code: "977", iso: "NP", flag: "\u{1F1F3}\u{1F1F5}", formatHint: "10-digit number" },
  { name: "Netherlands", code: "31", iso: "NL", flag: "\u{1F1F3}\u{1F1F1}", formatHint: "9-digit number" },
  { name: "New Zealand", code: "64", iso: "NZ", flag: "\u{1F1F3}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Nicaragua", code: "505", iso: "NI", flag: "\u{1F1F3}\u{1F1EE}", formatHint: "8-digit number" },
  { name: "Niger", code: "227", iso: "NE", flag: "\u{1F1F3}\u{1F1EA}", formatHint: "8-digit number" },
  { name: "Nigeria", code: "234", iso: "NG", flag: "\u{1F1F3}\u{1F1EC}", formatHint: "10-digit number" },
  { name: "North Macedonia", code: "389", iso: "MK", flag: "\u{1F1F2}\u{1F1F0}", formatHint: "8-digit number" },
  { name: "Norway", code: "47", iso: "NO", flag: "\u{1F1F3}\u{1F1F4}", formatHint: "8-digit number" },
  { name: "Pakistan", code: "92", iso: "PK", flag: "\u{1F1F5}\u{1F1F0}", formatHint: "10-digit number" },
  { name: "Palau", code: "680", iso: "PW", flag: "\u{1F1F5}\u{1F1FC}", formatHint: "7-digit number" },
  { name: "Palestine", code: "970", iso: "PS", flag: "\u{1F1F5}\u{1F1F8}", formatHint: "9-digit number" },
  { name: "Panama", code: "507", iso: "PA", flag: "\u{1F1F5}\u{1F1E6}", formatHint: "8-digit number" },
  { name: "Papua New Guinea", code: "675", iso: "PG", flag: "\u{1F1F5}\u{1F1EC}", formatHint: "8-digit number" },
  { name: "Paraguay", code: "595", iso: "PY", flag: "\u{1F1F5}\u{1F1FE}", formatHint: "9-digit number" },
  { name: "Peru", code: "51", iso: "PE", flag: "\u{1F1F5}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Philippines", code: "63", iso: "PH", flag: "\u{1F1F5}\u{1F1ED}", formatHint: "10-digit number" },
  { name: "Poland", code: "48", iso: "PL", flag: "\u{1F1F5}\u{1F1F1}", formatHint: "9-digit number" },
  { name: "Portugal", code: "351", iso: "PT", flag: "\u{1F1F5}\u{1F1F9}", formatHint: "9-digit number" },
  { name: "Romania", code: "40", iso: "RO", flag: "\u{1F1F7}\u{1F1F4}", formatHint: "9-digit number" },
  { name: "Russia", code: "7", iso: "RU", flag: "\u{1F1F7}\u{1F1FA}", formatHint: "10-digit number" },
  { name: "Rwanda", code: "250", iso: "RW", flag: "\u{1F1F7}\u{1F1FC}", formatHint: "9-digit number" },
  { name: "Saint Kitts and Nevis", code: "1", iso: "KN", flag: "\u{1F1F0}\u{1F1F3}", formatHint: "7-digit number" },
  { name: "Saint Lucia", code: "1", iso: "LC", flag: "\u{1F1F1}\u{1F1E8}", formatHint: "7-digit number" },
  { name: "Saint Vincent and the Grenadines", code: "1", iso: "VC", flag: "\u{1F1FB}\u{1F1E8}", formatHint: "7-digit number" },
  { name: "Samoa", code: "685", iso: "WS", flag: "\u{1F1FC}\u{1F1F8}", formatHint: "7-digit number" },
  { name: "San Marino", code: "378", iso: "SM", flag: "\u{1F1F8}\u{1F1F2}", formatHint: "10-digit number" },
  { name: "Sao Tome and Principe", code: "239", iso: "ST", flag: "\u{1F1F8}\u{1F1F9}", formatHint: "7-digit number" },
  { name: "Senegal", code: "221", iso: "SN", flag: "\u{1F1F8}\u{1F1F3}", formatHint: "9-digit number" },
  { name: "Serbia", code: "381", iso: "RS", flag: "\u{1F1F7}\u{1F1F8}", formatHint: "9-digit number" },
  { name: "Seychelles", code: "248", iso: "SC", flag: "\u{1F1F8}\u{1F1E8}", formatHint: "7-digit number" },
  { name: "Sierra Leone", code: "232", iso: "SL", flag: "\u{1F1F8}\u{1F1F1}", formatHint: "8-digit number" },
  { name: "Slovakia", code: "421", iso: "SK", flag: "\u{1F1F8}\u{1F1F0}", formatHint: "9-digit number" },
  { name: "Slovenia", code: "386", iso: "SI", flag: "\u{1F1F8}\u{1F1EE}", formatHint: "8-digit number" },
  { name: "Solomon Islands", code: "677", iso: "SB", flag: "\u{1F1F8}\u{1F1E7}", formatHint: "7-digit number" },
  { name: "Somalia", code: "252", iso: "SO", flag: "\u{1F1F8}\u{1F1F4}", formatHint: "8-digit number" },
  { name: "South Africa", code: "27", iso: "ZA", flag: "\u{1F1FF}\u{1F1E6}", formatHint: "9-digit number" },
  { name: "South Korea", code: "82", iso: "KR", flag: "\u{1F1F0}\u{1F1F7}", formatHint: "9-10 digit number" },
  { name: "South Sudan", code: "211", iso: "SS", flag: "\u{1F1F8}\u{1F1F8}", formatHint: "9-digit number" },
  { name: "Spain", code: "34", iso: "ES", flag: "\u{1F1EA}\u{1F1F8}", formatHint: "9-digit number" },
  { name: "Sri Lanka", code: "94", iso: "LK", flag: "\u{1F1F1}\u{1F1F0}", formatHint: "9-digit number" },
  { name: "Sudan", code: "249", iso: "SD", flag: "\u{1F1F8}\u{1F1E9}", formatHint: "9-digit number" },
  { name: "Suriname", code: "597", iso: "SR", flag: "\u{1F1F8}\u{1F1F7}", formatHint: "7-digit number" },
  { name: "Sweden", code: "46", iso: "SE", flag: "\u{1F1F8}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Switzerland", code: "41", iso: "CH", flag: "\u{1F1E8}\u{1F1ED}", formatHint: "9-digit number" },
  { name: "Syria", code: "963", iso: "SY", flag: "\u{1F1F8}\u{1F1FE}", formatHint: "9-digit number" },
  { name: "Taiwan", code: "886", iso: "TW", flag: "\u{1F1F9}\u{1F1FC}", formatHint: "9-digit number" },
  { name: "Tajikistan", code: "992", iso: "TJ", flag: "\u{1F1F9}\u{1F1EF}", formatHint: "9-digit number" },
  { name: "Tanzania", code: "255", iso: "TZ", flag: "\u{1F1F9}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Timor-Leste", code: "670", iso: "TL", flag: "\u{1F1F9}\u{1F1F1}", formatHint: "8-digit number" },
  { name: "Togo", code: "228", iso: "TG", flag: "\u{1F1F9}\u{1F1EC}", formatHint: "8-digit number" },
  { name: "Tonga", code: "676", iso: "TO", flag: "\u{1F1F9}\u{1F1F4}", formatHint: "7-digit number" },
  { name: "Trinidad and Tobago", code: "1", iso: "TT", flag: "\u{1F1F9}\u{1F1F9}", formatHint: "7-digit number" },
  { name: "Tunisia", code: "216", iso: "TN", flag: "\u{1F1F9}\u{1F1F3}", formatHint: "8-digit number" },
  { name: "Turkey", code: "90", iso: "TR", flag: "\u{1F1F9}\u{1F1F7}", formatHint: "10-digit number" },
  { name: "Turkmenistan", code: "993", iso: "TM", flag: "\u{1F1F9}\u{1F1F2}", formatHint: "8-digit number" },
  { name: "Tuvalu", code: "688", iso: "TV", flag: "\u{1F1F9}\u{1F1FB}", formatHint: "6-digit number" },
  { name: "Uganda", code: "256", iso: "UG", flag: "\u{1F1FA}\u{1F1EC}", formatHint: "9-digit number" },
  { name: "Ukraine", code: "380", iso: "UA", flag: "\u{1F1FA}\u{1F1E6}", formatHint: "9-digit number" },
  { name: "Uruguay", code: "598", iso: "UY", flag: "\u{1F1FA}\u{1F1FE}", formatHint: "8-digit number" },
  { name: "Uzbekistan", code: "998", iso: "UZ", flag: "\u{1F1FA}\u{1F1FF}", formatHint: "9-digit number" },
  { name: "Vanuatu", code: "678", iso: "VU", flag: "\u{1F1FB}\u{1F1FA}", formatHint: "7-digit number" },
  { name: "Vatican City", code: "379", iso: "VA", flag: "\u{1F1FB}\u{1F1E6}", formatHint: "10-digit number" },
  { name: "Venezuela", code: "58", iso: "VE", flag: "\u{1F1FB}\u{1F1EA}", formatHint: "10-digit number" },
  { name: "Vietnam", code: "84", iso: "VN", flag: "\u{1F1FB}\u{1F1F3}", formatHint: "9-digit number" },
  { name: "Yemen", code: "967", iso: "YE", flag: "\u{1F1FE}\u{1F1EA}", formatHint: "9-digit number" },
  { name: "Zambia", code: "260", iso: "ZM", flag: "\u{1F1FF}\u{1F1F2}", formatHint: "9-digit number" },
  { name: "Zimbabwe", code: "263", iso: "ZW", flag: "\u{1F1FF}\u{1F1FC}", formatHint: "9-digit number" }
];

// src/app/shared/components/phone-input/phone-input.component.ts
var _c0 = ["searchInput"];
var _forTrack0 = ($index, $item) => $item.iso + $item.code;
function PhoneInputComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 4);
    \u0275\u0275domElement(1, "rect", 11)(2, "rect", 12)(3, "rect", 13)(4, "circle", 14)(5, "circle", 15);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 4);
    \u0275\u0275domElement(1, "rect", 16)(2, "path", 17)(3, "rect", 18);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 4);
    \u0275\u0275domElement(1, "rect", 19)(2, "path", 20)(3, "path", 21)(4, "path", 22)(5, "path", 23);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 4);
    \u0275\u0275domElement(1, "rect", 24)(2, "rect", 12)(3, "rect", 25)(4, "rect", 26);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 4);
    \u0275\u0275domElement(1, "rect", 27)(2, "rect", 28);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.selectedCountry().iso);
  }
}
function PhoneInputComponent_Conditional_14_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 39);
    \u0275\u0275domListener("click", function PhoneInputComponent_Conditional_14_Conditional_7_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.clearSearch($event));
    });
    \u0275\u0275text(1, "\xD7");
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 42);
    \u0275\u0275domElement(1, "rect", 11)(2, "rect", 12)(3, "rect", 13)(4, "circle", 14);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 42);
    \u0275\u0275domElement(1, "rect", 16)(2, "path", 17)(3, "rect", 18);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 42);
    \u0275\u0275domElement(1, "rect", 19)(2, "path", 20)(3, "path", 21)(4, "path", 22);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 42);
    \u0275\u0275domElement(1, "rect", 24)(2, "rect", 12)(3, "rect", 25)(4, "rect", 26);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 42);
    \u0275\u0275domElement(1, "rect", 27)(2, "rect", 28);
    \u0275\u0275domElementEnd();
  }
}
function PhoneInputComponent_Conditional_14_For_10_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const country_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r5.iso);
  }
}
function PhoneInputComponent_Conditional_14_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 40);
    \u0275\u0275domListener("click", function PhoneInputComponent_Conditional_14_For_10_Template_div_click_0_listener() {
      const country_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectCountry(country_r5));
    });
    \u0275\u0275domElementStart(1, "span", 41);
    \u0275\u0275conditionalCreate(2, PhoneInputComponent_Conditional_14_For_10_Conditional_2_Template, 5, 0, "svg", 42)(3, PhoneInputComponent_Conditional_14_For_10_Conditional_3_Template, 4, 0, "svg", 42)(4, PhoneInputComponent_Conditional_14_For_10_Conditional_4_Template, 5, 0, "svg", 42)(5, PhoneInputComponent_Conditional_14_For_10_Conditional_5_Template, 5, 0, "svg", 42)(6, PhoneInputComponent_Conditional_14_For_10_Conditional_6_Template, 3, 0, "svg", 42)(7, PhoneInputComponent_Conditional_14_For_10_Conditional_7_Template, 2, 1, "span", 5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 43);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 44);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const country_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", country_r5.code === ctx_r0.selectedCountry().code && country_r5.iso === ctx_r0.selectedCountry().iso);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(country_r5.iso === "IN" ? 2 : country_r5.iso === "US" ? 3 : country_r5.iso === "GB" ? 4 : country_r5.iso === "AE" ? 5 : country_r5.iso === "SG" ? 6 : 7);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(country_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", country_r5.code);
  }
}
function PhoneInputComponent_Conditional_14_ForEmpty_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 38)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1('No country found for "', ctx_r0.searchQuery(), '"');
  }
}
function PhoneInputComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 29);
    \u0275\u0275domListener("click", function PhoneInputComponent_Conditional_14_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275domElementStart(1, "div", 30);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(2, "svg", 31);
    \u0275\u0275domElement(3, "circle", 32)(4, "line", 33);
    \u0275\u0275domElementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275domElementStart(5, "input", 34, 0);
    \u0275\u0275domListener("input", function PhoneInputComponent_Conditional_14_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSearchInput($event));
    })("click", function PhoneInputComponent_Conditional_14_Template_input_click_5_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(7, PhoneInputComponent_Conditional_14_Conditional_7_Template, 2, 0, "button", 35);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 36);
    \u0275\u0275repeaterCreate(9, PhoneInputComponent_Conditional_14_For_10_Template, 12, 5, "div", 37, _forTrack0, false, PhoneInputComponent_Conditional_14_ForEmpty_11_Template, 3, 1, "div", 38);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275domProperty("value", ctx_r0.searchQuery());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.searchQuery() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.filteredCountries());
  }
}
var POPULAR_COUNTRIES = ALL_COUNTRIES;
var PhoneInputComponent = class _PhoneInputComponent {
  elementRef = inject(ElementRef);
  searchInputElement;
  placeholder = input(
    "",
    ...ngDevMode ? [{ debugName: "placeholder" }] : (
      /* istanbul ignore next */
      []
    )
  );
  countryCode = model(
    "91",
    ...ngDevMode ? [{ debugName: "countryCode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  phoneNumber = model(
    "",
    ...ngDevMode ? [{ debugName: "phoneNumber" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hasError = input(
    void 0,
    ...ngDevMode ? [{ debugName: "hasError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  blurred = output();
  isTouched = signal(
    false,
    ...ngDevMode ? [{ debugName: "isTouched" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "isOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedCountry = computed(
    () => {
      const raw = (this.countryCode() || "91").trim();
      const cleanCode = raw.replace(/\D/g, "");
      return POPULAR_COUNTRIES.find((c) => c.code === cleanCode || c.iso.toUpperCase() === raw.toUpperCase()) || POPULAR_COUNTRIES[0];
    },
    ...ngDevMode ? [{ debugName: "selectedCountry" }] : (
      /* istanbul ignore next */
      []
    )
  );
  displayPhoneNumber = computed(
    () => {
      let val = this.phoneNumber() || "";
      const code = this.selectedCountry().code;
      if (val.startsWith("+" + code)) {
        val = val.slice(code.length + 1);
      } else if (val.startsWith(code) && val.length > 10) {
        val = val.slice(code.length);
      }
      return val;
    },
    ...ngDevMode ? [{ debugName: "displayPhoneNumber" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filteredCountries = computed(
    () => {
      let q = this.searchQuery().trim().toLowerCase();
      if (!q)
        return POPULAR_COUNTRIES;
      if (q.startsWith("+")) {
        q = q.slice(1).trim();
      }
      return POPULAR_COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.code.includes(q) || c.iso.toLowerCase().includes(q));
    },
    ...ngDevMode ? [{ debugName: "filteredCountries" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isValid = computed(
    () => {
      const num = (this.phoneNumber() || "").replace(/\D/g, "");
      return num.length >= 7 && num.length <= 15;
    },
    ...ngDevMode ? [{ debugName: "isValid" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fullFormattedNumber = computed(
    () => {
      const code = this.selectedCountry().code;
      const num = (this.phoneNumber() || "").replace(/\D/g, "");
      return `${code}${num}`;
    },
    ...ngDevMode ? [{ debugName: "fullFormattedNumber" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggleDropdown(event) {
    event.stopPropagation();
    const willOpen = !this.isOpen();
    this.isOpen.set(willOpen);
    this.searchQuery.set("");
    if (willOpen) {
      setTimeout(() => {
        this.searchInputElement?.nativeElement?.focus();
      }, 50);
    }
  }
  selectCountry(country) {
    this.countryCode.set(country.code);
    this.isOpen.set(false);
    this.searchQuery.set("");
  }
  onSearchInput(event) {
    const input2 = event.target;
    this.searchQuery.set(input2.value || "");
  }
  clearSearch(event) {
    event.stopPropagation();
    this.searchQuery.set("");
    this.searchInputElement?.nativeElement?.focus();
  }
  onInputChange(event) {
    const target = event.target;
    let val = target.value || "";
    const code = this.selectedCountry().code;
    if (val.startsWith("+" + code)) {
      val = val.slice(code.length + 1);
    } else if (val.startsWith(code) && val.length > 10) {
      val = val.slice(code.length);
    }
    const sanitized = val.replace(/\D/g, "");
    this.phoneNumber.set(sanitized);
  }
  onNumberChange(val) {
    let sanitized = (val || "").replace(/[^\d+]/g, "");
    const code = this.selectedCountry().code;
    if (sanitized.startsWith("+" + code)) {
      sanitized = sanitized.slice(code.length + 1);
    } else if (sanitized.startsWith(code) && sanitized.length > 10) {
      sanitized = sanitized.slice(code.length);
    }
    sanitized = sanitized.replace(/\D/g, "");
    this.phoneNumber.set(sanitized);
  }
  onBlur() {
    this.isTouched.set(true);
    this.blurred.emit();
  }
  onDocumentClick(event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
  static \u0275fac = function PhoneInputComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PhoneInputComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PhoneInputComponent, selectors: [["app-phone-input"]], viewQuery: function PhoneInputComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.searchInputElement = _t.first);
    }
  }, hostBindings: function PhoneInputComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function PhoneInputComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, \u0275\u0275resolveDocument);
    }
  }, inputs: { placeholder: [1, "placeholder"], countryCode: [1, "countryCode"], phoneNumber: [1, "phoneNumber"], hasError: [1, "hasError"] }, outputs: { countryCode: "countryCodeChange", phoneNumber: "phoneNumberChange", blurred: "blurred" }, decls: 15, vars: 9, consts: [["searchInput", ""], [1, "phone-input-wrapper"], ["type", "button", "aria-label", "Select country code", 1, "country-picker", 3, "click"], [1, "flag-box"], ["viewBox", "0 0 24 16", "width", "20", "height", "14", 1, "flag-svg"], [1, "iso-chip"], [1, "dial-code"], ["width", "10", "height", "10", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "dropdown-arrow"], ["points", "6 9 12 15 18 9"], ["type", "tel", "maxlength", "15", 1, "phone-field", 3, "input", "blur", "placeholder", "value"], [1, "country-dropdown-menu"], ["width", "24", "height", "16", "fill", "#f97316", "rx", "2"], ["y", "5.33", "width", "24", "height", "5.34", "fill", "#ffffff"], ["y", "10.67", "width", "24", "height", "5.33", "fill", "#15803d", "rx", "2"], ["cx", "12", "cy", "8", "r", "2.2", "fill", "none", "stroke", "#000080", "stroke-width", "0.8"], ["cx", "12", "cy", "8", "r", "0.5", "fill", "#000080"], ["width", "24", "height", "16", "fill", "#b91c1c", "rx", "2"], ["d", "M0 2.6h24 M0 5.3h24 M0 8h24 M0 10.6h24 M0 13.3h24", "stroke", "#ffffff", "stroke-width", "1.2"], ["width", "10", "height", "8.5", "fill", "#1e3a8a", "rx", "2"], ["width", "24", "height", "16", "fill", "#1e3a8a", "rx", "2"], ["d", "M0 0l24 16M24 0L0 16", "stroke", "#ffffff", "stroke-width", "2.5"], ["d", "M0 0l24 16M24 0L0 16", "stroke", "#b91c1c", "stroke-width", "1.2"], ["d", "M12 0v16M0 8h24", "stroke", "#ffffff", "stroke-width", "4"], ["d", "M12 0v16M0 8h24", "stroke", "#b91c1c", "stroke-width", "2.2"], ["width", "24", "height", "5.33", "fill", "#15803d", "rx", "2"], ["y", "10.67", "width", "24", "height", "5.33", "fill", "#0f172a", "rx", "2"], ["width", "6", "height", "16", "fill", "#dc2626", "rx", "2"], ["width", "24", "height", "8", "fill", "#dc2626", "rx", "2"], ["y", "8", "width", "24", "height", "8", "fill", "#ffffff", "rx", "2"], [1, "country-dropdown-menu", 3, "click"], [1, "search-box"], ["width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["x1", "21", "y1", "21", "x2", "16.65", "y2", "16.65"], ["type", "text", "placeholder", "Search country or +code...", 3, "input", "click", "value"], ["type", "button", "title", "Clear search", 1, "btn-clear-search"], [1, "country-list"], [1, "country-option", 3, "active"], [1, "no-country-found"], ["type", "button", "title", "Clear search", 1, "btn-clear-search", 3, "click"], [1, "country-option", 3, "click"], [1, "opt-flag"], ["viewBox", "0 0 24 16", "width", "18", "height", "12", 1, "flag-svg"], [1, "opt-name"], [1, "opt-code"]], template: function PhoneInputComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 1)(1, "button", 2);
      \u0275\u0275domListener("click", function PhoneInputComponent_Template_button_click_1_listener($event) {
        return ctx.toggleDropdown($event);
      });
      \u0275\u0275domElementStart(2, "span", 3);
      \u0275\u0275conditionalCreate(3, PhoneInputComponent_Case_3_Template, 6, 0, "svg", 4)(4, PhoneInputComponent_Case_4_Template, 4, 0, "svg", 4)(5, PhoneInputComponent_Case_5_Template, 6, 0, "svg", 4)(6, PhoneInputComponent_Case_6_Template, 5, 0, "svg", 4)(7, PhoneInputComponent_Case_7_Template, 3, 0, "svg", 4)(8, PhoneInputComponent_Case_8_Template, 2, 1, "span", 5);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "span", 6);
      \u0275\u0275text(10);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(11, "svg", 7);
      \u0275\u0275domElement(12, "polyline", 8);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(13, "input", 9);
      \u0275\u0275domListener("input", function PhoneInputComponent_Template_input_input_13_listener($event) {
        return ctx.onInputChange($event);
      })("blur", function PhoneInputComponent_Template_input_blur_13_listener() {
        return ctx.onBlur();
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(14, PhoneInputComponent_Conditional_14_Template, 12, 3, "div", 10);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275classProp("has-error", ctx.hasError() !== void 0 ? ctx.hasError() : ctx.isTouched() && !ctx.isValid());
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_1_0 = ctx.selectedCountry().iso) === "IN" ? 3 : tmp_1_0 === "US" ? 4 : tmp_1_0 === "GB" ? 5 : tmp_1_0 === "AE" ? 6 : tmp_1_0 === "SG" ? 7 : 8);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("+", ctx.selectedCountry().code);
      \u0275\u0275advance();
      \u0275\u0275classProp("rotated", ctx.isOpen());
      \u0275\u0275advance(2);
      \u0275\u0275domProperty("placeholder", ctx.placeholder() || ctx.selectedCountry().formatHint)("value", ctx.displayPhoneNumber());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isOpen() ? 14 : -1);
    }
  }, dependencies: [CommonModule, FormsModule], styles: ["\n.phone-input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  transition: all 0.15s ease;\n  height: 42px;\n  box-sizing: border-box;\n  width: 100%;\n}\n.phone-input-wrapper[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.phone-input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: #0284c7;\n  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);\n}\n.phone-input-wrapper.has-error[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.country-picker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 10px;\n  cursor: pointer;\n  border: none;\n  border-right: 1.5px solid #cbd5e1;\n  background: #f8fafc;\n  height: 100%;\n  border-radius: 6.5px 0 0 6.5px;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n  box-sizing: border-box;\n}\n.country-picker[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n}\n.country-picker[_ngcontent-%COMP%]   .flag-box[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  line-height: 1;\n}\n.country-picker[_ngcontent-%COMP%]   .flag-box[_ngcontent-%COMP%]   .flag-svg[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 2px;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n}\n.country-picker[_ngcontent-%COMP%]   .flag-box[_ngcontent-%COMP%]   .iso-chip[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #475569;\n  background: #e2e8f0;\n  padding: 1px 4px;\n  border-radius: 3px;\n  line-height: 1.2;\n}\n.country-picker[_ngcontent-%COMP%]   .dial-code[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.country-picker[_ngcontent-%COMP%]   .dropdown-arrow[_ngcontent-%COMP%] {\n  color: #64748b;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.country-picker[_ngcontent-%COMP%]   .dropdown-arrow.rotated[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n  color: #0284c7;\n}\n.phone-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  padding: 0 12px;\n  font-size: 0.88rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: transparent;\n  box-sizing: border-box;\n}\n.phone-field[_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n  font-size: 0.84rem;\n  font-weight: 400;\n}\n.country-dropdown-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  width: 290px;\n  max-height: 280px;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  box-shadow: 0 10px 25px -4px rgba(15, 23, 42, 0.14), 0 4px 6px -2px rgba(15, 23, 42, 0.05);\n  z-index: 1000;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 10px;\n  border-bottom: 1px solid #f1f5f9;\n  background: #f8fafc;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  color: #64748b;\n  flex-shrink: 0;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 6px 8px;\n  font-size: 0.82rem;\n  outline: none;\n  background: #ffffff;\n  box-sizing: border-box;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #0284c7;\n  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  border: none;\n  background: #e2e8f0;\n  color: #64748b;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  line-height: 1;\n  padding: 0;\n  transition: all 0.12s;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  background: #cbd5e1;\n  color: #0f172a;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  max-height: 210px;\n  padding: 4px;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 10px;\n  cursor: pointer;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  transition: background 0.12s;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option.active[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  font-weight: 700;\n  color: #0369a1;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]   .opt-flag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  flex-shrink: 0;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]   .opt-flag[_ngcontent-%COMP%]   .flag-svg[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 2px;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]   .opt-flag[_ngcontent-%COMP%]   .iso-chip[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 700;\n  color: #475569;\n  background: #e2e8f0;\n  padding: 1px 3px;\n  border-radius: 3px;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]   .opt-name[_ngcontent-%COMP%] {\n  flex: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: #0f172a;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .country-option[_ngcontent-%COMP%]   .opt-code[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.country-dropdown-menu[_ngcontent-%COMP%]   .country-list[_ngcontent-%COMP%]   .no-country-found[_ngcontent-%COMP%] {\n  padding: 16px 12px;\n  text-align: center;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n/*# sourceMappingURL=phone-input.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PhoneInputComponent, [{
    type: Component,
    args: [{ selector: "app-phone-input", standalone: true, imports: [CommonModule, FormsModule], template: `
    <div class="phone-input-wrapper" [class.has-error]="hasError() !== undefined ? hasError() : (isTouched() && !isValid())">
      <button type="button" class="country-picker" (click)="toggleDropdown($event)" aria-label="Select country code">
        <span class="flag-box">
          @switch (selectedCountry().iso) {
            @case ('IN') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#f97316" rx="2"/>
                <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                <rect y="10.67" width="24" height="5.33" fill="#15803d" rx="2"/>
                <circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" stroke-width="0.8"/>
                <circle cx="12" cy="8" r="0.5" fill="#000080"/>
              </svg>
            }
            @case ('US') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#b91c1c" rx="2"/>
                <path d="M0 2.6h24 M0 5.3h24 M0 8h24 M0 10.6h24 M0 13.3h24" stroke="#ffffff" stroke-width="1.2"/>
                <rect width="10" height="8.5" fill="#1e3a8a" rx="2"/>
              </svg>
            }
            @case ('GB') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="16" fill="#1e3a8a" rx="2"/>
                <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" stroke-width="2.5"/>
                <path d="M0 0l24 16M24 0L0 16" stroke="#b91c1c" stroke-width="1.2"/>
                <path d="M12 0v16M0 8h24" stroke="#ffffff" stroke-width="4"/>
                <path d="M12 0v16M0 8h24" stroke="#b91c1c" stroke-width="2.2"/>
              </svg>
            }
            @case ('AE') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="5.33" fill="#15803d" rx="2"/>
                <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                <rect y="10.67" width="24" height="5.33" fill="#0f172a" rx="2"/>
                <rect width="6" height="16" fill="#dc2626" rx="2"/>
              </svg>
            }
            @case ('SG') {
              <svg class="flag-svg" viewBox="0 0 24 16" width="20" height="14">
                <rect width="24" height="8" fill="#dc2626" rx="2"/>
                <rect y="8" width="24" height="8" fill="#ffffff" rx="2"/>
              </svg>
            }
            @default {
              <span class="iso-chip">{{ selectedCountry().iso }}</span>
            }
          }
        </span>
        <span class="dial-code">+{{ selectedCountry().code }}</span>
        <svg class="dropdown-arrow" [class.rotated]="isOpen()" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      <input
        type="tel"
        class="phone-field"
        [placeholder]="placeholder() || selectedCountry().formatHint"
        [value]="displayPhoneNumber()"
        (input)="onInputChange($event)"
        (blur)="onBlur()"
        maxlength="15"
      />

      @if (isOpen()) {
        <div class="country-dropdown-menu" (click)="$event.stopPropagation()">
          <div class="search-box">
            <svg class="search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              #searchInput
              type="text"
              placeholder="Search country or +code..."
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              (click)="$event.stopPropagation()"
            />
            @if (searchQuery()) {
              <button type="button" class="btn-clear-search" (click)="clearSearch($event)" title="Clear search">\xD7</button>
            }
          </div>
          <div class="country-list">
            @for (country of filteredCountries(); track country.iso + country.code) {
              <div
                class="country-option"
                [class.active]="country.code === selectedCountry().code && country.iso === selectedCountry().iso"
                (click)="selectCountry(country)"
              >
                <span class="opt-flag">
                  @if (country.iso === 'IN') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#f97316" rx="2"/>
                      <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                      <rect y="10.67" width="24" height="5.33" fill="#15803d" rx="2"/>
                      <circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" stroke-width="0.8"/>
                    </svg>
                  } @else if (country.iso === 'US') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#b91c1c" rx="2"/>
                      <path d="M0 2.6h24 M0 5.3h24 M0 8h24 M0 10.6h24 M0 13.3h24" stroke="#ffffff" stroke-width="1.2"/>
                      <rect width="10" height="8.5" fill="#1e3a8a" rx="2"/>
                    </svg>
                  } @else if (country.iso === 'GB') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="16" fill="#1e3a8a" rx="2"/>
                      <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" stroke-width="2.5"/>
                      <path d="M0 0l24 16M24 0L0 16" stroke="#b91c1c" stroke-width="1.2"/>
                      <path d="M12 0v16M0 8h24" stroke="#ffffff" stroke-width="4"/>
                    </svg>
                  } @else if (country.iso === 'AE') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="5.33" fill="#15803d" rx="2"/>
                      <rect y="5.33" width="24" height="5.34" fill="#ffffff"/>
                      <rect y="10.67" width="24" height="5.33" fill="#0f172a" rx="2"/>
                      <rect width="6" height="16" fill="#dc2626" rx="2"/>
                    </svg>
                  } @else if (country.iso === 'SG') {
                    <svg class="flag-svg" viewBox="0 0 24 16" width="18" height="12">
                      <rect width="24" height="8" fill="#dc2626" rx="2"/>
                      <rect y="8" width="24" height="8" fill="#ffffff" rx="2"/>
                    </svg>
                  } @else {
                    <span class="iso-chip">{{ country.iso }}</span>
                  }
                </span>
                <span class="opt-name">{{ country.name }}</span>
                <span class="opt-code">+{{ country.code }}</span>
              </div>
            } @empty {
              <div class="no-country-found">
                <span>No country found for "{{ searchQuery() }}"</span>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;93725c7d89b5f242;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\phone-input\\phone-input.component.ts */\n.phone-input-wrapper {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  transition: all 0.15s ease;\n  height: 42px;\n  box-sizing: border-box;\n  width: 100%;\n}\n.phone-input-wrapper:hover {\n  border-color: #94a3b8;\n}\n.phone-input-wrapper:focus-within {\n  border-color: #0284c7;\n  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);\n}\n.phone-input-wrapper.has-error {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.country-picker {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 10px;\n  cursor: pointer;\n  border: none;\n  border-right: 1.5px solid #cbd5e1;\n  background: #f8fafc;\n  height: 100%;\n  border-radius: 6.5px 0 0 6.5px;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n  box-sizing: border-box;\n}\n.country-picker:hover {\n  background: #f1f5f9;\n}\n.country-picker .flag-box {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  line-height: 1;\n}\n.country-picker .flag-box .flag-svg {\n  display: block;\n  border-radius: 2px;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n}\n.country-picker .flag-box .iso-chip {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #475569;\n  background: #e2e8f0;\n  padding: 1px 4px;\n  border-radius: 3px;\n  line-height: 1.2;\n}\n.country-picker .dial-code {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.country-picker .dropdown-arrow {\n  color: #64748b;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.country-picker .dropdown-arrow.rotated {\n  transform: rotate(180deg);\n  color: #0284c7;\n}\n.phone-field {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  padding: 0 12px;\n  font-size: 0.88rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: transparent;\n  box-sizing: border-box;\n}\n.phone-field::placeholder {\n  color: #94a3b8;\n  font-size: 0.84rem;\n  font-weight: 400;\n}\n.country-dropdown-menu {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  width: 290px;\n  max-height: 280px;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  box-shadow: 0 10px 25px -4px rgba(15, 23, 42, 0.14), 0 4px 6px -2px rgba(15, 23, 42, 0.05);\n  z-index: 1000;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.country-dropdown-menu .search-box {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 10px;\n  border-bottom: 1px solid #f1f5f9;\n  background: #f8fafc;\n}\n.country-dropdown-menu .search-box .search-icon {\n  color: #64748b;\n  flex-shrink: 0;\n}\n.country-dropdown-menu .search-box input {\n  flex: 1;\n  min-width: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 6px 8px;\n  font-size: 0.82rem;\n  outline: none;\n  background: #ffffff;\n  box-sizing: border-box;\n}\n.country-dropdown-menu .search-box input:focus {\n  border-color: #0284c7;\n  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);\n}\n.country-dropdown-menu .search-box .btn-clear-search {\n  border: none;\n  background: #e2e8f0;\n  color: #64748b;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  line-height: 1;\n  padding: 0;\n  transition: all 0.12s;\n}\n.country-dropdown-menu .search-box .btn-clear-search:hover {\n  background: #cbd5e1;\n  color: #0f172a;\n}\n.country-dropdown-menu .country-list {\n  overflow-y: auto;\n  max-height: 210px;\n  padding: 4px;\n}\n.country-dropdown-menu .country-list .country-option {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 10px;\n  cursor: pointer;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  transition: background 0.12s;\n}\n.country-dropdown-menu .country-list .country-option:hover {\n  background: #f1f5f9;\n}\n.country-dropdown-menu .country-list .country-option.active {\n  background: #e0f2fe;\n  font-weight: 700;\n  color: #0369a1;\n}\n.country-dropdown-menu .country-list .country-option .opt-flag {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  flex-shrink: 0;\n}\n.country-dropdown-menu .country-list .country-option .opt-flag .flag-svg {\n  display: block;\n  border-radius: 2px;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n}\n.country-dropdown-menu .country-list .country-option .opt-flag .iso-chip {\n  font-size: 0.65rem;\n  font-weight: 700;\n  color: #475569;\n  background: #e2e8f0;\n  padding: 1px 3px;\n  border-radius: 3px;\n}\n.country-dropdown-menu .country-list .country-option .opt-name {\n  flex: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: #0f172a;\n}\n.country-dropdown-menu .country-list .country-option .opt-code {\n  color: #64748b;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.country-dropdown-menu .country-list .no-country-found {\n  padding: 16px 12px;\n  text-align: center;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n/*# sourceMappingURL=phone-input.component.css.map */\n"] }]
  }], null, { searchInputElement: [{
    type: ViewChild,
    args: ["searchInput"]
  }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], countryCode: [{ type: Input, args: [{ isSignal: true, alias: "countryCode", required: false }] }, { type: Output, args: ["countryCodeChange"] }], phoneNumber: [{ type: Input, args: [{ isSignal: true, alias: "phoneNumber", required: false }] }, { type: Output, args: ["phoneNumberChange"] }], hasError: [{ type: Input, args: [{ isSignal: true, alias: "hasError", required: false }] }], blurred: [{ type: Output, args: ["blurred"] }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PhoneInputComponent, { className: "PhoneInputComponent", filePath: "src/app/shared/components/phone-input/phone-input.component.ts", lineNumber: 404 });
})();

// src/app/features/flights/components/tbo-baggage-selection/tbo-baggage-selection.component.ts
var _forTrack02 = ($index, $item) => $item.index;
var _forTrack1 = ($index, $item) => $item.Code;
function TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" +", b_r4.Weight, " Kg (", b_r4.Price > 0 ? \u0275\u0275pipeBind2(2, 2, b_r4.Price, b_r4.Currency) : "FREE", ") ");
  }
}
function TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Included only");
    \u0275\u0275elementEnd();
  }
}
function TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const \u0275$index_20_r2 = \u0275\u0275nextContext().$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearBaggageForPassenger(\u0275$index_20_r2, $event));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function TboBaggageSelectionComponent_Conditional_2_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_2_For_9_Template_button_click_0_listener() {
      const \u0275$index_20_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setActivePassenger(\u0275$index_20_r2));
    });
    \u0275\u0275elementStart(1, "div", 21)(2, "span", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23)(5, "strong", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275conditionalCreate(8, TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_8_Template, 3, 5, "span", 25)(9, TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_9_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(10, TboBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template, 2, 0, "span", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const pax_r6 = ctx.$implicit;
    const \u0275$index_20_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    const paxBag_r7 = ctx_r2.assignedBaggage()[\u0275$index_20_r2];
    \u0275\u0275classProp("active", ctx_r2.activePassengerIndex() === \u0275$index_20_r2)("has-baggage", paxBag_r7);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("has-baggage", paxBag_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", paxBag_r7 ? "\u2713" : \u0275$index_20_r2 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", pax_r6.name || "Passenger " + (\u0275$index_20_r2 + 1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r6.name || "Passenger " + (\u0275$index_20_r2 + 1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = paxBag_r7) ? 8 : 9, tmp_19_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(paxBag_r7 ? 10 : -1);
  }
}
function TboBaggageSelectionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "aside", 2)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4, "Travellers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 18);
    \u0275\u0275repeaterCreate(8, TboBaggageSelectionComponent_Conditional_2_For_9_Template, 11, 11, "button", 19, _forTrack02);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", ctx_r2.activePassengerIndex() + 1, "/", ctx_r2.passengers().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.passengers());
  }
}
function TboBaggageSelectionComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchQuery.set(""));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function TboBaggageSelectionComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "div", 30);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Fetching airline baggage options...");
    \u0275\u0275elementEnd()();
  }
}
function TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.flightMeta().airlineCode, " \u2022 TBO");
  }
}
function TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
}
function TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1, "per passenger");
    \u0275\u0275elementEnd();
  }
}
function TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "span", 49);
    \u0275\u0275text(2, "Code:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 50);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bag_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", bag_r10.Code);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(bag_r10.Code);
  }
}
function TboBaggageSelectionComponent_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_11_For_2_Template_div_click_0_listener() {
      const bag_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectBaggage(bag_r10));
    });
    \u0275\u0275elementStart(1, "div", 34)(2, "div", 35)(3, "div", 36)(4, "span", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_6_Template, 2, 1, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 39)(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 41);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 42);
    \u0275\u0275conditionalCreate(13, TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_13_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 43)(15, "div", 44)(16, "span", 45);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_19_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 47);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, TboBaggageSelectionComponent_Conditional_11_For_2_Conditional_22_Template, 5, 2, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bag_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(bag_r10.Weight > 0 ? "+" + bag_r10.Weight + " Kg" : "Excess Baggage");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.flightMeta().airlineCode ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(bag_r10.Weight === 0 ? "No Extra Baggage" : "+" + bag_r10.Weight + " Kg Excess Luggage");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bag_r10.Text || "Pre-paid extra baggage allowance");
    \u0275\u0275advance();
    \u0275\u0275classProp("checked", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isBaggageSelectedForActivePax(bag_r10) ? 13 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", bag_r10.Price === 0 ? "FREE" : \u0275\u0275pipeBind2(18, 15, bag_r10.Price, bag_r10.Currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(bag_r10.Price > 0 ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("added", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isBaggageSelectedForActivePax(bag_r10) ? "\u2713 Added" : "+ Add", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(bag_r10.Code ? 22 : -1);
  }
}
function TboBaggageSelectionComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, TboBaggageSelectionComponent_Conditional_11_For_2_Template, 23, 18, "div", 32, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("has-selection", !!ctx_r2.currentActivePaxBaggage());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredBaggageOptions());
  }
}
function TboBaggageSelectionComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 51);
    \u0275\u0275text(2, "\u{1F50D}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Matching Baggage Options");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 52);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_12_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchQuery.set(""));
    });
    \u0275\u0275text(8, "Clear Search");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1('No baggage options match "', ctx_r2.searchQuery(), '".');
  }
}
function TboBaggageSelectionComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 51);
    \u0275\u0275text(2, "\u{1F9F3}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Extra Baggage Add-ons from Airline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" The airline has not published separate pre-paid excess baggage rates for this sector via API. Standard ticket allowance applies (Check-in: ", ctx_r2.includedBaggage().checkIn, ", Cabin: ", ctx_r2.includedBaggage().cabin, "). ");
  }
}
function TboBaggageSelectionComponent_Conditional_14_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r13 = ctx;
    const ctx_r13 = \u0275\u0275nextContext();
    const pax_r15 = ctx_r13.$implicit;
    const \u0275$index_172_r16 = ctx_r13.$index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", pax_r15.name || "Passenger " + (\u0275$index_172_r16 + 1), ": +", b_r13.Weight, " Kg ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", b_r13.Price > 0 ? \u0275\u0275pipeBind2(4, 3, b_r13.Price, b_r13.Currency) : "FREE", ")");
  }
}
function TboBaggageSelectionComponent_Conditional_14_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TboBaggageSelectionComponent_Conditional_14_For_9_Conditional_0_Template, 5, 6, "span", 62);
  }
  if (rf & 2) {
    let tmp_12_0;
    const \u0275$index_172_r16 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_12_0 = ctx_r2.assignedBaggage()[\u0275$index_172_r16]) ? 0 : -1, tmp_12_0);
  }
}
function TboBaggageSelectionComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 53)(2, "span", 54);
    \u0275\u0275text(3, "\u{1F9F3}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 55)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275repeaterCreate(8, TboBaggageSelectionComponent_Conditional_14_For_9_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 57)(11, "div", 58)(12, "span", 59);
    \u0275\u0275text(13, "Total Baggage Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 60);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 61);
    \u0275\u0275listener("click", function TboBaggageSelectionComponent_Conditional_14_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearAllBaggage());
    });
    \u0275\u0275text(18, "Clear All");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("Selected Excess Baggage (", ctx_r2.selectedBaggageCount(), " traveller", ctx_r2.selectedBaggageCount() > 1 ? "s" : "", "):");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.passengers());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 3, ctx_r2.totalBaggagePrice()));
  }
}
var TboBaggageSelectionComponent = class _TboBaggageSelectionComponent {
  snackbar = inject(SnackbarService);
  /**
   * Raw or normalized TBO baggage data (from FlightSSR_Response.Baggage).
   */
  baggageData = input(
    [],
    ...ngDevMode ? [{ debugName: "baggageData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * List of passengers for multi-traveller excess baggage assignment.
   */
  passengers = input(
    [],
    ...ngDevMode ? [{ debugName: "passengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Base ticket included baggage (check-in and cabin).
   */
  includedBaggage = input(
    {
      checkIn: "Not available at the moment",
      cabin: "Not available at the moment"
    },
    ...ngDevMode ? [{ debugName: "includedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Flight metadata (flight number, sector, airline name).
   */
  flightMeta = input(
    {},
    ...ngDevMode ? [{ debugName: "flightMeta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Loading indicator while fetching live baggage from TBO.
   */
  isLoading = input(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Two-way bound map of passenger index -> selected baggage option.
   */
  assignedBaggage = model(
    {},
    ...ngDevMode ? [{ debugName: "assignedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active passenger index currently selected in the tab strip.
   */
  activePassengerIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activePassengerIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Search query for filtering baggage options by weight, description, or code.
   */
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Emitted whenever baggage is selected, cleared or applied to all passengers.
   */
  baggageSelectionChanged = output();
  /**
   * Normalized baggage options parsed strictly from TBO FlightSSR_Response.Baggage schema.
   */
  baggageOptions = computed(
    () => {
      const raw = this.baggageData();
      if (!raw || !Array.isArray(raw))
        return [];
      const list = Array.isArray(raw[0]) ? raw[0] : raw;
      const seen = /* @__PURE__ */ new Set();
      const options = [];
      list.filter((b) => {
        if (!b || typeof b !== "object")
          return false;
        const code = String(b.Code || "").trim().toUpperCase();
        const weight = Number(b.Weight) || 0;
        if (code === "NOBAGGAGE" || code === "NO_BAGGAGE" || weight <= 0)
          return false;
        return Boolean(b.Code || b.Weight !== void 0);
      }).forEach((b) => {
        const weight = Number(b.Weight) || 0;
        const price = Number(b.Price) || 0;
        const code = (b.Code || `BAG-${weight}`).trim().toUpperCase();
        const dedupKey = weight > 0 ? `WT-${weight}` : `CODE-${code}-P-${price}`;
        if (seen.has(dedupKey))
          return;
        seen.add(dedupKey);
        options.push({
          AirlineCode: b.AirlineCode || this.flightMeta().airlineCode || this.flightMeta().airlineName || "",
          FlightNumber: b.FlightNumber || this.flightMeta().flightNumber || "",
          WayType: b.WayType,
          Code: code,
          Description: b.Description,
          Weight: weight,
          Currency: b.Currency || "INR",
          Price: price,
          Origin: b.Origin || this.flightMeta().origin || "",
          Destination: b.Destination || this.flightMeta().destination || "",
          Text: b.Text || `+${weight} Kg Extra Baggage`
        });
      });
      return options.sort((a, b) => {
        if (a.Weight > 0 && b.Weight > 0)
          return a.Weight - b.Weight;
        return a.Price - b.Price;
      });
    },
    ...ngDevMode ? [{ debugName: "baggageOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filteredBaggageOptions = computed(
    () => {
      const query = this.searchQuery().trim().toLowerCase();
      const list = this.baggageOptions();
      if (!query)
        return list;
      return list.filter((b) => {
        const weightText = b.Weight > 0 ? `${b.Weight} kg +${b.Weight}kg` : "";
        return (b.Code || "").toLowerCase().includes(query) || (b.Text || "").toLowerCase().includes(query) || weightText.toLowerCase().includes(query);
      });
    },
    ...ngDevMode ? [{ debugName: "filteredBaggageOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePassenger = computed(
    () => {
      const list = this.passengers();
      const idx = this.activePassengerIndex();
      if (list && list.length > idx && list[idx]) {
        return list[idx];
      }
      return list?.[0] || { index: 0, name: "Passenger 1", title: "Mr", type: "ADULT" };
    },
    ...ngDevMode ? [{ debugName: "activePassenger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentActivePaxBaggage = computed(
    () => {
      const map = this.assignedBaggage();
      const idx = this.activePassengerIndex();
      return map[idx] || null;
    },
    ...ngDevMode ? [{ debugName: "currentActivePaxBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalBaggagePrice = computed(
    () => {
      const map = this.assignedBaggage();
      return Object.values(map).reduce((sum, b) => sum + (b?.Price || 0), 0);
    },
    ...ngDevMode ? [{ debugName: "totalBaggagePrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBaggageCount = computed(
    () => {
      const map = this.assignedBaggage();
      return Object.values(map).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedBaggageCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  setActivePassenger(index) {
    if (index >= 0 && index < (this.passengers().length || 1)) {
      this.activePassengerIndex.set(index);
    }
  }
  isBaggageSelectedForActivePax(bag) {
    const activeBag = this.currentActivePaxBaggage();
    if (!activeBag)
      return false;
    if (activeBag.Code === bag.Code)
      return true;
    if (activeBag.Weight > 0 && bag.Weight > 0 && activeBag.Weight === bag.Weight && activeBag.Price === bag.Price)
      return true;
    return false;
  }
  selectBaggage(bag) {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedBaggage()[activeIdx];
    const updated = __spreadValues({}, this.assignedBaggage());
    let newBag = null;
    const isCurrentlySelected = this.isBaggageSelectedForActivePax(bag);
    if (isCurrentlySelected) {
      updated[activeIdx] = null;
      newBag = null;
    } else {
      updated[activeIdx] = bag;
      newBag = bag;
    }
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: activeIdx,
      baggage: newBag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    const paxName = this.getPassengerLabel(activeIdx);
    const bagLabel = bag.Weight > 0 ? `+${bag.Weight} Kg` : bag.Code || "Excess Baggage";
    if (newBag) {
      const priceLabel = bag.Price > 0 ? `${bag.Currency || "INR"} ${bag.Price}` : "FREE";
      this.snackbar.show({
        tone: "success",
        icon: "\u{1F9F3}",
        message: `Baggage selected for ${paxName}`,
        annotation: `${bagLabel} \u2022 ${priceLabel}`,
        actionLabel: "Undo",
        onAction: () => this.clearBaggageForPassenger(activeIdx)
      });
      const paxCount = this.passengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (activeIdx + offset) % paxCount;
          if (!updated[nextIdx]) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Baggage removed for ${paxName}`,
        annotation: bagLabel
      });
    }
  }
  clearBaggageForPassenger(paxIdx, event) {
    if (event)
      event.stopPropagation();
    const previous = this.assignedBaggage()[paxIdx];
    const updated = __spreadValues({}, this.assignedBaggage());
    updated[paxIdx] = null;
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: paxIdx,
      baggage: null,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    if (previous) {
      const bagLabel = previous.Weight > 0 ? `+${previous.Weight} Kg` : previous.Code || "Excess Baggage";
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Baggage removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: bagLabel
      });
    }
  }
  applyToAllPassengers(bag, event) {
    if (event)
      event.stopPropagation();
    const paxList = this.passengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated = {};
    for (let i = 0; i < count; i++) {
      updated[i] = bag;
    }
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: bag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    const bagLabel = bag.Weight > 0 ? `+${bag.Weight} Kg` : bag.Code || "Excess Baggage";
    this.snackbar.show({
      tone: "success",
      icon: "\u{1F9F3}",
      message: `Baggage applied to all ${count} travellers`,
      annotation: bagLabel
    });
  }
  clearAllBaggage() {
    this.assignedBaggage.set({});
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: null,
      allBaggage: {},
      totalBaggagePrice: 0
    });
    this.snackbar.show({
      tone: "info",
      icon: "\u{1F9F9}",
      message: "Cleared all baggage selections"
    });
  }
  getPassengerLabel(index) {
    return this.passengers()[index]?.name || `Passenger ${index + 1}`;
  }
  static \u0275fac = function TboBaggageSelectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TboBaggageSelectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TboBaggageSelectionComponent, selectors: [["app-tbo-baggage-selection"]], inputs: { baggageData: [1, "baggageData"], passengers: [1, "passengers"], includedBaggage: [1, "includedBaggage"], flightMeta: [1, "flightMeta"], isLoading: [1, "isLoading"], assignedBaggage: [1, "assignedBaggage"] }, outputs: { assignedBaggage: "assignedBaggageChange", baggageSelectionChanged: "baggageSelectionChanged" }, decls: 15, vars: 7, consts: [[1, "uapi-baggage-container", "tbo-baggage-container"], [1, "tbo-baggage-main-layout"], [1, "baggage-left-sidebar"], [1, "baggage-main-content"], [1, "search-box"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["x1", "21", "y1", "21", "x2", "16.65", "y2", "16.65"], ["type", "text", "placeholder", "Search baggage weight or code...", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search"], [1, "loading-state"], [1, "baggage-grid", 3, "has-selection"], [1, "no-baggage-placeholder"], [1, "baggage-summary-bar"], [1, "passenger-selector-strip"], [1, "strip-header"], [1, "strip-title"], [1, "active-pax-indicator"], [1, "passenger-pills-row"], ["type", "button", 1, "pax-pill", 3, "active", "has-baggage"], ["type", "button", 1, "pax-pill", 3, "click"], [1, "pax-pill-left"], [1, "pax-avatar-badge"], [1, "pax-meta"], [3, "title"], [1, "bag-assigned-tag"], [1, "no-bag-tag"], ["title", "Remove baggage for this passenger", 1, "btn-remove-pill-bag"], ["title", "Remove baggage for this passenger", 1, "btn-remove-pill-bag", 3, "click"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search", 3, "click"], [1, "spinner"], [1, "baggage-grid"], [1, "baggage-card", 3, "selected"], [1, "baggage-card", 3, "click"], [1, "bag-card-top"], [1, "bag-weight-info"], [1, "badge-row"], [1, "weight-badge"], [1, "sec-type-pill"], [1, "weight-text"], [1, "weight-title"], [1, "weight-sub"], [1, "radio-indicator"], [1, "bag-card-bottom"], [1, "price-wrap"], [1, "bag-price"], [1, "price-hint"], ["type", "button", 1, "btn-select-bag"], [1, "bag-card-key", 3, "title"], [1, "key-label"], [1, "key-value"], [1, "placeholder-icon"], ["type", "button", 1, "btn-reset-search", 3, "click"], [1, "summary-left"], [1, "summary-icon"], [1, "summary-details"], [1, "pax-bag-tags"], [1, "summary-right"], [1, "total-price-wrap"], [1, "label"], [1, "amount"], ["type", "button", 1, "btn-clear-all", 3, "click"], [1, "pax-tag"], [1, "tag-price"]], template: function TboBaggageSelectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, TboBaggageSelectionComponent_Conditional_2_Template, 10, 2, "aside", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(5, "svg", 5);
      \u0275\u0275element(6, "circle", 6)(7, "line", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(8, "input", 8);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function TboBaggageSelectionComponent_Template_input_ngModelChange_8_listener($event) {
        return ctx.searchQuery.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(9, TboBaggageSelectionComponent_Conditional_9_Template, 2, 0, "button", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(10, TboBaggageSelectionComponent_Conditional_10_Template, 4, 0, "div", 10)(11, TboBaggageSelectionComponent_Conditional_11_Template, 3, 2, "div", 11)(12, TboBaggageSelectionComponent_Conditional_12_Template, 9, 1, "div", 12)(13, TboBaggageSelectionComponent_Conditional_13_Template, 7, 2, "div", 12);
      \u0275\u0275conditionalCreate(14, TboBaggageSelectionComponent_Conditional_14_Template, 19, 5, "div", 13);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("no-sidebar", ctx.passengers().length === 0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.passengers().length > 0 ? 2 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.searchQuery());
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 10 : ctx.filteredBaggageOptions().length > 0 ? 11 : ctx.baggageOptions().length > 0 ? 12 : 13);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.selectedBaggageCount() > 0 ? 14 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, CurrencyFormatPipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-baggage-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--%NS%shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-icon[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: var(--%NS%text-muted, #64748b);\n  margin-top: 0.05rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%text-light, #94a3b8);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%]:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.active-selection-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n  border-radius: 8px;\n  padding: 0.45rem 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sub-hint[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  margin-top: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .bag-pill-price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .btn-remove-active-bag[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .btn-remove-active-bag[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n}\n.baggage-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.baggage-grid.has-selection[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]:not(.selected) {\n  opacity: 0.55;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  filter: saturate(0.65);\n}\n.baggage-grid.has-selection[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]:not(.selected):hover {\n  opacity: 0.92;\n  filter: none;\n}\n.baggage-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.baggage-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent));\n}\n.baggage-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .weight-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 5px;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .sec-type-pill[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-muted, #475569);\n  font-size: 0.68rem;\n  font-weight: 600;\n  padding: 0.12rem 0.4rem;\n  border-radius: 4px;\n  text-transform: uppercase;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%]   .weight-title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%]   .weight-sub[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.3;\n}\n.baggage-card[_ngcontent-%COMP%]   .radio-indicator[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.7rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .radio-indicator.checked[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--%NS%border-subtle, #f1f5f9);\n  padding-top: 0.55rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%]   .bag-price[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%]   .price-hint[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag[_ngcontent-%COMP%] {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag.added[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag[_ngcontent-%COMP%]:hover:not(.added) {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding-top: 0.4rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  font-size: 0.68rem;\n  color: var(--%NS%text-muted, #64748b);\n  min-width: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%]   .key-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%]   .key-value[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.68rem;\n  color: var(--%NS%text-main, #334155);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.08rem 0.35rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  max-width: 500px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.baggage-summary-bar[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-top: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n  white-space: nowrap;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%]   .tag-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%color-danger, #ef4444);\n  color: var(--%NS%color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%]:not(.has-baggage) {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 15%, transparent);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%] {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--%NS%color-primary);\n  background: #ffffff;\n  color: var(--%NS%color-primary);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%]:not(.has-baggage) {\n  background: var(--%NS%color-primary, #0084ff);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px rgba(0, 132, 255, 0.14);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary, #0084ff);\n  box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.12);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%] {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--%NS%color-primary, #0084ff);\n  background: #ffffff;\n  color: var(--%NS%color-primary, #0084ff);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%]:hover {\n  background: #eff6ff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .baggage-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .baggage-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=tbo-baggage-selection.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TboBaggageSelectionComponent, [{
    type: Component,
    args: [{ selector: "app-tbo-baggage-selection", standalone: true, imports: [CommonModule, FormsModule, CurrencyFormatPipe], template: `<div class="uapi-baggage-container tbo-baggage-container">
  <div class="tbo-baggage-main-layout" [class.no-sidebar]="passengers().length === 0">
    @if (passengers().length > 0) {
      <aside class="baggage-left-sidebar">
        <div class="passenger-selector-strip">
          <div class="strip-header">
            <span class="strip-title">Travellers</span>
            <span class="active-pax-indicator">
              {{ activePassengerIndex() + 1 }}/{{ passengers().length }}
            </span>
          </div>

          <div class="passenger-pills-row">
            @for (pax of passengers(); track pax.index; let idx = $index) {
              @let paxBag = assignedBaggage()[idx];
              <button
                type="button"
                class="pax-pill"
                [class.active]="activePassengerIndex() === idx"
                [class.has-baggage]="paxBag"
                (click)="setActivePassenger(idx)"
              >
                <div class="pax-pill-left">
                  <span class="pax-avatar-badge" [class.has-baggage]="paxBag">
                    {{ paxBag ? '\u2713' : idx + 1 }}
                  </span>
                  <div class="pax-meta">
                    <strong [title]="pax.name || 'Passenger ' + (idx + 1)">{{ pax.name || 'Passenger ' + (idx + 1) }}</strong>
                    <small>
                      @if (paxBag; as b) {
                        <span class="bag-assigned-tag">
                          +{{ b.Weight }} Kg ({{ b.Price > 0 ? (b.Price | currencyFormat: b.Currency) : 'FREE' }})
                        </span>
                      } @else {
                        <span class="no-bag-tag">Included only</span>
                      }
                    </small>
                  </div>
                </div>

                @if (paxBag) {
                  <span
                    class="btn-remove-pill-bag"
                    (click)="clearBaggageForPassenger(idx, $event)"
                    title="Remove baggage for this passenger"
                  >\u2715</span>
                }
              </button>
            }
          </div>
        </div>
      </aside>
    }

    <!-- Right Main Content: Search + Baggage Cards + Summary -->
    <div class="baggage-main-content">
      <div class="search-box">
        <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          [ngModel]="searchQuery()"
          (ngModelChange)="searchQuery.set($event)"
          placeholder="Search baggage weight or code..."
          class="search-input"
        />
        @if (searchQuery()) {
          <button type="button" class="btn-clear-search" (click)="searchQuery.set('')" aria-label="Clear search">\u2715</button>
        }
      </div>

  <!-- Excess Baggage Cards Grid -->
  @if (isLoading()) {
    <div class="loading-state">
      <div class="spinner"></div>
      <p>Fetching airline baggage options...</p>
    </div>
  } @else if (filteredBaggageOptions().length > 0) {
    <div class="baggage-grid" [class.has-selection]="!!currentActivePaxBaggage()">
      @for (bag of filteredBaggageOptions(); track bag.Code) {
        <div
          class="baggage-card"
          [class.selected]="isBaggageSelectedForActivePax(bag)"
          (click)="selectBaggage(bag)"
        >
          <div class="bag-card-top">
            <div class="bag-weight-info">
              <div class="badge-row">
                <span class="weight-badge">{{ bag.Weight > 0 ? '+' + bag.Weight + ' Kg' : 'Excess Baggage' }}</span>
                @if (flightMeta().airlineCode) {
                  <span class="sec-type-pill">{{ flightMeta().airlineCode }} &bull; TBO</span>
                }
              </div>
              <div class="weight-text">
                <span class="weight-title">{{ bag.Weight === 0 ? 'No Extra Baggage' : '+' + bag.Weight + ' Kg Excess Luggage' }}</span>
                <span class="weight-sub">{{ bag.Text || 'Pre-paid extra baggage allowance' }}</span>
              </div>
            </div>
            <div class="radio-indicator" [class.checked]="isBaggageSelectedForActivePax(bag)">
              @if (isBaggageSelectedForActivePax(bag)) {
                <span>\u2713</span>
              }
            </div>
          </div>

          <div class="bag-card-bottom">
            <div class="price-wrap">
              <span class="bag-price">
                {{ bag.Price === 0 ? 'FREE' : (bag.Price | currencyFormat: bag.Currency) }}
              </span>
              @if (bag.Price > 0) {
                <span class="price-hint">per passenger</span>
              }
            </div>
            <button
              type="button"
              class="btn-select-bag"
              [class.added]="isBaggageSelectedForActivePax(bag)"
            >
              {{ isBaggageSelectedForActivePax(bag) ? '\u2713 Added' : '+ Add' }}
            </button>
          </div>

          @if (bag.Code) {
            <div class="bag-card-key" [title]="bag.Code">
              <span class="key-label">Code:</span>
              <code class="key-value">{{ bag.Code }}</code>
            </div>
          }
        </div>
      }
    </div>
  } @else if (baggageOptions().length > 0) {
    <div class="no-baggage-placeholder">
      <span class="placeholder-icon">\u{1F50D}</span>
      <h4>No Matching Baggage Options</h4>
      <p>No baggage options match "{{ searchQuery() }}".</p>
      <button type="button" class="btn-reset-search" (click)="searchQuery.set('')">Clear Search</button>
    </div>
  } @else {
    <div class="no-baggage-placeholder">
      <span class="placeholder-icon">\u{1F9F3}</span>
      <h4>No Extra Baggage Add-ons from Airline</h4>
      <p>
        The airline has not published separate pre-paid excess baggage rates for this sector via API.
        Standard ticket allowance applies (Check-in: {{ includedBaggage().checkIn }}, Cabin: {{ includedBaggage().cabin }}).
      </p>
    </div>
  }

  <!-- Multi-Passenger Summary Strip -->
  @if (selectedBaggageCount() > 0) {
    <div class="baggage-summary-bar">
      <div class="summary-left">
        <span class="summary-icon">\u{1F9F3}</span>
        <div class="summary-details">
          <strong>Selected Excess Baggage ({{ selectedBaggageCount() }} traveller{{ selectedBaggageCount() > 1 ? 's' : '' }}):</strong>
          <div class="pax-bag-tags">
            @for (pax of passengers(); track pax.index; let idx = $index) {
              @if (assignedBaggage()[idx]; as b) {
                <span class="pax-tag">
                  {{ pax.name || 'Passenger ' + (idx + 1) }}: +{{ b.Weight }} Kg
                  <span class="tag-price">({{ b.Price > 0 ? (b.Price | currencyFormat: b.Currency) : 'FREE' }})</span>
                </span>
              }
            }
          </div>
        </div>
      </div>

      <div class="summary-right">
        <div class="total-price-wrap">
          <span class="label">Total Baggage Fee</span>
          <span class="amount">{{ totalBaggagePrice() | currencyFormat }}</span>
        </div>
        <button type="button" class="btn-clear-all" (click)="clearAllBaggage()">Clear All</button>
      </div>
    </div>
  }
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/flights/components/tbo-baggage-selection/tbo-baggage-selection.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-baggage-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip .strip-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-icon {\n  font-size: 0.98rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-title {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip .passenger-pills-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip .pax-pill {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip .pax-pill:hover {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active {\n  border: 1.5px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.passenger-selector-strip .pax-pill.has-baggage {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active.has-baggage {\n  border: 1.5px solid var(--color-primary);\n  background: var(--color-primary-light, var(--color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.has-baggage:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .bag-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .no-bag-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .bag-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .no-bag-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge.has-baggage,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge.has-baggage {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .btn-remove-pill-bag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .btn-remove-pill-bag {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip .pax-pill .pax-pill-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-avatar {\n  font-size: 1.05rem;\n  flex-shrink: 0;\n}\n.passenger-selector-strip .pax-pill .pax-meta {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta strong {\n  font-size: 0.82rem;\n  color: var(--text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip .pax-pill .pax-meta small {\n  font-size: 0.72rem;\n  color: var(--text-muted, #64748b);\n  margin-top: 0.05rem;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .bag-assigned-tag {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .no-bag-tag {\n  color: var(--text-light, #94a3b8);\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-bag {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-bag:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.active-selection-banner {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px dashed var(--border-light, #cbd5e1);\n  border-radius: 8px;\n  padding: 0.45rem 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.active-selection-banner .banner-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.active-selection-banner .banner-left .banner-icon {\n  font-size: 1rem;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n}\n.active-selection-banner .banner-left .banner-text .sub-hint {\n  font-size: 0.76rem;\n  color: var(--text-muted, #64748b);\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  color: var(--color-primary-dark);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  margin-top: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .bag-pill-price {\n  font-weight: 700;\n  color: var(--color-primary-dark);\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .btn-remove-active-bag {\n  background: transparent;\n  border: none;\n  color: var(--color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .btn-remove-active-bag:hover {\n  opacity: 0.8;\n}\n.active-selection-banner .btn-apply-all {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary);\n  color: var(--color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner .btn-apply-all:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n}\n.baggage-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.baggage-grid.has-selection .baggage-card:not(.selected) {\n  opacity: 0.55;\n  background: var(--bg-subtle, #f8fafc);\n  filter: saturate(0.65);\n}\n.baggage-grid.has-selection .baggage-card:not(.selected):hover {\n  opacity: 0.92;\n  filter: none;\n}\n.baggage-card {\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.baggage-card:hover {\n  border-color: var(--color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 20%, transparent));\n}\n.baggage-card.selected {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.baggage-card .bag-card-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.baggage-card .bag-weight-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.baggage-card .bag-weight-info .badge-row {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n.baggage-card .bag-weight-info .badge-row .weight-badge {\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 5px;\n}\n.baggage-card .bag-weight-info .badge-row .sec-type-pill {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-muted, #475569);\n  font-size: 0.68rem;\n  font-weight: 600;\n  padding: 0.12rem 0.4rem;\n  border-radius: 4px;\n  text-transform: uppercase;\n}\n.baggage-card .bag-weight-info .weight-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n}\n.baggage-card .bag-weight-info .weight-text .weight-title {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.baggage-card .bag-weight-info .weight-text .weight-sub {\n  font-size: 0.74rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.3;\n}\n.baggage-card .radio-indicator {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.7rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.baggage-card .radio-indicator.checked {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n}\n.baggage-card .bag-card-bottom {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--border-subtle, #f1f5f9);\n  padding-top: 0.55rem;\n}\n.baggage-card .bag-card-bottom .price-wrap {\n  display: flex;\n  flex-direction: column;\n}\n.baggage-card .bag-card-bottom .price-wrap .bag-price {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.baggage-card .bag-card-bottom .price-wrap .price-hint {\n  font-size: 0.68rem;\n  color: var(--text-light, #94a3b8);\n}\n.baggage-card .bag-card-bottom .btn-select-bag {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-card .bag-card-bottom .btn-select-bag.added {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.baggage-card .bag-card-bottom .btn-select-bag:hover:not(.added) {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.baggage-card .bag-card-key {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding-top: 0.4rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  font-size: 0.68rem;\n  color: var(--text-muted, #64748b);\n  min-width: 0;\n}\n.baggage-card .bag-card-key .key-label {\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.baggage-card .bag-card-key .key-value {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.68rem;\n  color: var(--text-main, #334155);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.08rem 0.35rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.no-baggage-placeholder,\n.loading-state {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-baggage-placeholder .placeholder-icon,\n.loading-state .placeholder-icon {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-baggage-placeholder h4,\n.loading-state h4 {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-baggage-placeholder p,\n.loading-state p {\n  margin: 0 auto;\n  max-width: 500px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-baggage-placeholder .spinner,\n.loading-state .spinner {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.baggage-summary-bar {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-top: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.baggage-summary-bar .summary-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-icon {\n  font-size: 1.1rem;\n  line-height: 1;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.baggage-summary-bar .summary-left .summary-details {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.baggage-summary-bar .summary-left .summary-details strong {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n  white-space: nowrap;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags .pax-tag {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags .pax-tag .tag-price {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.baggage-summary-bar .summary-right {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  width: 100%;\n}\n.baggage-summary-bar .summary-right .total-price-wrap {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.baggage-summary-bar .summary-right .total-price-wrap .label {\n  font-size: 0.65rem;\n  color: var(--text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.baggage-summary-bar .summary-right .total-price-wrap .amount {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n}\n.baggage-summary-bar .summary-right .btn-clear-all {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--color-danger, #ef4444);\n  color: var(--color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-summary-bar .summary-right .btn-clear-all:hover {\n  background: #fef2f2;\n}\n.tbo-baggage-container .tbo-baggage-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container .tbo-baggage-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .tbo-baggage-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge.has-baggage {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta {\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta strong {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta small {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-pill-left .pax-avatar-badge:not(.has-baggage) {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.tbo-baggage-container .baggage-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 15%, transparent);\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--color-primary);\n  background: #ffffff;\n  color: var(--color-primary);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search:hover {\n  background: var(--color-primary-subtle);\n}\n.tbo-baggage-container .tbo-baggage-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container .tbo-baggage-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .tbo-baggage-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge.has-baggage {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta {\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta strong {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta small {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-pill-left .pax-avatar-badge:not(.has-baggage) {\n  background: var(--color-primary, #0084ff);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.has-baggage:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px rgba(0, 132, 255, 0.14);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .bag-assigned-tag,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .no-bag-tag,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta strong,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta small,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .bag-assigned-tag,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .no-bag-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-avatar-badge.has-baggage,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge.has-baggage {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .btn-remove-pill-bag,\n:host-context(app-round-trip-details) .tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active.has-baggage .btn-remove-pill-bag {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.tbo-baggage-container .baggage-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary, #0084ff);\n  box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.12);\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--color-primary, #0084ff);\n  background: #ffffff;\n  color: var(--color-primary, #0084ff);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search:hover {\n  background: #eff6ff;\n}\n.tbo-baggage-container .baggage-main-content .baggage-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-baggage-container .baggage-main-content .baggage-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=tbo-baggage-selection.component.css.map */\n"] }]
  }], null, { baggageData: [{ type: Input, args: [{ isSignal: true, alias: "baggageData", required: false }] }], passengers: [{ type: Input, args: [{ isSignal: true, alias: "passengers", required: false }] }], includedBaggage: [{ type: Input, args: [{ isSignal: true, alias: "includedBaggage", required: false }] }], flightMeta: [{ type: Input, args: [{ isSignal: true, alias: "flightMeta", required: false }] }], isLoading: [{ type: Input, args: [{ isSignal: true, alias: "isLoading", required: false }] }], assignedBaggage: [{ type: Input, args: [{ isSignal: true, alias: "assignedBaggage", required: false }] }, { type: Output, args: ["assignedBaggageChange"] }], baggageSelectionChanged: [{ type: Output, args: ["baggageSelectionChanged"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TboBaggageSelectionComponent, { className: "TboBaggageSelectionComponent", filePath: "src/app/features/flights/components/tbo-baggage-selection/tbo-baggage-selection.component.ts", lineNumber: 15 });
})();

// src/app/features/flights/components/uapi-baggage-selection/uapi-baggage-selection.component.ts
var _forTrack03 = ($index, $item) => $item.index;
var _forTrack12 = ($index, $item) => $item.Key;
function UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" +", b_r4.WeightKg > 0 ? b_r4.WeightKg + " Kg" : b_r4.DisplayText, " (", b_r4.Price > 0 ? \u0275\u0275pipeBind2(2, 2, b_r4.Price, b_r4.Currency) : "FREE", ") ");
  }
}
function UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Included only");
    \u0275\u0275elementEnd();
  }
}
function UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const \u0275$index_20_r2 = \u0275\u0275nextContext().$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearBaggageForPassenger(\u0275$index_20_r2, $event));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function UapiBaggageSelectionComponent_Conditional_2_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_2_For_9_Template_button_click_0_listener() {
      const \u0275$index_20_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setActivePassenger(\u0275$index_20_r2));
    });
    \u0275\u0275elementStart(1, "div", 21)(2, "span", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23)(5, "strong", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275conditionalCreate(8, UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_8_Template, 3, 5, "span", 25)(9, UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_9_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(10, UapiBaggageSelectionComponent_Conditional_2_For_9_Conditional_10_Template, 2, 0, "span", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const pax_r6 = ctx.$implicit;
    const \u0275$index_20_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    const paxBag_r7 = ctx_r2.assignedBaggage()[\u0275$index_20_r2];
    \u0275\u0275classProp("active", ctx_r2.activePassengerIndex() === \u0275$index_20_r2)("has-baggage", paxBag_r7);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("has-baggage", paxBag_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", paxBag_r7 ? "\u2713" : \u0275$index_20_r2 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", pax_r6.name || "Passenger " + (\u0275$index_20_r2 + 1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r6.name || "Passenger " + (\u0275$index_20_r2 + 1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = paxBag_r7) ? 8 : 9, tmp_19_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(paxBag_r7 ? 10 : -1);
  }
}
function UapiBaggageSelectionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "aside", 2)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4, "Travellers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 18);
    \u0275\u0275repeaterCreate(8, UapiBaggageSelectionComponent_Conditional_2_For_9_Template, 11, 11, "button", 19, _forTrack03);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", ctx_r2.activePassengerIndex() + 1, "/", ctx_r2.effectivePassengers().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.effectivePassengers());
  }
}
function UapiBaggageSelectionComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchQuery.set(""));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function UapiBaggageSelectionComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "div", 30);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Fetching airline baggage options...");
    \u0275\u0275elementEnd()();
  }
}
function UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bag_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", bag_r10.SupplierCode, " \u2022 ", bag_r10.ProviderDefinedType);
  }
}
function UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
}
function UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1, "per passenger");
    \u0275\u0275elementEnd();
  }
}
function UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "span", 49);
    \u0275\u0275text(2, "Key:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 50);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bag_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", bag_r10.Key);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(bag_r10.Key);
  }
}
function UapiBaggageSelectionComponent_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_11_For_2_Template_div_click_0_listener() {
      const bag_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectBaggage(bag_r10));
    });
    \u0275\u0275elementStart(1, "div", 34)(2, "div", 35)(3, "div", 36)(4, "span", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_6_Template, 2, 2, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 39)(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 41);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 42);
    \u0275\u0275conditionalCreate(13, UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_13_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 43)(15, "div", 44)(16, "span", 45);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_19_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 47);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, UapiBaggageSelectionComponent_Conditional_11_For_2_Conditional_22_Template, 5, 2, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bag_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(bag_r10.WeightKg > 0 ? "+" + bag_r10.WeightKg + " Kg" : "Excess Baggage");
    \u0275\u0275advance();
    \u0275\u0275conditional(bag_r10.ProviderDefinedType || bag_r10.SupplierCode ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(bag_r10.DisplayText);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bag_r10.Description || "Pre-paid extra baggage allowance");
    \u0275\u0275advance();
    \u0275\u0275classProp("checked", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isBaggageSelectedForActivePax(bag_r10) ? 13 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", bag_r10.Price === 0 ? "FREE" : \u0275\u0275pipeBind2(18, 15, bag_r10.Price, bag_r10.Currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(bag_r10.Price > 0 ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("added", ctx_r2.isBaggageSelectedForActivePax(bag_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isBaggageSelectedForActivePax(bag_r10) ? "\u2713 Added" : "+ Add", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(bag_r10.Key ? 22 : -1);
  }
}
function UapiBaggageSelectionComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, UapiBaggageSelectionComponent_Conditional_11_For_2_Template, 23, 18, "div", 32, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("has-selection", !!ctx_r2.currentActivePaxBaggage());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredBaggageOptions());
  }
}
function UapiBaggageSelectionComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 51);
    \u0275\u0275text(2, "\u{1F50D}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Matching Baggage Options");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 52);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_12_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchQuery.set(""));
    });
    \u0275\u0275text(8, "Clear Search");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1('No baggage options match "', ctx_r2.searchQuery(), '".');
  }
}
function UapiBaggageSelectionComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 51);
    \u0275\u0275text(2, "\u{1F9F3}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Extra Baggage Add-ons from Airline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" The airline has not published separate pre-paid excess baggage rates for this sector via API. Standard ticket allowance applies (Check-in: ", ctx_r2.includedBaggageFallback().checkIn, ", Cabin: ", ctx_r2.includedBaggageFallback().cabin, "). ");
  }
}
function UapiBaggageSelectionComponent_Conditional_14_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r13 = ctx;
    const ctx_r13 = \u0275\u0275nextContext();
    const pax_r15 = ctx_r13.$implicit;
    const \u0275$index_172_r16 = ctx_r13.$index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", pax_r15.name || "Passenger " + (\u0275$index_172_r16 + 1), ": +", b_r13.WeightKg > 0 ? b_r13.WeightKg + " Kg" : b_r13.DisplayText, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", b_r13.Price > 0 ? \u0275\u0275pipeBind2(4, 3, b_r13.Price, b_r13.Currency) : "FREE", ")");
  }
}
function UapiBaggageSelectionComponent_Conditional_14_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, UapiBaggageSelectionComponent_Conditional_14_For_9_Conditional_0_Template, 5, 6, "span", 62);
  }
  if (rf & 2) {
    let tmp_12_0;
    const \u0275$index_172_r16 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_12_0 = ctx_r2.assignedBaggage()[\u0275$index_172_r16]) ? 0 : -1, tmp_12_0);
  }
}
function UapiBaggageSelectionComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 53)(2, "span", 54);
    \u0275\u0275text(3, "\u{1F9F3}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 55)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275repeaterCreate(8, UapiBaggageSelectionComponent_Conditional_14_For_9_Template, 1, 1, null, null, _forTrack03);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 57)(11, "div", 58)(12, "span", 59);
    \u0275\u0275text(13, "Total Baggage Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 60);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 61);
    \u0275\u0275listener("click", function UapiBaggageSelectionComponent_Conditional_14_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearAllBaggage());
    });
    \u0275\u0275text(18, "Clear All");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("Selected Excess Baggage (", ctx_r2.selectedBaggageCount(), " traveller", ctx_r2.selectedBaggageCount() > 1 ? "s" : "", "):");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.effectivePassengers());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 3, ctx_r2.totalBaggagePrice()));
  }
}
var UapiBaggageSelectionComponent = class _UapiBaggageSelectionComponent {
  snackbar = inject(SnackbarService);
  /**
   * OptionalServices array from makePriceRequest response:
   * data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices[]
   * Each object represents a passenger with Key, Code, Segment[], and Baggage[].
   */
  optionalServices = input(
    null,
    ...ngDevMode ? [{ debugName: "optionalServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * List of passengers passed from booking flow (names, titles, contact info).
   */
  passengers = input(
    [],
    ...ngDevMode ? [{ debugName: "passengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Base ticket included baggage fallback if not found in OptionalServices.
   */
  includedBaggageFallback = input(
    {
      checkIn: "15 Kg (1 piece)",
      cabin: "7 Kg (Hand baggage)"
    },
    ...ngDevMode ? [{ debugName: "includedBaggageFallback" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Flight metadata (flight number, sector, airline name).
   */
  flightMeta = input(
    {},
    ...ngDevMode ? [{ debugName: "flightMeta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Loading state indicator while fetching live UAPI fare quote & services.
   */
  isLoading = input(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Two-way bound map of passenger index -> selected UAPI baggage option.
   */
  assignedBaggage = model(
    {},
    ...ngDevMode ? [{ debugName: "assignedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active passenger index currently selected in the tab strip.
   */
  activePassengerIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activePassengerIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Search filter for baggage options.
   */
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Emitted whenever baggage is selected, cleared or applied to all passengers.
   */
  baggageSelectionChanged = output();
  /**
   * Helper to unpack the passenger OptionalServices[] array from any response container
   */
  extractOptionalServicesList(raw) {
    if (!raw)
      return [];
    if (Array.isArray(raw))
      return raw;
    if (Array.isArray(raw?.OptionalServices))
      return raw.OptionalServices;
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.OptionalServices)) {
      return raw.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.AirPricingSolution?.["air:OptionalServices"])) {
      return raw.AirPriceResult.AirPricingSolution["air:OptionalServices"];
    }
    if (Array.isArray(raw?.["air:OptionalServices"]?.["air:OptionalService"])) {
      return raw["air:OptionalServices"]["air:OptionalService"];
    }
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.["air:OptionalServices"]?.["air:OptionalService"])) {
      return raw.priceRequestResponse.AirPriceResult["air:OptionalServices"]["air:OptionalService"];
    }
    if (Array.isArray(raw?.onward?.AirPriceResult?.OptionalServices)) {
      return raw.onward.AirPriceResult.OptionalServices;
    }
    return [];
  }
  /**
   * Extracts effective passengers by reconciling API OptionalServices[] passengers (with Key)
   * with frontend passengers list.
   */
  effectivePassengers = computed(
    () => {
      const raw = this.optionalServices();
      const rawList = this.extractOptionalServicesList(raw);
      const passedPax = this.passengers();
      if (rawList.length > 0 && (rawList[0].Key || rawList[0].Segment || rawList[0].Baggage)) {
        return rawList.map((paxObj, idx) => {
          const passed = passedPax.find((p) => p.key === paxObj.Key) || passedPax[idx];
          const code = paxObj.Code || passed?.code || "ADT";
          const type = passed?.type || (code === "CHD" ? "Child" : code === "INF" ? "Infant" : "Adult");
          return {
            index: idx,
            name: passed?.name || passedPax[idx]?.name || `Passenger ${idx + 1} (${type})`,
            key: paxObj.Key || passed?.key || "",
            code,
            type
          };
        });
      }
      if (passedPax && passedPax.length > 0) {
        return passedPax.map((p, idx) => ({
          index: idx,
          name: p.name || `Passenger ${idx + 1}`,
          key: p.key || "",
          code: p.code || "ADT",
          type: p.type || "Adult"
        }));
      }
      return [{ index: 0, name: "Passenger 1 (Adult)", key: "", code: "ADT", type: "Adult" }];
    },
    ...ngDevMode ? [{ debugName: "effectivePassengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePassenger = computed(
    () => {
      const list = this.effectivePassengers();
      const idx = this.activePassengerIndex();
      return list[idx] || list[0] || { index: 0, name: "Passenger 1", key: "", code: "ADT", type: "Adult" };
    },
    ...ngDevMode ? [{ debugName: "activePassenger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Helper to parse numeric price and currency string from UAPI price strings like "INR2226.00"
   */
  parsePrice(priceStr) {
    if (typeof priceStr === "number") {
      return { price: priceStr, currency: "INR" };
    }
    if (!priceStr || typeof priceStr !== "string") {
      return { price: 0, currency: "INR" };
    }
    const clean = priceStr.trim();
    const match = clean.match(/^([A-Za-z]{3})?\s*([0-9]+(?:\.[0-9]+)?)$/);
    if (match) {
      return {
        currency: match[1] || "INR",
        price: parseFloat(match[2]) || 0
      };
    }
    const numOnly = parseFloat(clean.replace(/[^0-9.]/g, ""));
    return {
      price: isNaN(numOnly) ? 0 : numOnly,
      currency: "INR"
    };
  }
  /**
   * Helper to extract weight in Kg from DisplayText, ProviderDefinedType, or description
   */
  parseWeightKg(displayText, pdt, description) {
    if (pdt) {
      const matchPdt = pdt.match(/BGXS0*(\d+)/i);
      if (matchPdt)
        return parseInt(matchPdt[1], 10);
    }
    if (displayText) {
      const matchText = displayText.match(/(\d+)\s*(?:kg|kilo|k|kgs)\b/i);
      if (matchText)
        return parseInt(matchText[1], 10);
    }
    if (description) {
      const matchDesc = description.match(/(?:up to\s*)?(\d+)\s*(?:kg|kilo|k|kgs)\b/i);
      if (matchDesc)
        return parseInt(matchDesc[1], 10);
    }
    return 0;
  }
  /**
   * Helper to clean up description strings and arrays
   */
  cleanDescription(descRaw) {
    if (!descRaw)
      return "";
    let text = "";
    if (Array.isArray(descRaw)) {
      text = descRaw[0] || "";
    } else if (typeof descRaw === "string") {
      text = descRaw;
    }
    const parts = text.split(" - ").map((s) => s.trim()).filter(Boolean);
    const uniqueParts = Array.from(new Set(parts));
    return uniqueParts.join(" \u2022 ");
  }
  /**
   * Normalizes a Baggage field (array or single object) into an array.
   */
  toBaggageArray(val) {
    if (!val)
      return [];
    return Array.isArray(val) ? val : [val];
  }
  /**
   * Finds the passenger object in `OptionalServices[]` by matching the user's `Key`
   * against the object's `Key` (or `BookingTravelerRef`), falling back to array index.
   */
  findPassengerServiceObject(rawList, paxIdx) {
    if (!Array.isArray(rawList) || rawList.length === 0)
      return null;
    const effPax = this.effectivePassengers()[paxIdx];
    const passedPax = this.passengers()[paxIdx];
    const paxKey = effPax?.key || passedPax?.key || passedPax?.Key || passedPax?.BookingTravelerRef || "";
    if (paxKey) {
      const matched = rawList.find((item) => item?.Key === paxKey || item?.["$"]?.Key === paxKey || item?.BookingTravelerRef === paxKey);
      if (matched)
        return matched;
    }
    return rawList[paxIdx] || null;
  }
  /**
   * Extracts all raw baggage items for a specific passenger object from `OptionalServices[]`.
   */
  extractBaggageFromPaxObj(paxObj) {
    if (!paxObj)
      return [];
    const directBag = this.toBaggageArray(paxObj.Baggage);
    if (directBag.length > 0) {
      return directBag;
    }
    if (Array.isArray(paxObj.Segment)) {
      const collected = [];
      for (const seg of paxObj.Segment) {
        const segBaggage = this.toBaggageArray(seg?.OptionalServices?.Baggage || seg?.Baggage || seg?.OptionalServices?.baggage);
        if (segBaggage.length > 0) {
          collected.push(...segBaggage);
        }
      }
      if (collected.length > 0) {
        return collected;
      }
    }
    return [];
  }
  /**
   * Extracts all BookingTravelerRef values from a UAPI OptionalService item
   * (supports `traveller[]`, `ServiceData[]`, or single object forms).
   */
  getServiceTravelerRefs(item) {
    if (!item)
      return [];
    const refs = [];
    const travellers = Array.isArray(item.traveller) ? item.traveller : item.traveller ? [item.traveller] : [];
    for (const t of travellers) {
      const ref = t?.BookingTravelerRef || t?.Key || t?.["$"]?.BookingTravelerRef;
      if (ref)
        refs.push(String(ref));
    }
    const svcData = Array.isArray(item.ServiceData) ? item.ServiceData : item.ServiceData ? [item.ServiceData] : [];
    for (const sd of svcData) {
      const ref = sd?.BookingTravelerRef || sd?.["$"]?.BookingTravelerRef;
      if (ref)
        refs.push(String(ref));
    }
    return Array.from(new Set(refs));
  }
  /**
   * Resolves the BookingTravelerRef / Key for a given passenger index,
   * falling back to unique traveler refs found in flat OptionalServices items.
   */
  resolvePassengerKey(rawList, paxIdx) {
    const effPax = this.effectivePassengers()[paxIdx];
    const passedPax = this.passengers()[paxIdx];
    const directKey = effPax?.key || passedPax?.key || passedPax?.Key || passedPax?.BookingTravelerRef || "";
    if (directKey)
      return String(directKey);
    const uniqueRefs = [];
    for (const item of rawList) {
      for (const ref of this.getServiceTravelerRefs(item)) {
        if (!uniqueRefs.includes(ref)) {
          uniqueRefs.push(ref);
        }
      }
    }
    return uniqueRefs[paxIdx] || "";
  }
  /**
   * Filters a flat list of UAPI baggage items to only those belonging to `paxIdx`.
   */
  filterFlatBaggageForPassenger(flatItems, rawList, paxIdx) {
    const hasAnyRefs = flatItems.some((item) => this.getServiceTravelerRefs(item).length > 0);
    if (!hasAnyRefs)
      return flatItems;
    const paxKey = this.resolvePassengerKey(rawList, paxIdx);
    if (!paxKey)
      return flatItems;
    return flatItems.filter((item) => {
      const refs = this.getServiceTravelerRefs(item);
      return refs.length === 0 || refs.includes(paxKey);
    });
  }
  /**
   * Raw baggage items retrieved for active passenger from OptionalServices[]
   * matched by passenger Key.
   */
  rawBaggageList = computed(
    () => {
      const raw = this.optionalServices();
      if (!raw)
        return [];
      const rawList = this.extractOptionalServicesList(raw);
      const activeIdx = this.activePassengerIndex();
      if (rawList.length > 0) {
        const currentPaxObj = this.findPassengerServiceObject(rawList, activeIdx);
        if (currentPaxObj && (currentPaxObj.Baggage !== void 0 || currentPaxObj.Segment !== void 0)) {
          return this.extractBaggageFromPaxObj(currentPaxObj);
        }
        const directItems = rawList.filter((b) => b && (b.Type === "Baggage" || b["$"]?.Type === "Baggage" || b.SecondaryType === "XS" || b.ProviderDefinedType?.startsWith("BG") || b.DisplayText && String(b.DisplayText).toLowerCase().includes("baggage") || b.Description && String(b.Description).toLowerCase().includes("baggage")));
        if (directItems.length > 0) {
          return this.filterFlatBaggageForPassenger(directItems, rawList, activeIdx);
        }
      }
      if (raw.Baggage && Array.isArray(raw.Baggage) && raw.Baggage.length > 0) {
        return raw.Baggage;
      }
      if (raw.priceRequestResponse?.AirPriceResult?.Baggage && Array.isArray(raw.priceRequestResponse.AirPriceResult.Baggage)) {
        return raw.priceRequestResponse.AirPriceResult.Baggage;
      }
      if (Array.isArray(raw)) {
        const filtered = raw.filter((b) => b && (b.Type === "Baggage" || b["$"]?.Type === "Baggage" || b.SecondaryType === "XS" || b.ProviderDefinedType?.startsWith("BG") || b.DisplayText && String(b.DisplayText).toLowerCase().includes("baggage")));
        if (filtered.length > 0)
          return filtered;
      }
      return [];
    },
    ...ngDevMode ? [{ debugName: "rawBaggageList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Normalized baggage options parsed strictly from UAPI Baggage schema
   */
  excessBaggageOptions = computed(
    () => {
      const sourceList = this.rawBaggageList();
      if (!Array.isArray(sourceList) || sourceList.length === 0) {
        return [];
      }
      const seenDedupKeys = /* @__PURE__ */ new Set();
      const parsed = [];
      sourceList.forEach((item, idx) => {
        const key = item.Key || item["$"]?.Key || `uapi-bag-${idx}`;
        const pdt = (item.ProviderDefinedType || item["$"]?.ProviderDefinedType || "").trim().toUpperCase();
        const rawDesc = item.ServiceInfo?.["common_v52_0:Description"] || item.ServiceInfo?.Description || item.Description || "";
        const description = this.cleanDescription(rawDesc);
        const displayText = item.DisplayText || item["$"]?.DisplayText || description || "Excess Baggage";
        const weight = this.parseWeightKg(displayText, pdt, description);
        const priceRaw = item.TotalPrice || item["$"]?.TotalPrice || item.BasePrice || "INR0";
        const parsedPrice = this.parsePrice(priceRaw);
        const isIncluded = parsedPrice.price === 0 || item.Chargeable && item.Chargeable.toLowerCase().includes("included");
        const dedupKey = weight > 0 ? `WT-${weight}` : pdt ? `PDT-${pdt}` : `TXT-${displayText.toLowerCase().replace(/[^a-z0-9]/g, "")}-P-${parsedPrice.price}`;
        if (seenDedupKeys.has(dedupKey)) {
          return;
        }
        seenDedupKeys.add(dedupKey);
        const media = item.ServiceInfo?.MediaItem?.[0]?.url || item["common_v52_0:ServiceInfo"]?.["common_v52_0:MediaItem"]?.[0]?.["$"]?.url || "";
        parsed.push({
          Key: key,
          Type: item.Type || "Baggage",
          SecondaryType: item.SecondaryType || pdt,
          DisplayText: displayText,
          Description: description,
          WeightKg: weight,
          Price: parsedPrice.price,
          Currency: parsedPrice.currency,
          Chargeable: item.Chargeable,
          isIncluded,
          MediaUrl: media,
          ProviderDefinedType: pdt,
          SupplierCode: item.SupplierCode || item["$"]?.SupplierCode || this.flightMeta().airlineName || "",
          traceId: item.traceId || item["$"]?.traceId || "",
          raw: item
        });
      });
      return parsed.sort((a, b) => {
        if (a.WeightKg > 0 && b.WeightKg > 0) {
          return a.WeightKg - b.WeightKg;
        }
        return a.Price - b.Price;
      });
    },
    ...ngDevMode ? [{ debugName: "excessBaggageOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filteredBaggageOptions = computed(
    () => {
      const q = this.searchQuery().trim().toLowerCase();
      const list = this.excessBaggageOptions();
      if (!q)
        return list;
      return list.filter((bag) => String(bag.DisplayText || "").toLowerCase().includes(q) || String(bag.Description || "").toLowerCase().includes(q) || String(bag.ProviderDefinedType || "").toLowerCase().includes(q) || String(bag.Key || "").toLowerCase().includes(q) || `${bag.WeightKg} kg`.includes(q));
    },
    ...ngDevMode ? [{ debugName: "filteredBaggageOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentActivePaxBaggage = computed(
    () => {
      const map = this.assignedBaggage();
      const idx = this.activePassengerIndex();
      return map[idx] || null;
    },
    ...ngDevMode ? [{ debugName: "currentActivePaxBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalBaggagePrice = computed(
    () => {
      const map = this.assignedBaggage();
      return Object.values(map).reduce((sum, b) => sum + (b?.Price || 0), 0);
    },
    ...ngDevMode ? [{ debugName: "totalBaggagePrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBaggageCount = computed(
    () => {
      const map = this.assignedBaggage();
      return Object.values(map).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedBaggageCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  setActivePassenger(index) {
    if (index >= 0 && index < this.effectivePassengers().length) {
      this.activePassengerIndex.set(index);
    }
  }
  isBaggageSelectedForActivePax(bag) {
    const activeBag = this.currentActivePaxBaggage();
    if (!activeBag)
      return false;
    if (activeBag.Key === bag.Key)
      return true;
    if (activeBag.ProviderDefinedType && bag.ProviderDefinedType && activeBag.ProviderDefinedType === bag.ProviderDefinedType)
      return true;
    if (activeBag.WeightKg > 0 && bag.WeightKg > 0 && activeBag.WeightKg === bag.WeightKg && activeBag.Price === bag.Price)
      return true;
    return false;
  }
  selectBaggage(bag) {
    const activeIdx = this.activePassengerIndex();
    const current = this.assignedBaggage()[activeIdx];
    const updated = __spreadValues({}, this.assignedBaggage());
    let newBag = null;
    const isCurrentlySelected = this.isBaggageSelectedForActivePax(bag);
    if (isCurrentlySelected) {
      updated[activeIdx] = null;
      newBag = null;
    } else {
      updated[activeIdx] = bag;
      newBag = bag;
    }
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: activeIdx,
      baggage: newBag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    const paxName = this.getPassengerLabel(activeIdx);
    const bagLabel = bag.WeightKg > 0 ? `+${bag.WeightKg} Kg` : bag.DisplayText || "Excess Baggage";
    if (newBag) {
      const priceLabel = bag.Price > 0 ? `${bag.Currency || "INR"} ${bag.Price}` : "FREE";
      this.snackbar.show({
        tone: "success",
        icon: "\u{1F9F3}",
        message: `Baggage selected for ${paxName}`,
        annotation: `${bagLabel} \u2022 ${priceLabel}`,
        actionLabel: "Undo",
        onAction: () => this.clearBaggageForPassenger(activeIdx)
      });
      const paxCount = this.effectivePassengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (activeIdx + offset) % paxCount;
          if (!updated[nextIdx]) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Baggage removed for ${paxName}`,
        annotation: bagLabel
      });
    }
  }
  clearBaggageForPassenger(paxIdx, event) {
    if (event)
      event.stopPropagation();
    const previous = this.assignedBaggage()[paxIdx];
    const updated = __spreadValues({}, this.assignedBaggage());
    updated[paxIdx] = null;
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: paxIdx,
      baggage: null,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    if (previous) {
      const bagLabel = previous.WeightKg > 0 ? `+${previous.WeightKg} Kg` : previous.DisplayText || "Excess Baggage";
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Baggage removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: bagLabel
      });
    }
  }
  findMatchingBaggageForPassenger(paxIdx, targetBag) {
    const rawList = this.extractOptionalServicesList(this.optionalServices());
    const paxObj = this.findPassengerServiceObject(rawList, paxIdx);
    let paxBaggage = this.extractBaggageFromPaxObj(paxObj);
    if (paxBaggage.length === 0 && rawList.length > 0) {
      const flatItems = rawList.filter((b) => b && (b.Type === "Baggage" || b["$"]?.Type === "Baggage" || b.SecondaryType === "XS" || b.ProviderDefinedType?.startsWith("BG") || b.DisplayText && String(b.DisplayText).toLowerCase().includes("baggage") || b.Description && String(b.Description).toLowerCase().includes("baggage")));
      if (flatItems.length > 0) {
        paxBaggage = this.filterFlatBaggageForPassenger(flatItems, rawList, paxIdx);
      }
    }
    const targetPdt = (targetBag.ProviderDefinedType || "").trim().toUpperCase();
    const targetTitle = (targetBag.DisplayText || "").trim().toLowerCase();
    const targetWeight = targetBag.WeightKg || 0;
    const matchedRaw = paxBaggage.find((b) => {
      const pdt = (b?.ProviderDefinedType || b?.["$"]?.ProviderDefinedType || "").trim().toUpperCase();
      const title = (b?.DisplayText || b?.["$"]?.DisplayText || "").trim().toLowerCase();
      const desc = this.cleanDescription(b?.ServiceInfo?.["common_v52_0:Description"] || b?.Description || "");
      const weight = this.parseWeightKg(title, pdt, desc);
      if (targetPdt && pdt && targetPdt === pdt)
        return true;
      if (targetWeight > 0 && weight > 0 && targetWeight === weight)
        return true;
      return !!targetTitle && !!title && targetTitle === title;
    });
    if (!matchedRaw)
      return targetBag;
    return __spreadProps(__spreadValues({}, targetBag), {
      Key: matchedRaw.Key || matchedRaw["$"]?.Key || targetBag.Key,
      traceId: matchedRaw.traceId || matchedRaw["$"]?.traceId || targetBag.traceId,
      raw: matchedRaw
    });
  }
  applyToAllPassengers(bag, event) {
    if (event)
      event.stopPropagation();
    const paxList = this.effectivePassengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const updated = {};
    for (let i = 0; i < count; i++) {
      updated[i] = this.findMatchingBaggageForPassenger(i, bag);
    }
    this.assignedBaggage.set(updated);
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: bag,
      allBaggage: updated,
      totalBaggagePrice: this.totalBaggagePrice()
    });
    const bagLabel = bag.WeightKg > 0 ? `+${bag.WeightKg} Kg` : bag.DisplayText || "Excess Baggage";
    this.snackbar.show({
      tone: "success",
      icon: "\u{1F9F3}",
      message: `Baggage applied to all ${count} travellers`,
      annotation: bagLabel
    });
  }
  clearAllBaggage() {
    this.assignedBaggage.set({});
    this.baggageSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      baggage: null,
      allBaggage: {},
      totalBaggagePrice: 0
    });
    this.snackbar.show({
      tone: "info",
      icon: "\u{1F9F9}",
      message: "Cleared all baggage selections"
    });
  }
  getPassengerLabel(index) {
    return this.effectivePassengers()[index]?.name || `Passenger ${index + 1}`;
  }
  static \u0275fac = function UapiBaggageSelectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UapiBaggageSelectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UapiBaggageSelectionComponent, selectors: [["app-uapi-baggage-selection"]], inputs: { optionalServices: [1, "optionalServices"], passengers: [1, "passengers"], includedBaggageFallback: [1, "includedBaggageFallback"], flightMeta: [1, "flightMeta"], isLoading: [1, "isLoading"], assignedBaggage: [1, "assignedBaggage"] }, outputs: { assignedBaggage: "assignedBaggageChange", baggageSelectionChanged: "baggageSelectionChanged" }, decls: 15, vars: 7, consts: [[1, "uapi-baggage-container", "tbo-baggage-container"], [1, "tbo-baggage-main-layout"], [1, "baggage-left-sidebar"], [1, "baggage-main-content"], [1, "search-box"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["x1", "21", "y1", "21", "x2", "16.65", "y2", "16.65"], ["type", "text", "placeholder", "Search baggage weight or code...", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search"], [1, "loading-state"], [1, "baggage-grid", 3, "has-selection"], [1, "no-baggage-placeholder"], [1, "baggage-summary-bar"], [1, "passenger-selector-strip"], [1, "strip-header"], [1, "strip-title"], [1, "active-pax-indicator"], [1, "passenger-pills-row"], ["type", "button", 1, "pax-pill", 3, "active", "has-baggage"], ["type", "button", 1, "pax-pill", 3, "click"], [1, "pax-pill-left"], [1, "pax-avatar-badge"], [1, "pax-meta"], [3, "title"], [1, "bag-assigned-tag"], [1, "no-bag-tag"], ["title", "Remove baggage for this passenger", 1, "btn-remove-pill-bag"], ["title", "Remove baggage for this passenger", 1, "btn-remove-pill-bag", 3, "click"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search", 3, "click"], [1, "spinner"], [1, "baggage-grid"], [1, "baggage-card", 3, "selected"], [1, "baggage-card", 3, "click"], [1, "bag-card-top"], [1, "bag-weight-info"], [1, "badge-row"], [1, "weight-badge"], [1, "sec-type-pill"], [1, "weight-text"], [1, "weight-title"], [1, "weight-sub"], [1, "radio-indicator"], [1, "bag-card-bottom"], [1, "price-wrap"], [1, "bag-price"], [1, "price-hint"], ["type", "button", 1, "btn-select-bag"], [1, "bag-card-key", 3, "title"], [1, "key-label"], [1, "key-value"], [1, "placeholder-icon"], ["type", "button", 1, "btn-reset-search", 3, "click"], [1, "summary-left"], [1, "summary-icon"], [1, "summary-details"], [1, "pax-bag-tags"], [1, "summary-right"], [1, "total-price-wrap"], [1, "label"], [1, "amount"], ["type", "button", 1, "btn-clear-all", 3, "click"], [1, "pax-tag"], [1, "tag-price"]], template: function UapiBaggageSelectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, UapiBaggageSelectionComponent_Conditional_2_Template, 10, 2, "aside", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(5, "svg", 5);
      \u0275\u0275element(6, "circle", 6)(7, "line", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(8, "input", 8);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function UapiBaggageSelectionComponent_Template_input_ngModelChange_8_listener($event) {
        return ctx.searchQuery.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(9, UapiBaggageSelectionComponent_Conditional_9_Template, 2, 0, "button", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(10, UapiBaggageSelectionComponent_Conditional_10_Template, 4, 0, "div", 10)(11, UapiBaggageSelectionComponent_Conditional_11_Template, 3, 2, "div", 11)(12, UapiBaggageSelectionComponent_Conditional_12_Template, 9, 1, "div", 12)(13, UapiBaggageSelectionComponent_Conditional_13_Template, 7, 2, "div", 12);
      \u0275\u0275conditionalCreate(14, UapiBaggageSelectionComponent_Conditional_14_Template, 19, 5, "div", 13);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("no-sidebar", ctx.effectivePassengers().length === 0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.effectivePassengers().length > 0 ? 2 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.searchQuery());
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 10 : ctx.filteredBaggageOptions().length > 0 ? 11 : ctx.excessBaggageOptions().length > 0 ? 12 : 13);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.selectedBaggageCount() > 0 ? 14 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, CurrencyFormatPipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-baggage-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--%NS%shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-icon[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-baggage[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-baggage[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: var(--%NS%text-muted, #64748b);\n  margin-top: 0.05rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .bag-assigned-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .no-bag-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%text-light, #94a3b8);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-bag[_ngcontent-%COMP%]:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.active-selection-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n  border-radius: 8px;\n  padding: 0.45rem 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sub-hint[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  margin-top: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .bag-pill-price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .btn-remove-active-bag[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-bag-pill[_ngcontent-%COMP%]   .btn-remove-active-bag[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n}\n.baggage-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.baggage-grid.has-selection[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]:not(.selected) {\n  opacity: 0.55;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  filter: saturate(0.65);\n}\n.baggage-grid.has-selection[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]:not(.selected):hover {\n  opacity: 0.92;\n  filter: none;\n}\n.baggage-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.baggage-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent));\n}\n.baggage-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .weight-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 5px;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .sec-type-pill[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-muted, #475569);\n  font-size: 0.68rem;\n  font-weight: 600;\n  padding: 0.12rem 0.4rem;\n  border-radius: 4px;\n  text-transform: uppercase;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%]   .weight-title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-weight-info[_ngcontent-%COMP%]   .weight-text[_ngcontent-%COMP%]   .weight-sub[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.3;\n}\n.baggage-card[_ngcontent-%COMP%]   .radio-indicator[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.7rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .radio-indicator.checked[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--%NS%border-subtle, #f1f5f9);\n  padding-top: 0.55rem;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%]   .bag-price[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .price-wrap[_ngcontent-%COMP%]   .price-hint[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag[_ngcontent-%COMP%] {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag.added[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-bottom[_ngcontent-%COMP%]   .btn-select-bag[_ngcontent-%COMP%]:hover:not(.added) {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding-top: 0.4rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  font-size: 0.68rem;\n  color: var(--%NS%text-muted, #64748b);\n  min-width: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%]   .key-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.baggage-card[_ngcontent-%COMP%]   .bag-card-key[_ngcontent-%COMP%]   .key-value[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.68rem;\n  color: var(--%NS%text-main, #334155);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.08rem 0.35rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  max-width: 500px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-baggage-placeholder[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.baggage-summary-bar[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-top: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n  white-space: nowrap;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-bag-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%]   .tag-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  width: 100%;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%color-danger, #ef4444);\n  color: var(--%NS%color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .tbo-baggage-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge.has-baggage[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%]:not(.has-baggage) {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 15%, transparent);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%] {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--%NS%color-primary);\n  background: #ffffff;\n  color: var(--%NS%color-primary);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container[_ngcontent-%COMP%]   .baggage-main-content[_ngcontent-%COMP%]   .btn-reset-search[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle);\n}\n/*# sourceMappingURL=uapi-baggage-selection.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UapiBaggageSelectionComponent, [{
    type: Component,
    args: [{ selector: "app-uapi-baggage-selection", standalone: true, imports: [CommonModule, FormsModule, CurrencyFormatPipe], template: `<div class="uapi-baggage-container tbo-baggage-container">
  <div class="tbo-baggage-main-layout" [class.no-sidebar]="effectivePassengers().length === 0">
    @if (effectivePassengers().length > 0) {
      <aside class="baggage-left-sidebar">
        <div class="passenger-selector-strip">
          <div class="strip-header">
            <span class="strip-title">Travellers</span>
            <span class="active-pax-indicator">
              {{ activePassengerIndex() + 1 }}/{{ effectivePassengers().length }}
            </span>
          </div>

          <div class="passenger-pills-row">
            @for (pax of effectivePassengers(); track pax.index; let idx = $index) {
              @let paxBag = assignedBaggage()[idx];
              <button
                type="button"
                class="pax-pill"
                [class.active]="activePassengerIndex() === idx"
                [class.has-baggage]="paxBag"
                (click)="setActivePassenger(idx)"
              >
                <div class="pax-pill-left">
                  <span class="pax-avatar-badge" [class.has-baggage]="paxBag">
                    {{ paxBag ? '\u2713' : idx + 1 }}
                  </span>
                  <div class="pax-meta">
                    <strong [title]="pax.name || 'Passenger ' + (idx + 1)">{{ pax.name || 'Passenger ' + (idx + 1) }}</strong>
                    <small>
                      @if (paxBag; as b) {
                        <span class="bag-assigned-tag">
                          +{{ b.WeightKg > 0 ? b.WeightKg + ' Kg' : b.DisplayText }} ({{ b.Price > 0 ? (b.Price | currencyFormat: b.Currency) : 'FREE' }})
                        </span>
                      } @else {
                        <span class="no-bag-tag">Included only</span>
                      }
                    </small>
                  </div>
                </div>

                @if (paxBag) {
                  <span
                    class="btn-remove-pill-bag"
                    (click)="clearBaggageForPassenger(idx, $event)"
                    title="Remove baggage for this passenger"
                  >\u2715</span>
                }
              </button>
            }
          </div>
        </div>
      </aside>
    }

    <!-- Right Main Content: Search + Baggage Cards + Summary -->
    <div class="baggage-main-content">
      <div class="search-box">
        <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          [ngModel]="searchQuery()"
          (ngModelChange)="searchQuery.set($event)"
          placeholder="Search baggage weight or code..."
          class="search-input"
        />
        @if (searchQuery()) {
          <button type="button" class="btn-clear-search" (click)="searchQuery.set('')" aria-label="Clear search">\u2715</button>
        }
      </div>

      <!-- Excess Baggage Cards Grid -->
      @if (isLoading()) {
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Fetching airline baggage options...</p>
        </div>
      } @else if (filteredBaggageOptions().length > 0) {
        <div class="baggage-grid" [class.has-selection]="!!currentActivePaxBaggage()">
          @for (bag of filteredBaggageOptions(); track bag.Key) {
            <div
              class="baggage-card"
              [class.selected]="isBaggageSelectedForActivePax(bag)"
              (click)="selectBaggage(bag)"
            >
              <div class="bag-card-top">
                <div class="bag-weight-info">
                  <div class="badge-row">
                    <span class="weight-badge">{{ bag.WeightKg > 0 ? '+' + bag.WeightKg + ' Kg' : 'Excess Baggage' }}</span>
                    @if (bag.ProviderDefinedType || bag.SupplierCode) {
                      <span class="sec-type-pill">{{ bag.SupplierCode }} &bull; {{ bag.ProviderDefinedType }}</span>
                    }
                  </div>
                  <div class="weight-text">
                    <span class="weight-title">{{ bag.DisplayText }}</span>
                    <span class="weight-sub">{{ bag.Description || 'Pre-paid extra baggage allowance' }}</span>
                  </div>
                </div>
                <div class="radio-indicator" [class.checked]="isBaggageSelectedForActivePax(bag)">
                  @if (isBaggageSelectedForActivePax(bag)) {
                    <span>\u2713</span>
                  }
                </div>
              </div>

              <div class="bag-card-bottom">
                <div class="price-wrap">
                  <span class="bag-price">
                    {{ bag.Price === 0 ? 'FREE' : (bag.Price | currencyFormat: bag.Currency) }}
                  </span>
                  @if (bag.Price > 0) {
                    <span class="price-hint">per passenger</span>
                  }
                </div>
                <button
                  type="button"
                  class="btn-select-bag"
                  [class.added]="isBaggageSelectedForActivePax(bag)"
                >
                  {{ isBaggageSelectedForActivePax(bag) ? '\u2713 Added' : '+ Add' }}
                </button>
              </div>

              @if (bag.Key) {
                <div class="bag-card-key" [title]="bag.Key">
                  <span class="key-label">Key:</span>
                  <code class="key-value">{{ bag.Key }}</code>
                </div>
              }
            </div>
          }
        </div>
      } @else if (excessBaggageOptions().length > 0) {
        <div class="no-baggage-placeholder">
          <span class="placeholder-icon">\u{1F50D}</span>
          <h4>No Matching Baggage Options</h4>
          <p>No baggage options match "{{ searchQuery() }}".</p>
          <button type="button" class="btn-reset-search" (click)="searchQuery.set('')">Clear Search</button>
        </div>
      } @else {
        <div class="no-baggage-placeholder">
          <span class="placeholder-icon">\u{1F9F3}</span>
          <h4>No Extra Baggage Add-ons from Airline</h4>
          <p>
            The airline has not published separate pre-paid excess baggage rates for this sector via API.
            Standard ticket allowance applies (Check-in: {{ includedBaggageFallback().checkIn }}, Cabin: {{ includedBaggageFallback().cabin }}).
          </p>
        </div>
      }

      <!-- Multi-Passenger Summary Strip -->
      @if (selectedBaggageCount() > 0) {
        <div class="baggage-summary-bar">
          <div class="summary-left">
            <span class="summary-icon">\u{1F9F3}</span>
            <div class="summary-details">
              <strong>Selected Excess Baggage ({{ selectedBaggageCount() }} traveller{{ selectedBaggageCount() > 1 ? 's' : '' }}):</strong>
              <div class="pax-bag-tags">
                @for (pax of effectivePassengers(); track pax.index; let idx = $index) {
                  @if (assignedBaggage()[idx]; as b) {
                    <span class="pax-tag">
                      {{ pax.name || 'Passenger ' + (idx + 1) }}: +{{ b.WeightKg > 0 ? b.WeightKg + ' Kg' : b.DisplayText }}
                      <span class="tag-price">({{ b.Price > 0 ? (b.Price | currencyFormat: b.Currency) : 'FREE' }})</span>
                    </span>
                  }
                }
              </div>
            </div>
          </div>

          <div class="summary-right">
            <div class="total-price-wrap">
              <span class="label">Total Baggage Fee</span>
              <span class="amount">{{ totalBaggagePrice() | currencyFormat }}</span>
            </div>
            <button type="button" class="btn-clear-all" (click)="clearAllBaggage()">Clear All</button>
          </div>
        </div>
      }
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/flights/components/uapi-baggage-selection/uapi-baggage-selection.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-baggage-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip .strip-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-icon {\n  font-size: 0.98rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-title {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip .passenger-pills-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip .pax-pill {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip .pax-pill:hover {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active {\n  border: 1.5px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.passenger-selector-strip .pax-pill.has-baggage {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active.has-baggage {\n  border: 1.5px solid var(--color-primary);\n  background: var(--color-primary-light, var(--color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.has-baggage:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .bag-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .no-bag-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .bag-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .no-bag-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge.has-baggage,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .pax-avatar-badge.has-baggage {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .btn-remove-pill-bag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-baggage .btn-remove-pill-bag {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip .pax-pill .pax-pill-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-avatar {\n  font-size: 1.05rem;\n  flex-shrink: 0;\n}\n.passenger-selector-strip .pax-pill .pax-meta {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta strong {\n  font-size: 0.82rem;\n  color: var(--text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip .pax-pill .pax-meta small {\n  font-size: 0.72rem;\n  color: var(--text-muted, #64748b);\n  margin-top: 0.05rem;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .bag-assigned-tag {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .no-bag-tag {\n  color: var(--text-light, #94a3b8);\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-bag {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-bag:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.active-selection-banner {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px dashed var(--border-light, #cbd5e1);\n  border-radius: 8px;\n  padding: 0.45rem 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.active-selection-banner .banner-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.active-selection-banner .banner-left .banner-icon {\n  font-size: 1rem;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n}\n.active-selection-banner .banner-left .banner-text .sub-hint {\n  font-size: 0.76rem;\n  color: var(--text-muted, #64748b);\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  color: var(--color-primary-dark);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  margin-top: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .bag-pill-price {\n  font-weight: 700;\n  color: var(--color-primary-dark);\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .btn-remove-active-bag {\n  background: transparent;\n  border: none;\n  color: var(--color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner .banner-left .banner-text .selected-bag-pill .btn-remove-active-bag:hover {\n  opacity: 0.8;\n}\n.active-selection-banner .btn-apply-all {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary);\n  color: var(--color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner .btn-apply-all:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n}\n.baggage-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.baggage-grid.has-selection .baggage-card:not(.selected) {\n  opacity: 0.55;\n  background: var(--bg-subtle, #f8fafc);\n  filter: saturate(0.65);\n}\n.baggage-grid.has-selection .baggage-card:not(.selected):hover {\n  opacity: 0.92;\n  filter: none;\n}\n.baggage-card {\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.baggage-card:hover {\n  border-color: var(--color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 20%, transparent));\n}\n.baggage-card.selected {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.baggage-card .bag-card-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.baggage-card .bag-weight-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.baggage-card .bag-weight-info .badge-row {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n.baggage-card .bag-weight-info .badge-row .weight-badge {\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 5px;\n}\n.baggage-card .bag-weight-info .badge-row .sec-type-pill {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-muted, #475569);\n  font-size: 0.68rem;\n  font-weight: 600;\n  padding: 0.12rem 0.4rem;\n  border-radius: 4px;\n  text-transform: uppercase;\n}\n.baggage-card .bag-weight-info .weight-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n}\n.baggage-card .bag-weight-info .weight-text .weight-title {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.baggage-card .bag-weight-info .weight-text .weight-sub {\n  font-size: 0.74rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.3;\n}\n.baggage-card .radio-indicator {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.7rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.baggage-card .radio-indicator.checked {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n}\n.baggage-card .bag-card-bottom {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--border-subtle, #f1f5f9);\n  padding-top: 0.55rem;\n}\n.baggage-card .bag-card-bottom .price-wrap {\n  display: flex;\n  flex-direction: column;\n}\n.baggage-card .bag-card-bottom .price-wrap .bag-price {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.baggage-card .bag-card-bottom .price-wrap .price-hint {\n  font-size: 0.68rem;\n  color: var(--text-light, #94a3b8);\n}\n.baggage-card .bag-card-bottom .btn-select-bag {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-card .bag-card-bottom .btn-select-bag.added {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.baggage-card .bag-card-bottom .btn-select-bag:hover:not(.added) {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.baggage-card .bag-card-key {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding-top: 0.4rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  font-size: 0.68rem;\n  color: var(--text-muted, #64748b);\n  min-width: 0;\n}\n.baggage-card .bag-card-key .key-label {\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.baggage-card .bag-card-key .key-value {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.68rem;\n  color: var(--text-main, #334155);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.08rem 0.35rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.no-baggage-placeholder,\n.loading-state {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-baggage-placeholder .placeholder-icon,\n.loading-state .placeholder-icon {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-baggage-placeholder h4,\n.loading-state h4 {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-baggage-placeholder p,\n.loading-state p {\n  margin: 0 auto;\n  max-width: 500px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-baggage-placeholder .spinner,\n.loading-state .spinner {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.baggage-summary-bar {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-top: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.baggage-summary-bar .summary-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-icon {\n  font-size: 1.1rem;\n  line-height: 1;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.baggage-summary-bar .summary-left .summary-details {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.baggage-summary-bar .summary-left .summary-details strong {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n  white-space: nowrap;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags .pax-tag {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.baggage-summary-bar .summary-left .summary-details .pax-bag-tags .pax-tag .tag-price {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.baggage-summary-bar .summary-right {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  width: 100%;\n}\n.baggage-summary-bar .summary-right .total-price-wrap {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.baggage-summary-bar .summary-right .total-price-wrap .label {\n  font-size: 0.65rem;\n  color: var(--text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.baggage-summary-bar .summary-right .total-price-wrap .amount {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n}\n.baggage-summary-bar .summary-right .btn-clear-all {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--color-danger, #ef4444);\n  color: var(--color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.baggage-summary-bar .summary-right .btn-clear-all:hover {\n  background: #fef2f2;\n}\n.tbo-baggage-container .tbo-baggage-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-baggage-container .tbo-baggage-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .tbo-baggage-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill {\n  width: 100%;\n  min-width: 0;\n  padding: 0.44rem 0.52rem;\n  border-radius: 8px;\n  gap: 0.4rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left {\n  min-width: 0;\n  gap: 0.45rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-main, #475569);\n  font-size: 0.68rem;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.15s ease;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-avatar-badge.has-baggage {\n  background: #10b981;\n  color: #ffffff;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta {\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta strong {\n  font-size: 0.76rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill .pax-pill-left .pax-meta small {\n  font-size: 0.66rem;\n}\n.tbo-baggage-container .baggage-left-sidebar .passenger-selector-strip .pax-pill.active .pax-pill-left .pax-avatar-badge:not(.has-baggage) {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.tbo-baggage-container .baggage-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-baggage-container .baggage-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-baggage-container .baggage-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-baggage-container .baggage-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 15%, transparent);\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-baggage-container .baggage-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search {\n  margin-top: 0.65rem;\n  padding: 0.4rem 0.9rem;\n  border-radius: 8px;\n  border: 1px solid var(--color-primary);\n  background: #ffffff;\n  color: var(--color-primary);\n  font-size: 0.78rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tbo-baggage-container .baggage-main-content .btn-reset-search:hover {\n  background: var(--color-primary-subtle);\n}\n/*# sourceMappingURL=uapi-baggage-selection.component.css.map */\n"] }]
  }], null, { optionalServices: [{ type: Input, args: [{ isSignal: true, alias: "optionalServices", required: false }] }], passengers: [{ type: Input, args: [{ isSignal: true, alias: "passengers", required: false }] }], includedBaggageFallback: [{ type: Input, args: [{ isSignal: true, alias: "includedBaggageFallback", required: false }] }], flightMeta: [{ type: Input, args: [{ isSignal: true, alias: "flightMeta", required: false }] }], isLoading: [{ type: Input, args: [{ isSignal: true, alias: "isLoading", required: false }] }], assignedBaggage: [{ type: Input, args: [{ isSignal: true, alias: "assignedBaggage", required: false }] }, { type: Output, args: ["assignedBaggageChange"] }], baggageSelectionChanged: [{ type: Output, args: ["baggageSelectionChanged"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UapiBaggageSelectionComponent, { className: "UapiBaggageSelectionComponent", filePath: "src/app/features/flights/components/uapi-baggage-selection/uapi-baggage-selection.component.ts", lineNumber: 41 });
})();

// src/app/features/flights/components/tbo-meal-selection/tbo-meal-selection.component.ts
var _forTrack04 = ($index, $item) => $item.key;
var _forTrack13 = ($index, $item) => $item.index;
var _forTrack2 = ($index, $item) => $item.Code;
function TboMealSelectionComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("VEG"));
    });
    \u0275\u0275element(1, "span", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Veg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.activeFilter() === "VEG");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.dietCounts().veg);
  }
}
function TboMealSelectionComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("NON_VEG"));
    });
    \u0275\u0275element(1, "span", 24);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Non-Veg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.activeFilter() === "NON_VEG");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.dietCounts().nonVeg);
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2713 ");
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const \u0275$index_58_r5 = \u0275\u0275nextContext().$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.getSegmentSelectedCount(\u0275$index_58_r5), "/", ctx_r1.passengers().length || 1, " ");
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template_button_click_0_listener() {
      const \u0275$index_58_r5 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setActiveSegment(\u0275$index_58_r5));
    });
    \u0275\u0275elementStart(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 33);
    \u0275\u0275conditionalCreate(4, TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_4_Template, 1, 0)(5, TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_5_Template, 1, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const seg_r6 = ctx.$implicit;
    const \u0275$index_58_r5 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", ctx_r1.activeSegmentIndex() === \u0275$index_58_r5)("completed", ctx_r1.isSegmentComplete(\u0275$index_58_r5));
    \u0275\u0275attribute("aria-selected", ctx_r1.activeSegmentIndex() === \u0275$index_58_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", seg_r6.origin, "\u2192", seg_r6.destination);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isSegmentComplete(\u0275$index_58_r5) ? 4 : 5);
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, TboMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template, 6, 8, "button", 30, _forTrack04);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.segmentsList());
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275element(1, "span", 44);
    \u0275\u0275elementStart(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r9 = ctx;
    \u0275\u0275property("title", m_r9.AirlineDescription || m_r9.Code);
    \u0275\u0275advance();
    \u0275\u0275classProp("veg", m_r9.isVeg)("non-veg", !m_r9.isVeg);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r9.AirlineDescription || m_r9.Code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", m_r9.Price > 0 ? \u0275\u0275pipeBind2(6, 7, m_r9.Price, m_r9.Currency) : "FREE", ")");
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1, "Select meal");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275conditionalCreate(1, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Template, 7, 10, "span", 42)(2, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_2_Template, 2, 0, "span", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    \u0275\u0275nextContext();
    const paxMeal_r10 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = paxMeal_r10) ? 1 : 2, tmp_15_0);
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48)(1, "span", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 50);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r11 = ctx.$implicit;
    const \u0275$index_109_r12 = ctx.$index;
    const \u0275$index_73_r8 = \u0275\u0275nextContext(2).$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const legMeal_r13 = ctx_r1.getAssignedMeal(\u0275$index_73_r8, \u0275$index_109_r12);
    \u0275\u0275classProp("assigned", legMeal_r13)("active-seg", ctx_r1.activeSegmentIndex() === \u0275$index_109_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r11.origin, "\u2192", s_r11.destination);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(legMeal_r13 ? legMeal_r13.Code : "\u2014");
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275repeaterCreate(1, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_For_2_Template, 5, 7, "span", 47, _forTrack04);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.segmentsList());
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const \u0275$index_73_r8 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearMealForPassenger(\u0275$index_73_r8, ctx_r1.activeSegmentIndex(), $event));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 35);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template_button_click_1_listener() {
      const \u0275$index_73_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setActivePassenger(\u0275$index_73_r8));
    });
    \u0275\u0275elementStart(2, "div", 36)(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38)(6, "strong", 39);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Template, 3, 1, "small")(9, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_Template, 3, 0, "div", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template, 2, 0, "span", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pax_r15 = ctx.$implicit;
    const \u0275$index_73_r8 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const paxMeal_r16 = \u0275\u0275storeLet(ctx_r1.getAssignedMeal(\u0275$index_73_r8, ctx_r1.activeSegmentIndex()));
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activePassengerIndex() === \u0275$index_73_r8)("has-meal", paxMeal_r16);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("has-meal", paxMeal_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", paxMeal_r16 ? "\u2713" : \u0275$index_73_r8 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", pax_r15.name || "Passenger " + (\u0275$index_73_r8 + 1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r15.name || "Passenger " + (\u0275$index_73_r8 + 1));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.segmentsList().length <= 1 ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(paxMeal_r16 ? 10 : -1);
  }
}
function TboMealSelectionComponent_Conditional_14_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275repeaterCreate(1, TboMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template, 11, 12, "button", 34, _forTrack13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.passengers());
  }
}
function TboMealSelectionComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 25)(2, "span", 26);
    \u0275\u0275text(3, "Travellers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, TboMealSelectionComponent_Conditional_14_Conditional_6_Template, 3, 0, "div", 28);
    \u0275\u0275conditionalCreate(7, TboMealSelectionComponent_Conditional_14_Conditional_7_Template, 3, 0, "div", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", ctx_r1.activePassengerIndex() + 1, "/", ctx_r1.passengers().length || 1, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.segmentsList().length > 1 ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.passengers().length > 0 ? 7 : -1);
  }
}
function TboMealSelectionComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 53);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Fetching live catering options from TBO...");
    \u0275\u0275elementEnd()();
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(meal_r19.Code);
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate2(" Sector: ", meal_r19.Origin, " \u2192 ", meal_r19.Destination, " ");
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " TBO In-flight Meal Option ");
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1, "per meal");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1, "Included In Fare");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_23_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_23_For_2_Template_div_click_0_listener() {
      const meal_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectMeal(meal_r19));
    });
    \u0275\u0275elementStart(1, "div", 57)(2, "div", 58)(3, "span", 59);
    \u0275\u0275element(4, "span", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 61);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, TboMealSelectionComponent_Conditional_23_For_2_Conditional_7_Template, 2, 1, "span", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 63);
    \u0275\u0275conditionalCreate(9, TboMealSelectionComponent_Conditional_23_For_2_Conditional_9_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 64)(11, "div", 65);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(12, "svg", 66);
    \u0275\u0275element(13, "path", 67)(14, "path", 68)(15, "path", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(16, "div", 70)(17, "h4", 71);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 72);
    \u0275\u0275conditionalCreate(20, TboMealSelectionComponent_Conditional_23_For_2_Conditional_20_Template, 1, 2)(21, TboMealSelectionComponent_Conditional_23_For_2_Conditional_21_Template, 1, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 73)(23, "div", 74)(24, "span", 75);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, TboMealSelectionComponent_Conditional_23_For_2_Conditional_27_Template, 2, 0, "span", 76)(28, TboMealSelectionComponent_Conditional_23_For_2_Conditional_28_Template, 2, 0, "span", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 78);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const meal_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.isMealSelectedForActivePax(meal_r19))("veg-border", meal_r19.isVeg)("non-veg-border", !meal_r19.isVeg);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("veg", meal_r19.isVeg)("non-veg", !meal_r19.isVeg);
    \u0275\u0275property("title", meal_r19.isVeg ? "Vegetarian" : "Non-Vegetarian");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(meal_r19.isVeg ? "Veg" : "Non-Veg");
    \u0275\u0275advance();
    \u0275\u0275conditional(meal_r19.Code ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("checked", ctx_r1.isMealSelectedForActivePax(meal_r19));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isMealSelectedForActivePax(meal_r19) ? 9 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(meal_r19.AirlineDescription);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(meal_r19.Origin && meal_r19.Destination ? 20 : 21);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("free-price", meal_r19.Price === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", meal_r19.Price === 0 ? "FREE" : \u0275\u0275pipeBind2(26, 25, meal_r19.Price, meal_r19.Currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(meal_r19.Price > 0 ? 27 : 28);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("added", ctx_r1.isMealSelectedForActivePax(meal_r19));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isMealSelectedForActivePax(meal_r19) ? "\u2713 Added" : "+ Add", " ");
  }
}
function TboMealSelectionComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275repeaterCreate(1, TboMealSelectionComponent_Conditional_23_For_2_Template, 31, 28, "div", 55, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("has-selection", !!ctx_r1.currentActivePaxMeal());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredMeals());
  }
}
function TboMealSelectionComponent_Conditional_24_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 80);
    \u0275\u0275listener("click", function TboMealSelectionComponent_Conditional_24_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.searchQuery.set("");
      return \u0275\u0275resetView(ctx_r1.setFilter("ALL"));
    });
    \u0275\u0275text(3, " Reset Filters ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('No meals match your search for "', ctx_r1.searchQuery(), '". Try clearing the filter.');
  }
}
function TboMealSelectionComponent_Conditional_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "In-flight meal booking is currently not available for this TBO sector.");
    \u0275\u0275elementEnd();
  }
}
function TboMealSelectionComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 79);
    \u0275\u0275text(2, "\u{1F37D}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Meals Available for This Sector");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, TboMealSelectionComponent_Conditional_24_Conditional_5_Template, 4, 1)(6, TboMealSelectionComponent_Conditional_24_Conditional_6_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 5 : 6);
  }
}
var TboMealSelectionComponent = class _TboMealSelectionComponent {
  snackbar = inject(SnackbarService);
  /**
   * Raw or normalized TBO Meal data.
   * Accepts:
   * 1. FlightSSR_Response.MealDynamic
   * 2. FlightSSR_Response.Meal
   * 3. SsrMealOption[]
   */
  mealsData = input(
    null,
    ...ngDevMode ? [{ debugName: "mealsData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * List of passengers for multi-traveller meal assignment.
   */
  passengers = input(
    [],
    ...ngDevMode ? [{ debugName: "passengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Flight metadata (flight number, sector, airline name).
   */
  flightMeta = input(
    {},
    ...ngDevMode ? [{ debugName: "flightMeta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Loading state indicator while fetching live meals from TBO.
   */
  isLoading = input(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Two-way bound map of `${segIdx}_${paxIdx}` (or `paxIdx` for single-segment) -> selected meal item.
   */
  assignedMeals = model(
    {},
    ...ngDevMode ? [{ debugName: "assignedMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active passenger index for whom meals are currently being chosen.
   */
  activePassengerIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activePassengerIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active flight segment index for multi-segment TBO flights.
   */
  activeSegmentIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activeSegmentIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active dietary filter tab.
   */
  activeFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "activeFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Live search query to filter meals by name or code.
   */
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Emitted whenever a meal selection is added, removed, or changed.
   */
  mealSelectionChanged = output();
  /**
   * Segments extracted and grouped by Origin -> Destination from TBO MealDynamic / Meal.
   */
  segmentsList = computed(
    () => {
      const raw = this.mealsData();
      if (!raw)
        return [];
      const flattenLists = (source) => {
        if (!Array.isArray(source))
          return [];
        const out = [];
        for (const entry of source) {
          if (Array.isArray(entry)) {
            out.push(...entry);
          } else if (entry) {
            out.push(entry);
          }
        }
        return out;
      };
      let list = [];
      if (Array.isArray(raw)) {
        list = flattenLists(raw);
      } else if (raw.MealDynamic) {
        list = Array.isArray(raw.MealDynamic) ? flattenLists(raw.MealDynamic) : [];
      } else if (raw.Meal) {
        list = Array.isArray(raw.Meal) ? flattenLists(raw.Meal) : [];
      }
      const segmentMap = /* @__PURE__ */ new Map();
      list.forEach((item) => {
        const m = item?.Meal || item;
        if (!m || !m.Code)
          return;
        const code = String(m.Code).trim();
        if (code.toUpperCase() === "NOMEAL" || code.toUpperCase() === "NO_MEAL")
          return;
        const origin = String(m.Origin || this.flightMeta().origin || "").trim();
        const destination = String(m.Destination || this.flightMeta().destination || "").trim();
        const segKey = origin || destination ? `${origin}_${destination}` : "DEFAULT_SEG";
        if (!segmentMap.has(segKey)) {
          segmentMap.set(segKey, {
            key: segKey,
            origin: origin || "ORIG",
            destination: destination || "DEST",
            flightNumber: String(m.FlightNumber || this.flightMeta().flightNumber || ""),
            airlineCode: String(m.AirlineCode || this.flightMeta().airlineCode || this.flightMeta().airlineName || ""),
            meals: [],
            seenCodes: /* @__PURE__ */ new Set()
          });
        }
        const segGroup = segmentMap.get(segKey);
        if (segGroup.seenCodes.has(code))
          return;
        segGroup.seenCodes.add(code);
        const desc = String(m.AirlineDescription || m.Code || "");
        const isVeg = !this.isNonVegRaw(code, desc);
        segGroup.meals.push({
          AirlineCode: m.AirlineCode || segGroup.airlineCode || "",
          FlightNumber: m.FlightNumber || segGroup.flightNumber || "",
          WayType: m.WayType,
          Code: code,
          Description: m.Description,
          AirlineDescription: m.AirlineDescription || m.Code,
          Quantity: m.Quantity || 1,
          Price: Number(m.Price) || 0,
          Currency: m.Currency || "INR",
          Origin: origin,
          Destination: destination,
          isVeg
        });
      });
      return Array.from(segmentMap.values()).map((g, idx) => ({
        index: idx,
        key: g.key,
        origin: g.origin,
        destination: g.destination,
        flightNumber: g.flightNumber,
        airlineCode: g.airlineCode,
        meals: g.meals
      }));
    },
    ...ngDevMode ? [{ debugName: "segmentsList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentSegmentMeta = computed(
    () => {
      const list = this.segmentsList();
      if (list.length === 0)
        return null;
      return list[this.activeSegmentIndex()] || list[0];
    },
    ...ngDevMode ? [{ debugName: "currentSegmentMeta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Meal options for the currently active segment
   */
  normalizedMeals = computed(
    () => {
      return this.currentSegmentMeta()?.meals || [];
    },
    ...ngDevMode ? [{ debugName: "normalizedMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePassenger = computed(
    () => {
      const list = this.passengers();
      const idx = this.activePassengerIndex();
      if (list && list.length > idx && list[idx]) {
        return list[idx];
      }
      return list?.[0] || { index: 0, name: "Passenger 1", title: "Mr", type: "ADULT" };
    },
    ...ngDevMode ? [{ debugName: "activePassenger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  getMealKey(paxIdx, segIdx) {
    return this.segmentsList().length > 1 ? `${segIdx}_${paxIdx}` : paxIdx;
  }
  getAssignedMeal(paxIdx, segIdx) {
    const sIdx = segIdx !== void 0 ? segIdx : this.activeSegmentIndex();
    const map = this.assignedMeals();
    if (this.segmentsList().length > 1) {
      return map[`${sIdx}_${paxIdx}`] || null;
    }
    return map[paxIdx] || map[`0_${paxIdx}`] || null;
  }
  currentActivePaxMeal = computed(
    () => {
      return this.getAssignedMeal(this.activePassengerIndex(), this.activeSegmentIndex());
    },
    ...ngDevMode ? [{ debugName: "currentActivePaxMeal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isNonVegMeal(meal) {
    return this.isNonVegRaw(meal.Code, `${meal.AirlineDescription || ""} ${meal.Description || ""}`);
  }
  isVegMeal(meal) {
    return !this.isNonVegMeal(meal);
  }
  isNonVegRaw(code, desc) {
    const c = (code || "").toUpperCase().trim();
    const d = (desc || "").toUpperCase();
    if (["NVML", "HNML", "OMML", "SFML"].includes(c) || c.includes("NV")) {
      return true;
    }
    const nonVegRegex = /\b(NON-VEG|NON\s+VEG|NONVEG|CHICKEN|MUTTON|LAMB|FISH|SEAFOOD|PRAWN|PRAWNS|SALMON|TUNA|SHRIMP|BEEF|PORK|HAM|BACON|MEAT|EGGS?|OMELETTE?|BHURJI|TURKEY|DUCK|SAUSAGE)\b/;
    return nonVegRegex.test(d) || nonVegRegex.test(c);
  }
  filteredMeals = computed(
    () => {
      let list = this.normalizedMeals();
      if (!Array.isArray(list) || list.length === 0)
        return [];
      const filter = this.activeFilter();
      const query = this.searchQuery().trim().toLowerCase();
      if (filter === "VEG") {
        list = list.filter((m) => m.isVeg);
      } else if (filter === "NON_VEG") {
        list = list.filter((m) => !m.isVeg);
      }
      if (query) {
        list = list.filter((m) => {
          const desc = (m.AirlineDescription || "").toLowerCase();
          const code = (m.Code || "").toLowerCase();
          return desc.includes(query) || code.includes(query);
        });
      }
      return list;
    },
    ...ngDevMode ? [{ debugName: "filteredMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dietCounts = computed(
    () => {
      const all = this.normalizedMeals();
      let veg = 0;
      let nonVeg = 0;
      all.forEach((m) => {
        if (m.isVeg) {
          veg++;
        } else {
          nonVeg++;
        }
      });
      return {
        all: all.length,
        veg,
        nonVeg
      };
    },
    ...ngDevMode ? [{ debugName: "dietCounts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalMealPrice = computed(
    () => {
      const map = this.assignedMeals();
      return Object.values(map).reduce((sum, m) => sum + (m?.Price || 0), 0);
    },
    ...ngDevMode ? [{ debugName: "totalMealPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMealsCount = computed(
    () => {
      const map = this.assignedMeals();
      return Object.values(map).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedMealsCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  setActivePassenger(index) {
    if (index >= 0 && index < (this.passengers().length || 1)) {
      this.activePassengerIndex.set(index);
    }
  }
  setActiveSegment(index) {
    if (index >= 0 && index < this.segmentsList().length) {
      this.activeSegmentIndex.set(index);
      this.activePassengerIndex.set(0);
    }
  }
  getSegmentSelectedCount(segIdx) {
    const paxCount = this.passengers().length || 1;
    let count = 0;
    for (let i = 0; i < paxCount; i++) {
      if (this.getAssignedMeal(i, segIdx))
        count++;
    }
    return count;
  }
  isSegmentComplete(segIdx) {
    const paxCount = this.passengers().length || 1;
    return this.getSegmentSelectedCount(segIdx) === paxCount;
  }
  setFilter(filter) {
    this.activeFilter.set(filter);
  }
  isMealSelectedForActivePax(meal) {
    const activeMeal = this.currentActivePaxMeal();
    return activeMeal?.Code === meal.Code;
  }
  selectMeal(meal) {
    const activeIdx = this.activePassengerIndex();
    const segIdx = this.activeSegmentIndex();
    const key = this.getMealKey(activeIdx, segIdx);
    const current = this.getAssignedMeal(activeIdx, segIdx);
    const updated = __spreadValues({}, this.assignedMeals());
    let newMeal = null;
    if (current?.Code === meal.Code) {
      updated[key] = null;
      newMeal = null;
    } else {
      updated[key] = meal;
      newMeal = meal;
    }
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: activeIdx,
      segmentIndex: segIdx,
      meal: newMeal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    const paxName = this.getPassengerLabel(activeIdx);
    const mealLabel = meal.AirlineDescription || meal.Code;
    const routeLabel = this.getSegmentLabel(segIdx);
    if (newMeal) {
      const priceLabel = meal.Price > 0 ? `${meal.Currency || "INR"} ${meal.Price}` : "FREE";
      this.snackbar.show({
        tone: "success",
        icon: "\u{1F371}",
        message: `Meal selected for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? " \u2022 " + routeLabel : ""} \u2022 ${priceLabel}`,
        actionLabel: "Undo",
        onAction: () => this.clearMealForPassenger(activeIdx, segIdx)
      });
      const paxCount = this.passengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (activeIdx + offset) % paxCount;
          if (!updated[this.getMealKey(nextIdx, segIdx)]) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Meal removed for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? " \u2022 " + routeLabel : ""}`
      });
    }
  }
  clearMealForPassenger(paxIdx, segIdx, event) {
    if (event)
      event.stopPropagation();
    const sIdx = segIdx !== void 0 ? segIdx : this.activeSegmentIndex();
    const key = this.getMealKey(paxIdx, sIdx);
    const previous = this.assignedMeals()[key];
    const updated = __spreadValues({}, this.assignedMeals());
    updated[key] = null;
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      segmentIndex: sIdx,
      meal: null,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    if (previous) {
      const routeLabel = this.getSegmentLabel(sIdx);
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Meal removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: `${previous.AirlineDescription || previous.Code}${routeLabel ? " \u2022 " + routeLabel : ""}`
      });
    }
  }
  applyToAllPassengers(meal) {
    const paxList = this.passengers();
    const count = paxList.length > 0 ? paxList.length : 1;
    const segIdx = this.activeSegmentIndex();
    const updated = __spreadValues({}, this.assignedMeals());
    for (let i = 0; i < count; i++) {
      updated[this.getMealKey(i, segIdx)] = meal;
    }
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      segmentIndex: segIdx,
      meal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    const routeLabel = this.getSegmentLabel(segIdx);
    this.snackbar.show({
      tone: "success",
      icon: "\u{1F371}",
      message: `Meal applied to all ${count} travellers`,
      annotation: `${meal.AirlineDescription || meal.Code}${routeLabel ? " \u2022 " + routeLabel : ""}`
    });
  }
  clearAllMeals() {
    this.assignedMeals.set({});
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal: null,
      allMeals: {},
      totalMealPrice: 0
    });
    this.snackbar.show({
      tone: "info",
      icon: "\u{1F9F9}",
      message: "Cleared all meal selections"
    });
  }
  getPassengerLabel(index) {
    return this.passengers()[index]?.name || `Passenger ${index + 1}`;
  }
  getSegmentLabel(segIdx) {
    const seg = this.segmentsList()[segIdx];
    return seg ? `${seg.origin}\u2192${seg.destination}` : "";
  }
  static \u0275fac = function TboMealSelectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TboMealSelectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TboMealSelectionComponent, selectors: [["app-tbo-meal-selection"]], inputs: { mealsData: [1, "mealsData"], passengers: [1, "passengers"], flightMeta: [1, "flightMeta"], isLoading: [1, "isLoading"], assignedMeals: [1, "assignedMeals"] }, outputs: { assignedMeals: "assignedMealsChange", mealSelectionChanged: "mealSelectionChanged" }, decls: 25, vars: 9, consts: [[1, "uapi-meal-container", "tbo-meal-container"], [1, "tbo-meal-main-layout"], [1, "meal-left-sidebar"], [1, "filters-search-toolbar"], [1, "filter-card-title"], [1, "diet-filter-tabs"], ["type", "button", 1, "filter-tab-btn", 3, "click"], [1, "count-badge"], ["type", "button", 1, "filter-tab-btn", "veg", 3, "active"], ["type", "button", 1, "filter-tab-btn", "non-veg", 3, "active"], [1, "passenger-selector-strip"], [1, "meal-main-content"], [1, "search-box"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["x1", "21", "y1", "21", "x2", "16.65", "y2", "16.65"], ["type", "text", "placeholder", "Search meals or code...", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search"], [1, "loading-state"], [1, "meals-grid", 3, "has-selection"], [1, "no-meals-placeholder"], ["type", "button", 1, "filter-tab-btn", "veg", 3, "click"], [1, "diet-tab-dot", "veg"], ["type", "button", 1, "filter-tab-btn", "non-veg", 3, "click"], [1, "diet-tab-dot", "non-veg"], [1, "strip-header"], [1, "strip-title"], [1, "active-pax-indicator"], ["role", "tablist", "aria-label", "Flight segments", 1, "pax-segment-tabs"], [1, "passenger-pills-row"], ["type", "button", "role", "tab", 1, "pax-seg-tab", 3, "active", "completed"], ["type", "button", "role", "tab", 1, "pax-seg-tab", 3, "click"], [1, "seg-route"], [1, "seg-count"], ["type", "button", 1, "pax-pill", 3, "active", "has-meal"], ["type", "button", 1, "pax-pill", 3, "click"], [1, "pax-pill-left"], [1, "pax-avatar-badge"], [1, "pax-meta"], [3, "title"], [1, "pax-sector-mini-badges"], ["title", "Remove meal for this passenger", 1, "btn-remove-pill-meal"], [1, "meal-assigned-tag", 3, "title"], [1, "no-meal-tag"], [1, "diet-mini-dot"], [1, "meal-name-truncate"], [1, "meal-price-inline"], [1, "mini-sec-badge", 3, "assigned", "active-seg"], [1, "mini-sec-badge"], [1, "leg-route"], [1, "leg-meal"], ["title", "Remove meal for this passenger", 1, "btn-remove-pill-meal", 3, "click"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search", 3, "click"], [1, "spinner"], [1, "meals-grid"], [1, "meal-card", 3, "selected", "veg-border", "non-veg-border"], [1, "meal-card", 3, "click"], [1, "meal-card-header"], [1, "diet-type-indicator"], [1, "diet-indicator-box", 3, "title"], [1, "circle-dot"], [1, "diet-label"], [1, "meal-code-pill"], [1, "selection-checkbox"], [1, "meal-card-body"], ["aria-hidden", "true", 1, "meal-icon-box"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"], ["d", "M7 2v20"], ["d", "M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"], [1, "meal-info"], [1, "meal-title"], [1, "meal-desc"], [1, "meal-card-footer"], [1, "price-section"], [1, "meal-price"], [1, "price-hint"], [1, "price-hint", "free"], ["type", "button", 1, "btn-select-meal"], [1, "placeholder-icon"], ["type", "button", 1, "btn-reset-filters", 3, "click"]], template: function TboMealSelectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "aside", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275text(5, "Filter Meals");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5)(7, "button", 6);
      \u0275\u0275listener("click", function TboMealSelectionComponent_Template_button_click_7_listener() {
        return ctx.setFilter("ALL");
      });
      \u0275\u0275elementStart(8, "span");
      \u0275\u0275text(9, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 7);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, TboMealSelectionComponent_Conditional_12_Template, 6, 3, "button", 8);
      \u0275\u0275conditionalCreate(13, TboMealSelectionComponent_Conditional_13_Template, 6, 3, "button", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, TboMealSelectionComponent_Conditional_14_Template, 8, 4, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 11)(16, "div", 12);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(17, "svg", 13);
      \u0275\u0275element(18, "circle", 14)(19, "line", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(20, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function TboMealSelectionComponent_Template_input_ngModelChange_20_listener($event) {
        return ctx.searchQuery.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(21, TboMealSelectionComponent_Conditional_21_Template, 2, 0, "button", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(22, TboMealSelectionComponent_Conditional_22_Template, 4, 0, "div", 18)(23, TboMealSelectionComponent_Conditional_23_Template, 3, 2, "div", 19)(24, TboMealSelectionComponent_Conditional_24_Template, 7, 1, "div", 20);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275classProp("active", ctx.activeFilter() === "ALL");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.dietCounts().all);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dietCounts().veg > 0 ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dietCounts().nonVeg > 0 ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.passengers().length > 0 || ctx.segmentsList().length > 1 ? 14 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.searchQuery());
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery() ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 22 : ctx.filteredMeals().length > 0 ? 23 : 24);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, CurrencyFormatPipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-meal-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--%NS%shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #334155);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--%NS%text-muted, #64748b);\n  margin-top: 0.05rem;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  max-width: 100%;\n  width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%text-light, #94a3b8);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%]:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.segment-selector-tabs[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-header[_ngcontent-%COMP%]   .sec-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 0.65rem;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  padding: 0.55rem 0.85rem;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  text-align: left;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .plane-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #1e293b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-meal-badge[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  padding: 0.18rem 0.45rem;\n  border-radius: 4px;\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary-border);\n  background: #f1f5f9;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab.active[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-active-sub);\n}\n.active-selection-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-left: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.6rem 0.9rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 0;\n  flex: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  padding: 5px;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n  min-width: 0;\n  width: 100%;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sector-inline-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.45rem;\n  border-radius: 5px;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sub-hint[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  max-width: 100%;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 600;\n  margin-top: 0;\n  overflow: hidden;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .code-tag[_ngcontent-%COMP%], \n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .meal-pill-price[_ngcontent-%COMP%], \n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .code-tag[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.08rem 0.3rem;\n  border-radius: 4px;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .meal-pill-price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n}\n.filters-search-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.65rem;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.45rem;\n  flex-wrap: wrap;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.35rem 0.7rem;\n  border-radius: 7px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #475569);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.veg[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.non-veg[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.beverage[_ngcontent-%COMP%] {\n  background: #8b5cf6;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.special[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-muted, #64748b);\n  padding: 0.08rem 0.38rem;\n  border-radius: 10px;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border-color: var(--%NS%color-primary);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn.active[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 220px;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.65rem;\n  font-size: 0.8rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.38rem 1.8rem 0.38rem 2rem;\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 7px;\n  font-size: 0.8rem;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.5rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.72rem;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.meals-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.meals-grid.has-selection[_ngcontent-%COMP%]   .meal-card[_ngcontent-%COMP%]:not(.selected) {\n  opacity: 0.62;\n  background: var(--%NS%bg-subtle, #f8fafc);\n}\n.meals-grid.has-selection[_ngcontent-%COMP%]   .meal-card[_ngcontent-%COMP%]:not(.selected):hover {\n  opacity: 0.95;\n}\n.meal-card[_ngcontent-%COMP%] {\n  position: relative;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.8rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.55rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.meal-card.drawer-open[_ngcontent-%COMP%] {\n  z-index: 25;\n}\n.meal-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent));\n}\n.meal-card.veg-border[_ngcontent-%COMP%]:hover {\n  border-color: #86efac;\n}\n.meal-card.non-veg-border[_ngcontent-%COMP%]:hover {\n  border-color: #fca5a5;\n}\n.meal-card.special-border[_ngcontent-%COMP%]:hover {\n  border-color: #fcd34d;\n}\n.meal-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  border-radius: 3px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.veg[_ngcontent-%COMP%] {\n  border: 1.5px solid #16a34a;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.veg[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #16a34a;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.non-veg[_ngcontent-%COMP%] {\n  border: 1.5px solid #dc2626;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.non-veg[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #dc2626;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.beverage[_ngcontent-%COMP%] {\n  border: 1.5px solid #8b5cf6;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.beverage[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #8b5cf6;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.special[_ngcontent-%COMP%] {\n  border: 1.5px solid #d97706;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.special[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #d97706;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: var(--%NS%text-main, #475569);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .meal-code-pill[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .selection-checkbox[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.68rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .selection-checkbox.checked[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-image-wrap[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 7px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-image-wrap[_ngcontent-%COMP%]   .meal-photo[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-icon-box[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .meal-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n  line-height: 1.3;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .meal-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.73rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  margin-top: 0.25rem;\n  padding: 0.18rem 0.5rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  display: inline-block;\n  transition: transform 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]   .toggle-chevron.open[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .supplier-tag[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%color-primary);\n  font-weight: 600;\n  margin-top: 0.2rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 30;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1rem;\n  box-shadow: var(--%NS%shadow-dropdown, 0 10px 30px rgba(0, 0, 0, 0.18));\n  cursor: default;\n  overflow-y: auto;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.35rem;\n  border-bottom: 1px solid var(--%NS%border-subtle, #f1f5f9);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-title[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .btn-close-drawer[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.8rem;\n  line-height: 1;\n  padding: 0.15rem 0.3rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .btn-close-drawer[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  line-height: 1.4;\n  color: var(--%NS%text-muted, #64748b);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--%NS%border-subtle, #f1f5f9);\n  padding-top: 0.5rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .meal-price[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .meal-price.free-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .price-hint[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .price-hint.free[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 600;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal[_ngcontent-%COMP%] {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal.added[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal[_ngcontent-%COMP%]:hover:not(.added) {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.diet-dot[_ngcontent-%COMP%], \n.diet-mini-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.diet-dot.veg[_ngcontent-%COMP%], \n.diet-mini-dot.veg[_ngcontent-%COMP%] {\n  background: #16a34a;\n}\n.diet-dot.non-veg[_ngcontent-%COMP%], \n.diet-mini-dot.non-veg[_ngcontent-%COMP%] {\n  background: #dc2626;\n}\n.diet-dot.beverage[_ngcontent-%COMP%], \n.diet-mini-dot.beverage[_ngcontent-%COMP%] {\n  background: #8b5cf6;\n}\n.diet-dot.special[_ngcontent-%COMP%], \n.diet-mini-dot.special[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.no-meals-placeholder[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  max-width: 480px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  background: var(--%NS%color-primary-light);\n  border: 1px solid var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-active-sub);\n  padding: 0.45rem 1rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%]:hover, \n.loading-state[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.meals-summary-bar[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-top: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n  white-space: nowrap;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%]   .tag-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%color-danger, #ef4444);\n  color: var(--%NS%color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .filter-card-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%] {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-route[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border-color: var(--%NS%color-primary-light);\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active)   .seg-count[_ngcontent-%COMP%] {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-active-sub);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%] {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%] {\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .filter-card-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%] {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-route[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border-color: var(--%NS%color-primary-light);\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active)   .seg-count[_ngcontent-%COMP%] {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-active-sub);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%] {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=tbo-meal-selection.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TboMealSelectionComponent, [{
    type: Component,
    args: [{ selector: "app-tbo-meal-selection", standalone: true, imports: [CommonModule, FormsModule, CurrencyFormatPipe], template: `<div class="uapi-meal-container tbo-meal-container">
  <div class="tbo-meal-main-layout">
    <!-- Left Sidebar: Filters + Segment Tabs + Passengers -->
    <aside class="meal-left-sidebar">
      <!-- Filter and Search Controls -->
      <div class="filters-search-toolbar">
        <div class="filter-card-title">Filter Meals</div>
        <div class="diet-filter-tabs">
          <button
            type="button"
            class="filter-tab-btn"
            [class.active]="activeFilter() === 'ALL'"
            (click)="setFilter('ALL')"
          >
            <span>All</span>
            <span class="count-badge">{{ dietCounts().all }}</span>
          </button>

          @if (dietCounts().veg > 0) {
            <button
              type="button"
              class="filter-tab-btn veg"
              [class.active]="activeFilter() === 'VEG'"
              (click)="setFilter('VEG')"
            >
              <span class="diet-tab-dot veg"></span>
              <span>Veg</span>
              <span class="count-badge">{{ dietCounts().veg }}</span>
            </button>
          }

          @if (dietCounts().nonVeg > 0) {
            <button
              type="button"
              class="filter-tab-btn non-veg"
              [class.active]="activeFilter() === 'NON_VEG'"
              (click)="setFilter('NON_VEG')"
            >
              <span class="diet-tab-dot non-veg"></span>
              <span>Non-Veg</span>
              <span class="count-badge">{{ dietCounts().nonVeg }}</span>
            </button>
          }
        </div>
      </div>

      @if (passengers().length > 0 || segmentsList().length > 1) {
        <div class="passenger-selector-strip">
          <div class="strip-header">
            <span class="strip-title">Travellers</span>
            <span class="active-pax-indicator">
              {{ activePassengerIndex() + 1 }}/{{ passengers().length || 1 }}
            </span>
          </div>

          @if (segmentsList().length > 1) {
            <div class="pax-segment-tabs" role="tablist" aria-label="Flight segments">
              @for (seg of segmentsList(); track seg.key; let sIdx = $index) {
                <button
                  type="button"
                  role="tab"
                  class="pax-seg-tab"
                  [attr.aria-selected]="activeSegmentIndex() === sIdx"
                  [class.active]="activeSegmentIndex() === sIdx"
                  [class.completed]="isSegmentComplete(sIdx)"
                  (click)="setActiveSegment(sIdx)"
                >
                  <span class="seg-route">{{ seg.origin }}\u2192{{ seg.destination }}</span>
                  <span class="seg-count">
                    @if (isSegmentComplete(sIdx)) {
                      \u2713
                    } @else {
                      {{ getSegmentSelectedCount(sIdx) }}/{{ passengers().length || 1 }}
                    }
                  </span>
                </button>
              }
            </div>
          }

          @if (passengers().length > 0) {
            <div class="passenger-pills-row">
              @for (pax of passengers(); track pax.index; let idx = $index) {
                @let paxMeal = getAssignedMeal(idx, activeSegmentIndex());
                <button
                  type="button"
                  class="pax-pill"
                  [class.active]="activePassengerIndex() === idx"
                  [class.has-meal]="paxMeal"
                  (click)="setActivePassenger(idx)"
                >
                  <div class="pax-pill-left">
                    <span class="pax-avatar-badge" [class.has-meal]="paxMeal">
                      {{ paxMeal ? '\u2713' : idx + 1 }}
                    </span>
                    <div class="pax-meta">
                      <strong [title]="pax.name || 'Passenger ' + (idx + 1)">{{ pax.name || 'Passenger ' + (idx + 1) }}</strong>
                      @if (segmentsList().length <= 1) {
                        <small>
                          @if (paxMeal; as m) {
                            <span class="meal-assigned-tag" [title]="m.AirlineDescription || m.Code">
                              <span class="diet-mini-dot" [class.veg]="m.isVeg" [class.non-veg]="!m.isVeg"></span>
                              <span class="meal-name-truncate">{{ m.AirlineDescription || m.Code }}</span>
                              <span class="meal-price-inline">({{ m.Price > 0 ? (m.Price | currencyFormat: m.Currency) : 'FREE' }})</span>
                            </span>
                          } @else {
                            <span class="no-meal-tag">Select meal</span>
                          }
                        </small>
                      } @else {
                        <div class="pax-sector-mini-badges">
                          @for (s of segmentsList(); track s.key; let sIdx = $index) {
                            @let legMeal = getAssignedMeal(idx, sIdx);
                            <span
                              class="mini-sec-badge"
                              [class.assigned]="legMeal"
                              [class.active-seg]="activeSegmentIndex() === sIdx">
                              <span class="leg-route">{{ s.origin }}\u2192{{ s.destination }}</span>
                              <span class="leg-meal">{{ legMeal ? legMeal.Code : '\u2014' }}</span>
                            </span>
                          }
                        </div>
                      }
                    </div>
                  </div>

                  @if (paxMeal) {
                    <span
                      class="btn-remove-pill-meal"
                      (click)="clearMealForPassenger(idx, activeSegmentIndex(), $event)"
                      title="Remove meal for this passenger"
                    >\u2715</span>
                  }
                </button>
              }
            </div>
          }
        </div>
      }
    </aside>

    <!-- Right Main Content: Search + Meal Cards + Summary -->
    <div class="meal-main-content">
      <div class="search-box">
        <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          [ngModel]="searchQuery()"
          (ngModelChange)="searchQuery.set($event)"
          placeholder="Search meals or code..."
          class="search-input"
        />
        @if (searchQuery()) {
          <button type="button" class="btn-clear-search" (click)="searchQuery.set('')" aria-label="Clear search">\u2715</button>
        }
      </div>

  <!-- 4. Loading State & Meals Grid -->
  @if (isLoading()) {
    <div class="loading-state">
      <div class="spinner"></div>
      <p>Fetching live catering options from TBO...</p>
    </div>
  } @else if (filteredMeals().length > 0) {
    <div class="meals-grid" [class.has-selection]="!!currentActivePaxMeal()">
      @for (meal of filteredMeals(); track meal.Code) {
        <div
          class="meal-card"
          [class.selected]="isMealSelectedForActivePax(meal)"
          [class.veg-border]="meal.isVeg"
          [class.non-veg-border]="!meal.isVeg"
          (click)="selectMeal(meal)"
        >
          <div class="meal-card-header">
            <div class="diet-type-indicator">
              <span
                class="diet-indicator-box"
                [class.veg]="meal.isVeg"
                [class.non-veg]="!meal.isVeg"
                [title]="meal.isVeg ? 'Vegetarian' : 'Non-Vegetarian'"
              >
                <span class="circle-dot"></span>
              </span>
              <span class="diet-label">{{ meal.isVeg ? 'Veg' : 'Non-Veg' }}</span>
              @if (meal.Code) {
                <span class="meal-code-pill">{{ meal.Code }}</span>
              }
            </div>

            <div class="selection-checkbox" [class.checked]="isMealSelectedForActivePax(meal)">
              @if (isMealSelectedForActivePax(meal)) {
                <span>\u2713</span>
              }
            </div>
          </div>

          <div class="meal-card-body">
            <div class="meal-icon-box" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
                <path d="M7 2v20"></path>
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
              </svg>
            </div>

            <div class="meal-info">
              <h4 class="meal-title">{{ meal.AirlineDescription }}</h4>
              <p class="meal-desc">
                @if (meal.Origin && meal.Destination) {
                  Sector: {{ meal.Origin }} &rarr; {{ meal.Destination }}
                } @else {
                  TBO In-flight Meal Option
                }
              </p>
            </div>
          </div>

          <div class="meal-card-footer">
            <div class="price-section">
              <span class="meal-price" [class.free-price]="meal.Price === 0">
                {{ meal.Price === 0 ? 'FREE' : (meal.Price | currencyFormat: meal.Currency) }}
              </span>
              @if (meal.Price > 0) {
                <span class="price-hint">per meal</span>
              } @else {
                <span class="price-hint free">Included In Fare</span>
              }
            </div>

            <button
              type="button"
              class="btn-select-meal"
              [class.added]="isMealSelectedForActivePax(meal)"
            >
              {{ isMealSelectedForActivePax(meal) ? '\u2713 Added' : '+ Add' }}
            </button>
          </div>
        </div>
      }
    </div>
  } @else {
    <div class="no-meals-placeholder">
      <span class="placeholder-icon">\u{1F37D}\uFE0F</span>
      <h4>No Meals Available for This Sector</h4>
      @if (searchQuery()) {
        <p>No meals match your search for "{{ searchQuery() }}". Try clearing the filter.</p>
        <button type="button" class="btn-reset-filters" (click)="searchQuery.set(''); setFilter('ALL')">
          Reset Filters
        </button>
      } @else {
        <p>In-flight meal booking is currently not available for this TBO sector.</p>
      }
    </div>
  }
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/flights/components/tbo-meal-selection/tbo-meal-selection.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-meal-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip .strip-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.passenger-selector-strip .strip-header .header-left .strip-title {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip .passenger-pills-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip .pax-pill {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip .pax-pill:hover {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active {\n  border: 1.5px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.passenger-selector-strip .pax-pill.has-meal {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active.has-meal {\n  border: 1.5px solid var(--color-primary);\n  background: var(--color-primary-light, var(--color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.has-meal:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-name-truncate,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-price-inline,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .no-meal-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-name-truncate,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-price-inline,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .no-meal-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge.has-meal,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-avatar-badge.has-meal {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .btn-remove-pill-meal,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .btn-remove-pill-meal {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip .pax-pill .pax-pill-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-avatar-badge {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--border-light, #e2e8f0);\n  color: var(--text-main, #334155);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.passenger-selector-strip .pax-pill .pax-avatar-badge.has-meal {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.passenger-selector-strip .pax-pill .pax-meta {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta strong {\n  font-size: 0.82rem;\n  color: var(--text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip .pax-pill .pax-meta small {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--text-muted, #64748b);\n  margin-top: 0.05rem;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  max-width: 100%;\n  width: 100%;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag .meal-name-truncate {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag .meal-price-inline {\n  flex-shrink: 0;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .no-meal-tag {\n  color: var(--text-light, #94a3b8);\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-meal {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-meal:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.segment-selector-tabs {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.segment-selector-tabs .segment-tabs-header .sec-label {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.segment-selector-tabs .segment-tabs-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 0.65rem;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  padding: 0.55rem 0.85rem;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  text-align: left;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .plane-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text strong {\n  font-size: 0.85rem;\n  color: #1e293b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text small {\n  font-size: 0.72rem;\n  color: #64748b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-meal-badge {\n  font-size: 0.72rem;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  padding: 0.18rem 0.45rem;\n  border-radius: 4px;\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab:hover {\n  border-color: var(--color-primary-border);\n  background: #f1f5f9;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab.active {\n  border-color: var(--color-primary);\n  background: var(--color-primary-light);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab.active .seg-tab-text strong {\n  color: var(--color-primary-active-sub);\n}\n.active-selection-banner {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-left: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.6rem 0.9rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.active-selection-banner .banner-left {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 0;\n  flex: 1;\n}\n.active-selection-banner .banner-left .banner-svg-icon {\n  color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  padding: 5px;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n  min-width: 0;\n  width: 100%;\n}\n.active-selection-banner .banner-left .banner-text strong {\n  color: var(--text-title, #0f172a);\n}\n.active-selection-banner .banner-left .banner-text .sector-inline-tag {\n  display: inline-block;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.45rem;\n  border-radius: 5px;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.active-selection-banner .banner-left .banner-text .sub-hint {\n  font-size: 0.76rem;\n  color: var(--text-muted, #64748b);\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  max-width: 100%;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  color: var(--color-primary-dark);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 600;\n  margin-top: 0;\n  overflow: hidden;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill strong {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .code-tag,\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .meal-pill-price,\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal {\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .code-tag {\n  font-size: 0.68rem;\n  font-weight: 700;\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  padding: 0.08rem 0.3rem;\n  border-radius: 4px;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .meal-pill-price {\n  font-weight: 700;\n  color: var(--color-primary-dark);\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal {\n  background: transparent;\n  border: none;\n  color: var(--color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal:hover {\n  opacity: 0.8;\n}\n.active-selection-banner .btn-apply-all {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary);\n  color: var(--color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner .btn-apply-all:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n}\n.filters-search-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.65rem;\n}\n.filters-search-toolbar .diet-filter-tabs {\n  display: flex;\n  gap: 0.45rem;\n  flex-wrap: wrap;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.35rem 0.7rem;\n  border-radius: 7px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #475569);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.veg {\n  background: #10b981;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.non-veg {\n  background: #ef4444;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.beverage {\n  background: #8b5cf6;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.special {\n  background: #f59e0b;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .count-badge {\n  font-size: 0.7rem;\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-muted, #64748b);\n  padding: 0.08rem 0.38rem;\n  border-radius: 10px;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn:hover {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border-color: var(--color-primary);\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn.active {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: #ffffff;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn.active .count-badge {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.filters-search-toolbar .search-box {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 220px;\n}\n.filters-search-toolbar .search-box .search-icon {\n  position: absolute;\n  left: 0.65rem;\n  font-size: 0.8rem;\n  color: var(--text-light, #94a3b8);\n}\n.filters-search-toolbar .search-box .search-input {\n  width: 100%;\n  padding: 0.38rem 1.8rem 0.38rem 2rem;\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 7px;\n  font-size: 0.8rem;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-search-toolbar .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.filters-search-toolbar .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.5rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.72rem;\n}\n.filters-search-toolbar .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.meals-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.meals-grid.has-selection .meal-card:not(.selected) {\n  opacity: 0.62;\n  background: var(--bg-subtle, #f8fafc);\n}\n.meals-grid.has-selection .meal-card:not(.selected):hover {\n  opacity: 0.95;\n}\n.meal-card {\n  position: relative;\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.8rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.55rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.meal-card.drawer-open {\n  z-index: 25;\n}\n.meal-card:hover {\n  border-color: var(--color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 20%, transparent));\n}\n.meal-card.veg-border:hover {\n  border-color: #86efac;\n}\n.meal-card.non-veg-border:hover {\n  border-color: #fca5a5;\n}\n.meal-card.special-border:hover {\n  border-color: #fcd34d;\n}\n.meal-card.selected {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.meal-card .meal-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.meal-card .meal-card-header .diet-type-indicator {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box {\n  width: 15px;\n  height: 15px;\n  border-radius: 3px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.veg {\n  border: 1.5px solid #16a34a;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.veg .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #16a34a;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.non-veg {\n  border: 1.5px solid #dc2626;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.non-veg .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #dc2626;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.beverage {\n  border: 1.5px solid #8b5cf6;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.beverage .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #8b5cf6;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.special {\n  border: 1.5px solid #d97706;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.special .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #d97706;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-label {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: var(--text-main, #475569);\n}\n.meal-card .meal-card-header .diet-type-indicator .meal-code-pill {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n}\n.meal-card .meal-card-header .selection-checkbox {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.68rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n}\n.meal-card .meal-card-header .selection-checkbox.checked {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n}\n.meal-card .meal-card-body {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n}\n.meal-card .meal-card-body .meal-image-wrap {\n  width: 44px;\n  height: 44px;\n  border-radius: 7px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--bg-subtle, #f1f5f9);\n  border: 1px solid var(--border-light, #e2e8f0);\n}\n.meal-card .meal-card-body .meal-image-wrap .meal-photo {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.meal-card .meal-card-body .meal-icon-box {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.meal-card .meal-card-body .meal-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.meal-card .meal-card-body .meal-info .meal-title {\n  margin: 0;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n  line-height: 1.3;\n}\n.meal-card .meal-card-body .meal-info .meal-desc {\n  margin: 0;\n  font-size: 0.73rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  margin-top: 0.25rem;\n  padding: 0.18rem 0.5rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-light));\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle .toggle-chevron {\n  display: inline-block;\n  transition: transform 0.2s ease;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle .toggle-chevron.open {\n  transform: rotate(180deg);\n}\n.meal-card .meal-card-body .meal-info .supplier-tag {\n  font-size: 0.7rem;\n  color: var(--color-primary);\n  font-weight: 600;\n  margin-top: 0.2rem;\n}\n.meal-card .meal-desc-drawer {\n  position: absolute;\n  inset: 0;\n  z-index: 30;\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1rem;\n  box-shadow: var(--shadow-dropdown, 0 10px 30px rgba(0, 0, 0, 0.18));\n  cursor: default;\n  overflow-y: auto;\n}\n.meal-card .meal-desc-drawer .drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.35rem;\n  border-bottom: 1px solid var(--border-subtle, #f1f5f9);\n}\n.meal-card .meal-desc-drawer .drawer-title {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-desc-drawer .btn-close-drawer {\n  background: transparent;\n  border: none;\n  color: var(--text-muted, #64748b);\n  font-size: 0.8rem;\n  line-height: 1;\n  padding: 0.15rem 0.3rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.meal-card .meal-desc-drawer .btn-close-drawer:hover {\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-desc-drawer .drawer-list {\n  margin: 0;\n  padding-left: 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.meal-card .meal-desc-drawer .drawer-list li {\n  font-size: 0.74rem;\n  line-height: 1.4;\n  color: var(--text-muted, #64748b);\n}\n.meal-card .meal-card-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--border-subtle, #f1f5f9);\n  padding-top: 0.5rem;\n}\n.meal-card .meal-card-footer .price-section {\n  display: flex;\n  flex-direction: column;\n}\n.meal-card .meal-card-footer .price-section .meal-price {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-card-footer .price-section .meal-price.free-price {\n  color: var(--color-primary-dark);\n}\n.meal-card .meal-card-footer .price-section .price-hint {\n  font-size: 0.68rem;\n  color: var(--text-light, #94a3b8);\n}\n.meal-card .meal-card-footer .price-section .price-hint.free {\n  color: var(--color-primary-dark);\n  font-weight: 600;\n}\n.meal-card .meal-card-footer .btn-select-meal {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meal-card .meal-card-footer .btn-select-meal.added {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.meal-card .meal-card-footer .btn-select-meal:hover:not(.added) {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.diet-dot,\n.diet-mini-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.diet-dot.veg,\n.diet-mini-dot.veg {\n  background: #16a34a;\n}\n.diet-dot.non-veg,\n.diet-mini-dot.non-veg {\n  background: #dc2626;\n}\n.diet-dot.beverage,\n.diet-mini-dot.beverage {\n  background: #8b5cf6;\n}\n.diet-dot.special,\n.diet-mini-dot.special {\n  background: #d97706;\n}\n.no-meals-placeholder,\n.loading-state {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-meals-placeholder .placeholder-icon,\n.loading-state .placeholder-icon {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-meals-placeholder h4,\n.loading-state h4 {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-meals-placeholder p,\n.loading-state p {\n  margin: 0 auto;\n  max-width: 480px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-meals-placeholder .btn-reset-filters,\n.loading-state .btn-reset-filters {\n  margin-top: 1rem;\n  background: var(--color-primary-light);\n  border: 1px solid var(--color-primary-border);\n  color: var(--color-primary-active-sub);\n  padding: 0.45rem 1rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.no-meals-placeholder .btn-reset-filters:hover,\n.loading-state .btn-reset-filters:hover {\n  background: var(--color-primary-light);\n}\n.no-meals-placeholder .spinner,\n.loading-state .spinner {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.meals-summary-bar {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-top: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.meals-summary-bar .summary-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.meals-summary-bar .summary-left .summary-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.meals-summary-bar .summary-left .summary-details {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.meals-summary-bar .summary-left .summary-details strong {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n  white-space: nowrap;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags .pax-tag {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags .pax-tag .tag-price {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.meals-summary-bar .summary-right {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  width: 100%;\n}\n.meals-summary-bar .summary-right .total-price-wrap {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.meals-summary-bar .summary-right .total-price-wrap .label {\n  font-size: 0.65rem;\n  color: var(--text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.meals-summary-bar .summary-right .total-price-wrap .amount {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n}\n.meals-summary-bar .summary-right .btn-clear-all {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--color-danger, #ef4444);\n  color: var(--color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meals-summary-bar .summary-right .btn-clear-all:hover {\n  background: #fef2f2;\n}\n.tbo-meal-container .tbo-meal-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container .tbo-meal-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .tbo-meal-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container .meal-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .filter-card-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs .filter-tab-btn {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--bg-subtle, #f1f5f9);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-route {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-count {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--border-light, #e2e8f0);\n  color: var(--text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active {\n  background: var(--bg-card, #ffffff);\n  border-color: var(--color-primary-light);\n  color: var(--text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active .seg-count {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) .seg-count {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge.has-meal {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-meta strong {\n  font-size: 0.76rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-route {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-meal {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg {\n  border-style: solid;\n  border-color: var(--color-primary);\n  background: var(--color-primary-light);\n  color: var(--color-primary-active-sub);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg .leg-meal {\n  color: var(--color-primary);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned .leg-meal {\n  color: #059669;\n}\n.tbo-meal-container .meal-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container .meal-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container .meal-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-meal-container .meal-main-content .meals-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container .meal-main-content .meals-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container .tbo-meal-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container .tbo-meal-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .tbo-meal-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container .meal-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar {\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .filter-card-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs .filter-tab-btn {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--bg-subtle, #f1f5f9);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-route {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-count {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--border-light, #e2e8f0);\n  color: var(--text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active {\n  background: var(--bg-card, #ffffff);\n  border-color: var(--color-primary-light);\n  color: var(--text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active .seg-count {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) .seg-count {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge.has-meal {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-meta strong {\n  font-size: 0.76rem;\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.has-meal:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .meal-assigned-tag,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .meal-name-truncate,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .meal-price-inline,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .no-meal-tag,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .pax-meta strong,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .pax-meta small,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .meal-assigned-tag,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .meal-name-truncate,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .meal-price-inline,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .no-meal-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .pax-avatar-badge.has-meal,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .pax-avatar-badge.has-meal {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active .btn-remove-pill-meal,\n:host-context(app-round-trip-details) .tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill.active.has-meal .btn-remove-pill-meal {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-route {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-meal {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg {\n  border-style: solid;\n  border-color: var(--color-primary);\n  background: var(--color-primary-light);\n  color: var(--color-primary-active-sub);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg .leg-meal {\n  color: var(--color-primary);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned .leg-meal {\n  color: #059669;\n}\n.tbo-meal-container .meal-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container .meal-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container .meal-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-meal-container .meal-main-content .meals-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container .meal-main-content .meals-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=tbo-meal-selection.component.css.map */\n"] }]
  }], null, { mealsData: [{ type: Input, args: [{ isSignal: true, alias: "mealsData", required: false }] }], passengers: [{ type: Input, args: [{ isSignal: true, alias: "passengers", required: false }] }], flightMeta: [{ type: Input, args: [{ isSignal: true, alias: "flightMeta", required: false }] }], isLoading: [{ type: Input, args: [{ isSignal: true, alias: "isLoading", required: false }] }], assignedMeals: [{ type: Input, args: [{ isSignal: true, alias: "assignedMeals", required: false }] }, { type: Output, args: ["assignedMealsChange"] }], mealSelectionChanged: [{ type: Output, args: ["mealSelectionChanged"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TboMealSelectionComponent, { className: "TboMealSelectionComponent", filePath: "src/app/features/flights/components/tbo-meal-selection/tbo-meal-selection.component.ts", lineNumber: 17 });
})();

// src/app/features/flights/components/uapi-meal-selection/uapi-meal-selection.component.ts
var _forTrack05 = ($index, $item) => $item.index;
var _forTrack14 = ($index, $item) => $item.Key;
function UapiMealSelectionComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("VEG"));
    });
    \u0275\u0275element(1, "span", 23);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Veg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.activeFilter() === "VEG");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.dietCounts().veg);
  }
}
function UapiMealSelectionComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("NON_VEG"));
    });
    \u0275\u0275element(1, "span", 25);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Non-Veg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.activeFilter() === "NON_VEG");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.dietCounts().nonVeg);
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2713 ");
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const \u0275$index_58_r5 = \u0275\u0275nextContext().$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.getSegmentSelectedCount(\u0275$index_58_r5), "/", ctx_r1.effectivePassengers().length || 1, " ");
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template_button_click_0_listener() {
      const \u0275$index_58_r5 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setActiveSegment(\u0275$index_58_r5));
    });
    \u0275\u0275elementStart(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275conditionalCreate(4, UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_4_Template, 1, 0)(5, UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Conditional_5_Template, 1, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const seg_r6 = ctx.$implicit;
    const \u0275$index_58_r5 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", ctx_r1.activeSegmentIndex() === \u0275$index_58_r5)("completed", ctx_r1.isSegmentComplete(\u0275$index_58_r5));
    \u0275\u0275attribute("aria-selected", ctx_r1.activeSegmentIndex() === \u0275$index_58_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", seg_r6.originCode, "\u2192", seg_r6.destinationCode);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isSegmentComplete(\u0275$index_58_r5) ? 4 : 5);
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275repeaterCreate(1, UapiMealSelectionComponent_Conditional_14_Conditional_6_For_2_Template, 6, 8, "button", 31, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.segmentsList());
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 48);
  }
  if (rf & 2) {
    const m_r9 = \u0275\u0275nextContext();
    \u0275\u0275classProp("veg", m_r9.isVeg)("non-veg", m_r9.isNonVeg)("special", m_r9.isFruitOrSpecial);
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275conditionalCreate(1, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Conditional_1_Template, 1, 6, "span", 45);
    \u0275\u0275elementStart(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 47);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r9 = ctx;
    \u0275\u0275property("title", m_r9.DisplayText);
    \u0275\u0275advance();
    \u0275\u0275conditional(m_r9.isVeg || m_r9.isNonVeg || m_r9.isFruitOrSpecial ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r9.DisplayText);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", m_r9.isFree ? "FREE" : \u0275\u0275pipeBind2(6, 4, m_r9.Price, m_r9.Currency), ")");
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "Select meal");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275conditionalCreate(1, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_1_Template, 7, 7, "span", 43)(2, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Conditional_2_Template, 2, 0, "span", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    \u0275\u0275nextContext();
    const paxMeal_r10 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = paxMeal_r10) ? 1 : 2, tmp_15_0);
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50)(1, "span", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r11 = ctx.$implicit;
    const \u0275$index_110_r12 = ctx.$index;
    const \u0275$index_73_r8 = \u0275\u0275nextContext(2).$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const legMeal_r13 = ctx_r1.getAssignedMeal(\u0275$index_73_r8, \u0275$index_110_r12);
    \u0275\u0275classProp("assigned", legMeal_r13)("active-seg", ctx_r1.activeSegmentIndex() === \u0275$index_110_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r11.originCode, "\u2192", s_r11.destinationCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(legMeal_r13 ? legMeal_r13.ProviderDefinedType || legMeal_r13.DisplayText : "\u2014");
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275repeaterCreate(1, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_For_2_Template, 5, 7, "span", 49, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.segmentsList());
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const \u0275$index_73_r8 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearMealForPassenger(\u0275$index_73_r8, ctx_r1.activeSegmentIndex(), $event));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 36);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template_button_click_1_listener() {
      const \u0275$index_73_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setActivePassenger(\u0275$index_73_r8));
    });
    \u0275\u0275elementStart(2, "div", 37)(3, "span", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 39)(6, "strong", 40);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_8_Template, 3, 1, "small")(9, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_9_Template, 3, 0, "div", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Conditional_10_Template, 2, 0, "span", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pax_r15 = ctx.$implicit;
    const \u0275$index_73_r8 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const paxMeal_r16 = \u0275\u0275storeLet(ctx_r1.getAssignedMeal(\u0275$index_73_r8, ctx_r1.activeSegmentIndex()));
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activePassengerIndex() === \u0275$index_73_r8)("has-meal", paxMeal_r16);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("has-meal", paxMeal_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", paxMeal_r16 ? "\u2713" : \u0275$index_73_r8 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", pax_r15.name || "Passenger " + (\u0275$index_73_r8 + 1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r15.name || "Passenger " + (\u0275$index_73_r8 + 1));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.segmentsList().length <= 1 ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(paxMeal_r16 ? 10 : -1);
  }
}
function UapiMealSelectionComponent_Conditional_14_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275repeaterCreate(1, UapiMealSelectionComponent_Conditional_14_Conditional_7_For_2_Template, 11, 12, "button", 35, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.effectivePassengers());
  }
}
function UapiMealSelectionComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 26)(2, "span", 27);
    \u0275\u0275text(3, "Travellers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, UapiMealSelectionComponent_Conditional_14_Conditional_6_Template, 3, 0, "div", 29);
    \u0275\u0275conditionalCreate(7, UapiMealSelectionComponent_Conditional_14_Conditional_7_Template, 3, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", ctx_r1.activePassengerIndex() + 1, "/", ctx_r1.effectivePassengers().length || 1, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.segmentsList().length > 1 ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectivePassengers().length > 0 ? 7 : -1);
  }
}
function UapiMealSelectionComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 55);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Fetching airline in-flight menu from Travelport UAPI...");
    \u0275\u0275elementEnd()();
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275element(1, "span", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 78);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("veg", meal_r19.isVeg)("non-veg", meal_r19.isNonVeg);
    \u0275\u0275property("title", meal_r19.isVeg ? "Vegetarian" : "Non-Vegetarian");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", meal_r19.isVeg ? "Veg" : "Non-Veg", " ");
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", meal_r19.SupplierCode, " \u2022 ", meal_r19.ProviderDefinedType);
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(meal_r19.SupplierCode || "In-flight Meal");
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275element(1, "img", 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", meal_r19.MediaUrl)("alt", meal_r19.DisplayText);
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 80);
    \u0275\u0275element(2, "path", 81)(3, "path", 82)(4, "path", 83);
    \u0275\u0275elementEnd()();
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 84);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_14_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r20);
      const meal_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleMealDescription(meal_r19.Key, $event));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 85);
    \u0275\u0275element(4, "circle", 86)(5, "line", 87)(6, "line", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(meal_r19.Descriptions[0]);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", ctx_r1.isDescriptionExpanded(meal_r19.Key));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r1.isDescriptionExpanded(meal_r19.Key) ? "Hide notes" : "Fare & meal notes", " (", meal_r19.Descriptions.length, ")");
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(meal_r19.Description);
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r22);
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "div", 90)(2, "span", 91);
    \u0275\u0275text(3, "Meal & Fare Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 92);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_Template_button_click_4_listener($event) {
      \u0275\u0275restoreView(_r21);
      const meal_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleMealDescription(meal_r19.Key, $event));
    });
    \u0275\u0275text(5, " \u2715 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul", 93);
    \u0275\u0275repeaterCreate(7, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_For_8_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const meal_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275repeater(meal_r19.Descriptions);
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1, "per meal");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275text(1, "Included In Brand");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_23_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_23_For_2_Template_div_click_0_listener() {
      const meal_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectMeal(meal_r19));
    });
    \u0275\u0275elementStart(1, "div", 59)(2, "div", 60);
    \u0275\u0275conditionalCreate(3, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_3_Template, 4, 6);
    \u0275\u0275conditionalCreate(4, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_4_Template, 2, 2, "span", 61)(5, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_5_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 62);
    \u0275\u0275conditionalCreate(7, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_7_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 63);
    \u0275\u0275conditionalCreate(9, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_9_Template, 2, 2, "div", 64)(10, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_10_Template, 5, 0, "div", 65);
    \u0275\u0275elementStart(11, "div", 66)(12, "h4", 67);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_14_Template, 9, 4)(15, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_15_Template, 2, 1, "p", 68);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_16_Template, 9, 0, "div", 69);
    \u0275\u0275elementStart(17, "div", 70)(18, "div", 71)(19, "span", 72);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_22_Template, 2, 0, "span", 73)(23, UapiMealSelectionComponent_Conditional_23_For_2_Conditional_23_Template, 2, 0, "span", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 75);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const meal_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.isMealSelectedForActivePax(meal_r19))("veg-border", meal_r19.isVeg)("non-veg-border", meal_r19.isNonVeg)("drawer-open", ctx_r1.isDescriptionExpanded(meal_r19.Key));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(meal_r19.isVeg || meal_r19.isNonVeg ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(meal_r19.ProviderDefinedType ? 4 : !meal_r19.isVeg && !meal_r19.isNonVeg ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("checked", ctx_r1.isMealSelectedForActivePax(meal_r19));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isMealSelectedForActivePax(meal_r19) ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(meal_r19.MediaUrl ? 9 : 10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(meal_r19.DisplayText);
    \u0275\u0275advance();
    \u0275\u0275conditional(meal_r19.Descriptions && meal_r19.Descriptions.length > 0 ? 14 : meal_r19.Description ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(meal_r19.Descriptions && meal_r19.Descriptions.length > 0 && ctx_r1.isDescriptionExpanded(meal_r19.Key) ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("free-price", meal_r19.isFree);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", meal_r19.isFree ? "FREE" : \u0275\u0275pipeBind2(21, 24, meal_r19.Price, meal_r19.Currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!meal_r19.isFree ? 22 : 23);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("added", ctx_r1.isMealSelectedForActivePax(meal_r19));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isMealSelectedForActivePax(meal_r19) ? "\u2713 Added" : "+ Add", " ");
  }
}
function UapiMealSelectionComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275repeaterCreate(1, UapiMealSelectionComponent_Conditional_23_For_2_Template, 26, 27, "div", 57, _forTrack14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("has-selection", !!ctx_r1.currentActivePaxMeal());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredMeals());
  }
}
function UapiMealSelectionComponent_Conditional_24_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 95);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_24_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.searchQuery.set("");
      return \u0275\u0275resetView(ctx_r1.setFilter("ALL"));
    });
    \u0275\u0275text(3, " Reset Filters ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('No meals match your search for "', ctx_r1.searchQuery(), '". Try clearing the filter.');
  }
}
function UapiMealSelectionComponent_Conditional_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Pre-bookable meals and dining options are currently not returned by UAPI for this airline/sector.");
    \u0275\u0275elementEnd();
  }
}
function UapiMealSelectionComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 94);
    \u0275\u0275text(2, "\u{1F37D}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "No Meals Available for This Sector");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, UapiMealSelectionComponent_Conditional_24_Conditional_5_Template, 4, 1)(6, UapiMealSelectionComponent_Conditional_24_Conditional_6_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 5 : 6);
  }
}
function UapiMealSelectionComponent_Conditional_25_For_9_For_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 48);
  }
  if (rf & 2) {
    const m_r25 = \u0275\u0275nextContext();
    \u0275\u0275classProp("veg", m_r25.isVeg)("non-veg", m_r25.isNonVeg)("special", m_r25.isFruitOrSpecial);
  }
}
function UapiMealSelectionComponent_Conditional_25_For_9_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 106);
    \u0275\u0275conditionalCreate(1, UapiMealSelectionComponent_Conditional_25_For_9_For_1_Conditional_0_Conditional_1_Template, 1, 6, "span", 45);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 107);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r25 = ctx;
    const seg_r26 = \u0275\u0275nextContext().$implicit;
    const pax_r27 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(m_r25.isVeg || m_r25.isNonVeg || m_r25.isFruitOrSpecial ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", pax_r27.name, "", ctx_r1.segmentsList().length > 1 ? " (" + seg_r26.originCode + "\u2192" + seg_r26.destinationCode + ")" : "", ": ", m_r25.DisplayText, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", m_r25.isFree ? "FREE" : \u0275\u0275pipeBind2(5, 5, m_r25.Price, m_r25.Currency), ")");
  }
}
function UapiMealSelectionComponent_Conditional_25_For_9_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, UapiMealSelectionComponent_Conditional_25_For_9_For_1_Conditional_0_Template, 6, 8, "span", 106);
  }
  if (rf & 2) {
    let tmp_23_0;
    const \u0275$index_297_r28 = ctx.$index;
    const \u0275$index_296_r29 = \u0275\u0275nextContext().$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_23_0 = ctx_r1.getAssignedMeal(\u0275$index_296_r29, \u0275$index_297_r28)) ? 0 : -1, tmp_23_0);
  }
}
function UapiMealSelectionComponent_Conditional_25_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, UapiMealSelectionComponent_Conditional_25_For_9_For_1_Template, 1, 1, null, null, _forTrack05);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.segmentsList());
  }
}
function UapiMealSelectionComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 96);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 97);
    \u0275\u0275element(3, "polyline", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 99)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 100);
    \u0275\u0275repeaterCreate(8, UapiMealSelectionComponent_Conditional_25_For_9_Template, 2, 0, null, null, _forTrack05);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 101)(11, "div", 102)(12, "span", 103);
    \u0275\u0275text(13, "Total In-flight Dining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 104);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 105);
    \u0275\u0275listener("click", function UapiMealSelectionComponent_Conditional_25_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAllMeals());
    });
    \u0275\u0275text(18, "Clear All");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("Selected Meals (", ctx_r1.selectedMealsCount(), " item", ctx_r1.selectedMealsCount() > 1 ? "s" : "", "):");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.effectivePassengers());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.totalMealPrice() === 0 ? "FREE" : \u0275\u0275pipeBind1(16, 3, ctx_r1.totalMealPrice()));
  }
}
var UapiMealSelectionComponent = class _UapiMealSelectionComponent {
  /**
   * OptionalServices array from makePriceRequest response:
   * data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices[]
   * Each object represents a passenger with Key, Code, Segment[], and Baggage[].
   */
  optionalServices = input(
    null,
    ...ngDevMode ? [{ debugName: "optionalServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * List of passengers from booking flow.
   */
  snackbar = inject(SnackbarService);
  passengers = input(
    [],
    ...ngDevMode ? [{ debugName: "passengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Flight metadata.
   */
  flightMeta = input(
    {},
    ...ngDevMode ? [{ debugName: "flightMeta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Loading state indicator while fetching live UAPI fare quote & services.
   */
  isLoading = input(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Two-way bound map of `${paxIndex}` or `${paxIndex}_${segIndex}` -> selected UAPI meal item.
   */
  assignedMeals = model(
    {},
    ...ngDevMode ? [{ debugName: "assignedMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active passenger index currently selected in the tab strip.
   */
  activePassengerIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activePassengerIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active flight segment index (for connecting/multi-sector flights).
   */
  activeSegmentIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activeSegmentIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Active dietary filter tab.
   */
  activeFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "activeFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Live search query to filter meals by name or code.
   */
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Tracks meal cards whose full description/notes panel is expanded.
   */
  expandedDescriptionKeys = signal(
    {},
    ...ngDevMode ? [{ debugName: "expandedDescriptionKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Emitted whenever a meal selection is added, removed, or changed.
   */
  mealSelectionChanged = output();
  parsePrice(priceStr) {
    if (typeof priceStr === "number") {
      return { price: priceStr, currency: "INR" };
    }
    if (!priceStr || typeof priceStr !== "string") {
      return { price: 0, currency: "INR" };
    }
    const clean = priceStr.trim();
    const match = clean.match(/^([A-Za-z]{3})?\s*([0-9]+(?:\.[0-9]+)?)$/);
    if (match) {
      return {
        currency: match[1] || "INR",
        price: parseFloat(match[2]) || 0
      };
    }
    const numOnly = parseFloat(clean.replace(/[^0-9.]/g, ""));
    return {
      price: isNaN(numOnly) ? 0 : numOnly,
      currency: "INR"
    };
  }
  extractDescriptions(descRaw, displayText = "") {
    if (!descRaw)
      return [];
    const rawList = Array.isArray(descRaw) ? descRaw : [descRaw];
    const normalizedTitle = displayText.replace(/^Meal,\s*/i, "").trim().toLowerCase();
    const seen = /* @__PURE__ */ new Set();
    const results = [];
    for (const entry of rawList) {
      if (typeof entry !== "string")
        continue;
      const parts = entry.split(" - ").map((s) => s.trim()).filter(Boolean);
      const uniqueParts = Array.from(new Set(parts)).filter((part) => {
        const lower = part.toLowerCase();
        return !normalizedTitle || lower !== normalizedTitle;
      });
      const cleaned = uniqueParts.join(" \u2022 ").trim();
      if (!cleaned)
        continue;
      const dedupKey = cleaned.toLowerCase();
      if (!seen.has(dedupKey)) {
        seen.add(dedupKey);
        results.push(cleaned);
      }
    }
    return results;
  }
  /**
   * Helper to unpack the passenger OptionalServices[] array from any response container
   */
  extractOptionalServicesList(raw) {
    if (!raw)
      return [];
    if (Array.isArray(raw))
      return raw;
    if (Array.isArray(raw?.OptionalServices))
      return raw.OptionalServices;
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.OptionalServices)) {
      return raw.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.onward.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.data?.priceRequestResponse?.AirPriceResult?.OptionalServices)) {
      return raw.data.priceRequestResponse.AirPriceResult.OptionalServices;
    }
    if (Array.isArray(raw?.AirPriceResult?.AirPricingSolution?.["air:OptionalServices"])) {
      return raw.AirPriceResult.AirPricingSolution["air:OptionalServices"];
    }
    if (Array.isArray(raw?.["air:OptionalServices"]?.["air:OptionalService"])) {
      return raw["air:OptionalServices"]["air:OptionalService"];
    }
    if (Array.isArray(raw?.priceRequestResponse?.AirPriceResult?.["air:OptionalServices"]?.["air:OptionalService"])) {
      return raw.priceRequestResponse.AirPriceResult["air:OptionalServices"]["air:OptionalService"];
    }
    if (Array.isArray(raw?.onward?.AirPriceResult?.OptionalServices)) {
      return raw.onward.AirPriceResult.OptionalServices;
    }
    return [];
  }
  /**
   * Extracts effective passengers list from OptionalServices[] (with Key) mapped with passengers().
   */
  effectivePassengers = computed(
    () => {
      const raw = this.optionalServices();
      const rawList = this.extractOptionalServicesList(raw);
      const passedPax = this.passengers();
      if (rawList.length > 0 && (rawList[0].Key || rawList[0].Segment || rawList[0].Baggage)) {
        return rawList.map((paxObj, idx) => {
          const passed = passedPax.find((p) => p.key === paxObj.Key) || passedPax[idx];
          const code = paxObj.Code || passed?.code || "ADT";
          const type = passed?.type || (code === "CHD" ? "Child" : code === "INF" ? "Infant" : "Adult");
          return {
            index: idx,
            name: passed?.name || passedPax[idx]?.name || `Passenger ${idx + 1} (${type})`,
            key: paxObj.Key || passed?.key || "",
            code,
            type
          };
        });
      }
      if (passedPax && passedPax.length > 0) {
        return passedPax.map((p, idx) => ({
          index: idx,
          name: p.name || `Passenger ${idx + 1}`,
          key: p.key || "",
          code: p.code || "ADT",
          type: p.type || "Adult"
        }));
      }
      return [{ index: 0, name: "Passenger 1 (Adult)", key: "", code: "ADT", type: "Adult" }];
    },
    ...ngDevMode ? [{ debugName: "effectivePassengers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePassenger = computed(
    () => {
      const list = this.effectivePassengers();
      const idx = this.activePassengerIndex();
      return list[idx] || list[0] || { index: 0, name: "Passenger 1", key: "", code: "ADT", type: "Adult" };
    },
    ...ngDevMode ? [{ debugName: "activePassenger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Extracts segments list for active passenger: Segment[] per object represents per segment meals.
   */
  segmentsList = computed(
    () => {
      const raw = this.optionalServices();
      const rawList = this.extractOptionalServicesList(raw);
      const activeIdx = this.activePassengerIndex();
      let paxObj = null;
      if (rawList.length > 0) {
        paxObj = rawList[activeIdx] || rawList[0];
      } else if (raw?.Segment) {
        paxObj = raw;
      }
      const segments = paxObj?.Segment && Array.isArray(paxObj.Segment) ? paxObj.Segment : [];
      if (segments.length > 0) {
        return segments.map((seg, idx) => {
          let rawMeals = [];
          if (seg?.OptionalServices?.MealOrBeverage) {
            rawMeals = Array.isArray(seg.OptionalServices.MealOrBeverage) ? seg.OptionalServices.MealOrBeverage : [seg.OptionalServices.MealOrBeverage];
          } else if (seg?.OptionalServices?.Meal) {
            rawMeals = Array.isArray(seg.OptionalServices.Meal) ? seg.OptionalServices.Meal : [seg.OptionalServices.Meal];
          } else if (seg?.OptionalServices?.Meals) {
            rawMeals = Array.isArray(seg.OptionalServices.Meals) ? seg.OptionalServices.Meals : [seg.OptionalServices.Meals];
          } else if (Array.isArray(seg?.OptionalServices)) {
            rawMeals = seg.OptionalServices.filter((s) => s?.Type === "MealOrBeverage" || s?.Type === "Meal" || s?.ProviderDefinedType?.startsWith("ML"));
          } else if (seg?.MealOrBeverage) {
            rawMeals = Array.isArray(seg.MealOrBeverage) ? seg.MealOrBeverage : [seg.MealOrBeverage];
          } else if (seg?.Meal) {
            rawMeals = Array.isArray(seg.Meal) ? seg.Meal : [seg.Meal];
          }
          const originCode = seg.Origin?.airport_iata_code || seg.Origin || this.flightMeta().origin || "";
          const originCity = seg.Origin?.airport_municipality || seg.Origin?.airport_name || "";
          const destCode = seg.Destination?.airport_iata_code || seg.Destination || this.flightMeta().destination || "";
          const destCity = seg.Destination?.airport_municipality || seg.Destination?.airport_name || "";
          return {
            index: idx,
            key: seg.Key,
            flightNumber: seg.FlightNumber || this.flightMeta().flightNumber || "",
            originCode,
            originCity,
            destinationCode: destCode,
            destinationCity: destCity,
            departureTime: seg.DepartureTime,
            arrivalTime: seg.ArrivalTime,
            supplierCode: seg.SupplierCode || this.flightMeta().airlineName || "",
            rawMeals
          };
        });
      }
      let directMeals = [];
      if (rawList.length > 0) {
        directMeals = rawList.filter((s) => s && (s.Type === "MealOrBeverage" || s.Type === "Meal" || s["$"]?.Type === "MealOrBeverage" || s.ProviderDefinedType?.startsWith("ML")));
      }
      if (directMeals.length === 0 && paxObj?.OptionalServices?.MealOrBeverage) {
        directMeals = Array.isArray(paxObj.OptionalServices.MealOrBeverage) ? paxObj.OptionalServices.MealOrBeverage : [paxObj.OptionalServices.MealOrBeverage];
      }
      if (directMeals.length === 0 && raw?.MealOrBeverage) {
        directMeals = Array.isArray(raw.MealOrBeverage) ? raw.MealOrBeverage : [raw.MealOrBeverage];
      }
      return [{
        index: 0,
        originCode: this.flightMeta().origin || "Origin",
        destinationCode: this.flightMeta().destination || "Destination",
        flightNumber: this.flightMeta().flightNumber || "",
        supplierCode: this.flightMeta().airlineName || "",
        rawMeals: directMeals
      }];
    },
    ...ngDevMode ? [{ debugName: "segmentsList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeSegment = computed(
    () => {
      const list = this.segmentsList();
      const idx = this.activeSegmentIndex();
      return list[idx] || list[0] || { index: 0, originCode: "", destinationCode: "", rawMeals: [] };
    },
    ...ngDevMode ? [{ debugName: "activeSegment" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Normalized meal options for the currently active segment
   */
  normalizedMeals = computed(
    () => {
      const currentSeg = this.activeSegment();
      const list = currentSeg.rawMeals;
      if (!Array.isArray(list) || list.length === 0)
        return [];
      const seenDedup = /* @__PURE__ */ new Set();
      const parsed = [];
      list.forEach((item, idx) => {
        const key = item.Key || item["$"]?.Key || `uapi-meal-${idx}`;
        const pdt = (item.ProviderDefinedType || item["$"]?.ProviderDefinedType || "").trim().toUpperCase();
        const rawDesc = item.ServiceInfo?.["common_v52_0:Description"] || item.ServiceInfo?.Description || item.Description || "";
        const priceRaw = item.TotalPrice || item["$"]?.TotalPrice || item.BasePrice || "INR0";
        const parsedPrice = this.parsePrice(priceRaw);
        const isFree = parsedPrice.price === 0;
        let displayText = item.DisplayText || item["$"]?.DisplayText;
        if (!displayText || displayText === "In-flight Dining" || displayText === "MealOrBeverage") {
          const firstRaw = Array.isArray(rawDesc) ? rawDesc[0] || "" : typeof rawDesc === "string" ? rawDesc : "";
          if (pdt.includes("FR") || pdt === "FPML") {
            displayText = "Fresh Fruit Platter";
          } else if (pdt === "CPML") {
            displayText = "Complimentary Snack / Cold Plate";
          } else if (pdt === "VGML" || pdt === "AVML" || pdt === "VJML" || pdt === "VLML") {
            displayText = "Vegetarian Meal";
          } else if (pdt === "NVML") {
            displayText = "Non-Vegetarian Meal";
          } else if (pdt === "DBML") {
            displayText = "Diabetic Dietary Meal";
          } else if (pdt === "GFML") {
            displayText = "Gluten-Free Meal";
          } else if (pdt === "HNML") {
            displayText = "Hindu Non-Vegetarian Meal";
          } else if (firstRaw && firstRaw.length < 40) {
            displayText = firstRaw;
          } else {
            displayText = pdt ? `${pdt} Meal Combo` : "In-flight Dining";
          }
        }
        const descriptions = this.extractDescriptions(rawDesc, displayText);
        const description = descriptions[0] || "";
        const dedupKey = pdt ? `PDT:${pdt}` : `TXT:${displayText.toLowerCase().replace(/[^a-z0-9]/g, "")}:P:${parsedPrice.price}`;
        if (seenDedup.has(dedupKey)) {
          return;
        }
        seenDedup.add(dedupKey);
        const dietType = this.detectDietType(pdt, displayText, descriptions.join(" "), item);
        const isNonVeg = dietType === "NON_VEG";
        const isVeg = dietType === "VEG";
        const mediaList = item.ServiceInfo?.MediaItem || item["common_v52_0:ServiceInfo"]?.["common_v52_0:MediaItem"];
        let mediaUrl = "";
        if (Array.isArray(mediaList) && mediaList.length > 0) {
          mediaUrl = mediaList[0]?.url || mediaList[0]?.["$"]?.url || "";
        } else if (mediaList?.url || mediaList?.["$"]?.url) {
          mediaUrl = mediaList.url || mediaList["$"]?.url;
        }
        const sectorStr = currentSeg.originCode && currentSeg.destinationCode ? `${currentSeg.originCode} \u2192 ${currentSeg.destinationCode}` : "";
        parsed.push({
          Key: key,
          Type: item.Type || "MealOrBeverage",
          DisplayText: displayText,
          Description: description,
          Descriptions: descriptions,
          Price: parsedPrice.price,
          Currency: parsedPrice.currency,
          ProviderDefinedType: pdt,
          SupplierCode: item.SupplierCode || currentSeg.supplierCode || this.flightMeta().airlineName || "",
          isVeg,
          isNonVeg,
          isFruitOrSpecial: false,
          isBeverage: false,
          isFree,
          MediaUrl: mediaUrl,
          Quantity: item.Quantity || 1,
          segmentKey: currentSeg.key,
          segmentSector: sectorStr,
          traceId: item.traceId || item["$"]?.traceId || "",
          raw: item
        });
      });
      return parsed;
    },
    ...ngDevMode ? [{ debugName: "normalizedMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  detectDietType(code, displayText, desc, rawItem) {
    if (rawItem?.isNonVeg === true)
      return "NON_VEG";
    if (rawItem?.isVeg === true)
      return "VEG";
    const c = (code || "").toUpperCase().trim();
    const text = `${displayText || ""} ${desc || ""}`.toUpperCase();
    if (["NVML", "HNML", "OMML", "SFML"].includes(c)) {
      return "NON_VEG";
    }
    if (["VGML", "AVML", "VJML", "VLML", "FPML"].includes(c)) {
      return "VEG";
    }
    const nonVegRegex = /\b(NON-VEG|NON\s+VEG|NONVEG|CHICKEN|MUTTON|LAMB|FISH|SEAFOOD|PRAWN|PRAWNS|SALMON|TUNA|SHRIMP|BEEF|PORK|HAM|BACON|MEAT|EGGS?|OMELETTE?|BHURJI|TURKEY|DUCK|SAUSAGE)\b/;
    if (nonVegRegex.test(text)) {
      return "NON_VEG";
    }
    const vegRegex = /\b(VEG|VEGETARIAN|VEGAN)\b/;
    if (vegRegex.test(text)) {
      return "VEG";
    }
    return "UNKNOWN";
  }
  toggleMealDescription(mealKey, event) {
    event.stopPropagation();
    this.expandedDescriptionKeys.update((current) => __spreadProps(__spreadValues({}, current), {
      [mealKey]: !current[mealKey]
    }));
  }
  isDescriptionExpanded(mealKey) {
    return !!this.expandedDescriptionKeys()[mealKey];
  }
  isNonVegMeal(meal) {
    return meal.isNonVeg;
  }
  isVegMeal(meal) {
    return meal.isVeg;
  }
  /**
   * Filtered meals based on diet tab and search query
   */
  filteredMeals = computed(
    () => {
      let list = this.normalizedMeals();
      if (!Array.isArray(list) || list.length === 0)
        return [];
      const filter = this.activeFilter();
      const query = this.searchQuery().trim().toLowerCase();
      if (filter === "VEG") {
        list = list.filter((m) => m.isVeg);
      } else if (filter === "NON_VEG") {
        list = list.filter((m) => m.isNonVeg);
      }
      if (query) {
        list = list.filter((m) => {
          const desc = (m.Descriptions?.join(" ") || m.Description || "").toLowerCase();
          const display = (m.DisplayText || "").toLowerCase();
          const code = (m.ProviderDefinedType || "").toLowerCase();
          return desc.includes(query) || display.includes(query) || code.includes(query);
        });
      }
      return list;
    },
    ...ngDevMode ? [{ debugName: "filteredMeals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dietCounts = computed(
    () => {
      const all = this.normalizedMeals();
      let veg = 0;
      let nonVeg = 0;
      all.forEach((m) => {
        if (m.isNonVeg) {
          nonVeg++;
        } else if (m.isVeg) {
          veg++;
        }
      });
      return {
        all: all.length,
        veg,
        nonVeg
      };
    },
    ...ngDevMode ? [{ debugName: "dietCounts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Helper to generate unique key for passenger + segment assignment
   */
  getMealKey(paxIdx, segIdx) {
    return `${paxIdx}_${segIdx}`;
  }
  /**
   * Meal currently assigned to the active passenger for the active segment
   */
  currentActivePaxMeal = computed(
    () => {
      const map = this.assignedMeals();
      const paxIdx = this.activePassengerIndex();
      const segIdx = this.activeSegmentIndex();
      return map[this.getMealKey(paxIdx, segIdx)] || (segIdx === 0 ? map[String(paxIdx)] : null) || null;
    },
    ...ngDevMode ? [{ debugName: "currentActivePaxMeal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalMealPrice = computed(
    () => {
      const map = this.assignedMeals();
      return Object.values(map).reduce((sum, m) => sum + (m?.Price || 0), 0);
    },
    ...ngDevMode ? [{ debugName: "totalMealPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMealsCount = computed(
    () => {
      const map = this.assignedMeals();
      return Object.values(map).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedMealsCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  setActivePassenger(index) {
    if (index >= 0 && index < this.effectivePassengers().length) {
      this.activePassengerIndex.set(index);
    }
  }
  setActiveSegment(index) {
    if (index >= 0 && index < this.segmentsList().length) {
      this.activeSegmentIndex.set(index);
      this.activePassengerIndex.set(0);
    }
  }
  getSegmentSelectedCount(segIdx) {
    const paxCount = this.effectivePassengers().length || 1;
    let count = 0;
    for (let i = 0; i < paxCount; i++) {
      if (this.getAssignedMeal(i, segIdx))
        count++;
    }
    return count;
  }
  isSegmentComplete(segIdx) {
    const paxCount = this.effectivePassengers().length || 1;
    return paxCount > 0 && this.getSegmentSelectedCount(segIdx) >= paxCount;
  }
  setFilter(filter) {
    this.activeFilter.set(filter);
  }
  isMealSelectedForActivePax(meal) {
    const activeMeal = this.currentActivePaxMeal();
    if (!activeMeal)
      return false;
    if (activeMeal.Key === meal.Key)
      return true;
    if (activeMeal.ProviderDefinedType && meal.ProviderDefinedType && activeMeal.ProviderDefinedType === meal.ProviderDefinedType)
      return true;
    return false;
  }
  selectMeal(meal) {
    const paxIdx = this.activePassengerIndex();
    const segIdx = this.activeSegmentIndex();
    const key = this.getMealKey(paxIdx, segIdx);
    const isCurrentlySelected = this.isMealSelectedForActivePax(meal);
    const updated = __spreadValues({}, this.assignedMeals());
    if (segIdx === 0) {
      delete updated[String(paxIdx)];
    }
    let newMeal = null;
    if (isCurrentlySelected) {
      updated[key] = null;
      newMeal = null;
    } else {
      updated[key] = meal;
      newMeal = meal;
    }
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      meal: newMeal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    const paxName = this.getPassengerLabel(paxIdx);
    const mealLabel = meal.DisplayText || meal.ProviderDefinedType || "Meal";
    const routeLabel = this.getSegmentLabel(segIdx);
    if (newMeal) {
      const priceLabel = meal.isFree ? "FREE" : `${meal.Currency || "INR"} ${meal.Price}`;
      this.snackbar.show({
        tone: "success",
        icon: "\u{1F371}",
        message: `Meal selected for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? " \u2022 " + routeLabel : ""} \u2022 ${priceLabel}`,
        actionLabel: "Undo",
        onAction: () => this.clearMealForPassenger(paxIdx, segIdx)
      });
      const paxCount = this.effectivePassengers().length || 1;
      if (paxCount > 1) {
        for (let offset = 1; offset < paxCount; offset++) {
          const nextIdx = (paxIdx + offset) % paxCount;
          if (!updated[this.getMealKey(nextIdx, segIdx)] && !(segIdx === 0 && updated[String(nextIdx)])) {
            this.activePassengerIndex.set(nextIdx);
            break;
          }
        }
      }
    } else {
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Meal removed for ${paxName}`,
        annotation: `${mealLabel}${routeLabel ? " \u2022 " + routeLabel : ""}`
      });
    }
  }
  clearMealForPassenger(paxIdx, segIdx = this.activeSegmentIndex(), event) {
    if (event)
      event.stopPropagation();
    const key = this.getMealKey(paxIdx, segIdx);
    const previous = this.getAssignedMeal(paxIdx, segIdx);
    const updated = __spreadValues({}, this.assignedMeals());
    updated[key] = null;
    if (segIdx === 0) {
      delete updated[String(paxIdx)];
    }
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: paxIdx,
      meal: null,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    if (previous) {
      const routeLabel = this.getSegmentLabel(segIdx);
      this.snackbar.show({
        tone: "info",
        icon: "\u2715",
        message: `Meal removed for ${this.getPassengerLabel(paxIdx)}`,
        annotation: `${previous.DisplayText || previous.ProviderDefinedType || "Meal"}${routeLabel ? " \u2022 " + routeLabel : ""}`
      });
    }
  }
  findMatchingRawMealForPassenger(paxIdx, segIdx, targetMeal) {
    const raw = this.optionalServices();
    const rawList = this.extractOptionalServicesList(raw);
    const paxObj = rawList[paxIdx];
    const seg = paxObj?.Segment?.[segIdx];
    let segMeals = [];
    if (seg?.OptionalServices?.MealOrBeverage) {
      segMeals = Array.isArray(seg.OptionalServices.MealOrBeverage) ? seg.OptionalServices.MealOrBeverage : [seg.OptionalServices.MealOrBeverage];
    } else if (seg?.OptionalServices?.Meal) {
      segMeals = Array.isArray(seg.OptionalServices.Meal) ? seg.OptionalServices.Meal : [seg.OptionalServices.Meal];
    } else if (Array.isArray(seg?.OptionalServices)) {
      segMeals = seg.OptionalServices.filter((s) => s?.Type === "MealOrBeverage" || s?.Type === "Meal" || s?.ProviderDefinedType?.startsWith("ML"));
    }
    const targetPdt = (targetMeal.ProviderDefinedType || "").trim().toUpperCase();
    const targetTitle = (targetMeal.DisplayText || "").trim().toLowerCase();
    const matchedRaw = segMeals.find((m) => {
      const pdt = (m?.ProviderDefinedType || m?.["$"]?.ProviderDefinedType || "").trim().toUpperCase();
      const title = (m?.DisplayText || m?.["$"]?.DisplayText || "").trim().toLowerCase();
      if (targetPdt && pdt && targetPdt === pdt)
        return true;
      return !!targetTitle && !!title && targetTitle === title;
    });
    if (!matchedRaw)
      return targetMeal;
    return __spreadProps(__spreadValues({}, targetMeal), {
      Key: matchedRaw.Key || matchedRaw["$"]?.Key || targetMeal.Key,
      traceId: matchedRaw.traceId || matchedRaw["$"]?.traceId || targetMeal.traceId,
      raw: matchedRaw
    });
  }
  applyToAllPassengers(meal) {
    const paxList = this.effectivePassengers();
    const segIdx = this.activeSegmentIndex();
    const updated = __spreadValues({}, this.assignedMeals());
    paxList.forEach((p) => {
      const key = this.getMealKey(p.index, segIdx);
      updated[key] = this.findMatchingRawMealForPassenger(p.index, segIdx, meal);
      if (segIdx === 0) {
        delete updated[String(p.index)];
      }
    });
    this.assignedMeals.set(updated);
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal,
      allMeals: updated,
      totalMealPrice: this.totalMealPrice()
    });
    const routeLabel = this.getSegmentLabel(segIdx);
    this.snackbar.show({
      tone: "success",
      icon: "\u{1F371}",
      message: `Meal applied to all ${paxList.length} travellers`,
      annotation: `${meal.DisplayText || meal.ProviderDefinedType || "Meal"}${routeLabel ? " \u2022 " + routeLabel : ""}`
    });
  }
  clearAllMeals() {
    this.assignedMeals.set({});
    this.mealSelectionChanged.emit({
      passengerIndex: this.activePassengerIndex(),
      meal: null,
      allMeals: {},
      totalMealPrice: 0
    });
    this.snackbar.show({
      tone: "info",
      icon: "\u{1F9F9}",
      message: "Cleared all meal selections"
    });
  }
  getPassengerLabel(index) {
    return this.effectivePassengers()[index]?.name || `Passenger ${index + 1}`;
  }
  getSegmentLabel(segIdx) {
    const seg = this.segmentsList()[segIdx];
    return seg?.originCode && seg?.destinationCode ? `${seg.originCode}\u2192${seg.destinationCode}` : "";
  }
  /**
   * Helper for summary bar: gets assigned meal for passenger and segment
   */
  getAssignedMeal(paxIdx, segIdx = 0) {
    const map = this.assignedMeals();
    return map[this.getMealKey(paxIdx, segIdx)] || (segIdx === 0 ? map[String(paxIdx)] : null) || null;
  }
  static \u0275fac = function UapiMealSelectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UapiMealSelectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UapiMealSelectionComponent, selectors: [["app-uapi-meal-selection"]], inputs: { optionalServices: [1, "optionalServices"], passengers: [1, "passengers"], flightMeta: [1, "flightMeta"], isLoading: [1, "isLoading"], assignedMeals: [1, "assignedMeals"] }, outputs: { assignedMeals: "assignedMealsChange", mealSelectionChanged: "mealSelectionChanged" }, decls: 26, vars: 10, consts: [[1, "uapi-meal-container", "tbo-meal-container"], [1, "tbo-meal-main-layout"], [1, "meal-left-sidebar"], [1, "filters-search-toolbar"], [1, "filter-card-title"], [1, "diet-filter-tabs"], ["type", "button", 1, "filter-tab-btn", 3, "click"], [1, "count-badge"], ["type", "button", 1, "filter-tab-btn", "veg", 3, "active"], ["type", "button", 1, "filter-tab-btn", "non-veg", 3, "active"], [1, "passenger-selector-strip"], [1, "meal-main-content"], [1, "search-box"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["x1", "21", "y1", "21", "x2", "16.65", "y2", "16.65"], ["type", "text", "placeholder", "Search meals or code...", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search"], [1, "loading-state"], [1, "meals-grid", 3, "has-selection"], [1, "no-meals-placeholder"], [1, "meals-summary-bar"], ["type", "button", 1, "filter-tab-btn", "veg", 3, "click"], [1, "diet-tab-dot", "veg"], ["type", "button", 1, "filter-tab-btn", "non-veg", 3, "click"], [1, "diet-tab-dot", "non-veg"], [1, "strip-header"], [1, "strip-title"], [1, "active-pax-indicator"], ["role", "tablist", "aria-label", "Flight segments", 1, "pax-segment-tabs"], [1, "passenger-pills-row"], ["type", "button", "role", "tab", 1, "pax-seg-tab", 3, "active", "completed"], ["type", "button", "role", "tab", 1, "pax-seg-tab", 3, "click"], [1, "seg-route"], [1, "seg-count"], ["type", "button", 1, "pax-pill", 3, "active", "has-meal"], ["type", "button", 1, "pax-pill", 3, "click"], [1, "pax-pill-left"], [1, "pax-avatar-badge"], [1, "pax-meta"], [3, "title"], [1, "pax-sector-mini-badges"], ["title", "Remove meal for this passenger", 1, "btn-remove-pill-meal"], [1, "meal-assigned-tag", 3, "title"], [1, "no-meal-tag"], [1, "diet-mini-dot", 3, "veg", "non-veg", "special"], [1, "meal-name-truncate"], [1, "meal-price-inline"], [1, "diet-mini-dot"], [1, "mini-sec-badge", 3, "assigned", "active-seg"], [1, "mini-sec-badge"], [1, "leg-route"], [1, "leg-meal"], ["title", "Remove meal for this passenger", 1, "btn-remove-pill-meal", 3, "click"], ["type", "button", "aria-label", "Clear search", 1, "btn-clear-search", 3, "click"], [1, "spinner"], [1, "meals-grid"], [1, "meal-card", 3, "selected", "veg-border", "non-veg-border", "drawer-open"], [1, "meal-card", 3, "click"], [1, "meal-card-header"], [1, "diet-type-indicator"], [1, "meal-code-pill"], [1, "selection-checkbox"], [1, "meal-card-body"], [1, "meal-image-wrap"], ["aria-hidden", "true", 1, "meal-icon-box"], [1, "meal-info"], [1, "meal-title"], [1, "meal-desc"], [1, "meal-desc-drawer"], [1, "meal-card-footer"], [1, "price-section"], [1, "meal-price"], [1, "price-hint"], [1, "price-hint", "free"], ["type", "button", 1, "btn-select-meal"], [1, "diet-indicator-box", 3, "title"], [1, "circle-dot"], [1, "diet-label"], [1, "meal-photo", 3, "src", "alt"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"], ["d", "M7 2v20"], ["d", "M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"], ["type", "button", 1, "btn-meal-details-toggle", 3, "click"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "y1", "16", "x2", "12", "y2", "12"], ["x1", "12", "y1", "8", "x2", "12.01", "y2", "8"], [1, "meal-desc-drawer", 3, "click"], [1, "drawer-header"], [1, "drawer-title"], ["type", "button", "aria-label", "Close details", 1, "btn-close-drawer", 3, "click"], [1, "drawer-list"], [1, "placeholder-icon"], ["type", "button", 1, "btn-reset-filters", 3, "click"], [1, "summary-left"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "summary-svg-icon"], ["points", "20 6 9 17 4 12"], [1, "summary-details"], [1, "pax-meal-tags"], [1, "summary-right"], [1, "total-price-wrap"], [1, "label"], [1, "amount"], ["type", "button", 1, "btn-clear-all", 3, "click"], [1, "pax-tag"], [1, "tag-price"]], template: function UapiMealSelectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "aside", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275text(5, "Filter Meals");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5)(7, "button", 6);
      \u0275\u0275listener("click", function UapiMealSelectionComponent_Template_button_click_7_listener() {
        return ctx.setFilter("ALL");
      });
      \u0275\u0275elementStart(8, "span");
      \u0275\u0275text(9, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 7);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, UapiMealSelectionComponent_Conditional_12_Template, 6, 3, "button", 8);
      \u0275\u0275conditionalCreate(13, UapiMealSelectionComponent_Conditional_13_Template, 6, 3, "button", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, UapiMealSelectionComponent_Conditional_14_Template, 8, 4, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 11)(16, "div", 12);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(17, "svg", 13);
      \u0275\u0275element(18, "circle", 14)(19, "line", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(20, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function UapiMealSelectionComponent_Template_input_ngModelChange_20_listener($event) {
        return ctx.searchQuery.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(21, UapiMealSelectionComponent_Conditional_21_Template, 2, 0, "button", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(22, UapiMealSelectionComponent_Conditional_22_Template, 4, 0, "div", 18)(23, UapiMealSelectionComponent_Conditional_23_Template, 3, 2, "div", 19)(24, UapiMealSelectionComponent_Conditional_24_Template, 7, 1, "div", 20);
      \u0275\u0275conditionalCreate(25, UapiMealSelectionComponent_Conditional_25_Template, 19, 5, "div", 21);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275classProp("active", ctx.activeFilter() === "ALL");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.dietCounts().all);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dietCounts().veg > 0 ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dietCounts().nonVeg > 0 ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.effectivePassengers().length > 0 || ctx.segmentsList().length > 1 ? 14 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.searchQuery());
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery() ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 22 : ctx.filteredMeals().length > 0 ? 23 : 24);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.selectedMealsCount() > 0 ? 25 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, CurrencyFormatPipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-meal-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--%NS%shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active), app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.has-meal[_ngcontent-%COMP%]:not(.active) {\n  border-color: var(--%NS%border-light, #e2e8f0);\n  background: var(--%NS%bg-card, #ffffff);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: _ngcontent-%COMP%_pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%color-success);\n  color: #ffffff;\n}\napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], \napp-round-trip-details[_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%], app-round-trip-details   [_nghost-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill.active.has-meal[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%bg-card);\n}\n@keyframes _ngcontent-%COMP%_pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-pill-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #334155);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--%NS%text-muted, #64748b);\n  margin-top: 0.05rem;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  max-width: 100%;\n  width: 100%;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%]   .meal-name-truncate[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .meal-assigned-tag[_ngcontent-%COMP%]   .meal-price-inline[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]   .no-meal-tag[_ngcontent-%COMP%] {\n  color: var(--%NS%text-light, #94a3b8);\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .btn-remove-pill-meal[_ngcontent-%COMP%]:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.segment-selector-tabs[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-header[_ngcontent-%COMP%]   .sec-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 0.65rem;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  padding: 0.55rem 0.85rem;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  text-align: left;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .plane-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #1e293b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]   .seg-meal-badge[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  padding: 0.18rem 0.45rem;\n  border-radius: 4px;\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary-border);\n  background: #f1f5f9;\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.segment-selector-tabs[_ngcontent-%COMP%]   .segment-tabs-row[_ngcontent-%COMP%]   .btn-segment-tab.active[_ngcontent-%COMP%]   .seg-tab-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-active-sub);\n}\n.active-selection-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-left: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.6rem 0.9rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 0;\n  flex: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  padding: 5px;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n  min-width: 0;\n  width: 100%;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sector-inline-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.45rem;\n  border-radius: 5px;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .sub-hint[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  max-width: 100%;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-border));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 600;\n  margin-top: 0;\n  overflow: hidden;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .code-tag[_ngcontent-%COMP%], \n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .meal-pill-price[_ngcontent-%COMP%], \n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .code-tag[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  padding: 0.08rem 0.3rem;\n  border-radius: 4px;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .meal-pill-price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   .selected-meal-pill[_ngcontent-%COMP%]   .btn-remove-active-meal[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner[_ngcontent-%COMP%]   .btn-apply-all[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n}\n.filters-search-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.65rem;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.45rem;\n  flex-wrap: wrap;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.35rem 0.7rem;\n  border-radius: 7px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #475569);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.veg[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.non-veg[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.beverage[_ngcontent-%COMP%] {\n  background: #8b5cf6;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .diet-tab-dot.special[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-muted, #64748b);\n  padding: 0.08rem 0.38rem;\n  border-radius: 10px;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border-color: var(--%NS%color-primary);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn.active[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 220px;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.65rem;\n  font-size: 0.8rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.38rem 1.8rem 0.38rem 2rem;\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 7px;\n  font-size: 0.8rem;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.5rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.72rem;\n}\n.filters-search-toolbar[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.meals-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.meals-grid.has-selection[_ngcontent-%COMP%]   .meal-card[_ngcontent-%COMP%]:not(.selected) {\n  opacity: 0.62;\n  background: var(--%NS%bg-subtle, #f8fafc);\n}\n.meals-grid.has-selection[_ngcontent-%COMP%]   .meal-card[_ngcontent-%COMP%]:not(.selected):hover {\n  opacity: 0.95;\n}\n.meal-card[_ngcontent-%COMP%] {\n  position: relative;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.8rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.55rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.meal-card.drawer-open[_ngcontent-%COMP%] {\n  z-index: 25;\n}\n.meal-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent));\n}\n.meal-card.veg-border[_ngcontent-%COMP%]:hover {\n  border-color: #86efac;\n}\n.meal-card.non-veg-border[_ngcontent-%COMP%]:hover {\n  border-color: #fca5a5;\n}\n.meal-card.special-border[_ngcontent-%COMP%]:hover {\n  border-color: #fcd34d;\n}\n.meal-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  border-radius: 3px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.veg[_ngcontent-%COMP%] {\n  border: 1.5px solid #16a34a;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.veg[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #16a34a;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.non-veg[_ngcontent-%COMP%] {\n  border: 1.5px solid #dc2626;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.non-veg[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #dc2626;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.beverage[_ngcontent-%COMP%] {\n  border: 1.5px solid #8b5cf6;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.beverage[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #8b5cf6;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.special[_ngcontent-%COMP%] {\n  border: 1.5px solid #d97706;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-indicator-box.special[_ngcontent-%COMP%]   .circle-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  background: #d97706;\n  border-radius: 50%;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .diet-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: var(--%NS%text-main, #475569);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .diet-type-indicator[_ngcontent-%COMP%]   .meal-code-pill[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted, #64748b);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .selection-checkbox[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.68rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-header[_ngcontent-%COMP%]   .selection-checkbox.checked[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-image-wrap[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 7px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-image-wrap[_ngcontent-%COMP%]   .meal-photo[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-icon-box[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .meal-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #1e293b);\n  line-height: 1.3;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .meal-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.73rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  margin-top: 0.25rem;\n  padding: 0.18rem 0.5rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n  border: 1px solid var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, var(--%NS%color-primary-light));\n  color: var(--%NS%color-primary-dark);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  display: inline-block;\n  transition: transform 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .btn-meal-details-toggle[_ngcontent-%COMP%]   .toggle-chevron.open[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-body[_ngcontent-%COMP%]   .meal-info[_ngcontent-%COMP%]   .supplier-tag[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%color-primary);\n  font-weight: 600;\n  margin-top: 0.2rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 30;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1.5px solid var(--%NS%color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1rem;\n  box-shadow: var(--%NS%shadow-dropdown, 0 10px 30px rgba(0, 0, 0, 0.18));\n  cursor: default;\n  overflow-y: auto;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.35rem;\n  border-bottom: 1px solid var(--%NS%border-subtle, #f1f5f9);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-title[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .btn-close-drawer[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.8rem;\n  line-height: 1;\n  padding: 0.15rem 0.3rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .btn-close-drawer[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-desc-drawer[_ngcontent-%COMP%]   .drawer-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  line-height: 1.4;\n  color: var(--%NS%text-muted, #64748b);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--%NS%border-subtle, #f1f5f9);\n  padding-top: 0.5rem;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .meal-price[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .meal-price.free-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .price-hint[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: var(--%NS%text-light, #94a3b8);\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .price-section[_ngcontent-%COMP%]   .price-hint.free[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 600;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal[_ngcontent-%COMP%] {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal.added[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.meal-card[_ngcontent-%COMP%]   .meal-card-footer[_ngcontent-%COMP%]   .btn-select-meal[_ngcontent-%COMP%]:hover:not(.added) {\n  background: var(--%NS%color-primary-subtle, var(--%NS%color-primary-subtle));\n}\n.diet-dot[_ngcontent-%COMP%], \n.diet-mini-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.diet-dot.veg[_ngcontent-%COMP%], \n.diet-mini-dot.veg[_ngcontent-%COMP%] {\n  background: #16a34a;\n}\n.diet-dot.non-veg[_ngcontent-%COMP%], \n.diet-mini-dot.non-veg[_ngcontent-%COMP%] {\n  background: #dc2626;\n}\n.diet-dot.beverage[_ngcontent-%COMP%], \n.diet-mini-dot.beverage[_ngcontent-%COMP%] {\n  background: #8b5cf6;\n}\n.diet-dot.special[_ngcontent-%COMP%], \n.diet-mini-dot.special[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.no-meals-placeholder[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  max-width: 480px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  background: var(--%NS%color-primary-light);\n  border: 1px solid var(--%NS%color-primary-border);\n  color: var(--%NS%color-primary-active-sub);\n  padding: 0.45rem 1rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%]:hover, \n.loading-state[_ngcontent-%COMP%]   .btn-reset-filters[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n}\n.no-meals-placeholder[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%], \n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.meals-summary-bar[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-top: 3px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n  white-space: nowrap;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-left[_ngcontent-%COMP%]   .summary-details[_ngcontent-%COMP%]   .pax-meal-tags[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%]   .tag-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n  width: 100%;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .total-price-wrap[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%color-danger, #ef4444);\n  color: var(--%NS%color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meals-summary-bar[_ngcontent-%COMP%]   .summary-right[_ngcontent-%COMP%]   .btn-clear-all[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout.no-sidebar[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .tbo-meal-main-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .filter-card-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .filters-search-toolbar[_ngcontent-%COMP%]   .diet-filter-tabs[_ngcontent-%COMP%]   .filter-tab-btn[_ngcontent-%COMP%] {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%] {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--%NS%border-light, #e2e8f0);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .strip-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-title, #0f172a);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .strip-header[_ngcontent-%COMP%]   .active-pax-indicator[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-route[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--%NS%border-light, #e2e8f0);\n  color: var(--%NS%text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border-color: var(--%NS%color-primary-light);\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.active[_ngcontent-%COMP%]   .seg-count[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-segment-tabs[_ngcontent-%COMP%]   .pax-seg-tab.completed[_ngcontent-%COMP%]:not(.active)   .seg-count[_ngcontent-%COMP%] {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%] {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-avatar-badge.has-meal[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .passenger-pills-row[_ngcontent-%COMP%]   .pax-pill[_ngcontent-%COMP%]   .pax-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-active-sub);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.active-seg[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%] {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-left-sidebar[_ngcontent-%COMP%]   .passenger-selector-strip[_ngcontent-%COMP%]   .pax-sector-mini-badges[_ngcontent-%COMP%]   .mini-sec-badge.assigned[_ngcontent-%COMP%]   .leg-meal[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--%NS%bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--%NS%text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--%NS%text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .btn-clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-main, #475569);\n}\n.tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container[_ngcontent-%COMP%]   .meal-main-content[_ngcontent-%COMP%]   .meals-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=uapi-meal-selection.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UapiMealSelectionComponent, [{
    type: Component,
    args: [{ selector: "app-uapi-meal-selection", standalone: true, imports: [CommonModule, FormsModule, CurrencyFormatPipe], template: `<div class="uapi-meal-container tbo-meal-container">
  <div class="tbo-meal-main-layout">
    <!-- Left Sidebar: Filters + Segment Tabs + Passengers -->
    <aside class="meal-left-sidebar">
      <!-- Filter Meals Card -->
      <div class="filters-search-toolbar">
        <div class="filter-card-title">Filter Meals</div>
        <div class="diet-filter-tabs">
          <button
            type="button"
            class="filter-tab-btn"
            [class.active]="activeFilter() === 'ALL'"
            (click)="setFilter('ALL')"
          >
            <span>All</span>
            <span class="count-badge">{{ dietCounts().all }}</span>
          </button>

          @if (dietCounts().veg > 0) {
            <button
              type="button"
              class="filter-tab-btn veg"
              [class.active]="activeFilter() === 'VEG'"
              (click)="setFilter('VEG')"
            >
              <span class="diet-tab-dot veg"></span>
              <span>Veg</span>
              <span class="count-badge">{{ dietCounts().veg }}</span>
            </button>
          }

          @if (dietCounts().nonVeg > 0) {
            <button
              type="button"
              class="filter-tab-btn non-veg"
              [class.active]="activeFilter() === 'NON_VEG'"
              (click)="setFilter('NON_VEG')"
            >
              <span class="diet-tab-dot non-veg"></span>
              <span>Non-Veg</span>
              <span class="count-badge">{{ dietCounts().nonVeg }}</span>
            </button>
          }
        </div>
      </div>

      @if (effectivePassengers().length > 0 || segmentsList().length > 1) {
        <div class="passenger-selector-strip">
          <div class="strip-header">
            <span class="strip-title">Travellers</span>
            <span class="active-pax-indicator">
              {{ activePassengerIndex() + 1 }}/{{ effectivePassengers().length || 1 }}
            </span>
          </div>

          @if (segmentsList().length > 1) {
            <div class="pax-segment-tabs" role="tablist" aria-label="Flight segments">
              @for (seg of segmentsList(); track seg.index; let sIdx = $index) {
                <button
                  type="button"
                  role="tab"
                  class="pax-seg-tab"
                  [attr.aria-selected]="activeSegmentIndex() === sIdx"
                  [class.active]="activeSegmentIndex() === sIdx"
                  [class.completed]="isSegmentComplete(sIdx)"
                  (click)="setActiveSegment(sIdx)"
                >
                  <span class="seg-route">{{ seg.originCode }}\u2192{{ seg.destinationCode }}</span>
                  <span class="seg-count">
                    @if (isSegmentComplete(sIdx)) {
                      \u2713
                    } @else {
                      {{ getSegmentSelectedCount(sIdx) }}/{{ effectivePassengers().length || 1 }}
                    }
                  </span>
                </button>
              }
            </div>
          }

          @if (effectivePassengers().length > 0) {
            <div class="passenger-pills-row">
              @for (pax of effectivePassengers(); track pax.index; let idx = $index) {
                @let paxMeal = getAssignedMeal(idx, activeSegmentIndex());
                <button
                  type="button"
                  class="pax-pill"
                  [class.active]="activePassengerIndex() === idx"
                  [class.has-meal]="paxMeal"
                  (click)="setActivePassenger(idx)"
                >
                  <div class="pax-pill-left">
                    <span class="pax-avatar-badge" [class.has-meal]="paxMeal">
                      {{ paxMeal ? '\u2713' : idx + 1 }}
                    </span>
                    <div class="pax-meta">
                      <strong [title]="pax.name || 'Passenger ' + (idx + 1)">{{ pax.name || 'Passenger ' + (idx + 1) }}</strong>
                      @if (segmentsList().length <= 1) {
                        <small>
                          @if (paxMeal; as m) {
                            <span class="meal-assigned-tag" [title]="m.DisplayText">
                              @if (m.isVeg || m.isNonVeg || m.isFruitOrSpecial) {
                                <span class="diet-mini-dot" [class.veg]="m.isVeg" [class.non-veg]="m.isNonVeg" [class.special]="m.isFruitOrSpecial"></span>
                              }
                              <span class="meal-name-truncate">{{ m.DisplayText }}</span>
                              <span class="meal-price-inline">({{ m.isFree ? 'FREE' : (m.Price | currencyFormat: m.Currency) }})</span>
                            </span>
                          } @else {
                            <span class="no-meal-tag">Select meal</span>
                          }
                        </small>
                      } @else {
                        <div class="pax-sector-mini-badges">
                          @for (s of segmentsList(); track s.index; let sIdx = $index) {
                            @let legMeal = getAssignedMeal(idx, sIdx);
                            <span
                              class="mini-sec-badge"
                              [class.assigned]="legMeal"
                              [class.active-seg]="activeSegmentIndex() === sIdx">
                              <span class="leg-route">{{ s.originCode }}\u2192{{ s.destinationCode }}</span>
                              <span class="leg-meal">{{ legMeal ? (legMeal.ProviderDefinedType || legMeal.DisplayText) : '\u2014' }}</span>
                            </span>
                          }
                        </div>
                      }
                    </div>
                  </div>

                  @if (paxMeal) {
                    <span
                      class="btn-remove-pill-meal"
                      (click)="clearMealForPassenger(idx, activeSegmentIndex(), $event)"
                      title="Remove meal for this passenger"
                    >\u2715</span>
                  }
                </button>
              }
            </div>
          }
        </div>
      }
    </aside>

    <!-- Right Main Content: Search + Meal Cards + Summary -->
    <div class="meal-main-content">
      <div class="search-box">
        <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          [ngModel]="searchQuery()"
          (ngModelChange)="searchQuery.set($event)"
          placeholder="Search meals or code..."
          class="search-input"
        />
        @if (searchQuery()) {
          <button type="button" class="btn-clear-search" (click)="searchQuery.set('')" aria-label="Clear search">\u2715</button>
        }
      </div>

      <!-- Loading State & Meals Grid -->
      @if (isLoading()) {
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Fetching airline in-flight menu from Travelport UAPI...</p>
        </div>
      } @else if (filteredMeals().length > 0) {
        <div class="meals-grid" [class.has-selection]="!!currentActivePaxMeal()">
          @for (meal of filteredMeals(); track meal.Key) {
            <div
              class="meal-card"
              [class.selected]="isMealSelectedForActivePax(meal)"
              [class.veg-border]="meal.isVeg"
              [class.non-veg-border]="meal.isNonVeg"
              [class.drawer-open]="isDescriptionExpanded(meal.Key)"
              (click)="selectMeal(meal)"
            >
              <div class="meal-card-header">
                <div class="diet-type-indicator">
                  @if (meal.isVeg || meal.isNonVeg) {
                    <span
                      class="diet-indicator-box"
                      [class.veg]="meal.isVeg"
                      [class.non-veg]="meal.isNonVeg"
                      [title]="meal.isVeg ? 'Vegetarian' : 'Non-Vegetarian'"
                    >
                      <span class="circle-dot"></span>
                    </span>
                    <span class="diet-label">
                      {{ meal.isVeg ? 'Veg' : 'Non-Veg' }}
                    </span>
                  }
                  @if (meal.ProviderDefinedType) {
                    <span class="meal-code-pill">{{ meal.SupplierCode }} &bull; {{ meal.ProviderDefinedType }}</span>
                  } @else if (!meal.isVeg && !meal.isNonVeg) {
                    <span class="meal-code-pill">{{ meal.SupplierCode || 'In-flight Meal' }}</span>
                  }
                </div>

                <div class="selection-checkbox" [class.checked]="isMealSelectedForActivePax(meal)">
                  @if (isMealSelectedForActivePax(meal)) {
                    <span>\u2713</span>
                  }
                </div>
              </div>

              <div class="meal-card-body">
                @if (meal.MediaUrl) {
                  <div class="meal-image-wrap">
                    <img [src]="meal.MediaUrl" [alt]="meal.DisplayText" class="meal-photo" />
                  </div>
                } @else {
                  <div class="meal-icon-box" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
                      <path d="M7 2v20"></path>
                      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
                    </svg>
                  </div>
                }

                <div class="meal-info">
                  <h4 class="meal-title">{{ meal.DisplayText }}</h4>
                  @if (meal.Descriptions && meal.Descriptions.length > 0) {
                    <p class="meal-desc">{{ meal.Descriptions[0] }}</p>
                    <button
                      type="button"
                      class="btn-meal-details-toggle"
                      (click)="toggleMealDescription(meal.Key, $event)"
                      [attr.aria-expanded]="isDescriptionExpanded(meal.Key)"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                      </svg>
                      <span>{{ isDescriptionExpanded(meal.Key) ? 'Hide notes' : 'Fare & meal notes' }} ({{ meal.Descriptions.length }})</span>
                    </button>
                  } @else if (meal.Description) {
                    <p class="meal-desc">{{ meal.Description }}</p>
                  }
                </div>
              </div>

              @if (meal.Descriptions && meal.Descriptions.length > 0 && isDescriptionExpanded(meal.Key)) {
                <div class="meal-desc-drawer" (click)="$event.stopPropagation()">
                  <div class="drawer-header">
                    <span class="drawer-title">Meal &amp; Fare Notes</span>
                    <button
                      type="button"
                      class="btn-close-drawer"
                      (click)="toggleMealDescription(meal.Key, $event)"
                      aria-label="Close details"
                    >
                      \u2715
                    </button>
                  </div>
                  <ul class="drawer-list">
                    @for (note of meal.Descriptions; track $index) {
                      <li>{{ note }}</li>
                    }
                  </ul>
                </div>
              }

              <div class="meal-card-footer">
                <div class="price-section">
                  <span class="meal-price" [class.free-price]="meal.isFree">
                    {{ meal.isFree ? 'FREE' : (meal.Price | currencyFormat: meal.Currency) }}
                  </span>
                  @if (!meal.isFree) {
                    <span class="price-hint">per meal</span>
                  } @else {
                    <span class="price-hint free">Included In Brand</span>
                  }
                </div>

                <button
                  type="button"
                  class="btn-select-meal"
                  [class.added]="isMealSelectedForActivePax(meal)"
                >
                  {{ isMealSelectedForActivePax(meal) ? '\u2713 Added' : '+ Add' }}
                </button>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="no-meals-placeholder">
          <span class="placeholder-icon">\u{1F37D}\uFE0F</span>
          <h4>No Meals Available for This Sector</h4>
          @if (searchQuery()) {
            <p>No meals match your search for "{{ searchQuery() }}". Try clearing the filter.</p>
            <button type="button" class="btn-reset-filters" (click)="searchQuery.set(''); setFilter('ALL')">
              Reset Filters
            </button>
          } @else {
            <p>Pre-bookable meals and dining options are currently not returned by UAPI for this airline/sector.</p>
          }
        </div>
      }

      <!-- Multi-Passenger Summary Strip -->
      @if (selectedMealsCount() > 0) {
        <div class="meals-summary-bar">
          <div class="summary-left">
            <svg class="summary-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <div class="summary-details">
              <strong>Selected Meals ({{ selectedMealsCount() }} item{{ selectedMealsCount() > 1 ? 's' : '' }}):</strong>
              <div class="pax-meal-tags">
                @for (pax of effectivePassengers(); track pax.index; let idx = $index) {
                  @for (seg of segmentsList(); track seg.index; let sIdx = $index) {
                    @if (getAssignedMeal(idx, sIdx); as m) {
                      <span class="pax-tag">
                        @if (m.isVeg || m.isNonVeg || m.isFruitOrSpecial) {
                          <span class="diet-mini-dot" [class.veg]="m.isVeg" [class.non-veg]="m.isNonVeg" [class.special]="m.isFruitOrSpecial"></span>
                        }
                        {{ pax.name }}{{ segmentsList().length > 1 ? ' (' + seg.originCode + '\u2192' + seg.destinationCode + ')' : '' }}: {{ m.DisplayText }}
                        <span class="tag-price">({{ m.isFree ? 'FREE' : (m.Price | currencyFormat: m.Currency) }})</span>
                      </span>
                    }
                  }
                }
              </div>
            </div>
          </div>

          <div class="summary-right">
            <div class="total-price-wrap">
              <span class="label">Total In-flight Dining</span>
              <span class="amount">{{ totalMealPrice() === 0 ? 'FREE' : (totalMealPrice() | currencyFormat) }}</span>
            </div>
            <button type="button" class="btn-clear-all" (click)="clearAllMeals()">Clear All</button>
          </div>
        </div>
      }
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/flights/components/uapi-meal-selection/uapi-meal-selection.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.uapi-meal-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.65rem 0.9rem;\n  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05));\n  min-width: 0;\n  max-width: 100%;\n}\n.passenger-selector-strip .strip-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.passenger-selector-strip .strip-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n}\n.passenger-selector-strip .strip-header .header-left .strip-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.passenger-selector-strip .strip-header .header-left .strip-title {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n}\n.passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.18rem 0.55rem;\n  border-radius: 10px;\n}\n.passenger-selector-strip .passenger-pills-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));\n  gap: 0.55rem;\n  width: 100%;\n  min-width: 0;\n}\n.passenger-selector-strip .pax-pill {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.55rem;\n  padding: 0.45rem 0.75rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n}\n.passenger-selector-strip .pax-pill:hover {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active {\n  border: 1.5px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.passenger-selector-strip .pax-pill.has-meal {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.passenger-selector-strip .pax-pill.active.has-meal {\n  border: 1.5px solid var(--color-primary);\n  background: var(--color-primary-light, var(--color-primary-light));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.has-meal:not(.active) {\n  border-color: var(--border-light, #e2e8f0);\n  background: var(--bg-card, #ffffff);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n  color: var(--color-primary-dark);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  animation: pax-active-pop 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-name-truncate,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .meal-price-inline,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .no-meal-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-meta strong,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-meta small,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-assigned-tag,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-name-truncate,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .meal-price-inline,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .no-meal-tag {\n  color: var(--color-primary-dark);\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-avatar-badge {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .pax-avatar-badge.has-meal,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .pax-avatar-badge.has-meal {\n  background: var(--color-success);\n  color: #ffffff;\n}\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active .btn-remove-pill-meal,\n:host-context(app-round-trip-details) .passenger-selector-strip .pax-pill.active.has-meal .btn-remove-pill-meal {\n  color: var(--color-primary-dark);\n  background: var(--bg-card);\n}\n@keyframes pax-active-pop {\n  0% {\n    transform: scale(0.98);\n  }\n  60% {\n    transform: scale(1.015);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.passenger-selector-strip .pax-pill .pax-pill-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-avatar-badge {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--border-light, #e2e8f0);\n  color: var(--text-main, #334155);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.passenger-selector-strip .pax-pill .pax-avatar-badge.has-meal {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.passenger-selector-strip .pax-pill .pax-meta {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta strong {\n  font-size: 0.82rem;\n  color: var(--text-title, #1e293b);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.passenger-selector-strip .pax-pill .pax-meta small {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--text-muted, #64748b);\n  margin-top: 0.05rem;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  max-width: 100%;\n  width: 100%;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag .meal-name-truncate {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  flex: 1;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .meal-assigned-tag .meal-price-inline {\n  flex-shrink: 0;\n}\n.passenger-selector-strip .pax-pill .pax-meta small .no-meal-tag {\n  color: var(--text-light, #94a3b8);\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-meal {\n  width: 18px;\n  height: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.65rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.passenger-selector-strip .pax-pill .btn-remove-pill-meal:hover {\n  background: #fca5a5;\n  color: #b91c1c;\n}\n.segment-selector-tabs {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.segment-selector-tabs .segment-tabs-header .sec-label {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.segment-selector-tabs .segment-tabs-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 0.65rem;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  padding: 0.55rem 0.85rem;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  text-align: left;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .plane-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text strong {\n  font-size: 0.85rem;\n  color: #1e293b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-tab-text small {\n  font-size: 0.72rem;\n  color: #64748b;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab .seg-meal-badge {\n  font-size: 0.72rem;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  padding: 0.18rem 0.45rem;\n  border-radius: 4px;\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab:hover {\n  border-color: var(--color-primary-border);\n  background: #f1f5f9;\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab.active {\n  border-color: var(--color-primary);\n  background: var(--color-primary-light);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.segment-selector-tabs .segment-tabs-row .btn-segment-tab.active .seg-tab-text strong {\n  color: var(--color-primary-active-sub);\n}\n.active-selection-banner {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-left: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.6rem 0.9rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.active-selection-banner .banner-left {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 0;\n  flex: 1;\n}\n.active-selection-banner .banner-left .banner-svg-icon {\n  color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  padding: 5px;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n  min-width: 0;\n  width: 100%;\n}\n.active-selection-banner .banner-left .banner-text strong {\n  color: var(--text-title, #0f172a);\n}\n.active-selection-banner .banner-left .banner-text .sector-inline-tag {\n  display: inline-block;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.45rem;\n  border-radius: 5px;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.active-selection-banner .banner-left .banner-text .sub-hint {\n  font-size: 0.76rem;\n  color: var(--text-muted, #64748b);\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  max-width: 100%;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-border));\n  color: var(--color-primary-dark);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 600;\n  margin-top: 0;\n  overflow: hidden;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill strong {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .code-tag,\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .meal-pill-price,\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal {\n  flex-shrink: 0;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .code-tag {\n  font-size: 0.68rem;\n  font-weight: 700;\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  padding: 0.08rem 0.3rem;\n  border-radius: 4px;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .meal-pill-price {\n  font-weight: 700;\n  color: var(--color-primary-dark);\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal {\n  background: transparent;\n  border: none;\n  color: var(--color-danger, #ef4444);\n  cursor: pointer;\n  font-weight: bold;\n  font-size: 0.75rem;\n  padding: 0 0.15rem;\n  line-height: 1;\n}\n.active-selection-banner .banner-left .banner-text .selected-meal-pill .btn-remove-active-meal:hover {\n  opacity: 0.8;\n}\n.active-selection-banner .btn-apply-all {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary);\n  color: var(--color-primary-dark);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  transition: all 0.2s ease;\n}\n.active-selection-banner .btn-apply-all:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n}\n.filters-search-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.65rem;\n}\n.filters-search-toolbar .diet-filter-tabs {\n  display: flex;\n  gap: 0.45rem;\n  flex-wrap: wrap;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.35rem 0.7rem;\n  border-radius: 7px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #475569);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.veg {\n  background: #10b981;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.non-veg {\n  background: #ef4444;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.beverage {\n  background: #8b5cf6;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .diet-tab-dot.special {\n  background: #f59e0b;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn .count-badge {\n  font-size: 0.7rem;\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-muted, #64748b);\n  padding: 0.08rem 0.38rem;\n  border-radius: 10px;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn:hover {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border-color: var(--color-primary);\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn.active {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: #ffffff;\n}\n.filters-search-toolbar .diet-filter-tabs .filter-tab-btn.active .count-badge {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.filters-search-toolbar .search-box {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 220px;\n}\n.filters-search-toolbar .search-box .search-icon {\n  position: absolute;\n  left: 0.65rem;\n  font-size: 0.8rem;\n  color: var(--text-light, #94a3b8);\n}\n.filters-search-toolbar .search-box .search-input {\n  width: 100%;\n  padding: 0.38rem 1.8rem 0.38rem 2rem;\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 7px;\n  font-size: 0.8rem;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-search-toolbar .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.filters-search-toolbar .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.5rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.72rem;\n}\n.filters-search-toolbar .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.meals-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  gap: 0.75rem;\n}\n.meals-grid.has-selection .meal-card:not(.selected) {\n  opacity: 0.62;\n  background: var(--bg-subtle, #f8fafc);\n}\n.meals-grid.has-selection .meal-card:not(.selected):hover {\n  opacity: 0.95;\n}\n.meal-card {\n  position: relative;\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--border-light, #e2e8f0);\n  border-radius: 10px;\n  padding: 0.8rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 0.55rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.meal-card.drawer-open {\n  z-index: 25;\n}\n.meal-card:hover {\n  border-color: var(--color-primary);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 20%, transparent));\n}\n.meal-card.veg-border:hover {\n  border-color: #86efac;\n}\n.meal-card.non-veg-border:hover {\n  border-color: #fca5a5;\n}\n.meal-card.special-border:hover {\n  border-color: #fcd34d;\n}\n.meal-card.selected {\n  border-color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.meal-card .meal-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.meal-card .meal-card-header .diet-type-indicator {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box {\n  width: 15px;\n  height: 15px;\n  border-radius: 3px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.veg {\n  border: 1.5px solid #16a34a;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.veg .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #16a34a;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.non-veg {\n  border: 1.5px solid #dc2626;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.non-veg .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #dc2626;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.beverage {\n  border: 1.5px solid #8b5cf6;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.beverage .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #8b5cf6;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.special {\n  border: 1.5px solid #d97706;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-indicator-box.special .circle-dot {\n  width: 7px;\n  height: 7px;\n  background: #d97706;\n  border-radius: 50%;\n}\n.meal-card .meal-card-header .diet-type-indicator .diet-label {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: var(--text-main, #475569);\n}\n.meal-card .meal-card-header .diet-type-indicator .meal-code-pill {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--text-muted, #64748b);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n}\n.meal-card .meal-card-header .selection-checkbox {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.68rem;\n  font-weight: bold;\n  color: #ffffff;\n  transition: all 0.2s ease;\n}\n.meal-card .meal-card-header .selection-checkbox.checked {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n}\n.meal-card .meal-card-body {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n}\n.meal-card .meal-card-body .meal-image-wrap {\n  width: 44px;\n  height: 44px;\n  border-radius: 7px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--bg-subtle, #f1f5f9);\n  border: 1px solid var(--border-light, #e2e8f0);\n}\n.meal-card .meal-card-body .meal-image-wrap .meal-photo {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.meal-card .meal-card-body .meal-icon-box {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.meal-card .meal-card-body .meal-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.meal-card .meal-card-body .meal-info .meal-title {\n  margin: 0;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--text-title, #1e293b);\n  line-height: 1.3;\n}\n.meal-card .meal-card-body .meal-info .meal-desc {\n  margin: 0;\n  font-size: 0.73rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  margin-top: 0.25rem;\n  padding: 0.18rem 0.5rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--color-primary);\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n  border: 1px solid var(--color-primary-light, var(--color-primary-light));\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle:hover {\n  background: var(--color-primary-light, var(--color-primary-light));\n  color: var(--color-primary-dark);\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle .toggle-chevron {\n  display: inline-block;\n  transition: transform 0.2s ease;\n}\n.meal-card .meal-card-body .meal-info .btn-meal-details-toggle .toggle-chevron.open {\n  transform: rotate(180deg);\n}\n.meal-card .meal-card-body .meal-info .supplier-tag {\n  font-size: 0.7rem;\n  color: var(--color-primary);\n  font-weight: 600;\n  margin-top: 0.2rem;\n}\n.meal-card .meal-desc-drawer {\n  position: absolute;\n  inset: 0;\n  z-index: 30;\n  background: var(--bg-card, #ffffff);\n  border: 1.5px solid var(--color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1rem;\n  box-shadow: var(--shadow-dropdown, 0 10px 30px rgba(0, 0, 0, 0.18));\n  cursor: default;\n  overflow-y: auto;\n}\n.meal-card .meal-desc-drawer .drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.35rem;\n  border-bottom: 1px solid var(--border-subtle, #f1f5f9);\n}\n.meal-card .meal-desc-drawer .drawer-title {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-desc-drawer .btn-close-drawer {\n  background: transparent;\n  border: none;\n  color: var(--text-muted, #64748b);\n  font-size: 0.8rem;\n  line-height: 1;\n  padding: 0.15rem 0.3rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.meal-card .meal-desc-drawer .btn-close-drawer:hover {\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-desc-drawer .drawer-list {\n  margin: 0;\n  padding-left: 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.meal-card .meal-desc-drawer .drawer-list li {\n  font-size: 0.74rem;\n  line-height: 1.4;\n  color: var(--text-muted, #64748b);\n}\n.meal-card .meal-card-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 1px solid var(--border-subtle, #f1f5f9);\n  padding-top: 0.5rem;\n}\n.meal-card .meal-card-footer .price-section {\n  display: flex;\n  flex-direction: column;\n}\n.meal-card .meal-card-footer .price-section .meal-price {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.meal-card .meal-card-footer .price-section .meal-price.free-price {\n  color: var(--color-primary-dark);\n}\n.meal-card .meal-card-footer .price-section .price-hint {\n  font-size: 0.68rem;\n  color: var(--text-light, #94a3b8);\n}\n.meal-card .meal-card-footer .price-section .price-hint.free {\n  color: var(--color-primary-dark);\n  font-weight: 600;\n}\n.meal-card .meal-card-footer .btn-select-meal {\n  padding: 0.32rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  border: 1px solid var(--color-primary);\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meal-card .meal-card-footer .btn-select-meal.added {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.meal-card .meal-card-footer .btn-select-meal:hover:not(.added) {\n  background: var(--color-primary-subtle, var(--color-primary-subtle));\n}\n.diet-dot,\n.diet-mini-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.diet-dot.veg,\n.diet-mini-dot.veg {\n  background: #16a34a;\n}\n.diet-dot.non-veg,\n.diet-mini-dot.non-veg {\n  background: #dc2626;\n}\n.diet-dot.beverage,\n.diet-mini-dot.beverage {\n  background: #8b5cf6;\n}\n.diet-dot.special,\n.diet-mini-dot.special {\n  background: #d97706;\n}\n.no-meals-placeholder,\n.loading-state {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border: 1px dashed #cbd5e1;\n}\n.no-meals-placeholder .placeholder-icon,\n.loading-state .placeholder-icon {\n  font-size: 2.5rem;\n  display: inline-block;\n  margin-bottom: 0.75rem;\n}\n.no-meals-placeholder h4,\n.loading-state h4 {\n  margin: 0 0 0.5rem;\n  font-size: 1.1rem;\n  color: #334155;\n}\n.no-meals-placeholder p,\n.loading-state p {\n  margin: 0 auto;\n  max-width: 480px;\n  font-size: 0.86rem;\n  color: #64748b;\n  line-height: 1.5;\n}\n.no-meals-placeholder .btn-reset-filters,\n.loading-state .btn-reset-filters {\n  margin-top: 1rem;\n  background: var(--color-primary-light);\n  border: 1px solid var(--color-primary-border);\n  color: var(--color-primary-active-sub);\n  padding: 0.45rem 1rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.no-meals-placeholder .btn-reset-filters:hover,\n.loading-state .btn-reset-filters:hover {\n  background: var(--color-primary-light);\n}\n.no-meals-placeholder .spinner,\n.loading-state .spinner {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.meals-summary-bar {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-top: 3px solid var(--color-primary);\n  border-radius: 10px;\n  padding: 0.75rem 0.95rem;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.6rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);\n}\n.meals-summary-bar .summary-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  min-width: 0;\n  width: 100%;\n}\n.meals-summary-bar .summary-left .summary-svg-icon {\n  color: var(--color-primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.meals-summary-bar .summary-left .summary-details {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.45rem;\n  min-width: 0;\n  flex: 1;\n}\n.meals-summary-bar .summary-left .summary-details strong {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n  white-space: nowrap;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n  gap: 0.4rem;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags .pax-tag {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  color: var(--text-main, #1e293b);\n  font-size: 0.73rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.28rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.meals-summary-bar .summary-left .summary-details .pax-meal-tags .pax-tag .tag-price {\n  color: var(--color-primary-dark);\n  font-weight: 700;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.meals-summary-bar .summary-right {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-top: 0.55rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n  width: 100%;\n}\n.meals-summary-bar .summary-right .total-price-wrap {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n  line-height: 1.2;\n}\n.meals-summary-bar .summary-right .total-price-wrap .label {\n  font-size: 0.65rem;\n  color: var(--text-muted, #64748b);\n  text-transform: uppercase;\n  font-weight: 700;\n}\n.meals-summary-bar .summary-right .total-price-wrap .amount {\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n}\n.meals-summary-bar .summary-right .btn-clear-all {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--color-danger, #ef4444);\n  color: var(--color-danger, #ef4444);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.meals-summary-bar .summary-right .btn-clear-all:hover {\n  background: #fef2f2;\n}\n.tbo-meal-container .tbo-meal-main-layout {\n  display: grid;\n  grid-template-columns: 245px 1fr;\n  gap: 0.9rem;\n  align-items: start;\n  width: 100%;\n  min-width: 0;\n}\n.tbo-meal-container .tbo-meal-main-layout.no-sidebar {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .tbo-meal-main-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.tbo-meal-container .meal-left-sidebar {\n  position: sticky;\n  top: 135px;\n  max-height: calc(100vh - 148px);\n  overflow-y: auto;\n  scrollbar-width: thin;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-left-sidebar {\n    position: static;\n    max-height: none;\n    overflow-y: visible;\n  }\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.45rem;\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .filter-card-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n  padding-bottom: 0.28rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.tbo-meal-container .meal-left-sidebar .filters-search-toolbar .diet-filter-tabs .filter-tab-btn {\n  padding: 0.24rem 0.5rem;\n  font-size: 0.68rem;\n  border-radius: 6px;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip {\n  padding: 0.6rem 0.65rem;\n  border-radius: 10px;\n  margin-bottom: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header {\n  flex-wrap: nowrap;\n  gap: 0.3rem;\n  margin-bottom: 0.45rem;\n  padding-bottom: 0.3rem;\n  border-bottom: 1px solid var(--border-light, #e2e8f0);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .strip-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-title, #0f172a);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .strip-header .active-pax-indicator {\n  font-size: 0.66rem;\n  padding: 0.1rem 0.4rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));\n  gap: 3px;\n  padding: 3px;\n  background: var(--bg-subtle, #f1f5f9);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  margin-bottom: 0.5rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.28rem 0.4rem;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--text-muted, #64748b);\n  font-size: 0.66rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-route {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab .seg-count {\n  font-size: 0.6rem;\n  font-weight: 700;\n  padding: 0.05rem 0.28rem;\n  border-radius: 999px;\n  background: var(--border-light, #e2e8f0);\n  color: var(--text-sub, #475569);\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active {\n  background: var(--bg-card, #ffffff);\n  border-color: var(--color-primary-light);\n  color: var(--text-title, #0f172a);\n  font-weight: 700;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.active .seg-count {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) {\n  color: #047857;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-segment-tabs .pax-seg-tab.completed:not(.active) .seg-count {\n  background: #bbf7d0;\n  color: #166534;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.38rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill {\n  padding: 0.4rem 0.5rem;\n  gap: 0.35rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge {\n  width: 22px;\n  height: 22px;\n  font-size: 0.68rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-avatar-badge.has-meal {\n  background: #dcfce7;\n  color: #15803d;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .passenger-pills-row .pax-pill .pax-meta strong {\n  font-size: 0.76rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.25rem;\n  margin-top: 0.28rem;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.2rem;\n  font-size: 0.62rem;\n  font-weight: 600;\n  padding: 0.14rem 0.32rem;\n  border-radius: 5px;\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-muted, #64748b);\n  border: 1px dashed #cbd5e1;\n  min-width: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-route {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge .leg-meal {\n  font-weight: 800;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg {\n  border-style: solid;\n  border-color: var(--color-primary);\n  background: var(--color-primary-light);\n  color: var(--color-primary-active-sub);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.active-seg .leg-meal {\n  color: var(--color-primary);\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned {\n  border-style: solid;\n  background: #ecfdf5;\n  color: #065f46;\n  border-color: #6ee7b7;\n}\n.tbo-meal-container .meal-left-sidebar .passenger-selector-strip .pax-sector-mini-badges .mini-sec-badge.assigned .leg-meal {\n  color: #059669;\n}\n.tbo-meal-container .meal-main-content {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n.tbo-meal-container .meal-main-content .search-box {\n  position: sticky;\n  top: 135px;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: var(--bg-card, #ffffff);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n}\n@media (max-width: 768px) {\n  .tbo-meal-container .meal-main-content .search-box {\n    position: static;\n    box-shadow: none;\n  }\n}\n.tbo-meal-container .meal-main-content .search-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: var(--text-light, #94a3b8);\n  pointer-events: none;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input {\n  width: 100%;\n  padding: 0.5rem 2rem 0.5rem 2.15rem;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 9px;\n  font-size: 0.82rem;\n  color: var(--text-title, #0f172a);\n  outline: none;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.tbo-meal-container .meal-main-content .search-box .search-input:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search {\n  position: absolute;\n  right: 0.65rem;\n  background: none;\n  border: none;\n  color: var(--text-light, #94a3b8);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.tbo-meal-container .meal-main-content .search-box .btn-clear-search:hover {\n  color: var(--text-main, #475569);\n}\n.tbo-meal-container .meal-main-content .meals-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 640px) {\n  .tbo-meal-container .meal-main-content .meals-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=uapi-meal-selection.component.css.map */\n"] }]
  }], null, { optionalServices: [{ type: Input, args: [{ isSignal: true, alias: "optionalServices", required: false }] }], passengers: [{ type: Input, args: [{ isSignal: true, alias: "passengers", required: false }] }], flightMeta: [{ type: Input, args: [{ isSignal: true, alias: "flightMeta", required: false }] }], isLoading: [{ type: Input, args: [{ isSignal: true, alias: "isLoading", required: false }] }], assignedMeals: [{ type: Input, args: [{ isSignal: true, alias: "assignedMeals", required: false }] }, { type: Output, args: ["assignedMealsChange"] }], mealSelectionChanged: [{ type: Output, args: ["mealSelectionChanged"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UapiMealSelectionComponent, { className: "UapiMealSelectionComponent", filePath: "src/app/features/flights/components/uapi-meal-selection/uapi-meal-selection.component.ts", lineNumber: 64 });
})();

export {
  ClickOutsideDirective,
  DurationPipe,
  PhoneInputComponent,
  TboBaggageSelectionComponent,
  UapiBaggageSelectionComponent,
  TboMealSelectionComponent,
  UapiMealSelectionComponent
};
//# debugId=d52b425e-c30a-5ed9-920d-117f30408c8e
//# sourceMappingURL=chunk-PTLXTEC3.js.map
