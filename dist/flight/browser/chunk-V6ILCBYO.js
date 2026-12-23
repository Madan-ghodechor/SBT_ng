import {
  CommonModule
} from "./chunk-IQY4SCLO.js";
import {
  Component,
  Input,
  Output,
  computed,
  effect,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UAXFDH4S.js";

// src/app/shared/components/fullscreen-booking-loader/fullscreen-booking-loader.component.ts
function FullscreenBookingLoaderComponent_Conditional_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "h3", 19);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.message());
  }
}
function FullscreenBookingLoaderComponent_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.currentSubText());
  }
}
function FullscreenBookingLoaderComponent_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 21);
    \u0275\u0275domElement(1, "div", 22);
    \u0275\u0275domElementEnd();
  }
}
function FullscreenBookingLoaderComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 5)(6, "span", 6);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 7);
    \u0275\u0275domElement(9, "span", 8)(10, "span", 9);
    \u0275\u0275domElementStart(11, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(12, "svg", 11);
    \u0275\u0275domElement(13, "path", 12);
    \u0275\u0275domElementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275domElement(14, "span", 8);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "span", 6);
    \u0275\u0275text(16);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(17, "div", 13);
    \u0275\u0275domElement(18, "span", 14)(19, "span", 15)(20, "span", 16);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "div", 17)(22, "div", 18);
    \u0275\u0275domElement(23, "span")(24, "span")(25, "span")(26, "span");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(27, FullscreenBookingLoaderComponent_Conditional_0_Conditional_27_Template, 2, 1, "h3", 19);
    \u0275\u0275conditionalCreate(28, FullscreenBookingLoaderComponent_Conditional_0_Conditional_28_Template, 2, 1, "p", 20);
    \u0275\u0275conditionalCreate(29, FullscreenBookingLoaderComponent_Conditional_0_Conditional_29_Template, 2, 0, "div", 21);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("with-blur", ctx_r0.backdropBlur())("is-closing", ctx_r0.closing());
    \u0275\u0275attribute("aria-label", ctx_r0.message());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.badgeText());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.originCode());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.destinationCode());
    \u0275\u0275advance(11);
    \u0275\u0275conditional(ctx_r0.message() ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.currentSubText() ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showProgressBar() ? 29 : -1);
  }
}
var FullscreenBookingLoaderComponent = class _FullscreenBookingLoaderComponent {
  visible = input(
    false,
    ...ngDevMode ? [{ debugName: "visible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  message = input(
    "Confirming Your Booking...",
    ...ngDevMode ? [{ debugName: "message" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subMessage = input(
    "Securing seats and generating your e-ticket",
    ...ngDevMode ? [{ debugName: "subMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subMessages = input(
    [],
    ...ngDevMode ? [{ debugName: "subMessages" }] : (
      /* istanbul ignore next */
      []
    )
  );
  badgeText = input(
    "E-Ticket Issuance",
    ...ngDevMode ? [{ debugName: "badgeText" }] : (
      /* istanbul ignore next */
      []
    )
  );
  originCode = input(
    "DEL",
    ...ngDevMode ? [{ debugName: "originCode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  destinationCode = input(
    "BOM",
    ...ngDevMode ? [{ debugName: "destinationCode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  duration = input(
    null,
    ...ngDevMode ? [{ debugName: "duration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  backdropBlur = input(
    true,
    ...ngDevMode ? [{ debugName: "backdropBlur" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showProgressBar = input(
    true,
    ...ngDevMode ? [{ debugName: "showProgressBar" }] : (
      /* istanbul ignore next */
      []
    )
  );
  closed = output();
  rendered = signal(
    false,
    ...ngDevMode ? [{ debugName: "rendered" }] : (
      /* istanbul ignore next */
      []
    )
  );
  closing = signal(
    false,
    ...ngDevMode ? [{ debugName: "closing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeStepIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activeStepIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeSubMessages = computed(
    () => {
      const list = this.subMessages().map((item) => item.trim()).filter(Boolean).slice(0, 4);
      if (list.length > 0)
        return list;
      const single = this.subMessage().trim();
      return single ? [single] : [];
    },
    ...ngDevMode ? [{ debugName: "activeSubMessages" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentSubText = computed(
    () => {
      const list = this.activeSubMessages();
      if (list.length === 0)
        return "";
      const idx = Math.min(this.activeStepIndex(), list.length - 1);
      return list[idx];
    },
    ...ngDevMode ? [{ debugName: "currentSubText" }] : (
      /* istanbul ignore next */
      []
    )
  );
  stepTimer = null;
  durationTimer = null;
  closeTimer = null;
  constructor() {
    effect(() => {
      const isVisible = this.visible();
      untracked(() => {
        if (isVisible) {
          this.open();
        } else if (this.rendered()) {
          this.startClosing();
        }
      });
    });
  }
  ngOnDestroy() {
    this.clearTimers();
  }
  open() {
    this.clearTimers();
    this.closing.set(false);
    this.rendered.set(true);
    this.activeStepIndex.set(0);
    const steps = this.activeSubMessages();
    if (steps.length > 1) {
      this.stepTimer = setInterval(() => {
        this.activeStepIndex.update((idx) => (idx + 1) % steps.length);
      }, 2200);
    }
    const dur = this.duration();
    if (dur && dur > 0) {
      this.durationTimer = setTimeout(() => {
        this.startClosing();
      }, dur);
    }
  }
  startClosing() {
    if (!this.rendered() || this.closing())
      return;
    this.clearTimers();
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.rendered.set(false);
      this.closing.set(false);
      this.closed.emit();
    }, 240);
  }
  clearTimers() {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.durationTimer) {
      clearTimeout(this.durationTimer);
      this.durationTimer = null;
    }
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }
  static \u0275fac = function FullscreenBookingLoaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FullscreenBookingLoaderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FullscreenBookingLoaderComponent, selectors: [["app-fullscreen-booking-loader"]], inputs: { visible: [1, "visible"], message: [1, "message"], subMessage: [1, "subMessage"], subMessages: [1, "subMessages"], badgeText: [1, "badgeText"], originCode: [1, "originCode"], destinationCode: [1, "destinationCode"], duration: [1, "duration"], backdropBlur: [1, "backdropBlur"], showProgressBar: [1, "showProgressBar"] }, outputs: { closed: "closed" }, decls: 1, vars: 1, consts: [["role", "dialog", "aria-modal", "true", "aria-live", "polite", 1, "booking-loader-backdrop", 3, "with-blur", "is-closing"], ["role", "dialog", "aria-modal", "true", "aria-live", "polite", 1, "booking-loader-backdrop"], [1, "ticket-loader-card"], [1, "ticket-head"], [1, "ticket-badge"], ["aria-hidden", "true", 1, "ticket-route-row"], [1, "route-code"], [1, "route-flight-track"], [1, "track-dot"], [1, "track-line"], [1, "track-plane"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "currentColor"], ["d", "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"], ["aria-hidden", "true", 1, "ticket-perforation"], [1, "notch", "left"], [1, "dash-line"], [1, "notch", "right"], [1, "ticket-body"], ["aria-hidden", "true", 1, "status-wave"], [1, "loader-title"], [1, "loader-subtitle"], ["aria-hidden", "true", 1, "loader-progress-track"], [1, "loader-progress-bar"]], template: function FullscreenBookingLoaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, FullscreenBookingLoaderComponent_Conditional_0_Template, 30, 11, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.rendered() ? 0 : -1);
    }
  }, dependencies: [CommonModule], styles: ['\n.booking-loader-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9998;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  background: color-mix(in srgb, var(--%NS%bg-hero-start) 62%, transparent);\n  animation: _ngcontent-%COMP%_blFadeIn 0.22s ease forwards;\n}\n.booking-loader-backdrop.with-blur[_ngcontent-%COMP%] {\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n}\n.booking-loader-backdrop.is-closing[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_blFadeOut 0.24s ease forwards;\n}\n.booking-loader-backdrop.is-closing[_ngcontent-%COMP%]   .ticket-loader-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_blCardOut 0.24s ease forwards;\n}\n.ticket-loader-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n  background: transparent;\n  border-radius: 18px;\n  filter: drop-shadow(0 22px 44px color-mix(in srgb, var(--%NS%bg-hero-start) 42%, transparent));\n  animation: _ngcontent-%COMP%_blCardIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.ticket-head[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  padding: 1.15rem 1.35rem 1rem;\n  border-radius: 18px 18px 0 0;\n  border: 1px solid color-mix(in srgb, var(--%NS%color-primary) 45%, transparent);\n  border-bottom: none;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 0.68rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 0.18rem 0.6rem;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.2);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  color: #ffffff;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%]   .route-code[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  font-weight: 900;\n  letter-spacing: 0.8px;\n  color: #ffffff;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%]   .route-flight-track[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  height: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%]   .route-flight-track[_ngcontent-%COMP%]   .track-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.9);\n  z-index: 1;\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%]   .route-flight-track[_ngcontent-%COMP%]   .track-line[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 6px;\n  right: 6px;\n  top: 50%;\n  border-top: 2px dashed rgba(255, 255, 255, 0.48);\n  transform: translateY(-50%);\n}\n.ticket-head[_ngcontent-%COMP%]   .ticket-route-row[_ngcontent-%COMP%]   .route-flight-track[_ngcontent-%COMP%]   .track-plane[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 12%;\n  transform: translate(-50%, -50%) rotate(90deg);\n  color: #ffffff;\n  display: inline-flex;\n  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.25));\n  animation: _ngcontent-%COMP%_blPlaneGlide 2.2s ease-in-out infinite;\n}\n.ticket-perforation[_ngcontent-%COMP%] {\n  position: relative;\n  height: 22px;\n  display: flex;\n  align-items: center;\n  background:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      var(--%NS%bg-card) 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      var(--%NS%bg-card) 10.5px) right center/51% 100% no-repeat;\n}\n.ticket-perforation[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to bottom,\n      color-mix(in srgb, var(--%NS%color-primary) 14%, transparent),\n      transparent 45%);\n  pointer-events: none;\n  -webkit-mask:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      #000 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      #000 10.5px) right center/51% 100% no-repeat;\n  mask:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      #000 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      #000 10.5px) right center/51% 100% no-repeat;\n}\n.ticket-perforation[_ngcontent-%COMP%]   .dash-line[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  width: 100%;\n  height: 2px;\n  margin: 0 18px;\n  background-image:\n    repeating-linear-gradient(\n      to right,\n      var(--%NS%color-primary-border) 0 6px,\n      transparent 6px 12px);\n}\n.ticket-perforation[_ngcontent-%COMP%]   .notch[_ngcontent-%COMP%] {\n  display: none;\n}\n.ticket-body[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-top: none;\n  border-radius: 0 0 18px 18px;\n  padding: 0.75rem 1.35rem 1.35rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.55rem;\n}\n.ticket-body[_ngcontent-%COMP%]   .status-wave[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 4px;\n  height: 22px;\n  margin-bottom: 0.15rem;\n}\n.ticket-body[_ngcontent-%COMP%]   .status-wave[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 4px;\n  height: 8px;\n  border-radius: 999px;\n  background: var(--%NS%primary-gradient);\n  animation: _ngcontent-%COMP%_blWave 1.05s ease-in-out infinite;\n}\n.ticket-body[_ngcontent-%COMP%]   .status-wave[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.15s;\n}\n.ticket-body[_ngcontent-%COMP%]   .status-wave[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.3s;\n}\n.ticket-body[_ngcontent-%COMP%]   .status-wave[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.45s;\n}\n.ticket-body[_ngcontent-%COMP%]   .loader-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-family-base);\n  font-size: 1.06rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n  line-height: 1.3;\n}\n.ticket-body[_ngcontent-%COMP%]   .loader-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-family-base);\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--%NS%text-muted);\n  line-height: 1.4;\n  min-height: 1.25em;\n}\n.ticket-body[_ngcontent-%COMP%]   .loader-progress-track[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4px;\n  margin-top: 0.35rem;\n  border-radius: 999px;\n  background: var(--%NS%color-primary-light);\n  overflow: hidden;\n}\n.ticket-body[_ngcontent-%COMP%]   .loader-progress-track[_ngcontent-%COMP%]   .loader-progress-bar[_ngcontent-%COMP%] {\n  width: 45%;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--%NS%primary-gradient);\n  animation: _ngcontent-%COMP%_blProgressSlide 1.35s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_blPlaneGlide {\n  0% {\n    left: 12%;\n  }\n  50% {\n    left: 88%;\n  }\n  100% {\n    left: 12%;\n  }\n}\n@keyframes _ngcontent-%COMP%_blWave {\n  0%, 100% {\n    height: 7px;\n    opacity: 0.55;\n  }\n  50% {\n    height: 20px;\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_blProgressSlide {\n  0% {\n    transform: translateX(-110%);\n  }\n  100% {\n    transform: translateX(240%);\n  }\n}\n@keyframes _ngcontent-%COMP%_blFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_blFadeOut {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_blCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_blCardOut {\n  from {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(6px) scale(0.97);\n  }\n}\n/*# sourceMappingURL=fullscreen-booking-loader.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FullscreenBookingLoaderComponent, [{
    type: Component,
    args: [{ selector: "app-fullscreen-booking-loader", standalone: true, imports: [CommonModule], template: '@if (rendered()) {\n  <div\n    class="booking-loader-backdrop"\n    [class.with-blur]="backdropBlur()"\n    [class.is-closing]="closing()"\n    role="dialog"\n    aria-modal="true"\n    aria-live="polite"\n    [attr.aria-label]="message()"\n  >\n    <div class="ticket-loader-card">\n      <!-- Top Boarding-Pass Header -->\n      <div class="ticket-head">\n        <span class="ticket-badge">{{ badgeText() }}</span>\n        <div class="ticket-route-row" aria-hidden="true">\n          <span class="route-code">{{ originCode() }}</span>\n          <div class="route-flight-track">\n            <span class="track-dot"></span>\n            <span class="track-line"></span>\n            <span class="track-plane">\n              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">\n                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>\n              </svg>\n            </span>\n            <span class="track-dot"></span>\n          </div>\n          <span class="route-code">{{ destinationCode() }}</span>\n        </div>\n      </div>\n\n      <!-- Perforated Ticket Stub Divider -->\n      <div class="ticket-perforation" aria-hidden="true">\n        <span class="notch left"></span>\n        <span class="dash-line"></span>\n        <span class="notch right"></span>\n      </div>\n\n      <!-- Bottom Status & Animated Shimmer Stub -->\n      <div class="ticket-body">\n        <div class="status-wave" aria-hidden="true">\n          <span></span>\n          <span></span>\n          <span></span>\n          <span></span>\n        </div>\n\n        @if (message()) {\n          <h3 class="loader-title">{{ message() }}</h3>\n        }\n\n        @if (currentSubText()) {\n          <p class="loader-subtitle">{{ currentSubText() }}</p>\n        }\n\n        @if (showProgressBar()) {\n          <div class="loader-progress-track" aria-hidden="true">\n            <div class="loader-progress-bar"></div>\n          </div>\n        }\n      </div>\n    </div>\n  </div>\n}\n', styles: ['/* src/app/shared/components/fullscreen-booking-loader/fullscreen-booking-loader.component.scss */\n.booking-loader-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 9998;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  background: color-mix(in srgb, var(--bg-hero-start) 62%, transparent);\n  animation: blFadeIn 0.22s ease forwards;\n}\n.booking-loader-backdrop.with-blur {\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n}\n.booking-loader-backdrop.is-closing {\n  animation: blFadeOut 0.24s ease forwards;\n}\n.booking-loader-backdrop.is-closing .ticket-loader-card {\n  animation: blCardOut 0.24s ease forwards;\n}\n.ticket-loader-card {\n  width: 100%;\n  max-width: 400px;\n  background: transparent;\n  border-radius: 18px;\n  filter: drop-shadow(0 22px 44px color-mix(in srgb, var(--bg-hero-start) 42%, transparent));\n  animation: blCardIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.ticket-head {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  padding: 1.15rem 1.35rem 1rem;\n  border-radius: 18px 18px 0 0;\n  border: 1px solid color-mix(in srgb, var(--color-primary) 45%, transparent);\n  border-bottom: none;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.ticket-head .ticket-badge {\n  align-self: flex-start;\n  font-size: 0.68rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 0.18rem 0.6rem;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.2);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  color: #ffffff;\n}\n.ticket-head .ticket-route-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.ticket-head .ticket-route-row .route-code {\n  font-size: 1.35rem;\n  font-weight: 900;\n  letter-spacing: 0.8px;\n  color: #ffffff;\n}\n.ticket-head .ticket-route-row .route-flight-track {\n  position: relative;\n  flex: 1;\n  height: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ticket-head .ticket-route-row .route-flight-track .track-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.9);\n  z-index: 1;\n}\n.ticket-head .ticket-route-row .route-flight-track .track-line {\n  position: absolute;\n  left: 6px;\n  right: 6px;\n  top: 50%;\n  border-top: 2px dashed rgba(255, 255, 255, 0.48);\n  transform: translateY(-50%);\n}\n.ticket-head .ticket-route-row .route-flight-track .track-plane {\n  position: absolute;\n  top: 50%;\n  left: 12%;\n  transform: translate(-50%, -50%) rotate(90deg);\n  color: #ffffff;\n  display: inline-flex;\n  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.25));\n  animation: blPlaneGlide 2.2s ease-in-out infinite;\n}\n.ticket-perforation {\n  position: relative;\n  height: 22px;\n  display: flex;\n  align-items: center;\n  background:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      var(--bg-card) 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      var(--bg-card) 10.5px) right center/51% 100% no-repeat;\n}\n.ticket-perforation::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to bottom,\n      color-mix(in srgb, var(--color-primary) 14%, transparent),\n      transparent 45%);\n  pointer-events: none;\n  -webkit-mask:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      #000 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      #000 10.5px) right center/51% 100% no-repeat;\n  mask:\n    radial-gradient(\n      circle at 0 50%,\n      transparent 10px,\n      #000 10.5px) left center/51% 100% no-repeat,\n    radial-gradient(\n      circle at 100% 50%,\n      transparent 10px,\n      #000 10.5px) right center/51% 100% no-repeat;\n}\n.ticket-perforation .dash-line {\n  position: relative;\n  z-index: 1;\n  width: 100%;\n  height: 2px;\n  margin: 0 18px;\n  background-image:\n    repeating-linear-gradient(\n      to right,\n      var(--color-primary-border) 0 6px,\n      transparent 6px 12px);\n}\n.ticket-perforation .notch {\n  display: none;\n}\n.ticket-body {\n  background: var(--bg-card);\n  border: 1px solid var(--color-primary-border);\n  border-top: none;\n  border-radius: 0 0 18px 18px;\n  padding: 0.75rem 1.35rem 1.35rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.55rem;\n}\n.ticket-body .status-wave {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 4px;\n  height: 22px;\n  margin-bottom: 0.15rem;\n}\n.ticket-body .status-wave span {\n  width: 4px;\n  height: 8px;\n  border-radius: 999px;\n  background: var(--primary-gradient);\n  animation: blWave 1.05s ease-in-out infinite;\n}\n.ticket-body .status-wave span:nth-child(2) {\n  animation-delay: 0.15s;\n}\n.ticket-body .status-wave span:nth-child(3) {\n  animation-delay: 0.3s;\n}\n.ticket-body .status-wave span:nth-child(4) {\n  animation-delay: 0.45s;\n}\n.ticket-body .loader-title {\n  margin: 0;\n  font-family: var(--font-family-base);\n  font-size: 1.06rem;\n  font-weight: 800;\n  color: var(--text-title);\n  line-height: 1.3;\n}\n.ticket-body .loader-subtitle {\n  margin: 0;\n  font-family: var(--font-family-base);\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text-muted);\n  line-height: 1.4;\n  min-height: 1.25em;\n}\n.ticket-body .loader-progress-track {\n  width: 100%;\n  height: 4px;\n  margin-top: 0.35rem;\n  border-radius: 999px;\n  background: var(--color-primary-light);\n  overflow: hidden;\n}\n.ticket-body .loader-progress-track .loader-progress-bar {\n  width: 45%;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--primary-gradient);\n  animation: blProgressSlide 1.35s ease-in-out infinite;\n}\n@keyframes blPlaneGlide {\n  0% {\n    left: 12%;\n  }\n  50% {\n    left: 88%;\n  }\n  100% {\n    left: 12%;\n  }\n}\n@keyframes blWave {\n  0%, 100% {\n    height: 7px;\n    opacity: 0.55;\n  }\n  50% {\n    height: 20px;\n    opacity: 1;\n  }\n}\n@keyframes blProgressSlide {\n  0% {\n    transform: translateX(-110%);\n  }\n  100% {\n    transform: translateX(240%);\n  }\n}\n@keyframes blFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes blFadeOut {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n@keyframes blCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes blCardOut {\n  from {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(6px) scale(0.97);\n  }\n}\n/*# sourceMappingURL=fullscreen-booking-loader.component.css.map */\n'] }]
  }], () => [], { visible: [{ type: Input, args: [{ isSignal: true, alias: "visible", required: false }] }], message: [{ type: Input, args: [{ isSignal: true, alias: "message", required: false }] }], subMessage: [{ type: Input, args: [{ isSignal: true, alias: "subMessage", required: false }] }], subMessages: [{ type: Input, args: [{ isSignal: true, alias: "subMessages", required: false }] }], badgeText: [{ type: Input, args: [{ isSignal: true, alias: "badgeText", required: false }] }], originCode: [{ type: Input, args: [{ isSignal: true, alias: "originCode", required: false }] }], destinationCode: [{ type: Input, args: [{ isSignal: true, alias: "destinationCode", required: false }] }], duration: [{ type: Input, args: [{ isSignal: true, alias: "duration", required: false }] }], backdropBlur: [{ type: Input, args: [{ isSignal: true, alias: "backdropBlur", required: false }] }], showProgressBar: [{ type: Input, args: [{ isSignal: true, alias: "showProgressBar", required: false }] }], closed: [{ type: Output, args: ["closed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FullscreenBookingLoaderComponent, { className: "FullscreenBookingLoaderComponent", filePath: "src/app/shared/components/fullscreen-booking-loader/fullscreen-booking-loader.component.ts", lineNumber: 11 });
})();

export {
  FullscreenBookingLoaderComponent
};
//# debugId=2926d234-9354-52c2-8bec-5f926f4c1605
//# sourceMappingURL=chunk-V6ILCBYO.js.map
