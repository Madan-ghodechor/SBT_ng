import {
  BookingService
} from "./chunk-HBQIEWVA.js";
import {
  FlightService
} from "./chunk-WYMJVCAS.js";
import "./chunk-L5FZKIJX.js";
import {
  CurrencyFormatPipe
} from "./chunk-TK2NVON2.js";
import {
  Router
} from "./chunk-4G7NO3WO.js";
import {
  CommonModule
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  Input,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-R7SIHSNF.js";

// src/app/shared/components/price-summary-card/price-summary-card.component.ts
function PriceSummaryCardComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 3)(1, "span");
    \u0275\u0275text(2, "Discount (Coupon Applied)");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("- ", \u0275\u0275pipeBind2(5, 1, ctx_r0.discount(), ctx_r0.currency()));
  }
}
var PriceSummaryCardComponent = class _PriceSummaryCardComponent {
  baseFare = input(
    0,
    ...ngDevMode ? [{ debugName: "baseFare" }] : (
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
  discount = input(
    0,
    ...ngDevMode ? [{ debugName: "discount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalAmount = input(
    0,
    ...ngDevMode ? [{ debugName: "totalAmount" }] : (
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
  static \u0275fac = function PriceSummaryCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PriceSummaryCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PriceSummaryCardComponent, selectors: [["app-price-summary-card"]], inputs: { baseFare: [1, "baseFare"], taxes: [1, "taxes"], discount: [1, "discount"], totalAmount: [1, "totalAmount"], currency: [1, "currency"] }, decls: 23, vars: 13, consts: [[1, "price-summary-card"], [1, "card-title"], [1, "fare-row"], [1, "fare-row", "discount"], [1, "fare-row", "total"], [1, "total-price"]], template: function PriceSummaryCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "h3", 1);
      \u0275\u0275text(2, "Fare Summary");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "div", 2)(4, "span");
      \u0275\u0275text(5, "Base Fare");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(6, "span");
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "currencyFormat");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "div", 2)(10, "span");
      \u0275\u0275text(11, "Taxes & Surcharges");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "span");
      \u0275\u0275text(13);
      \u0275\u0275pipe(14, "currencyFormat");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(15, PriceSummaryCardComponent_Conditional_15_Template, 6, 4, "div", 3);
      \u0275\u0275domElement(16, "hr");
      \u0275\u0275domElementStart(17, "div", 4)(18, "strong");
      \u0275\u0275text(19, "Total Amount");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "strong", 5);
      \u0275\u0275text(21);
      \u0275\u0275pipe(22, "currencyFormat");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 4, ctx.baseFare(), ctx.currency()));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 7, ctx.taxes(), ctx.currency()));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.discount() > 0 ? 15 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(22, 10, ctx.totalAmount(), ctx.currency()));
    }
  }, dependencies: [CurrencyFormatPipe], styles: ["\n.price-summary-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.price-summary-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  margin-top: 0;\n  margin-bottom: 1rem;\n  color: #1e293b;\n}\n.price-summary-card[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.6rem;\n  font-size: 0.9rem;\n  color: #475569;\n}\n.price-summary-card[_ngcontent-%COMP%]   .fare-row.discount[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.price-summary-card[_ngcontent-%COMP%]   .fare-row.total[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  color: #0f172a;\n  margin-top: 0.6rem;\n}\n.price-summary-card[_ngcontent-%COMP%]   .fare-row.total[_ngcontent-%COMP%]   .total-price[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.price-summary-card[_ngcontent-%COMP%]   hr[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 1px dashed #cbd5e1;\n  margin: 0.75rem 0;\n}\n/*# sourceMappingURL=price-summary-card.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PriceSummaryCardComponent, [{
    type: Component,
    args: [{ selector: "app-price-summary-card", standalone: true, imports: [CurrencyFormatPipe], template: `
    <div class="price-summary-card">
      <h3 class="card-title">Fare Summary</h3>
      <div class="fare-row">
        <span>Base Fare</span>
        <span>{{ baseFare() | currencyFormat: currency() }}</span>
      </div>
      <div class="fare-row">
        <span>Taxes & Surcharges</span>
        <span>{{ taxes() | currencyFormat: currency() }}</span>
      </div>
      @if (discount() > 0) {
        <div class="fare-row discount">
          <span>Discount (Coupon Applied)</span>
          <span>- {{ discount() | currencyFormat: currency() }}</span>
        </div>
      }
      <hr />
      <div class="fare-row total">
        <strong>Total Amount</strong>
        <strong class="total-price">{{ totalAmount() | currencyFormat: currency() }}</strong>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;d23a502e8629698b;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\price-summary-card\\price-summary-card.component.ts */\n.price-summary-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.price-summary-card .card-title {\n  font-size: 1.1rem;\n  margin-top: 0;\n  margin-bottom: 1rem;\n  color: #1e293b;\n}\n.price-summary-card .fare-row {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.6rem;\n  font-size: 0.9rem;\n  color: #475569;\n}\n.price-summary-card .fare-row.discount {\n  color: #16a34a;\n}\n.price-summary-card .fare-row.total {\n  font-size: 1.05rem;\n  color: #0f172a;\n  margin-top: 0.6rem;\n}\n.price-summary-card .fare-row.total .total-price {\n  color: #d97706;\n}\n.price-summary-card hr {\n  border: none;\n  border-top: 1px dashed #cbd5e1;\n  margin: 0.75rem 0;\n}\n/*# sourceMappingURL=price-summary-card.component.css.map */\n"] }]
  }], null, { baseFare: [{ type: Input, args: [{ isSignal: true, alias: "baseFare", required: false }] }], taxes: [{ type: Input, args: [{ isSignal: true, alias: "taxes", required: false }] }], discount: [{ type: Input, args: [{ isSignal: true, alias: "discount", required: false }] }], totalAmount: [{ type: Input, args: [{ isSignal: true, alias: "totalAmount", required: false }] }], currency: [{ type: Input, args: [{ isSignal: true, alias: "currency", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PriceSummaryCardComponent, { className: "PriceSummaryCardComponent", filePath: "src/app/shared/components/price-summary-card/price-summary-card.component.ts", lineNumber: 73 });
})();

// src/app/features/booking/booking.component.ts
function BookingComponent_Conditional_46_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Ref: ", d_r1.bookingKey, " ");
  }
}
function BookingComponent_Conditional_46_For_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F511} ", p_r2.passengerKey, " ");
  }
}
function BookingComponent_Conditional_46_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, BookingComponent_Conditional_46_For_16_Conditional_6_Template, 2, 1, "span", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    const \u0275$index_106_r3 = ctx.$index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate4("", \u0275$index_106_r3 + 1, ". ", p_r2.title, " ", p_r2.firstName, " ", p_r2.lastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", p_r2.type, ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r2.passengerKey ? 6 : -1);
  }
}
function BookingComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 26)(2, "h3", 27);
    \u0275\u0275text(3, "Flight Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, BookingComponent_Conditional_46_Conditional_4_Template, 2, 1, "span", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p")(6, "strong");
    \u0275\u0275text(7, "Contact:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 29);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 30)(12, "h3", 31);
    \u0275\u0275text(13, "Confirmed Travellers (Mapped Backend Keys)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 32);
    \u0275\u0275repeaterCreate(15, BookingComponent_Conditional_46_For_16_Template, 7, 6, "div", 33, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275conditional(d_r1.bookingKey ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", d_r1.contactEmail, " \u2022 ", d_r1.contactPhone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", d_r1.passengers.length, " Passenger", d_r1.passengers.length > 1 ? "s" : "", " | All mapped with unique backend keys");
    \u0275\u0275advance(5);
    \u0275\u0275repeater(d_r1.passengers);
  }
}
function BookingComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "h3");
    \u0275\u0275text(2, "Flight Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p")(4, "strong");
    \u0275\u0275text(5, "Delhi (DEL) \u2192 Mumbai (BOM)");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " | IndiGo (6E-204)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 29);
    \u0275\u0275text(8, "Economy Class | 1 Adult | Non-Stop (2h 10m)");
    \u0275\u0275elementEnd()();
  }
}
function BookingComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Submitting Booking...");
    \u0275\u0275elementEnd();
  }
}
function BookingComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "PROCEED TO PAYMENT \u2192");
    \u0275\u0275elementEnd();
  }
}
var BookingComponent = class _BookingComponent {
  Math = Math;
  router = inject(Router);
  bookingService = inject(BookingService);
  flightService = inject(FlightService);
  draft = signal(
    null,
    ...ngDevMode ? [{ debugName: "draft" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isCreatingBooking = signal(
    false,
    ...ngDevMode ? [{ debugName: "isCreatingBooking" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    const savedDraft = this.bookingService.currentBookingDraft() || history.state?.bookingDraft || null;
    if (savedDraft) {
      this.draft.set(savedDraft);
    }
  }
  proceedToPayment() {
    const currentDraft = this.draft();
    const amount = currentDraft?.totalAmount || 5050;
    const ref = currentDraft?.bookingKey || "BK-" + Date.now();
    if (currentDraft) {
      this.isCreatingBooking.set(true);
      this.bookingService.createBooking(currentDraft).subscribe({
        next: (response) => {
          this.isCreatingBooking.set(false);
          this.router.navigate(["/payments"], {
            queryParams: {
              amount,
              ref: response?.data?.bookingReferenceNumber || ref
            }
          });
        },
        error: () => {
          this.isCreatingBooking.set(false);
          this.router.navigate(["/payments"], {
            queryParams: { amount, ref }
          });
        }
      });
    } else {
      this.router.navigate(["/payments"], {
        queryParams: { amount: 5050, ref }
      });
    }
  }
  backToFlightSelection() {
    this.router.navigate(["/flights/results"]);
  }
  backToPassengerDetails() {
    const flightId = this.draft()?.referenceId || "FL-101";
    this.router.navigate(["/flights/passenger-details", flightId]);
  }
  onPrevStep() {
    this.backToPassengerDetails();
  }
  onNextStep() {
    this.proceedToPayment();
  }
  static \u0275fac = function BookingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingComponent, selectors: [["app-booking"]], decls: 66, vars: 8, consts: [[1, "booking-page-container"], [1, "mmt-stepper-wrapper"], ["type", "button", "title", "Back to Passenger Details & Seat Selection", 1, "btn-stepper-nav", "prev", 3, "click"], [1, "nav-arrow"], [1, "nav-text"], [1, "mmt-stepper-bar"], ["title", "Step 1: Flight Selection", 1, "step", "completed", 2, "cursor", "pointer", 3, "click"], [1, "step-num"], [1, "step-label"], [1, "step-divider", "active"], ["title", "Step 2: Review Itinerary", 1, "step", "completed", 2, "cursor", "pointer", 3, "click"], ["title", "Step 3: Passenger Details", 1, "step", "completed", 2, "cursor", "pointer", 3, "click"], ["title", "Step 4: Seat Selection", 1, "step", "completed", 2, "cursor", "pointer", 3, "click"], ["title", "Step 5: Payment & Booking", 1, "step", "active"], ["type", "button", "title", "Proceed to Payment Gateway", 1, "btn-stepper-nav", "next", 3, "click", "disabled"], [1, "booking-layout"], [1, "main-column"], [1, "card", "trip-summary-card"], [1, "card", "protection-card", 2, "margin-top", "1rem"], [1, "insurance-option"], ["type", "checkbox", "checked", ""], [1, "action-row", 2, "margin-top", "1.5rem", "display", "flex", "gap", "1rem", "align-items", "center"], ["type", "button", 1, "btn-step-prev", 2, "padding", "0.85rem 1.5rem", "font-weight", "700", "background", "#f8fafc", "border", "1px solid #cbd5e1", "border-radius", "6px", "cursor", "pointer", "color", "#475569", 3, "click"], ["type", "button", 1, "btn-proceed", 2, "flex", "1", 3, "click", "disabled"], [1, "summary-column"], [3, "baseFare", "taxes", "totalAmount", "currency"], [1, "card-header-row", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "0.5rem"], [2, "margin", "0"], [2, "font-size", "11px", "background", "#e0f2fe", "color", "#0369a1", "padding", "2px 8px", "border-radius", "12px", "font-weight", "700", "font-family", "monospace"], [1, "meta"], [1, "card", "passengers-summary-card", 2, "margin-top", "1rem", "background", "#ffffff", "border", "1px solid #e2e8f0", "border-radius", "8px", "padding", "1.25rem"], [2, "margin", "0 0 0.75rem", "font-size", "1.1rem", "color", "#0f172a"], [2, "display", "flex", "flex-direction", "column", "gap", "0.65rem"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "background", "#f8fafc", "border", "1px solid #e2e8f0", "border-radius", "6px", "padding", "8px 12px", "font-size", "13px"], [2, "font-size", "11px", "color", "#64748b", "margin-left", "6px"], [2, "font-family", "monospace", "font-size", "11px", "color", "#0284c7", "background", "#ffffff", "border", "1px solid #cbd5e1", "padding", "2px 8px", "border-radius", "4px", "font-weight", "700"]], template: function BookingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function BookingComponent_Template_button_click_2_listener() {
        return ctx.onPrevStep();
      });
      \u0275\u0275elementStart(3, "span", 3);
      \u0275\u0275text(4, "\u2190");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 4);
      \u0275\u0275text(6, "Prev");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6);
      \u0275\u0275listener("click", function BookingComponent_Template_div_click_8_listener() {
        return ctx.backToFlightSelection();
      });
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12, "Flight Selection");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(13, "div", 9);
      \u0275\u0275elementStart(14, "div", 10);
      \u0275\u0275listener("click", function BookingComponent_Template_div_click_14_listener() {
        return ctx.backToPassengerDetails();
      });
      \u0275\u0275elementStart(15, "span", 7);
      \u0275\u0275text(16, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 8);
      \u0275\u0275text(18, "Review Itinerary");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(19, "div", 9);
      \u0275\u0275elementStart(20, "div", 11);
      \u0275\u0275listener("click", function BookingComponent_Template_div_click_20_listener() {
        return ctx.backToPassengerDetails();
      });
      \u0275\u0275elementStart(21, "span", 7);
      \u0275\u0275text(22, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span", 8);
      \u0275\u0275text(24, "Passenger Details");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(25, "div", 9);
      \u0275\u0275elementStart(26, "div", 12);
      \u0275\u0275listener("click", function BookingComponent_Template_div_click_26_listener() {
        return ctx.backToPassengerDetails();
      });
      \u0275\u0275elementStart(27, "span", 7);
      \u0275\u0275text(28, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 8);
      \u0275\u0275text(30, "Seat Selection");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(31, "div", 9);
      \u0275\u0275elementStart(32, "div", 13)(33, "span", 7);
      \u0275\u0275text(34, "5");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "span", 8);
      \u0275\u0275text(36, "Payment");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(37, "button", 14);
      \u0275\u0275listener("click", function BookingComponent_Template_button_click_37_listener() {
        return ctx.onNextStep();
      });
      \u0275\u0275elementStart(38, "span", 4);
      \u0275\u0275text(39, "Pay");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "span", 3);
      \u0275\u0275text(41, "\u2192");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(42, "h2");
      \u0275\u0275text(43, "Review Booking & Trip Protection");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 15)(45, "div", 16);
      \u0275\u0275conditionalCreate(46, BookingComponent_Conditional_46_Template, 17, 5)(47, BookingComponent_Conditional_47_Template, 9, 0, "div", 17);
      \u0275\u0275elementStart(48, "div", 18)(49, "h3");
      \u0275\u0275text(50, "Trip Insurance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "label", 19);
      \u0275\u0275element(52, "input", 20);
      \u0275\u0275elementStart(53, "div")(54, "strong");
      \u0275\u0275text(55, "Add Comprehensive Travel Protection");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "p");
      \u0275\u0275text(57, "Covers trip cancellation, medical emergencies, lost baggage & flight delays for just \u20B9249.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(58, "div", 21)(59, "button", 22);
      \u0275\u0275listener("click", function BookingComponent_Template_button_click_59_listener() {
        return ctx.backToPassengerDetails();
      });
      \u0275\u0275text(60, " \u2190 Back to Passenger Details ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "button", 23);
      \u0275\u0275listener("click", function BookingComponent_Template_button_click_61_listener() {
        return ctx.proceedToPayment();
      });
      \u0275\u0275conditionalCreate(62, BookingComponent_Conditional_62_Template, 2, 0, "span")(63, BookingComponent_Conditional_63_Template, 2, 0, "span");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(64, "div", 24);
      \u0275\u0275element(65, "app-price-summary-card", 25);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(37);
      \u0275\u0275property("disabled", ctx.isCreatingBooking());
      \u0275\u0275advance(9);
      \u0275\u0275conditional((tmp_1_0 = ctx.draft()) ? 46 : 47, tmp_1_0);
      \u0275\u0275advance(15);
      \u0275\u0275property("disabled", ctx.isCreatingBooking());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isCreatingBooking() ? 62 : 63);
      \u0275\u0275advance(3);
      \u0275\u0275property("baseFare", ctx.draft()?.totalAmount ? ctx.Math.round(ctx.draft().totalAmount * 0.8) : 4200)("taxes", ctx.draft()?.totalAmount ? ctx.draft().totalAmount - ctx.Math.round(ctx.draft().totalAmount * 0.8) : 850)("totalAmount", ctx.draft()?.totalAmount || 5050)("currency", ctx.draft()?.currency || "INR");
    }
  }, dependencies: [CommonModule, PriceSummaryCardComponent], styles: ['\n.booking-page-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 56px;\n  z-index: 500;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 0.65rem 1rem;\n  margin-left: -1rem;\n  margin-right: -1rem;\n  margin-top: -0.65rem;\n  margin-bottom: 1.25rem;\n  background: var(--%NS%bg-main, #f2f5f8);\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.06);\n  transition: box-shadow 0.2s ease;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #64748b;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.next[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: 1px solid var(--%NS%color-primary-dark);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.next[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%primary-gradient);\n  box-shadow: var(--%NS%shadow-hover);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]   .nav-arrow[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  line-height: 1;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-bottom: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.85rem 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  background: #f1f5f9;\n  color: #64748b;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #0f172a;\n  font-weight: 700;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step-divider[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 2px;\n  background: #e2e8f0;\n}\n.booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step-divider.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n}\n@media (max-width: 820px) {\n  .booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%] {\n    order: -1;\n    width: 100%;\n    overflow-x: auto;\n  }\n  .booking-page-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n}\n.booking-page-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.5rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-top: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  margin-bottom: 0.75rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .protection-card[_ngcontent-%COMP%]   .insurance-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  cursor: pointer;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .protection-card[_ngcontent-%COMP%]   .insurance-option[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.booking-page-container[_ngcontent-%COMP%]   .booking-layout[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%]   .btn-proceed[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.85rem 2rem;\n  font-weight: 700;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  width: 100%;\n  font-size: 1rem;\n}\n/*# sourceMappingURL=booking.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookingComponent, [{
    type: Component,
    args: [{ selector: "app-booking", standalone: true, imports: [CommonModule, PriceSummaryCardComponent], template: `<div class="booking-page-container">
  <!-- Stepper Navigation Bar with Prev & Next buttons -->
  <div class="mmt-stepper-wrapper">
    <button
      type="button"
      class="btn-stepper-nav prev"
      (click)="onPrevStep()"
      title="Back to Passenger Details & Seat Selection"
    >
      <span class="nav-arrow">&larr;</span>
      <span class="nav-text">Prev</span>
    </button>

    <div class="mmt-stepper-bar">
      <div class="step completed" (click)="backToFlightSelection()" title="Step 1: Flight Selection" style="cursor: pointer;">
        <span class="step-num">\u2713</span>
        <span class="step-label">Flight Selection</span>
      </div>
      <div class="step-divider active"></div>
      <div class="step completed" (click)="backToPassengerDetails()" title="Step 2: Review Itinerary" style="cursor: pointer;">
        <span class="step-num">\u2713</span>
        <span class="step-label">Review Itinerary</span>
      </div>
      <div class="step-divider active"></div>
      <div class="step completed" (click)="backToPassengerDetails()" title="Step 3: Passenger Details" style="cursor: pointer;">
        <span class="step-num">\u2713</span>
        <span class="step-label">Passenger Details</span>
      </div>
      <div class="step-divider active"></div>
      <div class="step completed" (click)="backToPassengerDetails()" title="Step 4: Seat Selection" style="cursor: pointer;">
        <span class="step-num">\u2713</span>
        <span class="step-label">Seat Selection</span>
      </div>
      <div class="step-divider active"></div>
      <div class="step active" title="Step 5: Payment & Booking">
        <span class="step-num">5</span>
        <span class="step-label">Payment</span>
      </div>
    </div>

    <button
      type="button"
      class="btn-stepper-nav next"
      (click)="onNextStep()"
      [disabled]="isCreatingBooking()"
      title="Proceed to Payment Gateway"
    >
      <span class="nav-text">Pay</span>
      <span class="nav-arrow">&rarr;</span>
    </button>
  </div>

  <h2>Review Booking &amp; Trip Protection</h2>
  <div class="booking-layout">
    <div class="main-column">
      @if (draft(); as d) {
        <!-- Flight & Booking Reference Summary -->
        <div class="card trip-summary-card">
          <div class="card-header-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <h3 style="margin: 0;">Flight Summary</h3>
            @if (d.bookingKey) {
              <span style="font-size: 11px; background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 12px; font-weight: 700; font-family: monospace;">
                Ref: {{ d.bookingKey }}
              </span>
            }
          </div>
          <p><strong>Contact:</strong> {{ d.contactEmail }} &bull; {{ d.contactPhone }}</p>
          <p class="meta">{{ d.passengers.length }} Passenger{{ d.passengers.length > 1 ? 's' : '' }} | All mapped with unique backend keys</p>
        </div>

        <!-- Mapped Travellers with Unique Keys -->
        <div class="card passengers-summary-card" style="margin-top: 1rem; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.25rem;">
          <h3 style="margin: 0 0 0.75rem; font-size: 1.1rem; color: #0f172a;">Confirmed Travellers (Mapped Backend Keys)</h3>
          <div style="display: flex; flex-direction: column; gap: 0.65rem;">
            @for (p of d.passengers; track $index; let idx = $index) {
              <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px; font-size: 13px;">
                <div>
                  <strong>{{ idx + 1 }}. {{ p.title }} {{ p.firstName }} {{ p.lastName }}</strong>
                  <span style="font-size: 11px; color: #64748b; margin-left: 6px;">({{ p.type }})</span>
                </div>
                @if (p.passengerKey) {
                  <span style="font-family: monospace; font-size: 11px; color: #0284c7; background: #ffffff; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 4px; font-weight: 700;">
                    \u{1F511} {{ p.passengerKey }}
                  </span>
                }
              </div>
            }
          </div>
        </div>
      } @else {
        <div class="card trip-summary-card">
          <h3>Flight Summary</h3>
          <p><strong>Delhi (DEL) \u2192 Mumbai (BOM)</strong> | IndiGo (6E-204)</p>
          <p class="meta">Economy Class | 1 Adult | Non-Stop (2h 10m)</p>
        </div>
      }

      <div class="card protection-card" style="margin-top: 1rem;">
        <h3>Trip Insurance</h3>
        <label class="insurance-option">
          <input type="checkbox" checked />
          <div>
            <strong>Add Comprehensive Travel Protection</strong>
            <p>Covers trip cancellation, medical emergencies, lost baggage &amp; flight delays for just \u20B9249.</p>
          </div>
        </label>
      </div>

      <div class="action-row" style="margin-top: 1.5rem; display: flex; gap: 1rem; align-items: center;">
        <button (click)="backToPassengerDetails()" class="btn-step-prev" type="button" style="padding: 0.85rem 1.5rem; font-weight: 700; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; cursor: pointer; color: #475569;">
          &larr; Back to Passenger Details
        </button>
        <button (click)="proceedToPayment()" [disabled]="isCreatingBooking()" class="btn-proceed" type="button" style="flex: 1;">
          @if (isCreatingBooking()) {
            <span>Submitting Booking...</span>
          } @else {
            <span>PROCEED TO PAYMENT &rarr;</span>
          }
        </button>
      </div>
    </div>

    <div class="summary-column">
      <app-price-summary-card
        [baseFare]="draft()?.totalAmount ? Math.round(draft()!.totalAmount * 0.8) : 4200"
        [taxes]="draft()?.totalAmount ? (draft()!.totalAmount - Math.round(draft()!.totalAmount * 0.8)) : 850"
        [totalAmount]="draft()?.totalAmount || 5050"
        [currency]="draft()?.currency || 'INR'" />
    </div>
  </div>
</div>
`, styles: ['/* src/app/features/booking/booking.component.scss */\n.booking-page-container {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n}\n.booking-page-container .mmt-stepper-wrapper {\n  position: sticky;\n  top: 56px;\n  z-index: 500;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 0.65rem 1rem;\n  margin-left: -1rem;\n  margin-right: -1rem;\n  margin-top: -0.65rem;\n  margin-bottom: 1.25rem;\n  background: var(--bg-main, #f2f5f8);\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.06);\n  transition: box-shadow 0.2s ease;\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav:hover:not(:disabled) {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav:active:not(:disabled) {\n  transform: translateY(0);\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav.prev {\n  color: #475569;\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav.prev:hover:not(:disabled) {\n  border-color: #64748b;\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav.next {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: 1px solid var(--color-primary-dark);\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav.next:hover:not(:disabled) {\n  background: var(--primary-gradient);\n  box-shadow: var(--shadow-hover);\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.booking-page-container .mmt-stepper-wrapper .btn-stepper-nav .nav-arrow {\n  font-size: 1.05rem;\n  line-height: 1;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar {\n  flex: 1;\n  margin-bottom: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.85rem 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step .step-num {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  background: #f1f5f9;\n  color: #64748b;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step .step-label {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step.completed .step-num {\n  background: #10b981;\n  color: #ffffff;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step.completed .step-label {\n  color: #10b981;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step.active .step-num {\n  background: var(--color-primary);\n  color: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step.active .step-label {\n  color: #0f172a;\n  font-weight: 700;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step-divider {\n  width: 40px;\n  height: 2px;\n  background: #e2e8f0;\n}\n.booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar .step-divider.active {\n  background: var(--color-primary);\n}\n@media (max-width: 820px) {\n  .booking-page-container .mmt-stepper-wrapper {\n    flex-wrap: wrap;\n  }\n  .booking-page-container .mmt-stepper-wrapper .mmt-stepper-bar {\n    order: -1;\n    width: 100%;\n    overflow-x: auto;\n  }\n  .booking-page-container .mmt-stepper-wrapper .btn-stepper-nav {\n    flex: 1;\n    justify-content: center;\n  }\n}\n.booking-page-container h2 {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.booking-page-container .booking-layout {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.5rem;\n}\n.booking-page-container .booking-layout .main-column {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.booking-page-container .booking-layout .main-column .card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n}\n.booking-page-container .booking-layout .main-column .card h3 {\n  margin-top: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  margin-bottom: 0.75rem;\n}\n.booking-page-container .booking-layout .main-column .card .meta {\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.booking-page-container .booking-layout .main-column .protection-card .insurance-option {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  cursor: pointer;\n}\n.booking-page-container .booking-layout .main-column .protection-card .insurance-option p {\n  margin: 0.25rem 0 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.booking-page-container .booking-layout .main-column .btn-proceed {\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.85rem 2rem;\n  font-weight: 700;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  width: 100%;\n  font-size: 1rem;\n}\n/*# sourceMappingURL=booking.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingComponent, { className: "BookingComponent", filePath: "src/app/features/booking/booking.component.ts", lineNumber: 16 });
})();

// src/app/features/booking/booking.routes.ts
var BOOKING_ROUTES = [
  {
    path: "",
    component: BookingComponent
  },
  {
    path: "final",
    loadComponent: () => import("./chunk-M2TV2YA5.js").then((m) => m.BookingFinalComponent)
  },
  {
    path: "confirmation",
    loadComponent: () => import("./chunk-M2TV2YA5.js").then((m) => m.BookingFinalComponent)
  }
];
export {
  BOOKING_ROUTES
};
//# debugId=c8bf9c16-c9f2-5750-a45e-4c3bda4dacc8
//# sourceMappingURL=chunk-OYWQVRBF.js.map
