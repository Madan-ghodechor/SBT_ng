import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-D5CA6EKK.js";
import {
  FlightService
} from "./chunk-NW6XRM4Z.js";
import {
  CurrencyFormatPipe
} from "./chunk-P277PWK6.js";
import {
  environment
} from "./chunk-UCX4IO37.js";
import {
  CommonModule,
  NgTemplateOutlet,
  isPlatformBrowser
} from "./chunk-IQY4SCLO.js";
import {
  Component,
  Injectable,
  Input,
  Output,
  PLATFORM_ID,
  __spreadProps,
  __spreadValues,
  computed,
  effect,
  inject,
  input,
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
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UAXFDH4S.js";

// src/app/core/services/environment.service.ts
var EnvironmentService = class _EnvironmentService {
  /**
   * The current active environment ('production' | 'test' | 'demo' | 'development')
   */
  currentEnv = signal(
    this.detectRuntimeEnvironment(),
    ...ngDevMode ? [{ debugName: "currentEnv" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Manual override flag to force test/demo UI visibility (null = auto)
   */
  testModeOverride = signal(
    this.getStoredTestModeOverride(),
    ...ngDevMode ? [{ debugName: "testModeOverride" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * True if running in production
   */
  isProduction = computed(
    () => this.currentEnv() === "production",
    ...ngDevMode ? [{ debugName: "isProduction" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * True if running in test environment
   */
  isTest = computed(
    () => this.currentEnv() === "test",
    ...ngDevMode ? [{ debugName: "isTest" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * True if running in demo environment
   */
  isDemo = computed(
    () => this.currentEnv() === "demo",
    ...ngDevMode ? [{ debugName: "isDemo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * True if running in local development
   */
  isDevelopment = computed(
    () => this.currentEnv() === "development",
    ...ngDevMode ? [{ debugName: "isDevelopment" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Master boolean indicating whether test buttons / debug UI should be shown.
   * Uses an explicit runtime override when set, otherwise the build environment flag.
   */
  showTestButtons = computed(
    () => {
      const override = this.testModeOverride();
      if (override !== null) {
        return override;
      }
      const configuredValue = environment?.showTestButtons;
      if (typeof configuredValue === "boolean") {
        return configuredValue;
      }
      const env = this.currentEnv();
      return env === "test" || env === "demo" || env === "development";
    },
    ...ngDevMode ? [{ debugName: "showTestButtons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.checkUrlOverrides();
  }
  /**
   * Sets the active environment dynamically at runtime
   */
  setEnvironment(env) {
    this.currentEnv.set(env);
    this.testModeOverride.set(null);
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.setItem("APP_ACTIVE_ENV", env);
      window.sessionStorage.removeItem("APP_SHOW_TEST_BUTTONS");
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.delete("test");
      params.delete("testMode");
      params.delete("demo");
      const query = params.toString();
      window.history.replaceState({}, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
    }
  }
  /**
   * Toggle test buttons on/off manually at runtime
   */
  toggleTestButtons() {
    const nextVal = !this.showTestButtons();
    this.testModeOverride.set(nextVal);
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.setItem("APP_SHOW_TEST_BUTTONS", String(nextVal));
    }
    return nextVal;
  }
  /**
   * Detects the runtime environment by checking URL hostname, query parameters, and environment config
   */
  detectRuntimeEnvironment() {
    if (typeof window === "undefined") {
      return environment?.env || (environment.production ? "production" : "development");
    }
    const storedEnv = window.sessionStorage?.getItem("APP_ACTIVE_ENV");
    if (storedEnv && ["production", "test", "demo", "development"].includes(storedEnv)) {
      return storedEnv;
    }
    const urlParams = new URLSearchParams(window.location.search);
    const qEnv = urlParams.get("env")?.toLowerCase();
    if (qEnv === "demo")
      return "demo";
    if (qEnv === "test")
      return "test";
    if (qEnv === "dev" || qEnv === "development")
      return "development";
    if (qEnv === "prod" || qEnv === "production")
      return "production";
    const hostname = window.location.hostname.toLowerCase();
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") {
      return "development";
    }
    if (hostname.includes("demo") || hostname.includes("preview")) {
      return "demo";
    }
    if (hostname.includes("test") || hostname.includes("stage") || hostname.includes("staging") || hostname.includes("qa") || hostname.includes("uat")) {
      return "test";
    }
    if (environment?.env) {
      return environment.env;
    }
    return environment.production ? "production" : "development";
  }
  /**
   * Read stored test mode toggle override
   */
  getStoredTestModeOverride() {
    if (typeof window === "undefined" || !window.sessionStorage)
      return null;
    const item = window.sessionStorage.getItem("APP_SHOW_TEST_BUTTONS");
    if (item === "true")
      return true;
    if (item === "false")
      return false;
    return null;
  }
  /**
   * Inspect URL search params for quick test flags (e.g. ?testMode=true or ?test=1)
   */
  checkUrlOverrides() {
    if (typeof window === "undefined")
      return;
    const params = new URLSearchParams(window.location.search);
    if (params.has("test") || params.has("testMode") || params.get("demo") === "true") {
      this.testModeOverride.set(true);
    }
  }
  static \u0275fac = function EnvironmentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EnvironmentService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EnvironmentService, factory: _EnvironmentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EnvironmentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/shared/components/fare-hold-timer/fare-hold-timer.component.ts
function FareHoldTimerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(3, "svg", 4);
    \u0275\u0275domElement(4, "circle", 5)(5, "polyline", 6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275domElementStart(6, "div", 7)(7, "span", 8);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "span", 9);
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(11, "span", 10);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-urgent", ctx_r0.isUrgent())("is-expired", ctx_r0.isExpired());
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r0.isExpired() ? "Fare Hold Expired" : "Fare Locked For", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.isExpired() ? "Refresh to fetch latest live fare" : "Price & availability reserved", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formattedTime());
  }
}
var FareHoldTimerComponent = class _FareHoldTimerComponent {
  flightService = inject(FlightService);
  platformId = inject(PLATFORM_ID);
  remainingSeconds = signal(
    0,
    ...ngDevMode ? [{ debugName: "remainingSeconds" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isActive = computed(
    () => this.flightService.makePriceCacheExpiresAt() !== null,
    ...ngDevMode ? [{ debugName: "isActive" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isExpired = computed(
    () => this.isActive() && this.remainingSeconds() <= 0,
    ...ngDevMode ? [{ debugName: "isExpired" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isUrgent = computed(
    () => this.remainingSeconds() > 0 && this.remainingSeconds() <= 60,
    ...ngDevMode ? [{ debugName: "isUrgent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formattedTime = computed(
    () => {
      const total = Math.max(0, this.remainingSeconds());
      const mins = Math.floor(total / 60);
      const secs = total % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    },
    ...ngDevMode ? [{ debugName: "formattedTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  timerInterval = null;
  constructor() {
    effect(() => {
      const expiresAt = this.flightService.makePriceCacheExpiresAt();
      if (!isPlatformBrowser(this.platformId))
        return;
      if (expiresAt !== null) {
        this.startTimer(expiresAt);
      } else {
        this.stopTimer();
        this.remainingSeconds.set(0);
      }
    });
  }
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.flightService.getMakePriceCacheExpiresAt();
  }
  ngOnDestroy() {
    this.stopTimer();
  }
  startTimer(expiresAt) {
    this.stopTimer();
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1e3));
      this.remainingSeconds.set(remaining);
      if (remaining <= 0) {
        this.flightService.clearMakePriceCache();
        this.stopTimer();
      }
    };
    tick();
    this.timerInterval = setInterval(tick, 1e3);
  }
  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
  static \u0275fac = function FareHoldTimerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FareHoldTimerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FareHoldTimerComponent, selectors: [["app-fare-hold-timer"]], decls: 1, vars: 1, consts: [["role", "status", "aria-live", "polite", 1, "price-lock-timer-card", 3, "is-urgent", "is-expired"], ["role", "status", "aria-live", "polite", 1, "price-lock-timer-card"], [1, "timer-left"], ["aria-hidden", "true", 1, "timer-icon-box"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "10"], ["points", "12 6 12 12 16 14"], [1, "timer-text"], [1, "timer-title"], [1, "timer-sub"], [1, "timer-badge"]], template: function FareHoldTimerComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, FareHoldTimerComponent_Conditional_0_Template, 13, 7, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.isActive() ? 0 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.price-lock-timer-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  border-radius: 10px;\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border: 1px solid rgba(0, 132, 255, 0.25);\n  box-shadow: var(--%NS%shadow-sm, 0 1px 4px rgba(15, 23, 42, 0.05));\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  min-width: 0;\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: rgba(0, 132, 255, 0.12);\n  color: var(--%NS%color-primary, #0084ff);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%]   .timer-title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  line-height: 1.2;\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%]   .timer-sub[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.price-lock-timer-card[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  font-size: 0.92rem;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  color: var(--%NS%color-primary-dark, #0066cc);\n  background: #ffffff;\n  border: 1px solid rgba(0, 132, 255, 0.28);\n  padding: 0.28rem 0.6rem;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.price-lock-timer-card.is-urgent[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.price-lock-timer-card.is-urgent[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.price-lock-timer-card.is-urgent[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  color: #b45309;\n  border-color: #fcd34d;\n}\n.price-lock-timer-card.is-expired[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.price-lock-timer-card.is-expired[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.price-lock-timer-card.is-expired[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n/*# sourceMappingURL=fare-hold-timer.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FareHoldTimerComponent, [{
    type: Component,
    args: [{ selector: "app-fare-hold-timer", standalone: true, template: `
    @if (isActive()) {
      <div
        class="price-lock-timer-card"
        [class.is-urgent]="isUrgent()"
        [class.is-expired]="isExpired()"
        role="status"
        aria-live="polite"
      >
        <div class="timer-left">
          <span class="timer-icon-box" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </span>
          <div class="timer-text">
            <span class="timer-title">
              {{ isExpired() ? 'Fare Hold Expired' : 'Fare Locked For' }}
            </span>
            <span class="timer-sub">
              {{ isExpired() ? 'Refresh to fetch latest live fare' : 'Price & availability reserved' }}
            </span>
          </div>
        </div>
        <span class="timer-badge">{{ formattedTime() }}</span>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;d429cf6c5987b675;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\fare-hold-timer\\fare-hold-timer.component.ts */\n:host {\n  display: block;\n}\n.price-lock-timer-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  border-radius: 10px;\n  background: var(--color-primary-subtle, #f0f7ff);\n  border: 1px solid rgba(0, 132, 255, 0.25);\n  box-shadow: var(--shadow-sm, 0 1px 4px rgba(15, 23, 42, 0.05));\n}\n.price-lock-timer-card .timer-left {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  min-width: 0;\n}\n.price-lock-timer-card .timer-icon-box {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: rgba(0, 132, 255, 0.12);\n  color: var(--color-primary, #0084ff);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.price-lock-timer-card .timer-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.price-lock-timer-card .timer-text .timer-title {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  line-height: 1.2;\n}\n.price-lock-timer-card .timer-text .timer-sub {\n  font-size: 0.7rem;\n  color: var(--text-muted, #64748b);\n}\n.price-lock-timer-card .timer-badge {\n  font-size: 0.92rem;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-primary-dark, #0066cc);\n  background: #ffffff;\n  border: 1px solid rgba(0, 132, 255, 0.28);\n  padding: 0.28rem 0.6rem;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.price-lock-timer-card.is-urgent {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.price-lock-timer-card.is-urgent .timer-icon-box {\n  background: #fef3c7;\n  color: #d97706;\n}\n.price-lock-timer-card.is-urgent .timer-badge {\n  color: #b45309;\n  border-color: #fcd34d;\n}\n.price-lock-timer-card.is-expired {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.price-lock-timer-card.is-expired .timer-icon-box {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.price-lock-timer-card.is-expired .timer-badge {\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n/*# sourceMappingURL=fare-hold-timer.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FareHoldTimerComponent, { className: "FareHoldTimerComponent", filePath: "src/app/shared/components/fare-hold-timer/fare-hold-timer.component.ts", lineNumber: 143 });
})();

// src/app/shared/components/fare-summary-sidebar/fare-summary-sidebar.component.ts
var _c0 = [[["", "fare-actions", ""]]];
var _c1 = ["[fare-actions]"];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.Code;
var _forTrack2 = ($index, $item) => $item.sector;
function FareSummarySidebarComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.badgeText());
  }
}
function FareSummarySidebarComponent_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const flight_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(flight_r2.subtitle);
  }
}
function FareSummarySidebarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 12);
    \u0275\u0275text(2, "Flight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, FareSummarySidebarComponent_Conditional_7_Conditional_6_Template, 2, 1, "small");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const flight_r2 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(flight_r2.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(flight_r2.subtitle ? 6 : -1);
  }
}
function FareSummarySidebarComponent_Conditional_8_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pax_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Seat ", pax_r3.seatCode);
  }
}
function FareSummarySidebarComponent_Conditional_8_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "Auto-assign");
    \u0275\u0275elementEnd();
  }
}
function FareSummarySidebarComponent_Conditional_8_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "span", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, FareSummarySidebarComponent_Conditional_8_For_5_Conditional_3_Template, 2, 1, "span", 17)(4, FareSummarySidebarComponent_Conditional_8_For_5_Conditional_4_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pax_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pax_r3.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r3.seatCode ? 3 : 4);
  }
}
function FareSummarySidebarComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 12);
    \u0275\u0275text(2, "Travellers & Seats");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14);
    \u0275\u0275repeaterCreate(4, FareSummarySidebarComponent_Conditional_8_For_5_Template, 5, 2, "div", 15, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.travellersSummary());
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("click", function FareSummarySidebarComponent_Conditional_9_Conditional_8_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleTaxBreakup());
    });
    \u0275\u0275elementStart(1, "span", 21);
    \u0275\u0275text(2, "Taxes & Surcharges");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.showTaxBreakup() ? "\u25B2" : "\u25BC");
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "Taxes & Surcharges");
    \u0275\u0275elementEnd();
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, item_r5.value, ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, FareSummarySidebarComponent_Conditional_9_Conditional_13_For_2_Template, 6, 5, "div", 29, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.taxBreakup());
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_14_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, FareSummarySidebarComponent_Conditional_9_Conditional_14_ng_container_0_Template, 1, 0, "ng-container", 30);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const addonSegmentsTpl_r6 = \u0275\u0275reference(12);
    \u0275\u0275property("ngTemplateOutlet", addonSegmentsTpl_r6);
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 21);
    \u0275\u0275text(2, "Baggage & Meal Addons");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.otherAddons(), ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Excess Baggage (", ctx_r0.selectedBaggageCount(), " traveller", ctx_r0.selectedBaggageCount() > 1 ? "s" : "", ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, ctx_r0.baggagePrice(), ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("In-flight Dining (", ctx_r0.selectedMealCount(), " meal", ctx_r0.selectedMealCount() > 1 ? "s" : "", ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, ctx_r0.mealPrice(), ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const srv_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(srv_r7.Text);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, srv_r7.Price, ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 32);
    \u0275\u0275text(2, "Selected Add-on Services");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Conditional_3_Template, 6, 6, "div", 33);
    \u0275\u0275conditionalCreate(4, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Conditional_4_Template, 6, 6, "div", 33);
    \u0275\u0275repeaterCreate(5, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_For_6_Template, 6, 5, "div", 33, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.baggagePrice() > 0 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.mealPrice() > 0 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.specialServices());
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r8.label, ": Seat ", item_r8.seatCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.price > 0 ? \u0275\u0275pipeBind2(5, 3, item_r8.price, ctx_r0.currency()) : "FREE");
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Conditional_6_For_2_Template, 6, 6, "div", 38, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.assignedSeatsSummary());
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "span", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 36);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Conditional_6_Template, 3, 0, "div", 37);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F4BA} Seat Charges (", ctx_r0.seatPaxCount(), " pax)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, ctx_r0.seatCharges(), ctx_r0.currency()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.assignedSeatsSummary().length > 0 ? 6 : -1);
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_0_Template, 6, 4, "div", 20);
    \u0275\u0275conditionalCreate(1, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_1_Template, 7, 2, "div", 31);
    \u0275\u0275conditionalCreate(2, FareSummarySidebarComponent_Conditional_9_Conditional_15_Conditional_2_Template, 7, 6);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.otherAddons() > 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.baggagePrice() > 0 || ctx_r0.mealPrice() > 0 || ctx_r0.specialServices().length > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.seatCharges() > 0 ? 2 : -1);
  }
}
function FareSummarySidebarComponent_Conditional_9_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 39)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 40);
    \u0275\u0275listener("click", function FareSummarySidebarComponent_Conditional_9_Conditional_16_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onRemoveCoupon());
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 41);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Promo (", ctx_r0.appliedCoupon(), ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("- ", \u0275\u0275pipeBind2(8, 2, ctx_r0.couponDiscount(), ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 20)(2, "span", 21);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 22);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 20);
    \u0275\u0275conditionalCreate(8, FareSummarySidebarComponent_Conditional_9_Conditional_8_Template, 5, 1, "div", 23)(9, FareSummarySidebarComponent_Conditional_9_Conditional_9_Template, 2, 0, "span", 21);
    \u0275\u0275elementStart(10, "span", 22);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, FareSummarySidebarComponent_Conditional_9_Conditional_13_Template, 3, 0, "div", 24);
    \u0275\u0275conditionalCreate(14, FareSummarySidebarComponent_Conditional_9_Conditional_14_Template, 1, 1, "ng-container")(15, FareSummarySidebarComponent_Conditional_9_Conditional_15_Template, 3, 3);
    \u0275\u0275conditionalCreate(16, FareSummarySidebarComponent_Conditional_9_Conditional_16_Template, 9, 5, "div", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "div", 26);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.baseFareLabel());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 7, ctx_r0.baseFare(), ctx_r0.currency()));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.taxBreakup().length > 0 ? 8 : 9);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 10, ctx_r0.taxes(), ctx_r0.currency()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showTaxBreakup() && ctx_r0.taxBreakup().length > 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.addonSegments().length > 0 ? 14 : 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.appliedCoupon() ? 16 : -1);
  }
}
function FareSummarySidebarComponent_Conditional_10_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function FareSummarySidebarComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275template(1, FareSummarySidebarComponent_Conditional_10_ng_container_1_Template, 1, 0, "ng-container", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "div", 26);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const addonSegmentsTpl_r6 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", addonSegmentsTpl_r6);
  }
}
function FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const segGroup_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, segGroup_r12.subtotal, ctx_r0.currency()));
  }
}
function FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 54);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 55);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("title", item_r13.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r13.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r13.price > 0 ? \u0275\u0275pipeBind2(5, 3, item_r13.price, ctx_r0.currency()) : "FREE", " ");
  }
}
function FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "span", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_Conditional_4_Template, 3, 4, "span", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "table", 53)(6, "tbody");
    \u0275\u0275repeaterCreate(7, FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_For_8_Template, 6, 6, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const segGroup_r12 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(segGroup_r12.sector);
    \u0275\u0275advance();
    \u0275\u0275conditional(segGroup_r12.subtotal > 0 ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(segGroup_r12.items);
  }
}
function FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275repeaterCreate(1, FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_For_2_Template, 9, 2, "div", 49, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const catGroup_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(catGroup_r11.segments);
  }
}
function FareSummarySidebarComponent_ng_template_11_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 44);
    \u0275\u0275listener("click", function FareSummarySidebarComponent_ng_template_11_For_8_Template_div_click_1_listener() {
      const catGroup_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleCategory(catGroup_r11.key));
    })("keyup.enter", function FareSummarySidebarComponent_ng_template_11_For_8_Template_div_keyup_enter_1_listener() {
      const catGroup_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleCategory(catGroup_r11.key));
    });
    \u0275\u0275elementStart(2, "span", 45)(3, "span", 46);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 47);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, FareSummarySidebarComponent_ng_template_11_For_8_Conditional_10_Template, 3, 0, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const catGroup_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", ctx_r0.isCategoryExpanded(catGroup_r11.key));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-cat", catGroup_r11.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(catGroup_r11.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.isCategoryExpanded(catGroup_r11.key) ? "\u25B2" : "\u25BC");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", catGroup_r11.total > 0 ? \u0275\u0275pipeBind2(9, 6, catGroup_r11.total, ctx_r0.currency()) : "FREE", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isCategoryExpanded(catGroup_r11.key) ? 10 : -1);
  }
}
function FareSummarySidebarComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 21);
    \u0275\u0275text(2, "Add-on Services");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 42);
    \u0275\u0275repeaterCreate(7, FareSummarySidebarComponent_ng_template_11_For_8_Template, 11, 9, "div", 43, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.totalAddonSegmentsPrice() > 0 ? \u0275\u0275pipeBind2(5, 1, ctx_r0.totalAddonSegmentsPrice(), ctx_r0.currency()) : "FREE", " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.addonCategoryGroups());
  }
}
function FareSummarySidebarComponent_Conditional_22_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("success", ctx_r0.appliedCoupon())("error", !ctx_r0.appliedCoupon());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.couponMessage(), " ");
  }
}
function FareSummarySidebarComponent_Conditional_22_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275listener("click", function FareSummarySidebarComponent_Conditional_22_Conditional_6_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onApplyCoupon("MMTFLY"));
    });
    \u0275\u0275elementStart(1, "span", 63);
    \u0275\u0275text(2, "MMTFLY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 64);
    \u0275\u0275text(4, "Get flat \u20B9350 off. Click to apply!");
    \u0275\u0275elementEnd()();
  }
}
function FareSummarySidebarComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 56)(2, "input", 57);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function FareSummarySidebarComponent_Conditional_22_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.couponInput, $event) || (ctx_r0.couponInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keyup.enter", function FareSummarySidebarComponent_Conditional_22_Template_input_keyup_enter_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onApplyCoupon());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 58);
    \u0275\u0275listener("click", function FareSummarySidebarComponent_Conditional_22_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onApplyCoupon());
    });
    \u0275\u0275text(4, "APPLY");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, FareSummarySidebarComponent_Conditional_22_Conditional_5_Template, 2, 5, "div", 59);
    \u0275\u0275conditionalCreate(6, FareSummarySidebarComponent_Conditional_22_Conditional_6_Template, 5, 0, "div", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.couponInput);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.couponMessage() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.appliedCoupon() ? 6 : -1);
  }
}
var FareSummarySidebarComponent = class _FareSummarySidebarComponent {
  title = input(
    "Fare Summary",
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  badgeText = input(
    "",
    ...ngDevMode ? [{ debugName: "badgeText" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currency = input(
    "INR",
    ...ngDevMode ? [{ debugName: "currency" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Optional flight & travellers summary (used on Payment step)
  flightInfo = input(
    null,
    ...ngDevMode ? [{ debugName: "flightInfo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  travellersSummary = input(
    [],
    ...ngDevMode ? [{ debugName: "travellersSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Fare breakdown inputs (pass showFareBreakdown=false if only total is shown)
  showFareBreakdown = input(
    true,
    ...ngDevMode ? [{ debugName: "showFareBreakdown" }] : (
      /* istanbul ignore next */
      []
    )
  );
  baseFare = input(
    0,
    ...ngDevMode ? [{ debugName: "baseFare" }] : (
      /* istanbul ignore next */
      []
    )
  );
  baseFareLabel = input(
    "Base Fare",
    ...ngDevMode ? [{ debugName: "baseFareLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taxes = input(
    0,
    ...ngDevMode ? [{ debugName: "taxes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taxBreakup = input(
    [],
    ...ngDevMode ? [{ debugName: "taxBreakup" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Add-ons (either aggregated otherAddons or detailed baggage/meal/special services)
  otherAddons = input(
    0,
    ...ngDevMode ? [{ debugName: "otherAddons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  baggagePrice = input(
    0,
    ...ngDevMode ? [{ debugName: "baggagePrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBaggageCount = input(
    0,
    ...ngDevMode ? [{ debugName: "selectedBaggageCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  mealPrice = input(
    0,
    ...ngDevMode ? [{ debugName: "mealPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMealCount = input(
    0,
    ...ngDevMode ? [{ debugName: "selectedMealCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  specialServices = input(
    [],
    ...ngDevMode ? [{ debugName: "specialServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Seats
  seatCharges = input(
    0,
    ...ngDevMode ? [{ debugName: "seatCharges" }] : (
      /* istanbul ignore next */
      []
    )
  );
  seatPaxCount = input(
    1,
    ...ngDevMode ? [{ debugName: "seatPaxCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  assignedSeatsSummary = input(
    [],
    ...ngDevMode ? [{ debugName: "assignedSeatsSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Segment-grouped add-on services (Baggage, Meal, Seats, Services)
  addonSegments = input(
    [],
    ...ngDevMode ? [{ debugName: "addonSegments" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Coupon / Promo
  showCoupon = input(
    false,
    ...ngDevMode ? [{ debugName: "showCoupon" }] : (
      /* istanbul ignore next */
      []
    )
  );
  appliedCoupon = input(
    null,
    ...ngDevMode ? [{ debugName: "appliedCoupon" }] : (
      /* istanbul ignore next */
      []
    )
  );
  couponDiscount = input(
    0,
    ...ngDevMode ? [{ debugName: "couponDiscount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  couponMessage = input(
    "",
    ...ngDevMode ? [{ debugName: "couponMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Total
  totalLabel = input(
    "Total Amount",
    ...ngDevMode ? [{ debugName: "totalLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalSub = input(
    "Includes all taxes & fees",
    ...ngDevMode ? [{ debugName: "totalSub" }] : (
      /* istanbul ignore next */
      []
    )
  );
  grandTotal = input(
    0,
    ...ngDevMode ? [{ debugName: "grandTotal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Outputs for coupon actions
  applyCouponRequest = output();
  removeCouponRequest = output();
  showTaxBreakup = signal(
    false,
    ...ngDevMode ? [{ debugName: "showTaxBreakup" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expandedCategories = signal(
    {},
    ...ngDevMode ? [{ debugName: "expandedCategories" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalAddonSegmentsPrice = computed(
    () => this.addonSegments().reduce((sum, seg) => sum + (seg.subtotal || 0), 0),
    ...ngDevMode ? [{ debugName: "totalAddonSegmentsPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  addonCategoryGroups = computed(
    () => {
      const categories = [
        { key: "Baggage", title: "Baggages" },
        { key: "Meal", title: "Meals" },
        { key: "Seat", title: "Seats" },
        { key: "Service", title: "Other Services" }
      ];
      const groups = [];
      for (const cat of categories) {
        const segs = [];
        let catTotal = 0;
        for (const seg of this.addonSegments()) {
          const matched = seg.items.filter((i) => i.category === cat.key);
          if (matched.length > 0) {
            const subtotal = matched.reduce((s, i) => s + (i.price || 0), 0);
            catTotal += subtotal;
            segs.push({ sector: seg.sector, items: matched, subtotal });
          }
        }
        if (segs.length > 0) {
          groups.push({ key: cat.key, title: cat.title, total: catTotal, segments: segs });
        }
      }
      return groups;
    },
    ...ngDevMode ? [{ debugName: "addonCategoryGroups" }] : (
      /* istanbul ignore next */
      []
    )
  );
  couponInput = "";
  toggleTaxBreakup() {
    if (this.taxBreakup().length > 0) {
      this.showTaxBreakup.update((v) => !v);
    }
  }
  toggleCategory(key) {
    this.expandedCategories.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: !prev[key] }));
  }
  isCategoryExpanded(key) {
    return !!this.expandedCategories()[key];
  }
  onApplyCoupon(code) {
    const target = (code ?? this.couponInput).trim();
    if (!target)
      return;
    if (code) {
      this.couponInput = code;
    }
    this.applyCouponRequest.emit(target);
  }
  onRemoveCoupon() {
    this.couponInput = "";
    this.removeCouponRequest.emit();
  }
  static \u0275fac = function FareSummarySidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FareSummarySidebarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FareSummarySidebarComponent, selectors: [["app-fare-summary-sidebar"]], inputs: { title: [1, "title"], badgeText: [1, "badgeText"], currency: [1, "currency"], flightInfo: [1, "flightInfo"], travellersSummary: [1, "travellersSummary"], showFareBreakdown: [1, "showFareBreakdown"], baseFare: [1, "baseFare"], baseFareLabel: [1, "baseFareLabel"], taxes: [1, "taxes"], taxBreakup: [1, "taxBreakup"], otherAddons: [1, "otherAddons"], baggagePrice: [1, "baggagePrice"], selectedBaggageCount: [1, "selectedBaggageCount"], mealPrice: [1, "mealPrice"], selectedMealCount: [1, "selectedMealCount"], specialServices: [1, "specialServices"], seatCharges: [1, "seatCharges"], seatPaxCount: [1, "seatPaxCount"], assignedSeatsSummary: [1, "assignedSeatsSummary"], addonSegments: [1, "addonSegments"], showCoupon: [1, "showCoupon"], appliedCoupon: [1, "appliedCoupon"], couponDiscount: [1, "couponDiscount"], couponMessage: [1, "couponMessage"], totalLabel: [1, "totalLabel"], totalSub: [1, "totalSub"], grandTotal: [1, "grandTotal"] }, outputs: { applyCouponRequest: "applyCouponRequest", removeCouponRequest: "removeCouponRequest" }, ngContentSelectors: _c1, decls: 24, vars: 12, consts: [["addonSegmentsTpl", ""], [1, "shared-sidebar-sticky-stack"], [1, "shared-fare-summary-card"], [1, "fare-header"], [1, "pax-tag"], [1, "summary-section"], [1, "grand-total-row"], [1, "total-label-box"], [1, "total-title"], [1, "total-sub"], [1, "total-amount"], [1, "coupon-section"], [1, "sec-label"], [1, "sec-value"], [1, "summary-pax-list"], [1, "pax-row"], [1, "pax-name"], [1, "seat-chip"], [1, "seat-chip", "muted"], [1, "fare-rows-group"], [1, "fare-line"], [1, "line-label"], [1, "line-value"], ["role", "button", "tabindex", "0", 1, "tax-toggle"], [1, "tax-breakdown-box"], [1, "fare-line", "discount-line"], [1, "fare-divider"], ["role", "button", "tabindex", "0", 1, "tax-toggle", 3, "click"], [1, "tax-arrow"], [1, "tax-sub-line"], [4, "ngTemplateOutlet"], [1, "addons-summary-block"], [1, "block-title"], [1, "addon-line"], [1, "fare-line", "seat-charge-row"], [1, "seat-label"], [1, "line-value", "seat-price"], [1, "seats-assigned-list"], [1, "assigned-pax-seat"], [1, "discount-label"], ["type", "button", 1, "btn-remove-coupon", 3, "click"], [1, "line-value", "discount"], [1, "addons-segment-section"], [1, "addon-category-accordion"], ["role", "button", "tabindex", "0", 1, "addon-cat-header", 3, "click", "keyup.enter"], [1, "cat-title-left"], [1, "addon-cat-tag"], [1, "cat-total"], [1, "addon-cat-body"], [1, "addon-segment-group"], [1, "addon-seg-header"], [1, "seg-name"], [1, "seg-subtotal"], [1, "addon-items-table"], [1, "col-details", 3, "title"], [1, "col-price", "text-right"], [1, "coupon-input-group"], ["type", "text", "placeholder", "Enter Promo Code", 3, "ngModelChange", "keyup.enter", "ngModel"], ["type", "button", 1, "btn-apply-coupon", 3, "click"], [1, "coupon-msg", 3, "success", "error"], [1, "promo-suggestion"], [1, "coupon-msg"], [1, "promo-suggestion", 3, "click"], [1, "promo-badge"], [1, "promo-desc"]], template: function FareSummarySidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef(_c0);
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-fare-hold-timer");
      \u0275\u0275elementStart(2, "aside", 2)(3, "div", 3)(4, "h3");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, FareSummarySidebarComponent_Conditional_6_Template, 2, 1, "span", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, FareSummarySidebarComponent_Conditional_7_Template, 7, 2, "div", 5);
      \u0275\u0275conditionalCreate(8, FareSummarySidebarComponent_Conditional_8_Template, 6, 0, "div", 5);
      \u0275\u0275conditionalCreate(9, FareSummarySidebarComponent_Conditional_9_Template, 18, 13)(10, FareSummarySidebarComponent_Conditional_10_Template, 3, 1);
      \u0275\u0275template(11, FareSummarySidebarComponent_ng_template_11_Template, 9, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(13, "div", 6)(14, "div", 7)(15, "span", 8);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "small", 9);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "span", 10);
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "currencyFormat");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(22, FareSummarySidebarComponent_Conditional_22_Template, 7, 3, "div", 11);
      \u0275\u0275projection(23);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_3_0;
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.title());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.badgeText() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_3_0 = ctx.flightInfo()) ? 7 : -1, tmp_3_0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.travellersSummary().length > 0 ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showFareBreakdown() ? 9 : ctx.addonSegments().length > 0 ? 10 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.totalLabel());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.totalSub());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(21, 9, ctx.grandTotal(), ctx.currency()));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.showCoupon() ? 22 : -1);
    }
  }, dependencies: [CommonModule, NgTemplateOutlet, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, FareHoldTimerComponent, CurrencyFormatPipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: sticky;\n  top: 135px;\n  align-self: start;\n}\n.shared-sidebar-sticky-stack[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.15rem 1.2rem;\n  box-shadow: var(--%NS%shadow-sm, 0 2px 10px rgba(15, 23, 42, 0.05));\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid var(--%NS%border-light, #f1f5f9);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.18rem 0.55rem;\n  border-radius: 999px;\n  background: var(--%NS%color-primary-subtle, #eff6ff);\n  color: var(--%NS%color-primary, #0084ff);\n  border: 1px solid rgba(0, 132, 255, 0.2);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%] {\n  margin-bottom: 0.9rem;\n  padding-bottom: 0.85rem;\n  border-bottom: 1px dashed var(--%NS%border-light, #e2e8f0);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--%NS%text-muted, #64748b);\n  margin-bottom: 0.35rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .pax-name[_ngcontent-%COMP%] {\n  color: var(--%NS%text-body, #334155);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .seat-chip[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 6px;\n  background: #dcfce7;\n  color: #15803d;\n  flex-shrink: 0;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .seat-chip.muted[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.84rem;\n  color: var(--%NS%text-body, #334155);\n  padding-bottom: 0.45rem;\n  border-bottom: 1px solid var(--%NS%border-light, #f1f5f9);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .line-value[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .tax-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .tax-toggle[_ngcontent-%COMP%]   .tax-arrow[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%color-primary, #0084ff);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.seat-charge-row[_ngcontent-%COMP%]   .seat-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark, #0284c7);\n  font-weight: 600;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.seat-charge-row[_ngcontent-%COMP%]   .seat-price[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark, #0284c7);\n  font-weight: 700;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%]   .discount-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-weight: 600;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%]   .discount-label[_ngcontent-%COMP%]   .btn-remove-coupon[_ngcontent-%COMP%] {\n  border: none;\n  background: #fee2e2;\n  color: #dc2626;\n  font-size: 0.65rem;\n  border-radius: 4px;\n  padding: 1px 5px;\n  cursor: pointer;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%]   .line-value.discount[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .tax-breakdown-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.5rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .tax-breakdown-box[_ngcontent-%COMP%]   .tax-sub-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.74rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-left: 0.5rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  padding-bottom: 0.22rem;\n  border-bottom: 1px solid var(--%NS%border-light, #f1f5f9);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]   .addon-cat-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.2rem 0;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]   .addon-cat-header[_ngcontent-%COMP%]   .cat-title-left[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]   .addon-cat-header[_ngcontent-%COMP%]   .cat-title-left[_ngcontent-%COMP%]   .tax-arrow[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  color: var(--%NS%color-primary, #0084ff);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]   .addon-cat-header[_ngcontent-%COMP%]   .cat-total[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-category-accordion[_ngcontent-%COMP%]   .addon-cat-body[_ngcontent-%COMP%] {\n  padding: 0.15rem 0 0.25rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.28rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-segment-group[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 7px;\n  padding: 0.38rem 0.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-segment-group[_ngcontent-%COMP%]   .addon-seg-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.24rem;\n  border-bottom: 1px dashed #cbd5e1;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-segment-group[_ngcontent-%COMP%]   .addon-seg-header[_ngcontent-%COMP%]   .seg-name[_ngcontent-%COMP%] {\n  font-size: 0.71rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark, #0369a1);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-segment-group[_ngcontent-%COMP%]   .addon-seg-header[_ngcontent-%COMP%]   .seg-subtotal[_ngcontent-%COMP%] {\n  font-size: 0.71rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.71rem;\n  background: transparent;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.24rem 0.12rem;\n  text-align: left;\n  vertical-align: middle;\n  border-bottom: 1px solid #e2e8f0;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%]   .text-right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%]   .col-details[_ngcontent-%COMP%] {\n  color: var(--%NS%text-body, #475569);\n  max-width: 170px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-items-table[_ngcontent-%COMP%]   .col-price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  white-space: nowrap;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-segment-section[_ngcontent-%COMP%]   .addon-cat-tag[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--%NS%text-body, #334155);\n  background: transparent;\n  padding: 0;\n  flex-shrink: 0;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.7rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%]   .block-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  color: var(--%NS%text-title, #0f172a);\n  margin-bottom: 0.15rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%]   .addon-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n  font-size: 0.76rem;\n  color: var(--%NS%text-body, #475569);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%]   .addon-line[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  flex-shrink: 0;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .seats-assigned-list[_ngcontent-%COMP%] {\n  background: #f0f9ff;\n  border: 1px solid #bae6fd;\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .seats-assigned-list[_ngcontent-%COMP%]   .assigned-pax-seat[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.74rem;\n  color: #0369a1;\n  font-weight: 600;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .fare-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: var(--%NS%border-light, #e2e8f0);\n  margin: 0.85rem 0;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%]   .total-title[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%]   .total-sub[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-amount[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark, #0066cc);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%] {\n  margin-top: 0.9rem;\n  padding-top: 0.85rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.4rem;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: 0.45rem 0.65rem;\n  font-size: 0.8rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  outline: none;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary, #0084ff);\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   .btn-apply-coupon[_ngcontent-%COMP%] {\n  padding: 0.45rem 0.8rem;\n  font-size: 0.74rem;\n  font-weight: 800;\n  border: none;\n  border-radius: 8px;\n  background: #0f172a;\n  color: #ffffff;\n  cursor: pointer;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   .btn-apply-coupon[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg[_ngcontent-%COMP%] {\n  margin-top: 0.4rem;\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg.success[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg.error[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%] {\n  margin-top: 0.55rem;\n  padding: 0.45rem 0.6rem;\n  border-radius: 8px;\n  background: #fffbeb;\n  border: 1px dashed #fcd34d;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  cursor: pointer;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%]   .promo-badge[_ngcontent-%COMP%] {\n  background: #f59e0b;\n  color: #ffffff;\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n}\n.shared-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%]   .promo-desc[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #92400e;\n  font-weight: 600;\n}\n@media (max-width: 960px) {\n  [_nghost-%COMP%] {\n    position: static;\n  }\n}\n/*# sourceMappingURL=fare-summary-sidebar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FareSummarySidebarComponent, [{
    type: Component,
    args: [{ selector: "app-fare-summary-sidebar", standalone: true, imports: [CommonModule, FormsModule, CurrencyFormatPipe, FareHoldTimerComponent], template: `<div class="shared-sidebar-sticky-stack">
  <app-fare-hold-timer />

  <aside class="shared-fare-summary-card">
    <div class="fare-header">
      <h3>{{ title() }}</h3>
      @if (badgeText()) {
        <span class="pax-tag">{{ badgeText() }}</span>
      }
    </div>

    @if (flightInfo(); as flight) {
      <div class="summary-section">
        <span class="sec-label">Flight</span>
        <div class="sec-value">
          <strong>{{ flight.title }}</strong>
          @if (flight.subtitle) {
            <small>{{ flight.subtitle }}</small>
          }
        </div>
      </div>
    }

    @if (travellersSummary().length > 0) {
      <div class="summary-section">
        <span class="sec-label">Travellers &amp; Seats</span>
        <div class="summary-pax-list">
          @for (pax of travellersSummary(); track $index) {
            <div class="pax-row">
              <span class="pax-name">{{ pax.name }}</span>
              @if (pax.seatCode) {
                <span class="seat-chip">Seat {{ pax.seatCode }}</span>
              } @else {
                <span class="seat-chip muted">Auto-assign</span>
              }
            </div>
          }
        </div>
      </div>
    }

    @if (showFareBreakdown()) {
      <div class="fare-rows-group">
        <div class="fare-line">
          <span class="line-label">{{ baseFareLabel() }}</span>
          <span class="line-value">{{ baseFare() | currencyFormat: currency() }}</span>
        </div>

        <div class="fare-line">
          @if (taxBreakup().length > 0) {
            <div class="tax-toggle" (click)="toggleTaxBreakup()" role="button" tabindex="0">
              <span class="line-label">Taxes &amp; Surcharges</span>
              <span class="tax-arrow">{{ showTaxBreakup() ? '\u25B2' : '\u25BC' }}</span>
            </div>
          } @else {
            <span class="line-label">Taxes &amp; Surcharges</span>
          }
          <span class="line-value">{{ taxes() | currencyFormat: currency() }}</span>
        </div>

        @if (showTaxBreakup() && taxBreakup().length > 0) {
          <div class="tax-breakdown-box">
            @for (item of taxBreakup(); track item.key) {
              <div class="tax-sub-line">
                <span>{{ item.key }}</span>
                <span>{{ item.value | currencyFormat: currency() }}</span>
              </div>
            }
          </div>
        }

        @if (addonSegments().length > 0) {
          <ng-container *ngTemplateOutlet="addonSegmentsTpl" />
        } @else {
          @if (otherAddons() > 0) {
            <div class="fare-line">
              <span class="line-label">Baggage &amp; Meal Addons</span>
              <span class="line-value">{{ otherAddons() | currencyFormat: currency() }}</span>
            </div>
          }

          @if (baggagePrice() > 0 || mealPrice() > 0 || specialServices().length > 0) {
            <div class="addons-summary-block">
              <span class="block-title">Selected Add-on Services</span>

              @if (baggagePrice() > 0) {
                <div class="addon-line">
                  <span>Excess Baggage ({{ selectedBaggageCount() }} traveller{{ selectedBaggageCount() > 1 ? 's' : '' }})</span>
                  <span>{{ baggagePrice() | currencyFormat: currency() }}</span>
                </div>
              }

              @if (mealPrice() > 0) {
                <div class="addon-line">
                  <span>In-flight Dining ({{ selectedMealCount() }} meal{{ selectedMealCount() > 1 ? 's' : '' }})</span>
                  <span>{{ mealPrice() | currencyFormat: currency() }}</span>
                </div>
              }

              @for (srv of specialServices(); track srv.Code) {
                <div class="addon-line">
                  <span>{{ srv.Text }}</span>
                  <span>{{ srv.Price | currencyFormat: currency() }}</span>
                </div>
              }
            </div>
          }

          @if (seatCharges() > 0) {
            <div class="fare-line seat-charge-row">
              <span class="seat-label">\u{1F4BA} Seat Charges ({{ seatPaxCount() }} pax)</span>
              <span class="line-value seat-price">{{ seatCharges() | currencyFormat: currency() }}</span>
            </div>

            @if (assignedSeatsSummary().length > 0) {
              <div class="seats-assigned-list">
                @for (item of assignedSeatsSummary(); track $index) {
                  <div class="assigned-pax-seat">
                    <span>{{ item.label }}: Seat {{ item.seatCode }}</span>
                    <span>{{ item.price > 0 ? (item.price | currencyFormat: currency()) : 'FREE' }}</span>
                  </div>
                }
              </div>
            }
          }
        }

        @if (appliedCoupon()) {
          <div class="fare-line discount-line">
            <div class="discount-label">
              <span>Promo ({{ appliedCoupon() }})</span>
              <button type="button" class="btn-remove-coupon" (click)="onRemoveCoupon()">\u2715</button>
            </div>
            <span class="line-value discount">- {{ couponDiscount() | currencyFormat: currency() }}</span>
          </div>
        }
      </div>

      <div class="fare-divider"></div>
    } @else if (addonSegments().length > 0) {
      <div class="fare-rows-group">
        <ng-container *ngTemplateOutlet="addonSegmentsTpl" />
      </div>

      <div class="fare-divider"></div>
    }

    <ng-template #addonSegmentsTpl>
      <div class="fare-line">
        <span class="line-label">Add-on Services</span>
        <span class="line-value">
          {{ totalAddonSegmentsPrice() > 0 ? (totalAddonSegmentsPrice() | currencyFormat: currency()) : 'FREE' }}
        </span>
      </div>

      <div class="addons-segment-section">
        @for (catGroup of addonCategoryGroups(); track catGroup.key) {
          <div class="addon-category-accordion">
            <div
              class="addon-cat-header"
              (click)="toggleCategory(catGroup.key)"
              (keyup.enter)="toggleCategory(catGroup.key)"
              role="button"
              tabindex="0"
              [attr.aria-expanded]="isCategoryExpanded(catGroup.key)"
            >
              <span class="cat-title-left">
                <span class="addon-cat-tag" [attr.data-cat]="catGroup.key">{{ catGroup.title }}</span>
                <span class="tax-arrow">{{ isCategoryExpanded(catGroup.key) ? '\u25B2' : '\u25BC' }}</span>
              </span>
              <span class="cat-total">
                {{ catGroup.total > 0 ? (catGroup.total | currencyFormat: currency()) : 'FREE' }}
              </span>
            </div>

            @if (isCategoryExpanded(catGroup.key)) {
              <div class="addon-cat-body">
                @for (segGroup of catGroup.segments; track segGroup.sector) {
                  <div class="addon-segment-group">
                    <div class="addon-seg-header">
                      <span class="seg-name">{{ segGroup.sector }}</span>
                      @if (segGroup.subtotal > 0) {
                        <span class="seg-subtotal">{{ segGroup.subtotal | currencyFormat: currency() }}</span>
                      }
                    </div>
                    <table class="addon-items-table">
                      <tbody>
                        @for (item of segGroup.items; track $index) {
                          <tr>
                            <td class="col-details" [title]="item.label">{{ item.label }}</td>
                            <td class="col-price text-right">
                              {{ item.price > 0 ? (item.price | currencyFormat: currency()) : 'FREE' }}
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </ng-template>

    <div class="grand-total-row">
      <div class="total-label-box">
        <span class="total-title">{{ totalLabel() }}</span>
        <small class="total-sub">{{ totalSub() }}</small>
      </div>
      <span class="total-amount">{{ grandTotal() | currencyFormat: currency() }}</span>
    </div>

    @if (showCoupon()) {
      <div class="coupon-section">
        <div class="coupon-input-group">
          <input
            type="text"
            placeholder="Enter Promo Code"
            [(ngModel)]="couponInput"
            (keyup.enter)="onApplyCoupon()"
          />
          <button type="button" class="btn-apply-coupon" (click)="onApplyCoupon()">APPLY</button>
        </div>

        @if (couponMessage()) {
          <div class="coupon-msg" [class.success]="appliedCoupon()" [class.error]="!appliedCoupon()">
            {{ couponMessage() }}
          </div>
        }

        @if (!appliedCoupon()) {
          <div class="promo-suggestion" (click)="onApplyCoupon('MMTFLY')">
            <span class="promo-badge">MMTFLY</span>
            <span class="promo-desc">Get flat \u20B9350 off. Click to apply!</span>
          </div>
        }
      </div>
    }

    <ng-content select="[fare-actions]"></ng-content>
  </aside>
</div>
`, styles: ["/* src/app/shared/components/fare-summary-sidebar/fare-summary-sidebar.component.scss */\n:host {\n  display: block;\n  position: sticky;\n  top: 135px;\n  align-self: start;\n}\n.shared-sidebar-sticky-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.shared-fare-summary-card {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.15rem 1.2rem;\n  box-shadow: var(--shadow-sm, 0 2px 10px rgba(15, 23, 42, 0.05));\n}\n.shared-fare-summary-card .fare-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid var(--border-light, #f1f5f9);\n}\n.shared-fare-summary-card .fare-header h3 {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .fare-header .pax-tag {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.18rem 0.55rem;\n  border-radius: 999px;\n  background: var(--color-primary-subtle, #eff6ff);\n  color: var(--color-primary, #0084ff);\n  border: 1px solid rgba(0, 132, 255, 0.2);\n}\n.shared-fare-summary-card .summary-section {\n  margin-bottom: 0.9rem;\n  padding-bottom: 0.85rem;\n  border-bottom: 1px dashed var(--border-light, #e2e8f0);\n}\n.shared-fare-summary-card .summary-section .sec-label {\n  display: block;\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-muted, #64748b);\n  margin-bottom: 0.35rem;\n}\n.shared-fare-summary-card .summary-section .sec-value {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.shared-fare-summary-card .summary-section .sec-value strong {\n  font-size: 0.88rem;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .summary-section .sec-value small {\n  font-size: 0.78rem;\n  color: var(--text-muted, #64748b);\n}\n.shared-fare-summary-card .summary-section .summary-pax-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.shared-fare-summary-card .summary-section .summary-pax-list .pax-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8rem;\n}\n.shared-fare-summary-card .summary-section .summary-pax-list .pax-row .pax-name {\n  color: var(--text-body, #334155);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.shared-fare-summary-card .summary-section .summary-pax-list .pax-row .seat-chip {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 6px;\n  background: #dcfce7;\n  color: #15803d;\n  flex-shrink: 0;\n}\n.shared-fare-summary-card .summary-section .summary-pax-list .pax-row .seat-chip.muted {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.shared-fare-summary-card .fare-rows-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.84rem;\n  color: var(--text-body, #334155);\n  padding-bottom: 0.45rem;\n  border-bottom: 1px solid var(--border-light, #f1f5f9);\n}\n.shared-fare-summary-card .fare-rows-group .fare-line:last-child {\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line .line-value {\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .fare-rows-group .fare-line .tax-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line .tax-toggle .tax-arrow {\n  font-size: 0.65rem;\n  color: var(--color-primary, #0084ff);\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.seat-charge-row .seat-label {\n  color: var(--color-primary-dark, #0284c7);\n  font-weight: 600;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.seat-charge-row .seat-price {\n  color: var(--color-primary-dark, #0284c7);\n  font-weight: 700;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.discount-line {\n  color: #15803d;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.discount-line .discount-label {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-weight: 600;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.discount-line .discount-label .btn-remove-coupon {\n  border: none;\n  background: #fee2e2;\n  color: #dc2626;\n  font-size: 0.65rem;\n  border-radius: 4px;\n  padding: 1px 5px;\n  cursor: pointer;\n}\n.shared-fare-summary-card .fare-rows-group .fare-line.discount-line .line-value.discount {\n  color: #16a34a;\n}\n.shared-fare-summary-card .fare-rows-group .tax-breakdown-box {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.5rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.shared-fare-summary-card .fare-rows-group .tax-breakdown-box .tax-sub-line {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.74rem;\n  color: var(--text-muted, #64748b);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-left: 0.5rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion {\n  background: transparent;\n  border: none;\n  padding-bottom: 0.22rem;\n  border-bottom: 1px solid var(--border-light, #f1f5f9);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion:last-child {\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion .addon-cat-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.2rem 0;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion .addon-cat-header .cat-title-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion .addon-cat-header .cat-title-left .tax-arrow {\n  font-size: 0.6rem;\n  color: var(--color-primary, #0084ff);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion .addon-cat-header .cat-total {\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-category-accordion .addon-cat-body {\n  padding: 0.15rem 0 0.25rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.28rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-segment-group {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 7px;\n  padding: 0.38rem 0.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-segment-group .addon-seg-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.24rem;\n  border-bottom: 1px dashed #cbd5e1;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-segment-group .addon-seg-header .seg-name {\n  font-size: 0.71rem;\n  font-weight: 800;\n  color: var(--color-primary-dark, #0369a1);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-segment-group .addon-seg-header .seg-subtotal {\n  font-size: 0.71rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.71rem;\n  background: transparent;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table td {\n  padding: 0.24rem 0.12rem;\n  text-align: left;\n  vertical-align: middle;\n  border-bottom: 1px solid #e2e8f0;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table .text-right {\n  text-align: right;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table .col-details {\n  color: var(--text-body, #475569);\n  max-width: 170px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-items-table .col-price {\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  white-space: nowrap;\n}\n.shared-fare-summary-card .fare-rows-group .addons-segment-section .addon-cat-tag {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-body, #334155);\n  background: transparent;\n  padding: 0;\n  flex-shrink: 0;\n}\n.shared-fare-summary-card .fare-rows-group .addons-summary-block {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.55rem 0.7rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-summary-block .block-title {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  color: var(--text-title, #0f172a);\n  margin-bottom: 0.15rem;\n}\n.shared-fare-summary-card .fare-rows-group .addons-summary-block .addon-line {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n  font-size: 0.76rem;\n  color: var(--text-body, #475569);\n}\n.shared-fare-summary-card .fare-rows-group .addons-summary-block .addon-line span:last-child {\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  flex-shrink: 0;\n}\n.shared-fare-summary-card .fare-rows-group .seats-assigned-list {\n  background: #f0f9ff;\n  border: 1px solid #bae6fd;\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.shared-fare-summary-card .fare-rows-group .seats-assigned-list .assigned-pax-seat {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.74rem;\n  color: #0369a1;\n  font-weight: 600;\n}\n.shared-fare-summary-card .fare-divider {\n  height: 1px;\n  background: var(--border-light, #e2e8f0);\n  margin: 0.85rem 0;\n}\n.shared-fare-summary-card .grand-total-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n}\n.shared-fare-summary-card .grand-total-row .total-label-box {\n  display: flex;\n  flex-direction: column;\n}\n.shared-fare-summary-card .grand-total-row .total-label-box .total-title {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.shared-fare-summary-card .grand-total-row .total-label-box .total-sub {\n  font-size: 0.7rem;\n  color: var(--text-muted, #64748b);\n}\n.shared-fare-summary-card .grand-total-row .total-amount {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--color-primary-dark, #0066cc);\n}\n.shared-fare-summary-card .coupon-section {\n  margin-top: 0.9rem;\n  padding-top: 0.85rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n}\n.shared-fare-summary-card .coupon-section .coupon-input-group {\n  display: flex;\n  gap: 0.4rem;\n}\n.shared-fare-summary-card .coupon-section .coupon-input-group input {\n  flex: 1;\n  min-width: 0;\n  padding: 0.45rem 0.65rem;\n  font-size: 0.8rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  outline: none;\n}\n.shared-fare-summary-card .coupon-section .coupon-input-group input:focus {\n  border-color: var(--color-primary, #0084ff);\n}\n.shared-fare-summary-card .coupon-section .coupon-input-group .btn-apply-coupon {\n  padding: 0.45rem 0.8rem;\n  font-size: 0.74rem;\n  font-weight: 800;\n  border: none;\n  border-radius: 8px;\n  background: #0f172a;\n  color: #ffffff;\n  cursor: pointer;\n}\n.shared-fare-summary-card .coupon-section .coupon-input-group .btn-apply-coupon:hover {\n  background: #1e293b;\n}\n.shared-fare-summary-card .coupon-section .coupon-msg {\n  margin-top: 0.4rem;\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.shared-fare-summary-card .coupon-section .coupon-msg.success {\n  color: #16a34a;\n}\n.shared-fare-summary-card .coupon-section .coupon-msg.error {\n  color: #dc2626;\n}\n.shared-fare-summary-card .coupon-section .promo-suggestion {\n  margin-top: 0.55rem;\n  padding: 0.45rem 0.6rem;\n  border-radius: 8px;\n  background: #fffbeb;\n  border: 1px dashed #fcd34d;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  cursor: pointer;\n}\n.shared-fare-summary-card .coupon-section .promo-suggestion .promo-badge {\n  background: #f59e0b;\n  color: #ffffff;\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n}\n.shared-fare-summary-card .coupon-section .promo-suggestion .promo-desc {\n  font-size: 0.72rem;\n  color: #92400e;\n  font-weight: 600;\n}\n@media (max-width: 960px) {\n  :host {\n    position: static;\n  }\n}\n/*# sourceMappingURL=fare-summary-sidebar.component.css.map */\n"] }]
  }], null, { title: [{ type: Input, args: [{ isSignal: true, alias: "title", required: false }] }], badgeText: [{ type: Input, args: [{ isSignal: true, alias: "badgeText", required: false }] }], currency: [{ type: Input, args: [{ isSignal: true, alias: "currency", required: false }] }], flightInfo: [{ type: Input, args: [{ isSignal: true, alias: "flightInfo", required: false }] }], travellersSummary: [{ type: Input, args: [{ isSignal: true, alias: "travellersSummary", required: false }] }], showFareBreakdown: [{ type: Input, args: [{ isSignal: true, alias: "showFareBreakdown", required: false }] }], baseFare: [{ type: Input, args: [{ isSignal: true, alias: "baseFare", required: false }] }], baseFareLabel: [{ type: Input, args: [{ isSignal: true, alias: "baseFareLabel", required: false }] }], taxes: [{ type: Input, args: [{ isSignal: true, alias: "taxes", required: false }] }], taxBreakup: [{ type: Input, args: [{ isSignal: true, alias: "taxBreakup", required: false }] }], otherAddons: [{ type: Input, args: [{ isSignal: true, alias: "otherAddons", required: false }] }], baggagePrice: [{ type: Input, args: [{ isSignal: true, alias: "baggagePrice", required: false }] }], selectedBaggageCount: [{ type: Input, args: [{ isSignal: true, alias: "selectedBaggageCount", required: false }] }], mealPrice: [{ type: Input, args: [{ isSignal: true, alias: "mealPrice", required: false }] }], selectedMealCount: [{ type: Input, args: [{ isSignal: true, alias: "selectedMealCount", required: false }] }], specialServices: [{ type: Input, args: [{ isSignal: true, alias: "specialServices", required: false }] }], seatCharges: [{ type: Input, args: [{ isSignal: true, alias: "seatCharges", required: false }] }], seatPaxCount: [{ type: Input, args: [{ isSignal: true, alias: "seatPaxCount", required: false }] }], assignedSeatsSummary: [{ type: Input, args: [{ isSignal: true, alias: "assignedSeatsSummary", required: false }] }], addonSegments: [{ type: Input, args: [{ isSignal: true, alias: "addonSegments", required: false }] }], showCoupon: [{ type: Input, args: [{ isSignal: true, alias: "showCoupon", required: false }] }], appliedCoupon: [{ type: Input, args: [{ isSignal: true, alias: "appliedCoupon", required: false }] }], couponDiscount: [{ type: Input, args: [{ isSignal: true, alias: "couponDiscount", required: false }] }], couponMessage: [{ type: Input, args: [{ isSignal: true, alias: "couponMessage", required: false }] }], totalLabel: [{ type: Input, args: [{ isSignal: true, alias: "totalLabel", required: false }] }], totalSub: [{ type: Input, args: [{ isSignal: true, alias: "totalSub", required: false }] }], grandTotal: [{ type: Input, args: [{ isSignal: true, alias: "grandTotal", required: false }] }], applyCouponRequest: [{ type: Output, args: ["applyCouponRequest"] }], removeCouponRequest: [{ type: Output, args: ["removeCouponRequest"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FareSummarySidebarComponent, { className: "FareSummarySidebarComponent", filePath: "src/app/shared/components/fare-summary-sidebar/fare-summary-sidebar.component.ts", lineNumber: 60 });
})();

export {
  EnvironmentService,
  FareSummarySidebarComponent
};
//# debugId=3966998f-9aff-5488-8713-16f1cd5907ad
//# sourceMappingURL=chunk-ZBFJZBBW.js.map
