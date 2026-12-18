import {
  EnvironmentService,
  FareSummarySidebarComponent
} from "./chunk-JA6UFPRQ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-VHJWPRVI.js";
import {
  FlightService
} from "./chunk-HCO4Q4FM.js";
import "./chunk-L5FZKIJX.js";
import {
  CurrencyFormatPipe
} from "./chunk-TK2NVON2.js";
import {
  ActivatedRoute,
  Router,
  environment
} from "./chunk-JS7G5TJL.js";
import {
  CommonModule,
  JsonPipe
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-R7SIHSNF.js";

// src/app/features/payments/payments.component.ts
var _c0 = () => ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank"];
function PaymentsComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
  }
}
function PaymentsComponent_Conditional_79_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 45);
    \u0275\u0275text(1, " Processing Booking... ");
  }
}
function PaymentsComponent_Conditional_79_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currencyFormat");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" PAY ", \u0275\u0275pipeBind1(1, 1, ctx_r1.totalPayable()), " & BOOK FLIGHT ");
  }
}
function PaymentsComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "h4");
    \u0275\u0275text(2, "Pay via Virtual Payment Address (UPI ID)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 39);
    \u0275\u0275text(4, "Enter your UPI ID and approve the collect request in your UPI app.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 40);
    \u0275\u0275listener("ngSubmit", function PaymentsComponent_Conditional_79_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.processPayment());
    });
    \u0275\u0275elementStart(6, "div", 41)(7, "label", 42);
    \u0275\u0275text(8, "Enter UPI ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 43);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 44);
    \u0275\u0275conditionalCreate(11, PaymentsComponent_Conditional_79_Conditional_11_Template, 2, 0)(12, PaymentsComponent_Conditional_79_Conditional_12_Template, 2, 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.upiForm);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.upiForm.invalid || ctx_r1.isApiCalling());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isApiCalling() ? 11 : 12);
  }
}
function PaymentsComponent_Conditional_80_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 45);
    \u0275\u0275text(1, " Processing Booking... ");
  }
}
function PaymentsComponent_Conditional_80_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currencyFormat");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" PAY ", \u0275\u0275pipeBind1(1, 1, ctx_r1.totalPayable()), " & BOOK FLIGHT ");
  }
}
function PaymentsComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "h4");
    \u0275\u0275text(2, "Enter Card Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 39);
    \u0275\u0275text(4, "Your card details are encrypted and processed securely.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 40);
    \u0275\u0275listener("ngSubmit", function PaymentsComponent_Conditional_80_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.processPayment());
    });
    \u0275\u0275elementStart(6, "div", 41)(7, "label", 46);
    \u0275\u0275text(8, "Card Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 47);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 41)(11, "label", 48);
    \u0275\u0275text(12, "Name on Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 49);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 50)(15, "div", 41)(16, "label", 51);
    \u0275\u0275text(17, "Expiry (MM/YY)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 52);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 41)(20, "label", 53);
    \u0275\u0275text(21, "CVV");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 54);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "button", 44);
    \u0275\u0275conditionalCreate(24, PaymentsComponent_Conditional_80_Conditional_24_Template, 2, 0)(25, PaymentsComponent_Conditional_80_Conditional_25_Template, 2, 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.cardForm);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.cardForm.invalid || ctx_r1.isApiCalling());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isApiCalling() ? 24 : 25);
  }
}
function PaymentsComponent_Conditional_81_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_81_For_7_Template_button_click_0_listener() {
      const bank_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectBank(bank_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bank_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.selectedBank() === bank_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bank_r6, " ");
  }
}
function PaymentsComponent_Conditional_81_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 45);
    \u0275\u0275text(1, " Processing Booking... ");
  }
}
function PaymentsComponent_Conditional_81_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currencyFormat");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" PAY ", \u0275\u0275pipeBind1(1, 1, ctx_r1.totalPayable()), " & BOOK FLIGHT ");
  }
}
function PaymentsComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "h4");
    \u0275\u0275text(2, "Select Your Bank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 39);
    \u0275\u0275text(4, "You will be redirected to your bank's secure portal to complete payment.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 55);
    \u0275\u0275repeaterCreate(6, PaymentsComponent_Conditional_81_For_7_Template, 2, 3, "button", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 57);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_81_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.processPayment());
    });
    \u0275\u0275conditionalCreate(9, PaymentsComponent_Conditional_81_Conditional_9_Template, 2, 0)(10, PaymentsComponent_Conditional_81_Conditional_10_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(2, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isApiCalling());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isApiCalling() ? 9 : 10);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "\u2713 Copied to Clipboard!");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4CB} Copy JSON");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" \u2022 Seat: ", ctx.Code, " ");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "UAPI (Travelport)");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_10_Conditional_2_Template, 1, 1);
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.bookingPayload().Seats_services?.[0]) ? 2 : -1, tmp_4_0);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const firstSeat_r9 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate4(" ", firstSeat_r9.AirlineCode, " ", firstSeat_r9.FlightNumber, " (", firstSeat_r9.Origin, " \u2192 ", firstSeat_r9.Destination, ") ");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275textInterpolate2(" ", ctx_r1.bookingPayload().flightSummary?.airlineCode || "TBO", " ", ctx_r1.bookingPayload().flightSummary?.flightNumber || "Flight", " ");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Conditional_1_Template, 1, 4)(2, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Conditional_2_Template, 1, 2);
  }
  if (rf & 2) {
    const firstSeat_r10 = \u0275\u0275storeLet(\u0275\u0275nextContext(4).bookingPayload().onwardKeys?.Passengers?.[0]?.SeatDynamic?.[0]);
    \u0275\u0275advance();
    \u0275\u0275conditional(firstSeat_r10 ? 1 : 2);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.bookingPayload().Optional_services.length, " UAPI Ancillaries");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.bookingPayload().Seats_services.length, " Seats Selected");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1, "No Add-ons");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_0_Template, 2, 1, "span", 108);
    \u0275\u0275conditionalCreate(1, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_1_Template, 2, 1, "span", 108);
    \u0275\u0275conditionalCreate(2, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Conditional_2_Template, 2, 0, "span", 108);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r1.bookingPayload().Optional_services?.length > 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.bookingPayload().Seats_services?.length > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.bookingPayload().Optional_services?.length && !ctx_r1.bookingPayload().Seats_services?.length ? 2 : -1);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1, "TBO Dynamic Add-ons");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "json");
    \u0275\u0275declareLet(2);
    \u0275\u0275pipe(3, "json");
    \u0275\u0275elementStart(4, "span", 108);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 108);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ssr_r11 = \u0275\u0275nextContext(5).bookingPayload().ssrSelections;
    const bagStatus_r12 = \u0275\u0275pipeBind1(1, 2, ssr_r11?.baggages) !== "{}" ? "Baggage Assigned" : "No Baggage";
    const mealStatus_r13 = \u0275\u0275pipeBind1(3, 4, ssr_r11?.meals) !== "{}" ? "Meal Selected" : "No Meals";
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(bagStatus_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mealStatus_r13);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Conditional_0_Template, 2, 0, "span", 108)(1, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Conditional_1_Template, 8, 6);
  }
  if (rf & 2) {
    const onwardPax_r14 = \u0275\u0275nextContext(4).bookingPayload().onwardKeys?.Passengers;
    \u0275\u0275conditional(onwardPax_r14 ? 0 : 1);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107)(1, "div", 109)(2, "span", 110);
    \u0275\u0275text(3, "payload.json");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 111);
    \u0275\u0275text(5, "Printed to Browser Console (F12)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "pre", 112)(7, "code");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.bookingPayloadJson());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102)(1, "div", 103)(2, "span", 104);
    \u0275\u0275text(3, "Trace ID / Key");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 105);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 103)(7, "span", 104);
    \u0275\u0275text(8, "Source & Flight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 106);
    \u0275\u0275conditionalCreate(10, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_10_Template, 3, 1)(11, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_11_Template, 3, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 103)(13, "span", 104);
    \u0275\u0275text(14, "Selected Add-ons");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 106);
    \u0275\u0275conditionalCreate(16, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_16_Template, 3, 3)(17, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_17_Template, 2, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(18, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Conditional_18_Template, 9, 1, "div", 107);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.bookingPayload().traceId || ctx_r1.bookingPayload().onwardKeys?.TraceId || ctx_r1.bookingPayload().key || ctx_r1.bookingPayload().onwardKeys?.ResultIndex?.substring(0, 32) || ctx_r1.bookingPayload().bookingKey || "ONWARD", " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.bookingPayload().source_type === "Uapi" ? 10 : 11);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.bookingPayload().source_type === "Uapi" ? 16 : 17);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showPayloadJson() ? 18 : -1);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "p");
    \u0275\u0275text(2, "\u26A0\uFE0F No booking payload detected in current session. Initializing with default booking draft.");
    \u0275\u0275elementEnd()();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 45);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Calling makeFinalPriceRequest...");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A1 Call Booking API (makeFinalPriceRequest)");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85);
    \u0275\u0275element(1, "span", 113);
    \u0275\u0275elementStart(2, "div", 114)(3, "h5");
    \u0275\u0275text(4, "Dispatching to makeFinalPriceRequest...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Sending booking payload to ", ctx_r1.fullTargetUrl(), ". Waiting for server response...");
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 120);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Executed at ", ctx_r1.apiResponseTime());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.goToBookingFinal());
    });
    \u0275\u0275text(1, " \u{1F680} View Final Booking Page \u2192 ");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124);
    \u0275\u0275text(1, "\u2713 Copied!");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4CB} Copy Response");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 133)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("success", ctx_r1.apiCallStatus() === "SUCCESS")("error", ctx_r1.apiCallStatus() === "ERROR");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.apiCallStatus() === "SUCCESS" ? "Success:" : "Notice / Error:");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.apiResponseMessage());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 115)(1, "div", 116)(2, "div", 117)(3, "span", 118);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h5");
    \u0275\u0275text(7, " API Response: makeFinalPriceRequest ");
    \u0275\u0275elementStart(8, "span", 119);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_10_Template, 2, 1, "span", 120);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 121);
    \u0275\u0275conditionalCreate(12, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_12_Template, 2, 0, "button", 122);
    \u0275\u0275elementStart(13, "button", 123);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyResponseToClipboard());
    });
    \u0275\u0275conditionalCreate(14, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_14_Template, 2, 0, "span", 124)(15, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_15_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 125);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearApiResponse());
    });
    \u0275\u0275text(17, " \u2715 Clear ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(18, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Conditional_18_Template, 5, 6, "div", 126);
    \u0275\u0275elementStart(19, "div", 127)(20, "div", 128)(21, "span", 129);
    \u0275\u0275text(22, "Server Response JSON");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 130);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "pre", 131)(26, "code");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("success", ctx_r1.apiCallStatus() === "SUCCESS")("error", ctx_r1.apiCallStatus() === "ERROR");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.apiCallStatus() === "SUCCESS" ? "\u2705" : "\u274C");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("status-200", ctx_r1.apiCallStatus() === "SUCCESS")("status-err", ctx_r1.apiCallStatus() === "ERROR");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Status ", ctx_r1.apiResponseStatus() || (ctx_r1.apiCallStatus() === "SUCCESS" ? 200 : 500), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.apiResponseTime() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.apiCallStatus() === "SUCCESS" ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.copiedResponse() ? 14 : 15);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.apiResponseMessage() ? 18 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.fullTargetUrl());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.apiResponseJson());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 45);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Fetching Ticket Data...");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F3AB} Call /getTicketData");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275element(1, "span", 113);
    \u0275\u0275elementStart(2, "div", 114)(3, "h5");
    \u0275\u0275text(4, "Querying /getTicketData...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Fetching real-time ticket confirmation for traceId: ");
    \u0275\u0275elementStart(7, "code");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.ticketPayload()?.traceId || ctx_r1.traceIdInput());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 120);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Fetched at ", ctx_r1.ticketResponseTime());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 137);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.goToBookingFinal());
    });
    \u0275\u0275text(1, " \u{1F680} View Full Booking Final Page \u2192 ");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124);
    \u0275\u0275text(1, "\u2713 Copied!");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4CB} Copy Ticket JSON");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 133)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("success", ctx_r1.ticketApiCallStatus() === "SUCCESS")("error", ctx_r1.ticketApiCallStatus() === "ERROR");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ticketApiCallStatus() === "SUCCESS" ? "Ticket Status:" : "Error / Notice:");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ticketResponseMessage());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_19_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138)(1, "span", 104);
    \u0275\u0275text(2, "Ticket Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 105);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const summary_r19 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(summary_r19.ticketNo);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 136)(1, "div", 138)(2, "span", 104);
    \u0275\u0275text(3, "PNR / Booking Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 139);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 138)(7, "span", 104);
    \u0275\u0275text(8, "Ticket Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 140);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 138)(12, "span", 104);
    \u0275\u0275text(13, "Trace ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 105);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_19_Conditional_16_Template, 5, 1, "div", 138);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const summary_r19 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(summary_r19.pnr);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(summary_r19.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(summary_r19.traceId);
    \u0275\u0275advance();
    \u0275\u0275conditional(summary_r19.ticketNo ? 16 : -1);
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 134)(1, "div", 116)(2, "div", 117)(3, "span", 118);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h5");
    \u0275\u0275text(7, " Booking Ticket Result: /getTicketData ");
    \u0275\u0275elementStart(8, "span", 119);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_10_Template, 2, 1, "span", 120);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 121);
    \u0275\u0275conditionalCreate(12, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_12_Template, 2, 0, "button", 135);
    \u0275\u0275elementStart(13, "button", 123);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyTicketResponseToClipboard());
    });
    \u0275\u0275conditionalCreate(14, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_14_Template, 2, 0, "span", 124)(15, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_15_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 125);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearTicketResponse());
    });
    \u0275\u0275text(17, " \u2715 Clear ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(18, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_18_Template, 5, 6, "div", 126);
    \u0275\u0275conditionalCreate(19, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Conditional_19_Template, 17, 4, "div", 136);
    \u0275\u0275elementStart(20, "div", 127)(21, "div", 128)(22, "span", 129);
    \u0275\u0275text(23, "Ticket Response JSON (/getTicketData)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 130);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "pre", 131)(27, "code");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("success", ctx_r1.ticketApiCallStatus() === "SUCCESS")("error", ctx_r1.ticketApiCallStatus() === "ERROR");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.ticketApiCallStatus() === "SUCCESS" ? "\u{1F3AB}" : "\u274C");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("status-200", ctx_r1.ticketApiCallStatus() === "SUCCESS")("status-err", ctx_r1.ticketApiCallStatus() === "ERROR");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Status ", ctx_r1.ticketResponseStatus() || (ctx_r1.ticketApiCallStatus() === "SUCCESS" ? 200 : 500), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.ticketResponseTime() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.ticketApiCallStatus() === "SUCCESS" ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.copiedTicketResponse() ? 14 : 15);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.ticketResponseMessage() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = ctx_r1.ticketApiCallStatus() === "SUCCESS" && ctx_r1.ticketSummary()) ? 19 : -1, tmp_13_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.fullTicketTargetUrl());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ticketResponseJson());
  }
}
function PaymentsComponent_Conditional_84_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64)(2, "div", 65)(3, "div", 66)(4, "span", 67);
    \u0275\u0275text(5, "\u2708\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h3");
    \u0275\u0275text(8, "Collected Flight Booking Payload (API Submission Data)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 68);
    \u0275\u0275text(10, " This payload has been generated from your itinerary, passenger details, baggage/meal add-on selections, and assigned seats. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 69)(12, "button", 70);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyPayloadToClipboard());
    });
    \u0275\u0275conditionalCreate(13, PaymentsComponent_Conditional_84_Conditional_9_Conditional_13_Template, 2, 0, "span", 71)(14, PaymentsComponent_Conditional_84_Conditional_9_Conditional_14_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 72);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.togglePayloadJson());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(17, PaymentsComponent_Conditional_84_Conditional_9_Conditional_17_Template, 19, 4)(18, PaymentsComponent_Conditional_84_Conditional_9_Conditional_18_Template, 3, 0, "div", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 74)(20, "div", 75)(21, "div", 76)(22, "div", 77)(23, "span", 78);
    \u0275\u0275text(24, "API Dispatch");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "h4");
    \u0275\u0275text(26, "Execute Booking API Call");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "p", 79);
    \u0275\u0275text(28, " Click the button below to open the confirmation modal showing the API Base URL, verify booking details, and dispatch ");
    \u0275\u0275elementStart(29, "code");
    \u0275\u0275text(30, "makeFinalPriceRequest");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 80)(33, "span", 81);
    \u0275\u0275text(34, "POST");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 82);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 83)(38, "button", 84);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openBookingModal());
    });
    \u0275\u0275conditionalCreate(39, PaymentsComponent_Conditional_84_Conditional_9_Conditional_39_Template, 3, 0)(40, PaymentsComponent_Conditional_84_Conditional_9_Conditional_40_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(41, PaymentsComponent_Conditional_84_Conditional_9_Conditional_41_Template, 7, 1, "div", 85)(42, PaymentsComponent_Conditional_84_Conditional_9_Conditional_42_Template, 28, 16, "div", 86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 87)(44, "div", 88)(45, "div", 89)(46, "div", 90)(47, "span", 91);
    \u0275\u0275text(48, "Step 2: Ticket API");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "h4");
    \u0275\u0275text(50, "Booking Data & E-Ticket Status (/getTicketData)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "p", 92);
    \u0275\u0275text(52, " Called at the end of ");
    \u0275\u0275elementStart(53, "code");
    \u0275\u0275text(54, "makeFinalPriceRequest");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55, " with ");
    \u0275\u0275elementStart(56, "code");
    \u0275\u0275text(57, "traceId");
    \u0275\u0275elementEnd();
    \u0275\u0275text(58, " to fetch and display the official booking & ticket data. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 93)(60, "div", 80)(61, "span", 81);
    \u0275\u0275text(62, "POST");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 82);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 94)(66, "label", 95);
    \u0275\u0275text(67, "Trace ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "input", 96);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function PaymentsComponent_Conditional_84_Conditional_9_Template_input_ngModelChange_68_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTraceIdInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "button", 97);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Template_button_click_69_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fetchTicketData("d4bcecce-98f1-4f1a-b288-b479167e493f"));
    });
    \u0275\u0275text(70, " Sample TraceId ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(71, "div", 98)(72, "button", 99);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Conditional_9_Template_button_click_72_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fetchTicketData());
    });
    \u0275\u0275conditionalCreate(73, PaymentsComponent_Conditional_84_Conditional_9_Conditional_73_Template, 3, 0)(74, PaymentsComponent_Conditional_84_Conditional_9_Conditional_74_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(75, PaymentsComponent_Conditional_84_Conditional_9_Conditional_75_Template, 9, 1, "div", 100);
    \u0275\u0275conditionalCreate(76, PaymentsComponent_Conditional_84_Conditional_9_Conditional_76_Template, 29, 17, "div", 101);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(12);
    \u0275\u0275property("title", "Copy payload JSON to clipboard");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.copiedToClipboard() ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.showPayloadJson() ? "Hide Raw JSON" : "View Raw JSON", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.bookingPayload() ? 17 : 18);
    \u0275\u0275advance(19);
    \u0275\u0275textInterpolate(ctx_r1.fullTargetUrl());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.bookingPayload() || ctx_r1.isApiCalling());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isApiCalling() ? 39 : 40);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.apiCallStatus() === "LOADING" ? 41 : ctx_r1.apiCallStatus() === "SUCCESS" || ctx_r1.apiCallStatus() === "ERROR" ? 42 : -1);
    \u0275\u0275advance(23);
    \u0275\u0275textInterpolate(ctx_r1.fullTicketTargetUrl());
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.traceIdInput());
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.isTicketApiCalling() || !ctx_r1.traceIdInput());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isTicketApiCalling() ? 73 : 74);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.ticketApiCallStatus() === "LOADING" ? 75 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.ticketApiCallStatus() === "SUCCESS" || ctx_r1.ticketApiCallStatus() === "ERROR" ? 76 : -1);
  }
}
function PaymentsComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 59)(2, "div", 60)(3, "span", 61);
    \u0275\u0275text(4, "DEV");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Developer Mode \u2022 API Payloads & Dispatch Inspector");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 62);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_84_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleDevMode());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, PaymentsComponent_Conditional_84_Conditional_9_Template, 77, 14, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r1.showDevMode() ? "Hide Dev Mode \u25B2" : "Show Dev Mode \u25BC", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showDevMode() ? 9 : -1);
  }
}
function PaymentsComponent_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 141);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeBookingModal());
    });
    \u0275\u0275elementStart(1, "div", 142);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "div", 143)(3, "div", 144)(4, "span", 145);
    \u0275\u0275text(5, "\u2708\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h3");
    \u0275\u0275text(8, "Confirm Flight Booking API Dispatch");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 146);
    \u0275\u0275text(10, "Review Base URL & Endpoint before calling API");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 147);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeBookingModal());
    });
    \u0275\u0275text(12, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 148)(14, "div", 149)(15, "label", 150);
    \u0275\u0275text(16, "API Base URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 151);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function PaymentsComponent_Conditional_85_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setBaseUrl($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 152)(19, "span", 153);
    \u0275\u0275text(20, "Presets:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 154);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setBaseUrl("http://localhost:3000/api/flights"));
    });
    \u0275\u0275text(22, " Localhost (3000) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 154);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setBaseUrl("https://www.nirixak.com/uapi/api/flights"));
    });
    \u0275\u0275text(24, " Live Nirixak API ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 155)(26, "div", 156)(27, "span", 157);
    \u0275\u0275text(28, "HTTP Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 158);
    \u0275\u0275text(30, "POST");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 156)(32, "span", 157);
    \u0275\u0275text(33, "Endpoint");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "code", 159);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 160)(37, "span", 157);
    \u0275\u0275text(38, "Full Target URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "code", 161);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 162)(42, "h4");
    \u0275\u0275text(43, "Ready to Dispatch");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 163)(45, "div", 164)(46, "span", 165);
    \u0275\u0275text(47, "Trace ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 166);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 164)(51, "span", 165);
    \u0275\u0275text(52, "Passengers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 167);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 164)(56, "span", 165);
    \u0275\u0275text(57, "Supplier / Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 167);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 164)(61, "span", 165);
    \u0275\u0275text(62, "Total Payable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 168);
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "currencyFormat");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(66, "div", 169)(67, "button", 170);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_button_click_67_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rejectModal());
    });
    \u0275\u0275text(68, " \u2715 Reject / Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "button", 171);
    \u0275\u0275listener("click", function PaymentsComponent_Conditional_85_Template_button_click_69_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmAndDispatchBooking());
    });
    \u0275\u0275text(70, " \u2713 Confirm & Call API ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngModel", ctx_r1.baseUrl());
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.baseUrl() === "http://localhost:3000/api/flights");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.baseUrl() === "https://www.nirixak.com/uapi/api/flights");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r1.targetEndpoint);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.fullTargetUrl());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.bookingPayload()?.traceId || ctx_r1.bookingPayload()?.onwardKeys?.TraceId || "af58204e-d189-4a1f-abe9-361274b90ffc");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.bookingPayload()?.passengerDetails?.length || 1, " Pax");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.bookingPayload()?.source_type === "Uapi" ? "UAPI (Non-LCC)" : ctx_r1.bookingPayload()?.onwardKeys?.isLCC ? "LCC Flight (TBO)" : "Non-LCC Flight");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(65, 11, ctx_r1.totalPayable()));
  }
}
var PaymentsComponent = class _PaymentsComponent {
  environmentService = inject(EnvironmentService);
  showTestButtons = this.environmentService.showTestButtons;
  fb = inject(FormBuilder);
  router = inject(Router);
  route = inject(ActivatedRoute);
  flightService = inject(FlightService);
  // Payload collected from previous steps (Flight Details, Review Itinerary, Add-on Services, Seat Selection)
  bookingPayload = signal(
    null,
    ...ngDevMode ? [{ debugName: "bookingPayload" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showPayloadJson = signal(
    true,
    ...ngDevMode ? [{ debugName: "showPayloadJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showDevMode = signal(
    false,
    ...ngDevMode ? [{ debugName: "showDevMode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedToClipboard = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedToClipboard" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalPayable = signal(
    5050,
    ...ngDevMode ? [{ debugName: "totalPayable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentBaseFare = signal(
    0,
    ...ngDevMode ? [{ debugName: "paymentBaseFare" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentTaxes = signal(
    0,
    ...ngDevMode ? [{ debugName: "paymentTaxes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedPaymentMode = signal(
    "UPI",
    ...ngDevMode ? [{ debugName: "selectedPaymentMode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBank = signal(
    "HDFC Bank",
    ...ngDevMode ? [{ debugName: "selectedBank" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // API Call & Modal Management for makeFinalPriceRequest
  isModalOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "isModalOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  baseUrl = signal(
    environment.flightApiBaseUrl,
    ...ngDevMode ? [{ debugName: "baseUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  targetEndpoint = "/makeFinalPriceRequest";
  isApiCalling = signal(
    false,
    ...ngDevMode ? [{ debugName: "isApiCalling" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentError = signal(
    null,
    ...ngDevMode ? [{ debugName: "paymentError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiCallStatus = signal(
    "IDLE",
    ...ngDevMode ? [{ debugName: "apiCallStatus" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "apiResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiResponseStatus = signal(
    null,
    ...ngDevMode ? [{ debugName: "apiResponseStatus" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiResponseMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "apiResponseMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiResponseTime = signal(
    null,
    ...ngDevMode ? [{ debugName: "apiResponseTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedResponse = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // API Call & State Management for /getTicketData
  ticketTargetEndpoint = "/getTicketData";
  isTicketApiCalling = signal(
    false,
    ...ngDevMode ? [{ debugName: "isTicketApiCalling" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketApiCallStatus = signal(
    "IDLE",
    ...ngDevMode ? [{ debugName: "ticketApiCallStatus" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketPayload = signal(
    null,
    ...ngDevMode ? [{ debugName: "ticketPayload" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "ticketResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketResponseStatus = signal(
    null,
    ...ngDevMode ? [{ debugName: "ticketResponseStatus" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketResponseMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "ticketResponseMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketResponseTime = signal(
    null,
    ...ngDevMode ? [{ debugName: "ticketResponseTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedTicketResponse = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedTicketResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedTicketPayload = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedTicketPayload" }] : (
      /* istanbul ignore next */
      []
    )
  );
  traceIdInput = signal(
    "d4bcecce-98f1-4f1a-b288-b479167e493f",
    ...ngDevMode ? [{ debugName: "traceIdInput" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showTicketJson = signal(
    true,
    ...ngDevMode ? [{ debugName: "showTicketJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fullTargetUrl = computed(
    () => {
      const base = this.baseUrl().endsWith("/") ? this.baseUrl().slice(0, -1) : this.baseUrl();
      return `${base}${this.targetEndpoint}`;
    },
    ...ngDevMode ? [{ debugName: "fullTargetUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentBadgeText = computed(
    () => {
      const p = this.bookingPayload();
      const count = p?.passengerDetails?.length || p?.passengers?.length || 1;
      return `${count} Traveller${count > 1 ? "s" : ""}`;
    },
    ...ngDevMode ? [{ debugName: "paymentBadgeText" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentFlightInfo = computed(
    () => {
      const payload = this.bookingPayload();
      if (!payload)
        return null;
      const onwardOrigin = payload.onwardKeys?.origin || payload.flightSummary?.origin;
      const onwardDest = payload.onwardKeys?.destination || payload.flightSummary?.destination;
      const retOrigin = payload.returnKeys?.origin;
      const retDest = payload.returnKeys?.destination;
      const routeSubtitle = onwardOrigin && onwardDest ? retOrigin && retDest ? `\u{1F6EB} ${onwardOrigin} \u2192 ${onwardDest}  \u2022  \u{1F6EC} ${retOrigin} \u2192 ${retDest}` : `${onwardOrigin} \u2192 ${onwardDest}` : void 0;
      if (payload.source_type === "Uapi" || payload.onwardKeys?.source_type === "Uapi") {
        const title2 = payload.returnKeys ? `${payload.flightSummary?.airlineName || "Round-Trip"} (${payload.flightSummary?.flightNumber || "UAPI"})` : `${payload.flightSummary?.airlineName || "Airline"} (${payload.flightSummary?.flightNumber || "UAPI"})`;
        return { title: title2, subtitle: routeSubtitle };
      }
      const firstSeat = payload.onwardKeys?.Passengers?.[0]?.SeatDynamic?.[0];
      if (firstSeat) {
        return {
          title: `${firstSeat.AirlineCode} ${firstSeat.FlightNumber}`,
          subtitle: routeSubtitle || `${firstSeat.Origin} \u2192 ${firstSeat.Destination}`
        };
      }
      const title = `${payload.flightSummary?.airlineCode || payload.onwardKeys?.airlineCode || "Flight"} ${payload.flightSummary?.flightNumber || payload.onwardKeys?.flightNumber || ""}`.trim();
      return { title, subtitle: routeSubtitle };
    },
    ...ngDevMode ? [{ debugName: "paymentFlightInfo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentTravellersSummary = computed(
    () => {
      const payload = this.bookingPayload();
      if (!payload)
        return [];
      if (payload.passengerDetails) {
        return payload.passengerDetails.map((p, idx) => {
          const tboSeat = payload.onwardKeys?.Passengers?.[idx]?.SeatDynamic?.[0]?.Code;
          const uapiSeat = payload.onwardKeys?.Seats_services?.[idx]?.SeatCode || payload.onwardKeys?.Seats_services?.[idx]?.Code || payload.Seats_services?.[idx]?.SeatCode || payload.Seats_services?.[idx]?.Code;
          return {
            name: `${p.Prefix || ""} ${p.First || ""} ${p.Last || ""}`.trim(),
            seatCode: uapiSeat || tboSeat || null
          };
        });
      }
      if (payload.passengers) {
        return payload.passengers.map((p) => ({
          name: `${p.title || ""} ${p.firstName || ""} ${p.lastName || ""}`.trim(),
          seatCode: p.seatNumber || null
        }));
      }
      return [];
    },
    ...ngDevMode ? [{ debugName: "paymentTravellersSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentAddonSegments = computed(
    () => {
      const payload = this.bookingPayload();
      const ssr = this.flightService.getSsrSelections() || payload?.ssrSelections || {};
      if (!payload && !ssr)
        return [];
      const segMap = /* @__PURE__ */ new Map();
      const defaultOnwardSector = payload?.flightSummary?.origin && payload?.flightSummary?.destination ? `${payload.flightSummary.origin} \u2192 ${payload.flightSummary.destination}` : payload?.onwardKeys?.origin && payload?.onwardKeys?.destination ? `${payload.onwardKeys.origin} \u2192 ${payload.onwardKeys.destination}` : "Onward Sector";
      const defaultReturnSector = payload?.returnKeys?.origin && payload?.returnKeys?.destination ? `${payload.returnKeys.origin} \u2192 ${payload.returnKeys.destination}` : "Return Sector";
      const pushItem = (sector, category, label, price) => {
        if (!segMap.has(sector)) {
          segMap.set(sector, { sector, items: [], subtotal: 0 });
        }
        const group = segMap.get(sector);
        group.items.push({ category, label, price });
        group.subtotal += price;
      };
      const hasReturnTrip = Boolean(payload?.returnKeys);
      const legPrefix = (leg, sector) => hasReturnTrip ? `${leg} \xB7 ${sector}` : sector;
      const resolveSector = (item, fallbackSector = defaultOnwardSector, leg = "Onward") => legPrefix(leg, item?.Origin && item?.Destination ? `${item.Origin} \u2192 ${item.Destination}` : fallbackSector);
      const getPaxName = (idx, paxObj) => {
        const tboFull = [paxObj?.Title, paxObj?.FirstName, paxObj?.LastName].filter(Boolean).join(" ").trim();
        if (tboFull)
          return tboFull;
        const d = payload?.passengerDetails?.[idx];
        const detailFull = [d?.Prefix, d?.First, d?.Last].filter(Boolean).join(" ").trim();
        if (detailFull)
          return detailFull;
        const p = payload?.passengers?.[idx];
        const formFull = [p?.title, p?.firstName, p?.lastName].filter(Boolean).join(" ").trim();
        return formFull || `Passenger ${idx + 1}`;
      };
      const extractPrice = (item) => {
        if (!item)
          return 0;
        if (typeof item.Price === "number" && !isNaN(item.Price))
          return item.Price;
        const raw = String(item.TotalPrice || item.ApproximateTotalPrice || item.BasePrice || item.Amount || item.Price || "0").replace(/,/g, "").trim();
        const m = raw.match(/([0-9]+(?:\.[0-9]+)?)/);
        return m ? parseFloat(m[1]) || 0 : 0;
      };
      let hasTboOnwardBaggage = false;
      let hasTboOnwardMeal = false;
      let hasTboOnwardSeat = false;
      let hasTboReturnBaggage = false;
      let hasTboReturnMeal = false;
      let hasTboReturnSeat = false;
      const onwardPax = payload?.onwardKeys?.Passengers || [];
      onwardPax.forEach((pax, idx) => {
        const paxName = getPaxName(idx, pax);
        (pax.Baggage || []).forEach((b) => {
          if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
            return;
          hasTboOnwardBaggage = true;
          const desc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
          pushItem(resolveSector(b, defaultOnwardSector), "Baggage", `${paxName} \xB7 ${desc}`, Number(b.Price || 0));
        });
        (pax.MealDynamic || []).forEach((m) => {
          if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
            return;
          hasTboOnwardMeal = true;
          const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
          pushItem(resolveSector(m, defaultOnwardSector), "Meal", `${paxName} \xB7 ${desc}`, Number(m.Price || 0));
        });
        (pax.SeatDynamic || []).forEach((s) => {
          if (!s || !s.Code || String(s.Code).toUpperCase().includes("NOSEAT"))
            return;
          hasTboOnwardSeat = true;
          pushItem(resolveSector(s, defaultOnwardSector), "Seat", `${paxName} \xB7 Seat ${s.Code}`, Number(s.Price || 0));
        });
      });
      const returnPax = payload?.returnKeys?.Passengers || [];
      returnPax.forEach((pax, idx) => {
        const paxName = getPaxName(idx, pax);
        (pax.Baggage || []).forEach((b) => {
          if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
            return;
          hasTboReturnBaggage = true;
          const desc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
          pushItem(resolveSector(b, defaultReturnSector, "Return"), "Baggage", `${paxName} \xB7 ${desc}`, Number(b.Price || 0));
        });
        (pax.MealDynamic || []).forEach((m) => {
          if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
            return;
          hasTboReturnMeal = true;
          const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
          pushItem(resolveSector(m, defaultReturnSector, "Return"), "Meal", `${paxName} \xB7 ${desc}`, Number(m.Price || 0));
        });
        (pax.SeatDynamic || []).forEach((s) => {
          if (!s || !s.Code || String(s.Code).toUpperCase().includes("NOSEAT"))
            return;
          hasTboReturnSeat = true;
          pushItem(resolveSector(s, defaultReturnSector, "Return"), "Seat", `${paxName} \xB7 Seat ${s.Code}`, Number(s.Price || 0));
        });
      });
      if (!hasTboOnwardBaggage) {
        if (ssr?.baggages) {
          Object.entries(ssr.baggages).forEach(([idx, b]) => {
            if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
              return;
            const desc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
            pushItem(resolveSector(b, defaultOnwardSector), "Baggage", `${getPaxName(Number(idx))} \xB7 ${desc}`, extractPrice(b));
          });
        } else if (ssr?.baggage && !String(ssr.baggage.Code || "").toUpperCase().includes("NOBAG")) {
          const b = ssr.baggage;
          const desc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
          pushItem(resolveSector(b, defaultOnwardSector), "Baggage", `${getPaxName(0)} \xB7 ${desc}`, extractPrice(b));
        }
      }
      if (!hasTboReturnBaggage && ssr?.returnBaggages) {
        Object.entries(ssr.returnBaggages).forEach(([idx, b]) => {
          if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
            return;
          const desc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
          pushItem(resolveSector(b, defaultReturnSector, "Return"), "Baggage", `${getPaxName(Number(idx))} \xB7 ${desc}`, extractPrice(b));
        });
      }
      const isUapiMealItem = (m) => Boolean(m?.Key || m?.DisplayText || m?.ProviderDefinedType);
      const resolveMealPaxIdx = (key, m) => {
        if (!key.includes("_"))
          return Number(key) || 0;
        const parts = key.split("_");
        return Number(isUapiMealItem(m) ? parts[0] : parts[1]) || 0;
      };
      const resolveMealSegIdx = (key, m) => {
        if (!key.includes("_"))
          return 0;
        const parts = key.split("_");
        return Number(isUapiMealItem(m) ? parts[1] : parts[0]) || 0;
      };
      const onwardSegs = this.flightService.getSelectedFlight()?.segments || payload?.onwardKeys?.flight?.segments || payload?.onwardKeys?.segments || [];
      const returnSegs = this.flightService.getSelectedReturnFlight()?.segments || payload?.returnKeys?.flight?.segments || payload?.returnKeys?.segments || [];
      const resolveMealSector = (segs, segIdx, item, fallbackSector, leg) => {
        if (item?.Origin && item?.Destination) {
          return legPrefix(leg, `${item.Origin} \u2192 ${item.Destination}`);
        }
        const seg = segs?.[segIdx];
        const o = seg?.departureAirport?.code || seg?.Origin?.Airport?.AirportCode;
        const d = seg?.arrivalAirport?.code || seg?.Destination?.Airport?.AirportCode;
        if (o && d) {
          return legPrefix(leg, `${o} \u2192 ${d}`);
        }
        return legPrefix(leg, fallbackSector);
      };
      if (!hasTboOnwardMeal) {
        if (ssr?.meals) {
          Object.entries(ssr.meals).forEach(([key, m]) => {
            if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
              return;
            const paxIdx = resolveMealPaxIdx(key, m);
            const segIdx = resolveMealSegIdx(key, m);
            const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
            pushItem(resolveMealSector(onwardSegs, segIdx, m, defaultOnwardSector, "Onward"), "Meal", `${getPaxName(paxIdx)} \xB7 ${desc}`, extractPrice(m));
          });
        } else if (ssr?.meal && !String(ssr.meal.Code || "").toUpperCase().includes("NOMEAL")) {
          const m = ssr.meal;
          const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
          pushItem(resolveSector(m, defaultOnwardSector), "Meal", `${getPaxName(0)} \xB7 ${desc}`, extractPrice(m));
        }
      }
      if (!hasTboReturnMeal && ssr?.returnMeals) {
        Object.entries(ssr.returnMeals).forEach(([key, m]) => {
          if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
            return;
          const paxIdx = resolveMealPaxIdx(key, m);
          const segIdx = resolveMealSegIdx(key, m);
          const desc = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
          pushItem(resolveMealSector(returnSegs, segIdx, m, defaultReturnSector, "Return"), "Meal", `${getPaxName(paxIdx)} \xB7 ${desc}`, extractPrice(m));
        });
      }
      if (Array.isArray(ssr?.specialServices)) {
        ssr.specialServices.forEach((srv) => {
          pushItem(resolveSector(srv, defaultOnwardSector), "Service", srv.Text || srv.Code || "Special Service", extractPrice(srv));
        });
      }
      if (!hasTboOnwardSeat) {
        const onwardSeats = payload?.onwardKeys?.Seats_services || payload?.Seats_services || [];
        if (onwardSeats.length > 0) {
          onwardSeats.forEach((s, idx) => {
            const code = s?.SeatCode || s?.seatCode || s?.Code;
            if (!code || String(code).toUpperCase().includes("NOSEAT"))
              return;
            pushItem(resolveSector(s, defaultOnwardSector), "Seat", `${getPaxName(idx)} \xB7 Seat ${code}`, extractPrice(s));
          });
        } else if (history.state?.assignedSeats) {
          Object.entries(history.state.assignedSeats).forEach(([key, s]) => {
            const code = s?.SeatCode || s?.seatCode || s?.Code;
            if (!code || String(code).toUpperCase().includes("NOSEAT"))
              return;
            const paxIdx = key.includes("_") ? Number(key.split("_")[1]) : Number(key);
            pushItem(resolveSector(s, defaultOnwardSector), "Seat", `${getPaxName(paxIdx)} \xB7 Seat ${code}`, extractPrice(s));
          });
        }
      }
      if (!hasTboReturnSeat) {
        const returnSeats = payload?.returnKeys?.Seats_services || [];
        if (returnSeats.length > 0) {
          returnSeats.forEach((s, idx) => {
            const code = s?.SeatCode || s?.seatCode || s?.Code;
            if (!code || String(code).toUpperCase().includes("NOSEAT"))
              return;
            pushItem(resolveSector(s, defaultReturnSector, "Return"), "Seat", `${getPaxName(idx)} \xB7 Seat ${code}`, extractPrice(s));
          });
        } else if (history.state?.assignedReturnSeats) {
          Object.entries(history.state.assignedReturnSeats).forEach(([key, s]) => {
            const code = s?.SeatCode || s?.seatCode || s?.Code;
            if (!code || String(code).toUpperCase().includes("NOSEAT"))
              return;
            const paxIdx = key.includes("_") ? Number(key.split("_")[1]) : Number(key);
            pushItem(resolveSector(s, defaultReturnSector, "Return"), "Seat", `${getPaxName(paxIdx)} \xB7 Seat ${code}`, extractPrice(s));
          });
        }
      }
      return Array.from(segMap.values());
    },
    ...ngDevMode ? [{ debugName: "paymentAddonSegments" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fullTicketTargetUrl = computed(
    () => {
      const base = this.baseUrl().endsWith("/") ? this.baseUrl().slice(0, -1) : this.baseUrl();
      return `${base}${this.ticketTargetEndpoint}`;
    },
    ...ngDevMode ? [{ debugName: "fullTicketTargetUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  bookingPayloadJson = computed(
    () => {
      const payload = this.bookingPayload();
      if (!payload)
        return null;
      return JSON.stringify(payload, null, 2);
    },
    ...ngDevMode ? [{ debugName: "bookingPayloadJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiResponseJson = computed(
    () => {
      const resp = this.apiResponse();
      if (!resp)
        return null;
      return JSON.stringify(resp, null, 2);
    },
    ...ngDevMode ? [{ debugName: "apiResponseJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketPayloadJson = computed(
    () => {
      const payload = this.ticketPayload();
      if (!payload)
        return null;
      return JSON.stringify(payload, null, 2);
    },
    ...ngDevMode ? [{ debugName: "ticketPayloadJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketResponseJson = computed(
    () => {
      const resp = this.ticketResponse();
      if (!resp)
        return null;
      return JSON.stringify(resp, null, 2);
    },
    ...ngDevMode ? [{ debugName: "ticketResponseJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketSummary = computed(
    () => {
      const resp = this.ticketResponse();
      if (!resp)
        return null;
      const raw = resp?.data || resp;
      const onward = raw?.onward || raw;
      const tboTicket = raw?.TicketResponse || onward?.TicketResponse || raw?.Response || onward?.Response;
      const pnr = raw?.pnr || raw?.PNR || tboTicket?.PNR || tboTicket?.BookingId || raw?.bookingId || raw?.BookingReferenceNumber || "CONFIRMED";
      const status = raw?.status || raw?.Status || tboTicket?.TicketStatus || "TICKETED";
      const traceId = raw?.traceId || raw?.TraceId || this.ticketPayload()?.traceId || "";
      const ticketNo = raw?.ticketNumber || raw?.TicketNumber || tboTicket?.TicketNumber || "";
      return { pnr, status, traceId, ticketNo, raw };
    },
    ...ngDevMode ? [{ debugName: "ticketSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  upiForm = this.fb.group({
    upiId: ["", [Validators.required, Validators.pattern(/^[\w.-]+@[\w.-]+$/)]]
  });
  cardForm = this.fb.group({
    cardNumber: ["", [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
    cardHolder: ["", Validators.required],
    expiry: ["", [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)]],
    cvv: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(4)]]
  });
  ngOnInit() {
    const statePayload = history.state?.bookingPayload;
    if (statePayload) {
      this.bookingPayload.set(statePayload);
    } else if (typeof sessionStorage !== "undefined") {
      try {
        const stored = sessionStorage.getItem("LAST_COLLECTED_BOOKING_PAYLOAD");
        if (stored) {
          this.bookingPayload.set(JSON.parse(stored));
        }
      } catch (e) {
        console.warn("Failed to parse cached booking payload from sessionStorage", e);
      }
    }
    const navPricing = history.state?.pricing;
    let storedPricing = null;
    if (typeof sessionStorage !== "undefined") {
      try {
        const retRaw = sessionStorage.getItem("SEAT_MAP_RETURN_STATE");
        if (retRaw) {
          storedPricing = JSON.parse(retRaw)?.pricing || null;
        }
      } catch {
      }
    }
    const effectivePricing = navPricing || storedPricing || this.bookingPayload()?.pricingBreakdown || null;
    const addonTotal = this.paymentAddonSegments().reduce((s, seg) => s + seg.subtotal, 0);
    const qAmount = this.route.snapshot.queryParamMap.get("amount");
    if (qAmount && !isNaN(Number(qAmount))) {
      this.totalPayable.set(Number(qAmount));
    } else if (effectivePricing?.grandTotal) {
      this.totalPayable.set(Number(effectivePricing.grandTotal));
    } else if (this.bookingPayload()) {
      const payload = this.bookingPayload();
      const onwardPax = payload.onwardKeys?.Passengers || [];
      const returnPax = payload.returnKeys?.Passengers || [];
      let total = addonTotal;
      onwardPax.forEach((p) => {
        total += (p.Fare?.BaseFare || 0) + (p.Fare?.Tax || 0);
      });
      returnPax.forEach((p) => {
        total += (p.Fare?.BaseFare || 0) + (p.Fare?.Tax || 0);
      });
      if (total > 0) {
        this.totalPayable.set(total);
      }
    }
    if (effectivePricing && (effectivePricing.baseFare || effectivePricing.taxes)) {
      this.paymentBaseFare.set(Number(effectivePricing.baseFare || 0));
      this.paymentTaxes.set(Number(effectivePricing.taxes || 0));
    } else if (this.bookingPayload()) {
      const payload = this.bookingPayload();
      const onwardPax = payload.onwardKeys?.Passengers || [];
      const returnPax = payload.returnKeys?.Passengers || [];
      let bFare = 0;
      let tFare = 0;
      [...onwardPax, ...returnPax].forEach((p) => {
        bFare += Number(p.Fare?.BaseFare || 0);
        tFare += Number(p.Fare?.Tax || 0);
      });
      if (bFare === 0 && tFare === 0 && this.totalPayable() > addonTotal) {
        const fareOnly = Math.max(0, this.totalPayable() - addonTotal);
        bFare = Math.round(fareOnly * 0.78);
        tFare = Math.max(0, fareOnly - bFare);
      }
      this.paymentBaseFare.set(bFare);
      this.paymentTaxes.set(tFare);
    }
    if (this.bookingPayload()) {
      const initialTraceId = this.bookingPayload()?.traceId || this.bookingPayload()?.onwardKeys?.TraceId || this.bookingPayload()?.onwardKeys?.traceId || this.flightService.getMakePriceKeys()?.traceId;
      if (initialTraceId) {
        this.traceIdInput.set(initialTraceId);
      }
      const isUapi = String(this.bookingPayload()?.source_type || this.bookingPayload()?.onwardKeys?.source_type || "").toUpperCase().includes("UAPI");
      console.log("========================================================================");
      console.log(isUapi ? "\u{1F4B3} [UAPI BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:" : "\u{1F4B3} [TBO BOOKING PAYLOAD] DATA COLLECTED TO BOOK FLIGHT:");
      console.log(this.bookingPayload());
      console.log("JSON STRING:");
      console.log(this.bookingPayloadJson());
      console.log("========================================================================");
    }
  }
  selectMode(mode) {
    this.selectedPaymentMode.set(mode);
  }
  selectBank(bank) {
    this.selectedBank.set(bank);
  }
  toggleDevMode() {
    this.showDevMode.update((v) => !v);
  }
  togglePayloadJson() {
    this.showPayloadJson.update((v) => !v);
  }
  copyPayloadToClipboard() {
    const jsonStr = this.bookingPayloadJson();
    if (!jsonStr)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedToClipboard.set(true);
        setTimeout(() => this.copiedToClipboard.set(false), 2500);
      }).catch((err) => {
        console.error("Failed to copy json", err);
      });
    }
  }
  // --- Modal & API Call Handlers ---
  openBookingModal() {
    this.isModalOpen.set(true);
  }
  closeBookingModal() {
    this.isModalOpen.set(false);
  }
  rejectModal() {
    this.isModalOpen.set(false);
    this.apiResponseMessage.set("Booking API request was rejected/cancelled by user.");
    console.log("\u{1F6D1} [makeFinalPriceRequest]: Action rejected by user in modal dialog.");
  }
  setBaseUrl(newUrl) {
    this.baseUrl.set(newUrl);
  }
  confirmAndDispatchBooking() {
    this.isModalOpen.set(false);
    this.dispatchBookingRequest(false);
  }
  dispatchBookingRequest(navigateOnSuccess) {
    const payload = this.bookingPayload();
    if (!payload) {
      const msg = "Cannot dispatch request: Booking payload is empty or not found.";
      this.apiCallStatus.set("ERROR");
      this.apiResponseMessage.set(msg);
      this.paymentError.set(msg);
      return;
    }
    if (this.isApiCalling()) {
      return;
    }
    this.paymentError.set(null);
    this.isApiCalling.set(true);
    this.apiCallStatus.set("LOADING");
    this.apiResponse.set(null);
    this.apiResponseMessage.set(null);
    this.apiResponseStatus.set(null);
    const targetUrl = this.fullTargetUrl();
    console.log("========================================================================");
    console.log(`\u{1F680} [API DISPATCH] CALLING ${targetUrl} (bookApi=${environment.bookApi !== false})`);
    console.log("REQUEST PAYLOAD:", payload);
    console.log("========================================================================");
    if (environment.bookApi === false) {
      const dummyTicket = this.buildDummyTicketResponseFromPayload(payload);
      const dummyOnwardTraceId = dummyTicket.traceId;
      if (typeof sessionStorage !== "undefined") {
        try {
          sessionStorage.setItem("DUMMY_BOOKING_TICKET_RESPONSE", JSON.stringify(dummyTicket));
        } catch {
        }
      }
      setTimeout(() => {
        this.isApiCalling.set(false);
        this.apiResponse.set(dummyTicket);
        this.ticketResponse.set(dummyTicket);
        this.apiResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        this.apiCallStatus.set("SUCCESS");
        this.apiResponseStatus.set(200);
        this.apiResponseMessage.set(dummyTicket.message);
        this.traceIdInput.set(dummyOnwardTraceId);
        if (navigateOnSuccess) {
          this.goToBookingFinal(dummyOnwardTraceId);
          return;
        }
        this.ticketApiCallStatus.set("SUCCESS");
        this.ticketResponseStatus.set(200);
        this.ticketResponseMessage.set("Dummy ticket data generated from booking payload.");
        this.ticketResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
      }, 450);
      return;
    }
    this.flightService.makeFinalPriceRequest(payload, this.baseUrl()).subscribe({
      next: (response) => {
        this.isApiCalling.set(false);
        this.apiResponse.set(response);
        this.apiResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        if (this.isApiFailureResponse(response)) {
          const errMsg = this.extractApiErrorMessage(response);
          this.apiCallStatus.set("ERROR");
          this.apiResponseStatus.set(typeof response?.statusCode === "number" ? response.statusCode : 400);
          this.apiResponseMessage.set(errMsg);
          this.paymentError.set(errMsg);
          console.error("\u274C [makeFinalPriceRequest API FAILURE RESPONSE]:", response);
          return;
        }
        this.apiCallStatus.set("SUCCESS");
        this.apiResponseStatus.set(response?.statusCode || (typeof response?.status === "number" ? response.status : 200));
        this.apiResponseMessage.set(response?.message || "Flight booking / price request processed successfully.");
        console.log("========================================================================");
        console.log("\u{1F389} [makeFinalPriceRequest SUCCESS RESPONSE]:", response);
        console.log("========================================================================");
        const extractedTraceId = this.extractTraceId(response) || payload?.traceId || payload?.onwardKeys?.TraceId || payload?.onwardKeys?.traceId || payload?.onwardKeys?.ResultIndex || this.flightService.getMakePriceKeys()?.traceId || this.traceIdInput() || "";
        if (extractedTraceId) {
          this.traceIdInput.set(extractedTraceId);
        }
        if (navigateOnSuccess) {
          if (!extractedTraceId) {
            const errMsg = "Booking succeeded but traceId was not returned by the server.";
            this.apiCallStatus.set("ERROR");
            this.apiResponseMessage.set(errMsg);
            this.paymentError.set(errMsg);
            return;
          }
          this.goToBookingFinal(extractedTraceId);
          return;
        }
        if (extractedTraceId) {
          console.log(`\u2708\uFE0F [makeFinalPriceRequest] Auto-calling /getTicketData at end of final price request with traceId: ${extractedTraceId}`);
          this.fetchTicketData(extractedTraceId);
        } else {
          console.warn("\u26A0\uFE0F [makeFinalPriceRequest] Completed successfully but traceId could not be found to call /getTicketData.");
        }
      },
      error: (error) => {
        this.isApiCalling.set(false);
        this.apiCallStatus.set("ERROR");
        this.apiResponseStatus.set(error?.status || 500);
        const errorData = error?.error || {
          status: error?.status || 500,
          statusText: error?.statusText || "Network/Server Error",
          message: error?.message || "Failed to call makeFinalPriceRequest API."
        };
        const errMsg = errorData?.message || errorData?.error || error?.message || "Error occurred during makeFinalPriceRequest call.";
        this.apiResponse.set(errorData);
        this.apiResponseMessage.set(errMsg);
        this.paymentError.set(errMsg);
        this.apiResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        console.error("========================================================================");
        console.error("\u274C [makeFinalPriceRequest ERROR RESPONSE]:", error);
        console.error("========================================================================");
      }
    });
  }
  // --- Ticket Data (/getTicketData) Handlers ---
  isApiFailureResponse(response) {
    if (!response)
      return true;
    if (response.status === false || response.success === false || response.isFailed === true)
      return true;
    if (typeof response.statusCode === "number" && response.statusCode >= 400)
      return true;
    if (response.error || response.Error?.ErrorCode && Number(response.Error.ErrorCode) !== 0)
      return true;
    const raw = response.data || response;
    if (raw?.Response?.Error?.ErrorCode && Number(raw.Response.Error.ErrorCode) !== 0)
      return true;
    if (raw?.BookResult?.Error?.ErrorCode && Number(raw.BookResult.Error.ErrorCode) !== 0)
      return true;
    if (raw && typeof raw === "object" && "onward" in raw && (raw.onward === null || raw.onward === void 0)) {
      return true;
    }
    return false;
  }
  extractApiErrorMessage(response) {
    const raw = response?.data || response;
    return response?.message || response?.error?.message || (typeof response?.error === "string" ? response.error : "") || response?.Error?.ErrorMessage || raw?.Response?.Error?.ErrorMessage || raw?.BookResult?.Error?.ErrorMessage || "Flight booking API request failed. Please try again.";
  }
  extractTraceId(resp) {
    if (!resp)
      return "";
    const raw = resp?.data || resp;
    return raw?.traceId || raw?.TraceId || raw?.onward?.traceId || raw?.onward?.TraceId || raw?.FlightSSR_Response?.TraceId || raw?.FareQuote_Response?.TraceId || raw?.TicketResponse?.TraceId || raw?.BookResult?.TraceId || raw?.BookingDetails?.TraceId || raw?.Response?.TraceId || "";
  }
  fetchTicketData(traceIdToUse) {
    let traceId = traceIdToUse || this.traceIdInput().trim() || this.ticketPayload()?.traceId || this.extractTraceId(this.apiResponse()) || this.bookingPayload()?.traceId || this.bookingPayload()?.onwardKeys?.TraceId || this.bookingPayload()?.onwardKeys?.traceId || this.bookingPayload()?.onwardKeys?.ResultIndex || this.flightService.getMakePriceKeys()?.traceId || "d4bcecce-98f1-4f1a-b288-b479167e493f";
    if (!traceId) {
      this.ticketApiCallStatus.set("ERROR");
      this.ticketResponseMessage.set("Cannot fetch ticket data: traceId is empty or not found.");
      return;
    }
    const payload = { traceId: String(traceId).trim() };
    this.ticketPayload.set(payload);
    this.traceIdInput.set(payload.traceId);
    this.isTicketApiCalling.set(true);
    this.ticketApiCallStatus.set("LOADING");
    this.ticketResponse.set(null);
    this.ticketResponseMessage.set(null);
    this.ticketResponseStatus.set(null);
    const targetUrl = this.fullTicketTargetUrl();
    console.log("========================================================================");
    console.log(`\u{1F3AB} [API DISPATCH] CALLING ${targetUrl} (/getTicketData)`);
    console.log("TICKET REQUEST PAYLOAD:", payload);
    console.log("========================================================================");
    this.flightService.getTicketData(payload, this.baseUrl()).subscribe({
      next: (response) => {
        this.isTicketApiCalling.set(false);
        this.ticketApiCallStatus.set("SUCCESS");
        this.ticketResponse.set(response);
        this.ticketResponseStatus.set(response?.status || response?.statusCode || 200);
        this.ticketResponseMessage.set(response?.message || "Ticket data retrieved successfully.");
        this.ticketResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        console.log("========================================================================");
        console.log("\u{1F389} [getTicketData SUCCESS RESPONSE]:", response);
        console.log("========================================================================");
      },
      error: (error) => {
        this.isTicketApiCalling.set(false);
        this.ticketApiCallStatus.set("ERROR");
        this.ticketResponseStatus.set(error?.status || 500);
        const errorData = error?.error || {
          status: error?.status || 500,
          statusText: error?.statusText || "Network/Server Error",
          message: error?.message || "Failed to call getTicketData API."
        };
        this.ticketResponse.set(errorData);
        this.ticketResponseMessage.set(errorData?.message || errorData?.error || error?.message || "Error occurred during getTicketData call.");
        this.ticketResponseTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        console.error("========================================================================");
        console.error("\u274C [getTicketData ERROR RESPONSE]:", error);
        console.error("========================================================================");
      }
    });
  }
  setTraceIdInput(val) {
    this.traceIdInput.set(val);
  }
  toggleTicketJson() {
    this.showTicketJson.update((v) => !v);
  }
  copyTicketResponseToClipboard() {
    const jsonStr = this.ticketResponseJson();
    if (!jsonStr)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedTicketResponse.set(true);
        setTimeout(() => this.copiedTicketResponse.set(false), 2500);
      }).catch((err) => {
        console.error("Failed to copy ticket response", err);
      });
    }
  }
  copyTicketPayloadToClipboard() {
    const jsonStr = this.ticketPayloadJson();
    if (!jsonStr)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedTicketPayload.set(true);
        setTimeout(() => this.copiedTicketPayload.set(false), 2500);
      }).catch((err) => {
        console.error("Failed to copy ticket payload", err);
      });
    }
  }
  clearTicketResponse() {
    this.ticketApiCallStatus.set("IDLE");
    this.ticketResponse.set(null);
    this.ticketResponseStatus.set(null);
    this.ticketResponseMessage.set(null);
  }
  copyResponseToClipboard() {
    const jsonStr = this.apiResponseJson();
    if (!jsonStr)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedResponse.set(true);
        setTimeout(() => this.copiedResponse.set(false), 2500);
      }).catch((err) => {
        console.error("Failed to copy response", err);
      });
    }
  }
  clearApiResponse() {
    this.apiCallStatus.set("IDLE");
    this.apiResponse.set(null);
    this.apiResponseStatus.set(null);
    this.apiResponseMessage.set(null);
  }
  goBackToSeatSelection() {
    const flightId = this.bookingPayload()?.flightSummary?.flightId || this.flightService.getSelectedFlight()?.id || "FL-101";
    this.router.navigate(["/flights/passenger-details", flightId], {
      queryParams: { step: "seats" },
      state: {
        openSeatMap: true,
        returnFlight: this.flightService.getSelectedReturnFlight() || null
      }
    });
  }
  goToBookingFinal(traceIdToUse) {
    const traceId = traceIdToUse || this.ticketPayload()?.traceId || this.extractTraceId(this.apiResponse()) || this.bookingPayload()?.traceId || this.bookingPayload()?.onwardKeys?.TraceId || this.bookingPayload()?.onwardKeys?.traceId || this.bookingPayload()?.onwardKeys?.ResultIndex || this.flightService.getMakePriceKeys()?.traceId || this.traceIdInput() || "2319479a-77f6-4daf-a5eb-dd51f5c9b198";
    const isRoundTrip = Boolean(this.bookingPayload()?.returnKeys);
    const returnTraceId = this.apiResponse()?.return?.traceId || this.apiResponse()?.return?.TraceId || this.apiResponse()?.data?.return?.traceId || this.apiResponse()?.data?.return?.TraceId || this.bookingPayload()?.returnKeys?.TraceId || this.bookingPayload()?.returnKeys?.traceId || this.bookingPayload()?.returnKeys?.ResultIndex || this.flightService.getMakePriceReturnKeys()?.traceId || "";
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem("CURRENT_TICKET_TRACE_ID", traceId);
      if (isRoundTrip && returnTraceId) {
        sessionStorage.setItem("CURRENT_RETURN_TICKET_TRACE_ID", returnTraceId);
      }
    }
    const targetRoute = isRoundTrip ? "/flights/round-trip-booking-final" : "/flights/booking-final";
    this.router.navigate([targetRoute], {
      queryParams: __spreadValues({
        traceId
      }, isRoundTrip && returnTraceId ? { returnTraceId } : {}),
      state: __spreadProps(__spreadValues({
        traceId
      }, isRoundTrip && returnTraceId ? { returnTraceId } : {}), {
        bookingPayload: this.bookingPayload(),
        finalPriceResponse: this.apiResponse(),
        ticketResponse: this.ticketResponse()
      })
    });
  }
  buildDummyTicketResponseFromPayload(payload) {
    const onwardFlight = this.flightService.getSelectedFlight();
    const returnFlight = this.flightService.getSelectedReturnFlight();
    const ssr = this.flightService.getSsrSelections() || payload?.ssrSelections || {};
    const gst = this.flightService.getGstDetails();
    const onwardTraceId = payload?.traceId || payload?.onwardKeys?.TraceId || payload?.onwardKeys?.traceId || this.flightService.getMakePriceKeys()?.traceId || this.traceIdInput() || `DEV-${Date.now()}`;
    const returnTraceId = payload?.returnKeys?.TraceId || payload?.returnKeys?.traceId || this.flightService.getMakePriceReturnKeys()?.traceId || `${onwardTraceId}-RET`;
    const toNumPrice = (item) => {
      if (!item)
        return 0;
      if (typeof item.Price === "number" && !isNaN(item.Price))
        return item.Price;
      const raw = String(item.TotalPrice || item.ApproximateTotalPrice || item.BasePrice || item.Amount || item.Price || "0").replace(/,/g, "").trim();
      const m = raw.match(/([0-9]+(?:\.[0-9]+)?)/);
      return m ? parseFloat(m[1]) || 0 : 0;
    };
    const toIsoDateTime = (timeOrIso, dateFallback) => {
      const str = String(timeOrIso || "").trim();
      if (str && (str.includes("T") || /^\d{4}-\d{2}-\d{2}/.test(str)) && !isNaN(Date.parse(str))) {
        return str;
      }
      const baseDate = dateFallback && /^\d{4}-\d{2}-\d{2}/.test(dateFallback) ? dateFallback.split("T")[0] : (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      const hmMatch = str.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      if (hmMatch) {
        const hh = hmMatch[1].padStart(2, "0");
        const mm = hmMatch[2];
        const ss = (hmMatch[3] || "00").padStart(2, "0");
        return `${baseDate}T${hh}:${mm}:${ss}`;
      }
      return `${baseDate}T09:00:00`;
    };
    let storedSeatState = null;
    if (typeof sessionStorage !== "undefined") {
      try {
        const rawSeat = sessionStorage.getItem("SEAT_MAP_RETURN_STATE");
        if (rawSeat)
          storedSeatState = JSON.parse(rawSeat);
      } catch {
      }
    }
    const buildLegTicket = (leg, flightObj, keysObj, pnrCode, bookingIdPrefix) => {
      const segs = flightObj?.segments || [];
      const paxSource = keysObj?.Passengers || payload?.passengerDetails || [];
      const isUapiLeg = String(keysObj?.source_type || payload?.source_type || "").toUpperCase().includes("UAPI");
      const bagMap = leg === "return" ? ssr?.returnBaggages : ssr?.baggages;
      const mealMap = leg === "return" ? ssr?.returnMeals : ssr?.meals;
      const seatMapState = leg === "return" ? history.state?.assignedReturnSeats || storedSeatState?.assignedReturnSeats : history.state?.assignedSeats || storedSeatState?.assignedSeats;
      let totalBag = 0;
      let totalMeal = 0;
      let totalSeat = 0;
      const passengers = paxSource.map((p, idx) => {
        const rawPax = payload?.passengerDetails?.[idx] || {};
        const title = p?.Title || p?.Prefix || rawPax?.Prefix || "Mr";
        const firstName = p?.FirstName || p?.First || rawPax?.First || `Traveller ${idx + 1}`;
        const lastName = p?.LastName || p?.Last || rawPax?.Last || "";
        const genderStr = String(p?.Gender ?? rawPax?.Gender ?? "1").toUpperCase();
        const genderNum = genderStr === "2" || genderStr === "F" || genderStr === "FEMALE" ? 2 : 1;
        const pCode = String(p?.Code || rawPax?.Code || "").toUpperCase();
        const paxType = p?.PaxType ?? (pCode === "CHD" || pCode === "CNN" ? 2 : pCode === "INF" ? 3 : 1);
        let baggages = Array.isArray(p?.Baggage) ? p.Baggage : [];
        if (baggages.length === 0 && bagMap?.[idx]) {
          const b = bagMap[idx];
          if (b && !String(b.Code || "").toUpperCase().includes("NOBAG")) {
            baggages = [__spreadProps(__spreadValues({}, b), { Price: toNumPrice(b) })];
          }
        }
        let meals = Array.isArray(p?.MealDynamic) ? p.MealDynamic : [];
        if (meals.length === 0 && mealMap) {
          Object.entries(mealMap).forEach(([k, m]) => {
            if ((k === String(idx) || k.endsWith(`_${idx}`)) && m && !String(m.Code || "").toUpperCase().includes("NOMEAL")) {
              meals.push(__spreadProps(__spreadValues({}, m), { Price: toNumPrice(m) }));
            }
          });
        }
        let seats = Array.isArray(p?.SeatDynamic) ? p.SeatDynamic : [];
        if (seats.length === 0 && Array.isArray(keysObj?.Seats_services) && keysObj.Seats_services[idx]) {
          const s = keysObj.Seats_services[idx];
          seats = [__spreadProps(__spreadValues({}, s), { Code: s.SeatCode || s.seatCode || s.Code, Price: toNumPrice(s) })];
        } else if (seats.length === 0 && seatMapState) {
          Object.entries(seatMapState).forEach(([k, s]) => {
            if ((k === String(idx) || k.endsWith(`_${idx}`)) && s && !String(s.Code || "").toUpperCase().includes("NOSEAT")) {
              seats.push(__spreadProps(__spreadValues({}, s), { Code: s.SeatCode || s.seatCode || s.Code, Price: toNumPrice(s) }));
            }
          });
        }
        baggages.forEach((b) => totalBag += toNumPrice(b));
        meals.forEach((m) => totalMeal += toNumPrice(m));
        seats.forEach((s) => totalSeat += toNumPrice(s));
        const optionalServices = [
          ...seats.map((s) => __spreadProps(__spreadValues({}, s), {
            Type: "PreReservedSeatAssignment",
            TotalPrice: toNumPrice(s),
            ServiceData: { Data: s.SeatCode || s.seatCode || s.Code }
          })),
          ...baggages.map((b) => __spreadProps(__spreadValues({}, b), {
            Type: "Baggage",
            TotalPrice: toNumPrice(b),
            Value: b.Weight ? `${b.Weight} kg` : b.Description || b.Code
          })),
          ...meals.map((m) => __spreadProps(__spreadValues({}, m), {
            Type: "MealOrBeverage",
            TotalPrice: toNumPrice(m),
            Value: m.AirlineDescription || m.Description || m.Code
          }))
        ];
        return {
          PaxId: idx + 1,
          Title: title,
          FirstName: firstName,
          LastName: lastName,
          PaxType: paxType,
          Gender: genderNum,
          ContactNo: p?.ContactNo || rawPax?.Number || "",
          Email: p?.Email || rawPax?.EmailID || "",
          Ticket: {
            TicketNumber: `${pnrCode}-${idx + 1}`,
            Status: "OK"
          },
          SeatDynamic: seats,
          Baggage: baggages,
          MealDynamic: meals,
          OptionalServices: optionalServices,
          GSTNumber: p?.GSTNumber || gst?.gstin || "",
          GSTCompanyName: p?.GSTCompanyName || gst?.companyName || "",
          GSTCompanyAddress: p?.GSTCompanyAddress || gst?.companyAddress || "",
          GSTCompanyEmail: p?.GSTCompanyEmail || "",
          GSTCompanyContactNumber: p?.GSTCompanyContactNumber || gst?.contactNumber || ""
        };
      });
      const uapiPassengers = passengers.map((p) => ({
        Key: "",
        TravelerType: p.PaxType === 2 ? "CNN" : p.PaxType === 3 ? "INF" : "ADT",
        Age: 25,
        Gender: p.Gender === 2 ? "F" : "M",
        Prefix: p.Title,
        First: p.FirstName,
        Last: p.LastName,
        OptionalServices: p.OptionalServices
      }));
      const flightDetails = segs.length > 0 ? segs.map((s, sIdx) => ({
        flight: s?.airlineName || flightObj?.airlineName || keysObj?.airlineCode || "Airline",
        flight_no: `${s?.airlineCode || keysObj?.airlineCode || ""} ${s?.flightNumber || keysObj?.flightNumber || ""}`.trim(),
        carrier: s?.airlineCode || keysObj?.airlineCode || "SG",
        from_city: `${s?.departureAirport?.city || s?.departureAirport?.code || keysObj?.origin || ""} (${s?.departureAirport?.code || keysObj?.origin || ""})`,
        to_city: `${s?.arrivalAirport?.city || s?.arrivalAirport?.code || keysObj?.destination || ""} (${s?.arrivalAirport?.code || keysObj?.destination || ""})`,
        departure_datetime: toIsoDateTime(s?.departureDateTime || s?.departureTime, flightObj?.departureDate),
        arrival_datetime: toIsoDateTime(s?.arrivalDateTime || s?.arrivalTime, flightObj?.departureDate),
        FlightTime: String(s?.durationMinutes || 120),
        TravelTime: String(s?.durationMinutes || 120),
        CabinClass: flightObj?.cabinClass || "Economy",
        checked_bg: flightObj?.baggageAllowance?.checkIn || "15 KG",
        cabin_bg: flightObj?.baggageAllowance?.cabin || "7 KG",
        seat_type: "Economy",
        Passengers: sIdx === 0 ? uapiPassengers : []
      })) : [
        {
          flight: keysObj?.airlineCode || "Airline",
          flight_no: `${keysObj?.airlineCode || "6E"} ${keysObj?.flightNumber || "101"}`.trim(),
          carrier: keysObj?.airlineCode || "6E",
          from_city: `${keysObj?.origin || "DEL"} (${keysObj?.origin || "DEL"})`,
          to_city: `${keysObj?.destination || "BOM"} (${keysObj?.destination || "BOM"})`,
          departure_datetime: toIsoDateTime(void 0),
          arrival_datetime: new Date(Date.now() + 2 * 3600 * 1e3).toISOString(),
          FlightTime: "120",
          TravelTime: "120",
          CabinClass: "Economy",
          checked_bg: "15 KG",
          cabin_bg: "7 KG",
          seat_type: "Economy",
          Passengers: uapiPassengers
        }
      ];
      const legCount = payload?.returnKeys ? 2 : 1;
      const baseFare = flightObj?.price?.basePrice ? Number(flightObj.price.basePrice) : Math.round((this.paymentBaseFare() || 0) / legCount);
      const tax = flightObj?.price?.taxes ? Number(flightObj.price.taxes) : Math.round((this.paymentTaxes() || 0) / legCount);
      const publishedFare = baseFare + tax + totalBag + totalMeal + totalSeat;
      const generatedBookingId = `${bookingIdPrefix}-${Math.floor(1e5 + Math.random() * 9e5)}`;
      return {
        PNR: pnrCode,
        universallocatorCode: isUapiLeg ? pnrCode : void 0,
        BookingId: generatedBookingId,
        reservationStatus: "Confirmed",
        portal_used: isUapiLeg ? "UAPI" : "TBO",
        extra_baggage_charges: totalBag,
        meal_charges: totalMeal,
        seat_charges: totalSeat,
        discount: 0,
        fareDetails: {
          total: publishedFare,
          total_ex_tax_fees: baseFare,
          tax_and_fees: tax,
          OtherCharges: 0
        },
        flight_details: flightDetails,
        data: {
          PNR: pnrCode,
          BookingId: generatedBookingId,
          Status: 5,
          Passenger: passengers,
          Fare: {
            BaseFare: baseFare,
            Tax: tax,
            TotalBaggageCharges: totalBag,
            TotalMealCharges: totalMeal,
            TotalSeatCharges: totalSeat,
            OtherCharges: 0,
            Discount: 0,
            PublishedFare: publishedFare,
            Currency: "INR"
          }
        }
      };
    };
    const onwardLeg = buildLegTicket("onward", onwardFlight, payload?.onwardKeys, "DEVPNR", "BKONW");
    const returnLeg = payload?.returnKeys ? buildLegTicket("return", returnFlight, payload.returnKeys, "DEVRET", "BKRET") : null;
    return __spreadValues(__spreadProps(__spreadValues({
      status: true,
      statusCode: 200,
      isDummy: true,
      message: "Dummy booking response generated from payload (environment.bookApi = false).",
      traceId: onwardTraceId
    }, returnLeg ? { returnTraceId } : {}), {
      data: onwardLeg
    }), returnLeg ? { onward: { data: onwardLeg }, return: { data: returnLeg } } : {});
  }
  processPayment() {
    console.log("\u2705 Payment confirmed, calling booking API with payload:", this.bookingPayload());
    this.dispatchBookingRequest(true);
  }
  static \u0275fac = function PaymentsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentsComponent, selectors: [["app-payments"]], decls: 86, vars: 16, consts: [[1, "payments-container"], [1, "mmt-stepper-wrapper"], ["type", "button", "title", "Back to Seat Selection", 1, "btn-stepper-nav", "prev", 3, "click"], [1, "nav-arrow"], [1, "nav-text"], [1, "booking-stepper"], [1, "step-item", "completed"], [1, "step-number"], [1, "step-label"], [1, "step-divider", "completed"], [1, "step-divider", "active"], [1, "step-item", "active"], [1, "payment-checkout-grid"], [1, "payment-box"], [1, "payment-heading-bar"], [1, "payment-heading"], [1, "payment-sub-note"], [1, "payment-layout"], [1, "payment-tabs-column"], ["type", "button", 1, "mode-btn", 3, "click"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "mode-icon"], ["x", "5", "y", "2", "width", "14", "height", "20", "rx", "2", "ry", "2"], ["x1", "12", "y1", "18", "x2", "12.01", "y2", "18"], [1, "mode-text"], ["x", "1", "y", "4", "width", "22", "height", "16", "rx", "2", "ry", "2"], ["x1", "1", "y1", "10", "x2", "23", "y2", "10"], ["x1", "3", "y1", "22", "x2", "21", "y2", "22"], ["x1", "6", "y1", "18", "x2", "6", "y2", "11"], ["x1", "10", "y1", "18", "x2", "10", "y2", "11"], ["x1", "14", "y1", "18", "x2", "14", "y2", "11"], ["x1", "18", "y1", "18", "x2", "18", "y2", "11"], ["points", "12 2 20 7 4 7"], [1, "payment-form-column"], ["role", "alert", 1, "payment-error-banner"], [1, "form-panel"], [1, "payment-sidebar-stack"], ["title", "Fare Summary", "baseFareLabel", "Base Fare", "totalLabel", "Grand Total", "totalSub", "All taxes & fees included", 3, "badgeText", "baseFare", "taxes", "addonSegments", "showFareBreakdown", "grandTotal"], [1, "dev-mode-wrapper"], [1, "modal-backdrop"], [1, "panel-hint"], [3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "upiId"], ["id", "upiId", "type", "text", "formControlName", "upiId", "placeholder", "e.g. username@okhdfcbank"], ["type", "submit", 1, "btn-pay", 3, "disabled"], [1, "spinner-small"], ["for", "cardNumber"], ["id", "cardNumber", "type", "text", "formControlName", "cardNumber", "placeholder", "16 digit card number"], ["for", "cardHolder"], ["id", "cardHolder", "type", "text", "formControlName", "cardHolder", "placeholder", "Cardholder Name"], [1, "row"], ["for", "expiry"], ["id", "expiry", "type", "text", "formControlName", "expiry", "placeholder", "MM/YY"], ["for", "cvv"], ["id", "cvv", "type", "password", "formControlName", "cvv", "placeholder", "3 digits"], [1, "banks-grid"], ["type", "button", 1, "bank-pill", 3, "active"], ["type", "button", 1, "btn-pay", 3, "click", "disabled"], ["type", "button", 1, "bank-pill", 3, "click"], [1, "dev-mode-toggle-bar"], [1, "dev-toggle-info"], [1, "dev-pill"], ["type", "button", 1, "btn-toggle-dev", 3, "click"], [1, "dev-mode-content"], [1, "payload-inspection-card"], [1, "payload-header"], [1, "payload-title-group"], [1, "payload-icon"], [1, "payload-subtitle"], [1, "payload-actions"], ["type", "button", 1, "btn-copy", 3, "click", "title"], [1, "copied-badge"], ["type", "button", 1, "btn-toggle-json", 3, "click"], [1, "no-payload-notice"], [1, "api-booking-section"], [1, "api-action-bar"], [1, "action-info"], [1, "action-title-row"], [1, "action-badge"], [1, "action-desc"], [1, "endpoint-pill"], [1, "method-tag"], [1, "url-text"], [1, "action-buttons"], ["type", "button", 1, "btn-trigger-api", 3, "click", "disabled"], [1, "api-response-loading"], [1, "api-response-card", 3, "success", "error"], [1, "ticket-booking-section"], [1, "ticket-action-bar"], [1, "ticket-info"], [1, "ticket-title-row"], [1, "ticket-badge"], [1, "ticket-desc"], [1, "ticket-endpoint-row"], [1, "trace-input-group"], ["for", "traceIdInput", 1, "trace-label"], ["id", "traceIdInput", "type", "text", "placeholder", "Enter traceId (e.g. d4bcecce-98f1-4f1a-b288-b479167e493f)", 1, "trace-input", 3, "ngModelChange", "ngModel"], ["type", "button", "title", "Use sample traceId from API specifications", 1, "btn-preset-trace", 3, "click"], [1, "ticket-buttons"], ["type", "button", 1, "btn-trigger-ticket", 3, "click", "disabled"], [1, "ticket-response-loading"], [1, "ticket-response-card", 3, "success", "error"], [1, "summary-chips-grid"], [1, "summary-chip"], [1, "chip-label"], [1, "chip-val", "mono"], [1, "chip-val"], [1, "json-code-wrapper"], [1, "addon-badge"], [1, "json-bar"], [1, "json-lang"], [1, "json-hint"], [1, "json-code"], [1, "spinner-large"], [1, "loading-text"], [1, "api-response-card"], [1, "response-header"], [1, "response-title-group"], [1, "response-icon"], [1, "status-code-badge"], [1, "response-timestamp"], [1, "response-actions"], ["type", "button", 1, "btn-go-final-nav"], ["type", "button", 1, "btn-copy-resp", 3, "click"], [1, "copied-pill"], ["type", "button", 1, "btn-clear-resp", 3, "click"], [1, "response-message-banner", 3, "success", "error"], [1, "response-json-wrapper"], [1, "response-bar"], [1, "response-bar-title"], [1, "response-bar-url"], [1, "response-json-code"], ["type", "button", 1, "btn-go-final-nav", 3, "click"], [1, "response-message-banner"], [1, "ticket-response-card"], ["type", "button", 1, "btn-go-final-nav", "success-btn"], [1, "ticket-summary-banner"], ["type", "button", 1, "btn-go-final-nav", "success-btn", 3, "click"], [1, "ticket-summary-chip"], [1, "chip-val", "highlight-pnr"], [1, "chip-val", "status-pill"], [1, "modal-backdrop", 3, "click"], [1, "modal-card", 3, "click"], [1, "modal-header"], [1, "modal-title-group"], [1, "modal-icon"], [1, "modal-sub"], ["type", "button", "title", "Close dialog", 1, "btn-close-modal", 3, "click"], [1, "modal-body"], [1, "form-group-modal"], ["for", "baseUrlInput"], ["id", "baseUrlInput", "type", "text", "placeholder", "e.g. http://localhost:3000/api/flights", 1, "modal-input", 3, "ngModelChange", "ngModel"], [1, "quick-url-pills"], [1, "quick-label"], ["type", "button", 1, "url-pill", 3, "click"], [1, "target-endpoint-card"], [1, "endpoint-row"], [1, "ep-label"], [1, "ep-badge", "post"], [1, "ep-code"], [1, "endpoint-row", "full-width"], [1, "ep-url-highlight"], [1, "modal-payload-summary"], [1, "summary-kv-grid"], [1, "kv-item"], [1, "kv-label"], [1, "kv-val", "mono"], [1, "kv-val"], [1, "kv-val", "price"], [1, "modal-footer"], ["type", "button", 1, "btn-modal-reject", 3, "click"], ["type", "button", 1, "btn-modal-confirm", 3, "click"]], template: function PaymentsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function PaymentsComponent_Template_button_click_2_listener() {
        return ctx.goBackToSeatSelection();
      });
      \u0275\u0275elementStart(3, "span", 3);
      \u0275\u0275text(4, "\u2190");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 4);
      \u0275\u0275text(6, "Prev");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "span", 7);
      \u0275\u0275text(10, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12, "1. Flight Selection");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(13, "div", 9);
      \u0275\u0275elementStart(14, "div", 6)(15, "span", 7);
      \u0275\u0275text(16, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 8);
      \u0275\u0275text(18, "2. Review Itinerary");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(19, "div", 9);
      \u0275\u0275elementStart(20, "div", 6)(21, "span", 7);
      \u0275\u0275text(22, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span", 8);
      \u0275\u0275text(24, "3. Add-on Services");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(25, "div", 9);
      \u0275\u0275elementStart(26, "div", 6)(27, "span", 7);
      \u0275\u0275text(28, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 8);
      \u0275\u0275text(30, "4. Seat Selection");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(31, "div", 10);
      \u0275\u0275elementStart(32, "div", 11)(33, "span", 7);
      \u0275\u0275text(34, "5");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "span", 8);
      \u0275\u0275text(36, "5. Payment");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(37, "div", 12)(38, "div", 13)(39, "div", 14)(40, "h3", 15);
      \u0275\u0275text(41, "Select Payment Option");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "span", 16);
      \u0275\u0275text(43, "Instant confirmation upon payment");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "div", 17)(45, "div", 18)(46, "button", 19);
      \u0275\u0275listener("click", function PaymentsComponent_Template_button_click_46_listener() {
        return ctx.selectMode("UPI");
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(47, "svg", 20);
      \u0275\u0275element(48, "rect", 21)(49, "line", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(50, "div", 23)(51, "strong");
      \u0275\u0275text(52, "UPI");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "small");
      \u0275\u0275text(54, "GPay, PhonePe, Paytm");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "button", 19);
      \u0275\u0275listener("click", function PaymentsComponent_Template_button_click_55_listener() {
        return ctx.selectMode("CARD");
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(56, "svg", 20);
      \u0275\u0275element(57, "rect", 24)(58, "line", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(59, "div", 23)(60, "strong");
      \u0275\u0275text(61, "Credit / Debit Cards");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "small");
      \u0275\u0275text(63, "Visa, Mastercard, RuPay");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(64, "button", 19);
      \u0275\u0275listener("click", function PaymentsComponent_Template_button_click_64_listener() {
        return ctx.selectMode("NET_BANKING");
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(65, "svg", 20);
      \u0275\u0275element(66, "line", 26)(67, "line", 27)(68, "line", 28)(69, "line", 29)(70, "line", 30)(71, "polygon", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(72, "div", 23)(73, "strong");
      \u0275\u0275text(74, "Net Banking");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "small");
      \u0275\u0275text(76, "All major Indian banks");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(77, "div", 32);
      \u0275\u0275conditionalCreate(78, PaymentsComponent_Conditional_78_Template, 3, 1, "div", 33);
      \u0275\u0275conditionalCreate(79, PaymentsComponent_Conditional_79_Template, 13, 3, "div", 34)(80, PaymentsComponent_Conditional_80_Template, 26, 3, "div", 34)(81, PaymentsComponent_Conditional_81_Template, 11, 3, "div", 34);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(82, "div", 35);
      \u0275\u0275element(83, "app-fare-summary-sidebar", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(84, PaymentsComponent_Conditional_84_Template, 10, 2, "div", 37);
      \u0275\u0275conditionalCreate(85, PaymentsComponent_Conditional_85_Template, 71, 13, "div", 38);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_3_0;
      \u0275\u0275advance(46);
      \u0275\u0275classProp("active", ctx.selectedPaymentMode() === "UPI");
      \u0275\u0275advance(9);
      \u0275\u0275classProp("active", ctx.selectedPaymentMode() === "CARD");
      \u0275\u0275advance(9);
      \u0275\u0275classProp("active", ctx.selectedPaymentMode() === "NET_BANKING");
      \u0275\u0275advance(14);
      \u0275\u0275conditional((tmp_3_0 = ctx.paymentError()) ? 78 : -1, tmp_3_0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.selectedPaymentMode() === "UPI" ? 79 : ctx.selectedPaymentMode() === "CARD" ? 80 : 81);
      \u0275\u0275advance(4);
      \u0275\u0275property("badgeText", ctx.paymentBadgeText())("baseFare", ctx.paymentBaseFare())("taxes", ctx.paymentTaxes())("addonSegments", ctx.paymentAddonSegments())("showFareBreakdown", true)("grandTotal", ctx.totalPayable());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showTestButtons() ? 84 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isModalOpen() ? 85 : -1);
    }
  }, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormsModule, NgModel, FareSummarySidebarComponent, JsonPipe, CurrencyFormatPipe], styles: ['\n.payments-container[_ngcontent-%COMP%] {\n  max-width: 1120px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1.35rem;\n}\n.payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  border-color: #64748b;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n@media (max-width: 768px) {\n  .payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .payments-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%] {\n    align-self: flex-start;\n  }\n}\n.payments-container[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.9rem 1.5rem;\n  margin-bottom: 0;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #94a3b8;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: #f1f5f9;\n  color: #64748b;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item.completed[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item.completed[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  background: #d1fae5;\n  color: #059669;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item.active[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item.active[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-divider[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 2px;\n  background: #e2e8f0;\n  margin: 0 0.75rem;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-divider.completed[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-divider.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-border);\n}\n.payments-container[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .payments-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payments-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.45rem;\n  color: #0f172a;\n  margin: 0;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .payments-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .status-badge.ready[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #a7f3d0;\n  padding: 0.45rem 0.9rem;\n  border-radius: 20px;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .payments-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .status-badge.ready[_ngcontent-%COMP%]   .pulse-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  animation: _ngcontent-%COMP%_pulse 1.8s infinite;\n}\n.payments-container[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n  padding-bottom: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  margin-bottom: 1.25rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-title-group[_ngcontent-%COMP%]   .payload-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  line-height: 1;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-title-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: #0f172a;\n  margin: 0 0 0.25rem 0;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-title-group[_ngcontent-%COMP%]   .payload-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0;\n  line-height: 1.4;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%]   .btn-copy[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n  border-radius: 6px;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%]   .btn-copy[_ngcontent-%COMP%]:hover {\n  background: #dbeafe;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%]   .btn-copy[_ngcontent-%COMP%]   .copied-badge[_ngcontent-%COMP%] {\n  color: #15803d;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #475569;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%]   .payload-actions[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 0.85rem;\n  margin-bottom: 1.25rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.75rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #64748b;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-val[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #1e293b;\n  font-weight: 600;\n  word-break: break-all;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-val.mono[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.8rem;\n  color: #2563eb;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-val[_ngcontent-%COMP%]   .passenger-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.78rem;\n  margin-right: 0.35rem;\n  margin-bottom: 0.25rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-val[_ngcontent-%COMP%]   .passenger-pill[_ngcontent-%COMP%]   .seat-tag[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  padding: 0.1rem 0.35rem;\n  border-radius: 3px;\n  font-size: 0.72rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip[_ngcontent-%COMP%]   .chip-val[_ngcontent-%COMP%]   .addon-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: #fef3c7;\n  color: #92400e;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  margin-right: 0.35rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip.highlight[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  border-color: #86efac;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip.highlight[_ngcontent-%COMP%]   .chip-label[_ngcontent-%COMP%] {\n  color: #166534;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .summary-chips-grid[_ngcontent-%COMP%]   .summary-chip.highlight[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: #15803d;\n  font-weight: 800;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%] {\n  background: #0f172a;\n  border-radius: 8px;\n  overflow: hidden;\n  border: 1px solid #1e293b;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%]   .json-bar[_ngcontent-%COMP%] {\n  background: #1e293b;\n  padding: 0.5rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%]   .json-bar[_ngcontent-%COMP%]   .json-lang[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%]   .json-bar[_ngcontent-%COMP%]   .json-hint[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-style: italic;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%]   .json-code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 420px;\n  overflow-y: auto;\n  color: #38bdf8;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .json-code-wrapper[_ngcontent-%COMP%]   .json-code[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .no-payload-notice[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  background: #fffbeb;\n  border: 1px dashed #fcd34d;\n  border-radius: 8px;\n  color: #92400e;\n  font-size: 0.9rem;\n  text-align: center;\n}\n.payments-container[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .payment-checkout-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 330px;\n  gap: 1.25rem;\n  align-items: start;\n  margin-bottom: 1.75rem;\n}\n@media (max-width: 900px) {\n  .payments-container[_ngcontent-%COMP%]   .payment-checkout-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-heading-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 1rem 1.35rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-heading-bar[_ngcontent-%COMP%]   .payment-heading[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  border: none;\n  font-size: 1.05rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-heading-bar[_ngcontent-%COMP%]   .payment-sub-note[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 230px 1fr;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-right: 1px solid #e2e8f0;\n  display: flex;\n  flex-direction: column;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  background: transparent;\n  border: none;\n  border-left: 3px solid transparent;\n  padding: 1rem 1.1rem;\n  text-align: left;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  color: #475569;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%]   .mode-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  color: #64748b;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%]   .mode-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%]   .mode-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #0f172a;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%]   .mode-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn.active[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-left-color: var(--%NS%color-primary, #0084ff);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn.active[_ngcontent-%COMP%]   .mode-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary, #0084ff);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn.active[_ngcontent-%COMP%]   .mode-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary, #0084ff);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .panel-hint[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .bank-pill.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border-color: var(--%NS%color-primary, #0084ff);\n  color: var(--%NS%color-primary-dark, #0066cc);\n  font-weight: 700;\n  box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.14);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-sidebar-stack[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 84px;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 900px) {\n  .payments-container[_ngcontent-%COMP%]   .payment-sidebar-stack[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.15rem 1.25rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-card-header[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%color-primary-dark, #0066cc);\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%] {\n  margin-bottom: 0.9rem;\n  padding-bottom: 0.9rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: #64748b;\n  margin-bottom: 0.35rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #0f172a;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .sec-value[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #475569;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  font-size: 0.82rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .pax-name[_ngcontent-%COMP%] {\n  color: #1e293b;\n  font-weight: 600;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .seat-chip[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark, #0066cc);\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-section[_ngcontent-%COMP%]   .summary-pax-list[_ngcontent-%COMP%]   .pax-row[_ngcontent-%COMP%]   .seat-chip.muted[_ngcontent-%COMP%] {\n  color: #64748b;\n  background: #f1f5f9;\n  font-weight: 500;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-total-footer[_ngcontent-%COMP%]   .total-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: #0f172a;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-total-footer[_ngcontent-%COMP%]   .total-row[_ngcontent-%COMP%]   .total-amount[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary, #0084ff);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-summary-card[_ngcontent-%COMP%]   .summary-total-footer[_ngcontent-%COMP%]   .tax-incl-note[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.25rem;\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.payments-container[_ngcontent-%COMP%] {\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-toggle-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-toggle-bar[_ngcontent-%COMP%]   .dev-toggle-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-toggle-bar[_ngcontent-%COMP%]   .dev-toggle-info[_ngcontent-%COMP%]   .dev-pill[_ngcontent-%COMP%] {\n  background: #0f172a;\n  color: #ffffff;\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  letter-spacing: 0.4px;\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-toggle-bar[_ngcontent-%COMP%]   .btn-toggle-dev[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #334155;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 0.4rem 0.9rem;\n  border-radius: 999px;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-toggle-bar[_ngcontent-%COMP%]   .btn-toggle-dev[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border-color: var(--%NS%color-primary, #0084ff);\n  color: var(--%NS%color-primary, #0084ff);\n}\n.payments-container[_ngcontent-%COMP%]   .dev-mode-wrapper[_ngcontent-%COMP%]   .dev-mode-content[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%] {\n  padding: 1.5rem 1.75rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .payment-error-banner[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: #b91c1c;\n  font-size: 0.84rem;\n  font-weight: 600;\n  padding: 0.65rem 0.9rem;\n  border-radius: 8px;\n  margin-bottom: 1rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin-top: 0;\n  font-size: 1.1rem;\n  color: #1e293b;\n  margin-bottom: 1.5rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.4rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.75rem 0.9rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: border-color 0.15s;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .banks-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .banks-grid[_ngcontent-%COMP%]   .bank-pill[_ngcontent-%COMP%] {\n  padding: 0.8rem 0.9rem;\n  border: 1.5px solid #e2e8f0;\n  background: #ffffff;\n  border-radius: 10px;\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #334155;\n  transition: all 0.18s ease;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .banks-grid[_ngcontent-%COMP%]   .bank-pill[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary, #0084ff);\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  color: var(--%NS%color-primary-dark, #0066cc);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .btn-pay[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  padding: 0.9rem 1.75rem;\n  font-weight: 700;\n  border-radius: 10px;\n  cursor: pointer;\n  width: 100%;\n  font-size: 0.98rem;\n  margin-top: 0.5rem;\n  letter-spacing: 0.4px;\n  box-shadow: 0 4px 14px rgba(0, 132, 255, 0.28);\n  transition:\n    transform 0.18s ease,\n    box-shadow 0.18s ease,\n    filter 0.18s ease;\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .btn-pay[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 18px rgba(0, 132, 255, 0.36);\n  filter: brightness(1.03);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .btn-pay[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-form-column[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .btn-pay[_ngcontent-%COMP%]:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n  box-shadow: none;\n  transform: none;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  }\n  70% {\n    transform: scale(1);\n    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);\n  }\n  100% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);\n  }\n}\n@media (max-width: 768px) {\n  .payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    gap: 0.5rem;\n  }\n  .payments-container[_ngcontent-%COMP%]   .booking-stepper[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .payments-container[_ngcontent-%COMP%]   .payload-inspection-card[_ngcontent-%COMP%]   .payload-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%] {\n    flex-direction: row;\n    overflow-x: auto;\n  }\n  .payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn[_ngcontent-%COMP%] {\n    border-left: none;\n    border-bottom: 3px solid transparent;\n  }\n  .payments-container[_ngcontent-%COMP%]   .payment-box[_ngcontent-%COMP%]   .payment-layout[_ngcontent-%COMP%]   .payment-tabs-column[_ngcontent-%COMP%]   .mode-btn.active[_ngcontent-%COMP%] {\n    border-left: none;\n    border-bottom: 3px solid #2563eb;\n  }\n}\n.api-booking-section[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 280px;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .action-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.35rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .action-title-row[_ngcontent-%COMP%]   .action-badge[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n  border: 1px solid #bfdbfe;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .action-title-row[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .action-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.65rem 0;\n  line-height: 1.4;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .action-desc[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #0f172a;\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n  font-family: monospace;\n  font-weight: 600;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%]   .method-tag[_ngcontent-%COMP%] {\n  background: #2563eb;\n  color: #ffffff;\n  padding: 0.15rem 0.4rem;\n  border-radius: 3px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-info[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%]   .url-text[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  color: #334155;\n  font-weight: 600;\n  word-break: break-all;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-trigger-api[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  background:\n    linear-gradient(\n      135deg,\n      #2563eb,\n      #1d4ed8);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.6rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-trigger-api[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #1d4ed8,\n      #1e40af);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-trigger-api[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-action-bar[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-trigger-api[_ngcontent-%COMP%]   .spinner-small[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  border-top-color: #ffffff;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.api-booking-section[_ngcontent-%COMP%] {\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  background: #f0f7ff;\n  border: 1px dashed #93c5fd;\n  border-radius: 8px;\n  margin-top: 1.25rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-loading[_ngcontent-%COMP%]   .spinner-large[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 3px solid rgba(37, 99, 235, 0.2);\n  border-radius: 50%;\n  border-top-color: #2563eb;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  flex-shrink: 0;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-loading[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  font-size: 0.95rem;\n  color: #1e3a8a;\n  font-weight: 700;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-loading[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #3b82f6;\n}\n.api-booking-section[_ngcontent-%COMP%] {\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card.success[_ngcontent-%COMP%] {\n  border-color: #86efac;\n  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.08);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card.error[_ngcontent-%COMP%] {\n  border-color: #fca5a5;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.08);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fafafa;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   .response-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.95rem;\n  color: #0f172a;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 700;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge.status-200[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge.status-err[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   .response-timestamp[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #065af3,\n      #0284c7);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 0.38rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.2);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(6, 90, 243, 0.35);\n  transform: translateY(-1px);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav.success-btn[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.2);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav.success-btn[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%]:hover {\n  background: #dbeafe;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%]   .copied-pill[_ngcontent-%COMP%] {\n  color: #15803d;\n  font-weight: 700;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-clear-resp[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-clear-resp[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-message-banner[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.25rem;\n  font-size: 0.88rem;\n  display: flex;\n  gap: 0.5rem;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-message-banner.success[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #166534;\n  border-bottom: 1px solid #bbf7d0;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-message-banner.error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #991b1b;\n  border-bottom: 1px solid #fecaca;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%] {\n  background: #0f172a;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%] {\n  background: #1e293b;\n  padding: 0.45rem 1.25rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%]   .response-bar-title[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%]   .response-bar-url[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-json-code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #38bdf8;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.api-booking-section[_ngcontent-%COMP%]   .api-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-json-code[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.ticket-booking-section[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 280px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.35rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-title-row[_ngcontent-%COMP%]   .ticket-badge[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-title-row[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.65rem 0;\n  line-height: 1.4;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-desc[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #0f172a;\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n  font-family: monospace;\n  font-weight: 600;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  margin-top: 0.5rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%]   .method-tag[_ngcontent-%COMP%] {\n  background: #16a34a;\n  color: #ffffff;\n  padding: 0.15rem 0.4rem;\n  border-radius: 3px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .endpoint-pill[_ngcontent-%COMP%]   .url-text[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  color: #334155;\n  font-weight: 600;\n  word-break: break-all;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%]   .trace-label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #475569;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%]   .trace-input[_ngcontent-%COMP%] {\n  padding: 0.32rem 0.65rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-family: monospace;\n  color: #0f172a;\n  width: 290px;\n  max-width: 100%;\n  transition: border-color 0.15s;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%]   .trace-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #16a34a;\n  box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.15);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%]   .btn-preset-trace[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n  border-radius: 6px;\n  padding: 0.32rem 0.65rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-info[_ngcontent-%COMP%]   .ticket-endpoint-row[_ngcontent-%COMP%]   .trace-input-group[_ngcontent-%COMP%]   .btn-preset-trace[_ngcontent-%COMP%]:hover {\n  background: #dcfce7;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-buttons[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-buttons[_ngcontent-%COMP%]   .btn-trigger-ticket[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.6rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.25);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-buttons[_ngcontent-%COMP%]   .btn-trigger-ticket[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #15803d,\n      #166534);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(22, 163, 74, 0.35);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-buttons[_ngcontent-%COMP%]   .btn-trigger-ticket[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .ticket-buttons[_ngcontent-%COMP%]   .btn-trigger-ticket[_ngcontent-%COMP%]   .spinner-small[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  border-top-color: #ffffff;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  background: #f0fdf4;\n  border: 1px dashed #86efac;\n  border-radius: 8px;\n  margin-top: 1.25rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-loading[_ngcontent-%COMP%]   .spinner-large[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 3px solid rgba(22, 163, 74, 0.2);\n  border-radius: 50%;\n  border-top-color: #16a34a;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  flex-shrink: 0;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-loading[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  font-size: 0.95rem;\n  color: #14532d;\n  font-weight: 700;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-loading[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #15803d;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-loading[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  font-family: monospace;\n  background: #dcfce7;\n  padding: 0.1rem 0.3rem;\n  border-radius: 3px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card.success[_ngcontent-%COMP%] {\n  border-color: #86efac;\n  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.08);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card.error[_ngcontent-%COMP%] {\n  border-color: #fca5a5;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.08);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fafafa;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   .response-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.95rem;\n  color: #0f172a;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 700;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge.status-200[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   .status-code-badge.status-err[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-title-group[_ngcontent-%COMP%]   .response-timestamp[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #065af3,\n      #0284c7);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 0.38rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.2);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(6, 90, 243, 0.35);\n  transform: translateY(-1px);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav.success-btn[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.2);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-go-final-nav.success-btn[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%]:hover {\n  background: #dcfce7;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-copy-resp[_ngcontent-%COMP%]   .copied-pill[_ngcontent-%COMP%] {\n  color: #15803d;\n  font-weight: 700;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-clear-resp[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-header[_ngcontent-%COMP%]   .response-actions[_ngcontent-%COMP%]   .btn-clear-resp[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-message-banner[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.25rem;\n  font-size: 0.88rem;\n  display: flex;\n  gap: 0.5rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-message-banner.success[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #166534;\n  border-bottom: 1px solid #bbf7d0;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-message-banner.error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #991b1b;\n  border-bottom: 1px solid #fecaca;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 0.75rem;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.65rem 0.85rem;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%]   .chip-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%]   .chip-val[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%]   .chip-val.highlight-pnr[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: #15803d;\n  font-family: monospace;\n  letter-spacing: 1px;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%]   .chip-val.status-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: #dcfce7;\n  color: #15803d;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.78rem;\n  width: fit-content;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .ticket-summary-banner[_ngcontent-%COMP%]   .ticket-summary-chip[_ngcontent-%COMP%]   .chip-val.mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.82rem;\n  word-break: break-all;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%] {\n  background: #0f172a;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%] {\n  background: #1e293b;\n  padding: 0.45rem 1.25rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%]   .response-bar-title[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #86efac;\n  font-weight: 600;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-bar[_ngcontent-%COMP%]   .response-bar-url[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-json-code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.ticket-booking-section[_ngcontent-%COMP%]   .ticket-response-card[_ngcontent-%COMP%]   .response-json-wrapper[_ngcontent-%COMP%]   .response-json-code[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(15, 23, 42, 0.65);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n  padding: 1rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  width: 100%;\n  max-width: 580px;\n  border-radius: 14px;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_modalPop 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.2rem 1.5rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%]   .modal-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%]   .modal-sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close-modal[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  font-size: 1.25rem;\n  color: #94a3b8;\n  cursor: pointer;\n  padding: 0.25rem;\n  border-radius: 4px;\n  transition: color 0.15s;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close-modal[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: #334155;\n  margin-bottom: 0.4rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .modal-input[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 0.7rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.92rem;\n  font-family: monospace;\n  color: #1e293b;\n  transition: border-color 0.15s;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .modal-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .quick-url-pills[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.6rem;\n  flex-wrap: wrap;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .quick-url-pills[_ngcontent-%COMP%]   .quick-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .quick-url-pills[_ngcontent-%COMP%]   .url-pill[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  border: 1px solid #cbd5e1;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .quick-url-pills[_ngcontent-%COMP%]   .url-pill[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n  color: #1e293b;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .form-group-modal[_ngcontent-%COMP%]   .quick-url-pills[_ngcontent-%COMP%]   .url-pill.active[_ngcontent-%COMP%] {\n  background: #2563eb;\n  color: #ffffff;\n  border-color: #2563eb;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n  margin-bottom: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  font-size: 0.82rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row[_ngcontent-%COMP%]   .ep-label[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-weight: 600;\n  width: 110px;\n  flex-shrink: 0;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row[_ngcontent-%COMP%]   .ep-badge.post[_ngcontent-%COMP%] {\n  background: #2563eb;\n  color: #ffffff;\n  padding: 0.1rem 0.45rem;\n  border-radius: 3px;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row[_ngcontent-%COMP%]   .ep-code[_ngcontent-%COMP%] {\n  font-family: monospace;\n  color: #0f172a;\n  font-weight: 700;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row.full-width[_ngcontent-%COMP%] {\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.25rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .target-endpoint-card[_ngcontent-%COMP%]   .endpoint-row.full-width[_ngcontent-%COMP%]   .ep-url-highlight[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  color: #1d4ed8;\n  font-family: monospace;\n  padding: 0.4rem 0.6rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  word-break: break-all;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #0f172a;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.65rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%]   .kv-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%]   .kv-item[_ngcontent-%COMP%]   .kv-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%]   .kv-item[_ngcontent-%COMP%]   .kv-val[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #1e293b;\n  font-weight: 700;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%]   .kv-item[_ngcontent-%COMP%]   .kv-val.mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #2563eb;\n  word-break: break-all;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-payload-summary[_ngcontent-%COMP%]   .summary-kv-grid[_ngcontent-%COMP%]   .kv-item[_ngcontent-%COMP%]   .kv-val.price[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1rem 1.5rem;\n  background: #f8fafc;\n  border-top: 1px solid #e2e8f0;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-modal-reject[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #475569;\n  border: 1px solid #cbd5e1;\n  padding: 0.65rem 1.25rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-modal-reject[_ngcontent-%COMP%]:hover {\n  background: #fee2e2;\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-modal-confirm[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  padding: 0.65rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.28);\n  transition: all 0.18s ease;\n}\n.modal-backdrop[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-modal-confirm[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.38);\n  filter: brightness(1.03);\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_modalPop {\n  0% {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*# sourceMappingURL=payments.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentsComponent, [{
    type: Component,
    args: [{ selector: "app-payments", standalone: true, imports: [CommonModule, ReactiveFormsModule, FormsModule, CurrencyFormatPipe, JsonPipe, FareSummarySidebarComponent], template: `<div class="payments-container">
  <!-- 5-Step Stepper with Prev Button -->
  <div class="mmt-stepper-wrapper">
    <button
      type="button"
      class="btn-stepper-nav prev"
      (click)="goBackToSeatSelection()"
      title="Back to Seat Selection"
    >
      <span class="nav-arrow">&larr;</span>
      <span class="nav-text">Prev</span>
    </button>

    <div class="booking-stepper">
      <div class="step-item completed">
        <span class="step-number">\u2713</span>
        <span class="step-label">1. Flight Selection</span>
      </div>
      <div class="step-divider completed"></div>
      <div class="step-item completed">
        <span class="step-number">\u2713</span>
        <span class="step-label">2. Review Itinerary</span>
      </div>
      <div class="step-divider completed"></div>
      <div class="step-item completed">
        <span class="step-number">\u2713</span>
        <span class="step-label">3. Add-on Services</span>
      </div>
      <div class="step-divider completed"></div>
      <div class="step-item completed">
        <span class="step-number">\u2713</span>
        <span class="step-label">4. Seat Selection</span>
      </div>
      <div class="step-divider active"></div>
      <div class="step-item active">
        <span class="step-number">5</span>
        <span class="step-label">5. Payment</span>
      </div>
    </div>
  </div>

  <!-- Main Consumer Checkout Grid: Payment Methods + Booking Summary -->
  <div class="payment-checkout-grid">
    <!-- Left: Payment Methods Box -->
    <div class="payment-box">
      <div class="payment-heading-bar">
        <h3 class="payment-heading">Select Payment Option</h3>
        <span class="payment-sub-note">Instant confirmation upon payment</span>
      </div>

      <div class="payment-layout">
        <div class="payment-tabs-column">
          <button
            type="button"
            class="mode-btn"
            [class.active]="selectedPaymentMode() === 'UPI'"
            (click)="selectMode('UPI')"
          >
            <svg class="mode-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
              <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
            <div class="mode-text">
              <strong>UPI</strong>
              <small>GPay, PhonePe, Paytm</small>
            </div>
          </button>

          <button
            type="button"
            class="mode-btn"
            [class.active]="selectedPaymentMode() === 'CARD'"
            (click)="selectMode('CARD')"
          >
            <svg class="mode-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
              <line x1="1" y1="10" x2="23" y2="10"></line>
            </svg>
            <div class="mode-text">
              <strong>Credit / Debit Cards</strong>
              <small>Visa, Mastercard, RuPay</small>
            </div>
          </button>

          <button
            type="button"
            class="mode-btn"
            [class.active]="selectedPaymentMode() === 'NET_BANKING'"
            (click)="selectMode('NET_BANKING')"
          >
            <svg class="mode-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="3" y1="22" x2="21" y2="22"></line>
              <line x1="6" y1="18" x2="6" y2="11"></line>
              <line x1="10" y1="18" x2="10" y2="11"></line>
              <line x1="14" y1="18" x2="14" y2="11"></line>
              <line x1="18" y1="18" x2="18" y2="11"></line>
              <polygon points="12 2 20 7 4 7"></polygon>
            </svg>
            <div class="mode-text">
              <strong>Net Banking</strong>
              <small>All major Indian banks</small>
            </div>
          </button>
        </div>

        <div class="payment-form-column">
          @if (paymentError(); as err) {
            <div class="payment-error-banner" role="alert">
              <span>{{ err }}</span>
            </div>
          }
          @if (selectedPaymentMode() === 'UPI') {
            <div class="form-panel">
              <h4>Pay via Virtual Payment Address (UPI ID)</h4>
              <p class="panel-hint">Enter your UPI ID and approve the collect request in your UPI app.</p>
              <form [formGroup]="upiForm" (ngSubmit)="processPayment()">
                <div class="form-group">
                  <label for="upiId">Enter UPI ID</label>
                  <input id="upiId" type="text" formControlName="upiId" placeholder="e.g. username@okhdfcbank" />
                </div>
                <button type="submit" class="btn-pay" [disabled]="upiForm.invalid || isApiCalling()">
                  @if (isApiCalling()) {
                    <span class="spinner-small"></span> Processing Booking...
                  } @else {
                    PAY {{ totalPayable() | currencyFormat }} &amp; BOOK FLIGHT
                  }
                </button>
              </form>
            </div>
          } @else if (selectedPaymentMode() === 'CARD') {
            <div class="form-panel">
              <h4>Enter Card Details</h4>
              <p class="panel-hint">Your card details are encrypted and processed securely.</p>
              <form [formGroup]="cardForm" (ngSubmit)="processPayment()">
                <div class="form-group">
                  <label for="cardNumber">Card Number</label>
                  <input id="cardNumber" type="text" formControlName="cardNumber" placeholder="16 digit card number" />
                </div>
                <div class="form-group">
                  <label for="cardHolder">Name on Card</label>
                  <input id="cardHolder" type="text" formControlName="cardHolder" placeholder="Cardholder Name" />
                </div>
                <div class="row">
                  <div class="form-group">
                    <label for="expiry">Expiry (MM/YY)</label>
                    <input id="expiry" type="text" formControlName="expiry" placeholder="MM/YY" />
                  </div>
                  <div class="form-group">
                    <label for="cvv">CVV</label>
                    <input id="cvv" type="password" formControlName="cvv" placeholder="3 digits" />
                  </div>
                </div>
                <button type="submit" class="btn-pay" [disabled]="cardForm.invalid || isApiCalling()">
                  @if (isApiCalling()) {
                    <span class="spinner-small"></span> Processing Booking...
                  } @else {
                    PAY {{ totalPayable() | currencyFormat }} &amp; BOOK FLIGHT
                  }
                </button>
              </form>
            </div>
          } @else {
            <div class="form-panel">
              <h4>Select Your Bank</h4>
              <p class="panel-hint">You will be redirected to your bank's secure portal to complete payment.</p>
              <div class="banks-grid">
                @for (bank of ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank']; track bank) {
                  <button
                    type="button"
                    class="bank-pill"
                    [class.active]="selectedBank() === bank"
                    (click)="selectBank(bank)"
                  >
                    {{ bank }}
                  </button>
                }
              </div>
              <button type="button" (click)="processPayment()" class="btn-pay" [disabled]="isApiCalling()">
                @if (isApiCalling()) {
                  <span class="spinner-small"></span> Processing Booking...
                } @else {
                  PAY {{ totalPayable() | currencyFormat }} &amp; BOOK FLIGHT
                }
              </button>
            </div>
          }
        </div>
      </div>
    </div>

    <!-- Right: Shared Booking & Fare Summary Card with Timer -->
    <div class="payment-sidebar-stack">
      <app-fare-summary-sidebar
        title="Fare Summary"
        [badgeText]="paymentBadgeText()"
        baseFareLabel="Base Fare"
        [baseFare]="paymentBaseFare()"
        [taxes]="paymentTaxes()"
        [addonSegments]="paymentAddonSegments()"
        [showFareBreakdown]="true"
        totalLabel="Grand Total"
        totalSub="All taxes & fees included"
        [grandTotal]="totalPayable()"
      />
    </div>
  </div>

  <!-- ============================================================ -->
  <!-- DEVELOPER MODE TOGGLE & API INSPECTOR (COLLAPSED BY DEFAULT) -->
  <!-- ============================================================ -->
  @if (showTestButtons()) {
  <div class="dev-mode-wrapper">
    <div class="dev-mode-toggle-bar">
      <div class="dev-toggle-info">
        <span class="dev-pill">DEV</span>
        <span>Developer Mode &bull; API Payloads &amp; Dispatch Inspector</span>
      </div>
      <button type="button" class="btn-toggle-dev" (click)="toggleDevMode()">
        {{ showDevMode() ? 'Hide Dev Mode \u25B2' : 'Show Dev Mode \u25BC' }}
      </button>
    </div>

    @if (showDevMode()) {
      <div class="dev-mode-content">
        <!-- Collected Payload Inspection Card -->
        <div class="payload-inspection-card">
          <div class="payload-header">
            <div class="payload-title-group">
              <span class="payload-icon">\u2708\uFE0F</span>
              <div>
                <h3>Collected Flight Booking Payload (API Submission Data)</h3>
                <p class="payload-subtitle">
                  This payload has been generated from your itinerary, passenger details, baggage/meal add-on selections, and assigned seats.
                </p>
              </div>
            </div>
            <div class="payload-actions">
              <button
                type="button"
                class="btn-copy"
                (click)="copyPayloadToClipboard()"
                [title]="'Copy payload JSON to clipboard'">
                @if (copiedToClipboard()) {
                  <span class="copied-badge">\u2713 Copied to Clipboard!</span>
                } @else {
                  <span>\u{1F4CB} Copy JSON</span>
                }
              </button>
              <button
                type="button"
                class="btn-toggle-json"
                (click)="togglePayloadJson()">
                {{ showPayloadJson() ? 'Hide Raw JSON' : 'View Raw JSON' }}
              </button>
            </div>
          </div>

          @if (bookingPayload()) {
            <!-- Summary Highlights Grid -->
            <div class="summary-chips-grid">
              <div class="summary-chip">
                <span class="chip-label">Trace ID / Key</span>
                <span class="chip-val mono">
                  {{ bookingPayload().traceId || bookingPayload().onwardKeys?.TraceId || bookingPayload().key || bookingPayload().onwardKeys?.ResultIndex?.substring(0, 32) || bookingPayload().bookingKey || 'ONWARD' }}
                </span>
              </div>

              <div class="summary-chip">
                <span class="chip-label">Source &amp; Flight</span>
                <span class="chip-val">
                  @if (bookingPayload().source_type === 'Uapi') {
                    <span>UAPI (Travelport)</span>
                    @if (bookingPayload().Seats_services?.[0]; as firstSeat) {
                      \u2022 Seat: {{ firstSeat.Code }}
                    }
                  } @else {
                    @let firstSeat = bookingPayload().onwardKeys?.Passengers?.[0]?.SeatDynamic?.[0];
                    @if (firstSeat) {
                      {{ firstSeat.AirlineCode }} {{ firstSeat.FlightNumber }} ({{ firstSeat.Origin }} \u2192 {{ firstSeat.Destination }})
                    } @else {
                      {{ bookingPayload().flightSummary?.airlineCode || 'TBO' }} {{ bookingPayload().flightSummary?.flightNumber || 'Flight' }}
                    }
                  }
                </span>
              </div>

              <div class="summary-chip">
                <span class="chip-label">Selected Add-ons</span>
                <span class="chip-val">
                  @if (bookingPayload().source_type === 'Uapi') {
                    @if (bookingPayload().Optional_services?.length > 0) {
                      <span class="addon-badge">{{ bookingPayload().Optional_services.length }} UAPI Ancillaries</span>
                    }
                    @if (bookingPayload().Seats_services?.length > 0) {
                      <span class="addon-badge">{{ bookingPayload().Seats_services.length }} Seats Selected</span>
                    }
                    @if (!bookingPayload().Optional_services?.length && !bookingPayload().Seats_services?.length) {
                      <span class="addon-badge">No Add-ons</span>
                    }
                  } @else {
                    @let onwardPax = bookingPayload().onwardKeys?.Passengers;
                    @if (onwardPax) {
                      <span class="addon-badge">TBO Dynamic Add-ons</span>
                    } @else {
                      @let ssr = bookingPayload().ssrSelections;
                      @let bagStatus = (ssr?.baggages | json) !== '{}' ? 'Baggage Assigned' : 'No Baggage';
                      @let mealStatus = (ssr?.meals | json) !== '{}' ? 'Meal Selected' : 'No Meals';
                      <span class="addon-badge">{{ bagStatus }}</span>
                      <span class="addon-badge">{{ mealStatus }}</span>
                    }
                  }
                </span>
              </div>
            </div>

            <!-- Raw JSON Viewer -->
            @if (showPayloadJson()) {
              <div class="json-code-wrapper">
                <div class="json-bar">
                  <span class="json-lang">payload.json</span>
                  <span class="json-hint">Printed to Browser Console (F12)</span>
                </div>
                <pre class="json-code"><code>{{ bookingPayloadJson() }}</code></pre>
              </div>
            }
          } @else {
            <div class="no-payload-notice">
              <p>\u26A0\uFE0F No booking payload detected in current session. Initializing with default booking draft.</p>
            </div>
          }
        </div>

        <!-- API Booking Action Section (makeFinalPriceRequest) -->
        <div class="api-booking-section">
          <div class="api-action-bar">
            <div class="action-info">
              <div class="action-title-row">
                <span class="action-badge">API Dispatch</span>
                <h4>Execute Booking API Call</h4>
              </div>
              <p class="action-desc">
                Click the button below to open the confirmation modal showing the API Base URL, verify booking details, and dispatch <code>makeFinalPriceRequest</code>.
              </p>
              <div class="endpoint-pill">
                <span class="method-tag">POST</span>
                <span class="url-text">{{ fullTargetUrl() }}</span>
              </div>
            </div>

            <div class="action-buttons">
              <button
                type="button"
                class="btn-trigger-api"
                (click)="openBookingModal()"
                [disabled]="!bookingPayload() || isApiCalling()">
                @if (isApiCalling()) {
                  <span class="spinner-small"></span>
                  <span>Calling makeFinalPriceRequest...</span>
                } @else {
                  <span>\u26A1 Call Booking API (makeFinalPriceRequest)</span>
                }
              </button>
            </div>
          </div>

          @if (apiCallStatus() === 'LOADING') {
            <div class="api-response-loading">
              <span class="spinner-large"></span>
              <div class="loading-text">
                <h5>Dispatching to makeFinalPriceRequest...</h5>
                <p>Sending booking payload to {{ fullTargetUrl() }}. Waiting for server response...</p>
              </div>
            </div>
          } @else if (apiCallStatus() === 'SUCCESS' || apiCallStatus() === 'ERROR') {
            <div class="api-response-card" [class.success]="apiCallStatus() === 'SUCCESS'" [class.error]="apiCallStatus() === 'ERROR'">
              <div class="response-header">
                <div class="response-title-group">
                  <span class="response-icon">{{ apiCallStatus() === 'SUCCESS' ? '\u2705' : '\u274C' }}</span>
                  <div>
                    <h5>
                      API Response: makeFinalPriceRequest
                      <span class="status-code-badge" [class.status-200]="apiCallStatus() === 'SUCCESS'" [class.status-err]="apiCallStatus() === 'ERROR'">
                        Status {{ apiResponseStatus() || (apiCallStatus() === 'SUCCESS' ? 200 : 500) }}
                      </span>
                    </h5>
                    @if (apiResponseTime()) {
                      <span class="response-timestamp">Executed at {{ apiResponseTime() }}</span>
                    }
                  </div>
                </div>

                <div class="response-actions">
                  @if (apiCallStatus() === 'SUCCESS') {
                    <button
                      type="button"
                      class="btn-go-final-nav"
                      (click)="goToBookingFinal()">
                      \u{1F680} View Final Booking Page &rarr;
                    </button>
                  }
                  <button
                    type="button"
                    class="btn-copy-resp"
                    (click)="copyResponseToClipboard()">
                    @if (copiedResponse()) {
                      <span class="copied-pill">\u2713 Copied!</span>
                    } @else {
                      <span>\u{1F4CB} Copy Response</span>
                    }
                  </button>
                  <button
                    type="button"
                    class="btn-clear-resp"
                    (click)="clearApiResponse()">
                    \u2715 Clear
                  </button>
                </div>
              </div>

              @if (apiResponseMessage()) {
                <div class="response-message-banner" [class.success]="apiCallStatus() === 'SUCCESS'" [class.error]="apiCallStatus() === 'ERROR'">
                  <strong>{{ apiCallStatus() === 'SUCCESS' ? 'Success:' : 'Notice / Error:' }}</strong>
                  <span>{{ apiResponseMessage() }}</span>
                </div>
              }

              <div class="response-json-wrapper">
                <div class="response-bar">
                  <span class="response-bar-title">Server Response JSON</span>
                  <span class="response-bar-url">{{ fullTargetUrl() }}</span>
                </div>
                <pre class="response-json-code"><code>{{ apiResponseJson() }}</code></pre>
              </div>
            </div>
          }
        </div>

        <!-- TICKET DATA SECTION (/getTicketData API CALL & RESULTS) -->
        <div class="ticket-booking-section">
          <div class="ticket-action-bar">
            <div class="ticket-info">
              <div class="ticket-title-row">
                <span class="ticket-badge">Step 2: Ticket API</span>
                <h4>Booking Data &amp; E-Ticket Status (/getTicketData)</h4>
              </div>
              <p class="ticket-desc">
                Called at the end of <code>makeFinalPriceRequest</code> with <code>traceId</code> to fetch and display the official booking &amp; ticket data.
              </p>

              <div class="ticket-endpoint-row">
                <div class="endpoint-pill">
                  <span class="method-tag">POST</span>
                  <span class="url-text">{{ fullTicketTargetUrl() }}</span>
                </div>

                <div class="trace-input-group">
                  <label for="traceIdInput" class="trace-label">Trace ID:</label>
                  <input
                    id="traceIdInput"
                    type="text"
                    class="trace-input"
                    [ngModel]="traceIdInput()"
                    (ngModelChange)="setTraceIdInput($event)"
                    placeholder="Enter traceId (e.g. d4bcecce-98f1-4f1a-b288-b479167e493f)" />

                  <button
                    type="button"
                    class="btn-preset-trace"
                    (click)="fetchTicketData('d4bcecce-98f1-4f1a-b288-b479167e493f')"
                    title="Use sample traceId from API specifications">
                    Sample TraceId
                  </button>
                </div>
              </div>
            </div>

            <div class="ticket-buttons">
              <button
                type="button"
                class="btn-trigger-ticket"
                (click)="fetchTicketData()"
                [disabled]="isTicketApiCalling() || !traceIdInput()">
                @if (isTicketApiCalling()) {
                  <span class="spinner-small"></span>
                  <span>Fetching Ticket Data...</span>
                } @else {
                  <span>\u{1F3AB} Call /getTicketData</span>
                }
              </button>
            </div>
          </div>

          @if (ticketApiCallStatus() === 'LOADING') {
            <div class="ticket-response-loading">
              <span class="spinner-large"></span>
              <div class="loading-text">
                <h5>Querying /getTicketData...</h5>
                <p>Fetching real-time ticket confirmation for traceId: <code>{{ ticketPayload()?.traceId || traceIdInput() }}</code></p>
              </div>
            </div>
          }

          @if (ticketApiCallStatus() === 'SUCCESS' || ticketApiCallStatus() === 'ERROR') {
            <div class="ticket-response-card" [class.success]="ticketApiCallStatus() === 'SUCCESS'" [class.error]="ticketApiCallStatus() === 'ERROR'">
              <div class="response-header">
                <div class="response-title-group">
                  <span class="response-icon">{{ ticketApiCallStatus() === 'SUCCESS' ? '\u{1F3AB}' : '\u274C' }}</span>
                  <div>
                    <h5>
                      Booking Ticket Result: /getTicketData
                      <span class="status-code-badge" [class.status-200]="ticketApiCallStatus() === 'SUCCESS'" [class.status-err]="ticketApiCallStatus() === 'ERROR'">
                        Status {{ ticketResponseStatus() || (ticketApiCallStatus() === 'SUCCESS' ? 200 : 500) }}
                      </span>
                    </h5>
                    @if (ticketResponseTime()) {
                      <span class="response-timestamp">Fetched at {{ ticketResponseTime() }}</span>
                    }
                  </div>
                </div>

                <div class="response-actions">
                  @if (ticketApiCallStatus() === 'SUCCESS') {
                    <button
                      type="button"
                      class="btn-go-final-nav success-btn"
                      (click)="goToBookingFinal()">
                      \u{1F680} View Full Booking Final Page &rarr;
                    </button>
                  }
                  <button
                    type="button"
                    class="btn-copy-resp"
                    (click)="copyTicketResponseToClipboard()">
                    @if (copiedTicketResponse()) {
                      <span class="copied-pill">\u2713 Copied!</span>
                    } @else {
                      <span>\u{1F4CB} Copy Ticket JSON</span>
                    }
                  </button>
                  <button
                    type="button"
                    class="btn-clear-resp"
                    (click)="clearTicketResponse()">
                    \u2715 Clear
                  </button>
                </div>
              </div>

              @if (ticketResponseMessage()) {
                <div class="response-message-banner" [class.success]="ticketApiCallStatus() === 'SUCCESS'" [class.error]="ticketApiCallStatus() === 'ERROR'">
                  <strong>{{ ticketApiCallStatus() === 'SUCCESS' ? 'Ticket Status:' : 'Error / Notice:' }}</strong>
                  <span>{{ ticketResponseMessage() }}</span>
                </div>
              }

              @if (ticketApiCallStatus() === 'SUCCESS' && ticketSummary(); as summary) {
                <div class="ticket-summary-banner">
                  <div class="ticket-summary-chip">
                    <span class="chip-label">PNR / Booking Reference</span>
                    <span class="chip-val highlight-pnr">{{ summary.pnr }}</span>
                  </div>
                  <div class="ticket-summary-chip">
                    <span class="chip-label">Ticket Status</span>
                    <span class="chip-val status-pill">{{ summary.status }}</span>
                  </div>
                  <div class="ticket-summary-chip">
                    <span class="chip-label">Trace ID</span>
                    <span class="chip-val mono">{{ summary.traceId }}</span>
                  </div>
                  @if (summary.ticketNo) {
                    <div class="ticket-summary-chip">
                      <span class="chip-label">Ticket Number</span>
                      <span class="chip-val mono">{{ summary.ticketNo }}</span>
                    </div>
                  }
                </div>
              }

              <div class="response-json-wrapper">
                <div class="response-bar">
                  <span class="response-bar-title">Ticket Response JSON (/getTicketData)</span>
                  <span class="response-bar-url">{{ fullTicketTargetUrl() }}</span>
                </div>
                <pre class="response-json-code"><code>{{ ticketResponseJson() }}</code></pre>
              </div>
            </div>
          }
        </div>
      </div>
    }
  </div>
  }

  <!-- Popup Confirmation Modal -->
  @if (isModalOpen()) {
    <div class="modal-backdrop" (click)="closeBookingModal()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon">\u2708\uFE0F</span>
            <div>
              <h3>Confirm Flight Booking API Dispatch</h3>
              <p class="modal-sub">Review Base URL &amp; Endpoint before calling API</p>
            </div>
          </div>
          <button type="button" class="btn-close-modal" (click)="closeBookingModal()" title="Close dialog">\u2715</button>
        </div>

        <div class="modal-body">
          <div class="form-group-modal">
            <label for="baseUrlInput">API Base URL</label>
            <input
              id="baseUrlInput"
              type="text"
              class="modal-input"
              [ngModel]="baseUrl()"
              (ngModelChange)="setBaseUrl($event)"
              placeholder="e.g. http://localhost:3000/api/flights" />

            <div class="quick-url-pills">
              <span class="quick-label">Presets:</span>
              <button
                type="button"
                class="url-pill"
                [class.active]="baseUrl() === 'http://localhost:3000/api/flights'"
                (click)="setBaseUrl('http://localhost:3000/api/flights')">
                Localhost (3000)
              </button>
              <button
                type="button"
                class="url-pill"
                [class.active]="baseUrl() === 'https://www.nirixak.com/uapi/api/flights'"
                (click)="setBaseUrl('https://www.nirixak.com/uapi/api/flights')">
                Live Nirixak API
              </button>
            </div>
          </div>

          <div class="target-endpoint-card">
            <div class="endpoint-row">
              <span class="ep-label">HTTP Method</span>
              <span class="ep-badge post">POST</span>
            </div>
            <div class="endpoint-row">
              <span class="ep-label">Endpoint</span>
              <code class="ep-code">{{ targetEndpoint }}</code>
            </div>
            <div class="endpoint-row full-width">
              <span class="ep-label">Full Target URL</span>
              <code class="ep-url-highlight">{{ fullTargetUrl() }}</code>
            </div>
          </div>

          <div class="modal-payload-summary">
            <h4>Ready to Dispatch</h4>
            <div class="summary-kv-grid">
              <div class="kv-item">
                <span class="kv-label">Trace ID</span>
                <span class="kv-val mono">{{ bookingPayload()?.traceId || bookingPayload()?.onwardKeys?.TraceId || 'af58204e-d189-4a1f-abe9-361274b90ffc' }}</span>
              </div>
              <div class="kv-item">
                <span class="kv-label">Passengers</span>
                <span class="kv-val">{{ bookingPayload()?.passengerDetails?.length || 1 }} Pax</span>
              </div>
              <div class="kv-item">
                <span class="kv-label">Supplier / Type</span>
                <span class="kv-val">{{ bookingPayload()?.source_type === 'Uapi' ? 'UAPI (Non-LCC)' : (bookingPayload()?.onwardKeys?.isLCC ? 'LCC Flight (TBO)' : 'Non-LCC Flight') }}</span>
              </div>
              <div class="kv-item">
                <span class="kv-label">Total Payable</span>
                <span class="kv-val price">{{ totalPayable() | currencyFormat }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button
            type="button"
            class="btn-modal-reject"
            (click)="rejectModal()">
            \u2715 Reject / Cancel
          </button>
          <button
            type="button"
            class="btn-modal-confirm"
            (click)="confirmAndDispatchBooking()">
            \u2713 Confirm &amp; Call API
          </button>
        </div>
      </div>
    </div>
  }
</div>
`, styles: ['/* src/app/features/payments/payments.component.scss */\n.payments-container {\n  max-width: 1120px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.payments-container .mmt-stepper-wrapper {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1.35rem;\n}\n.payments-container .mmt-stepper-wrapper .btn-stepper-nav.prev {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.payments-container .mmt-stepper-wrapper .btn-stepper-nav.prev:hover {\n  background: #f8fafc;\n  border-color: #64748b;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.payments-container .mmt-stepper-wrapper .btn-stepper-nav.prev:active {\n  transform: translateY(0);\n}\n@media (max-width: 768px) {\n  .payments-container .mmt-stepper-wrapper {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .payments-container .mmt-stepper-wrapper .btn-stepper-nav.prev {\n    align-self: flex-start;\n  }\n}\n.payments-container {\n}\n.payments-container .booking-stepper {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.9rem 1.5rem;\n  margin-bottom: 0;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.payments-container .booking-stepper .step-item {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #94a3b8;\n}\n.payments-container .booking-stepper .step-item .step-number {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: #f1f5f9;\n  color: #64748b;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.payments-container .booking-stepper .step-item.completed {\n  color: #10b981;\n}\n.payments-container .booking-stepper .step-item.completed .step-number {\n  background: #d1fae5;\n  color: #059669;\n}\n.payments-container .booking-stepper .step-item.active {\n  color: var(--color-primary);\n}\n.payments-container .booking-stepper .step-item.active .step-number {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.payments-container .booking-stepper .step-divider {\n  flex: 1;\n  height: 2px;\n  background: #e2e8f0;\n  margin: 0 0.75rem;\n}\n.payments-container .booking-stepper .step-divider.completed {\n  background: #10b981;\n}\n.payments-container .booking-stepper .step-divider.active {\n  background: var(--color-primary-border);\n}\n.payments-container {\n}\n.payments-container .payments-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.payments-container .payments-header .header-left h2 {\n  font-size: 1.45rem;\n  color: #0f172a;\n  margin: 0;\n  font-weight: 700;\n}\n.payments-container .payments-header .header-right .status-badge.ready {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #a7f3d0;\n  padding: 0.45rem 0.9rem;\n  border-radius: 20px;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.payments-container .payments-header .header-right .status-badge.ready .pulse-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  animation: pulse 1.8s infinite;\n}\n.payments-container {\n}\n.payments-container .payload-inspection-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container .payload-inspection-card .payload-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n  padding-bottom: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  margin-bottom: 1.25rem;\n}\n.payments-container .payload-inspection-card .payload-header .payload-title-group {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.payments-container .payload-inspection-card .payload-header .payload-title-group .payload-icon {\n  font-size: 1.6rem;\n  line-height: 1;\n}\n.payments-container .payload-inspection-card .payload-header .payload-title-group h3 {\n  font-size: 1.15rem;\n  color: #0f172a;\n  margin: 0 0 0.25rem 0;\n  font-weight: 700;\n}\n.payments-container .payload-inspection-card .payload-header .payload-title-group .payload-subtitle {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0;\n  line-height: 1.4;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions .btn-copy {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n  border-radius: 6px;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions .btn-copy:hover {\n  background: #dbeafe;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions .btn-copy .copied-badge {\n  color: #15803d;\n  font-weight: 700;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions .btn-toggle-json {\n  background: #f8fafc;\n  color: #475569;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.45rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.payments-container .payload-inspection-card .payload-header .payload-actions .btn-toggle-json:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.payments-container .payload-inspection-card {\n}\n.payments-container .payload-inspection-card .summary-chips-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 0.85rem;\n  margin-bottom: 1.25rem;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.75rem 0.9rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-label {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #64748b;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-val {\n  font-size: 0.88rem;\n  color: #1e293b;\n  font-weight: 600;\n  word-break: break-all;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-val.mono {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.8rem;\n  color: #2563eb;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-val .passenger-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.78rem;\n  margin-right: 0.35rem;\n  margin-bottom: 0.25rem;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-val .passenger-pill .seat-tag {\n  background: #ecfdf5;\n  color: #047857;\n  padding: 0.1rem 0.35rem;\n  border-radius: 3px;\n  font-size: 0.72rem;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip .chip-val .addon-badge {\n  display: inline-block;\n  background: #fef3c7;\n  color: #92400e;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  margin-right: 0.35rem;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip.highlight {\n  background: #f0fdf4;\n  border-color: #86efac;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip.highlight .chip-label {\n  color: #166534;\n}\n.payments-container .payload-inspection-card .summary-chips-grid .summary-chip.highlight .price {\n  font-size: 1.15rem;\n  color: #15803d;\n  font-weight: 800;\n}\n.payments-container .payload-inspection-card {\n}\n.payments-container .payload-inspection-card .json-code-wrapper {\n  background: #0f172a;\n  border-radius: 8px;\n  overflow: hidden;\n  border: 1px solid #1e293b;\n}\n.payments-container .payload-inspection-card .json-code-wrapper .json-bar {\n  background: #1e293b;\n  padding: 0.5rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.payments-container .payload-inspection-card .json-code-wrapper .json-bar .json-lang {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.payments-container .payload-inspection-card .json-code-wrapper .json-bar .json-hint {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-style: italic;\n}\n.payments-container .payload-inspection-card .json-code-wrapper .json-code {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 420px;\n  overflow-y: auto;\n  color: #38bdf8;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.payments-container .payload-inspection-card .json-code-wrapper .json-code code {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.payments-container .payload-inspection-card .no-payload-notice {\n  padding: 1.5rem;\n  background: #fffbeb;\n  border: 1px dashed #fcd34d;\n  border-radius: 8px;\n  color: #92400e;\n  font-size: 0.9rem;\n  text-align: center;\n}\n.payments-container {\n}\n.payments-container .payment-checkout-grid {\n  display: grid;\n  grid-template-columns: 1fr 330px;\n  gap: 1.25rem;\n  align-items: start;\n  margin-bottom: 1.75rem;\n}\n@media (max-width: 900px) {\n  .payments-container .payment-checkout-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.payments-container .payment-box {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container .payment-box .payment-heading-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 1rem 1.35rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.payments-container .payment-box .payment-heading-bar .payment-heading {\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  border: none;\n  font-size: 1.05rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.payments-container .payment-box .payment-heading-bar .payment-sub-note {\n  font-size: 0.76rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.payments-container .payment-box .payment-layout {\n  display: grid;\n  grid-template-columns: 230px 1fr;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column {\n  background: #f8fafc;\n  border-right: 1px solid #e2e8f0;\n  display: flex;\n  flex-direction: column;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  background: transparent;\n  border: none;\n  border-left: 3px solid transparent;\n  padding: 1rem 1.1rem;\n  text-align: left;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  color: #475569;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn .mode-icon {\n  flex-shrink: 0;\n  color: #64748b;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn .mode-text {\n  display: flex;\n  flex-direction: column;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn .mode-text strong {\n  font-size: 0.88rem;\n  color: #0f172a;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn .mode-text small {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn:hover {\n  background: #f1f5f9;\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn.active {\n  background: #ffffff;\n  border-left-color: var(--color-primary, #0084ff);\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn.active .mode-icon {\n  color: var(--color-primary, #0084ff);\n}\n.payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn.active .mode-text strong {\n  color: var(--color-primary, #0084ff);\n}\n.payments-container .payment-box .panel-hint {\n  margin: 0 0 1rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.payments-container .payment-box .bank-pill.active {\n  background: var(--color-primary-subtle, #f0f7ff);\n  border-color: var(--color-primary, #0084ff);\n  color: var(--color-primary-dark, #0066cc);\n  font-weight: 700;\n  box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.14);\n}\n.payments-container .payment-sidebar-stack {\n  position: sticky;\n  top: 84px;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 900px) {\n  .payments-container .payment-sidebar-stack {\n    position: static;\n  }\n}\n.payments-container .payment-summary-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.15rem 1.25rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.payments-container .payment-summary-card .summary-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.payments-container .payment-summary-card .summary-card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.payments-container .payment-summary-card .summary-card-header .pax-count-badge {\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--color-primary-dark, #0066cc);\n  background: var(--color-primary-subtle, #f0f7ff);\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n}\n.payments-container .payment-summary-card .summary-section {\n  margin-bottom: 0.9rem;\n  padding-bottom: 0.9rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.payments-container .payment-summary-card .summary-section .sec-label {\n  display: block;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: #64748b;\n  margin-bottom: 0.35rem;\n}\n.payments-container .payment-summary-card .summary-section .sec-value {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.payments-container .payment-summary-card .summary-section .sec-value strong {\n  font-size: 0.9rem;\n  color: #0f172a;\n}\n.payments-container .payment-summary-card .summary-section .sec-value small {\n  font-size: 0.78rem;\n  color: #475569;\n}\n.payments-container .payment-summary-card .summary-section .summary-pax-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n}\n.payments-container .payment-summary-card .summary-section .summary-pax-list .pax-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  font-size: 0.82rem;\n}\n.payments-container .payment-summary-card .summary-section .summary-pax-list .pax-row .pax-name {\n  color: #1e293b;\n  font-weight: 600;\n}\n.payments-container .payment-summary-card .summary-section .summary-pax-list .pax-row .seat-chip {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--color-primary-dark, #0066cc);\n  background: var(--color-primary-subtle, #f0f7ff);\n  padding: 0.15rem 0.5rem;\n  border-radius: 6px;\n}\n.payments-container .payment-summary-card .summary-section .summary-pax-list .pax-row .seat-chip.muted {\n  color: #64748b;\n  background: #f1f5f9;\n  font-weight: 500;\n}\n.payments-container .payment-summary-card .summary-total-footer .total-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: #0f172a;\n}\n.payments-container .payment-summary-card .summary-total-footer .total-row .total-amount {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--color-primary, #0084ff);\n}\n.payments-container .payment-summary-card .summary-total-footer .tax-incl-note {\n  display: block;\n  margin-top: 0.25rem;\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.payments-container {\n}\n.payments-container .dev-mode-wrapper {\n  margin-top: 1.5rem;\n}\n.payments-container .dev-mode-wrapper .dev-mode-toggle-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n}\n.payments-container .dev-mode-wrapper .dev-mode-toggle-bar .dev-toggle-info {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n}\n.payments-container .dev-mode-wrapper .dev-mode-toggle-bar .dev-toggle-info .dev-pill {\n  background: #0f172a;\n  color: #ffffff;\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  letter-spacing: 0.4px;\n}\n.payments-container .dev-mode-wrapper .dev-mode-toggle-bar .btn-toggle-dev {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #334155;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 0.4rem 0.9rem;\n  border-radius: 999px;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.payments-container .dev-mode-wrapper .dev-mode-toggle-bar .btn-toggle-dev:hover {\n  background: var(--color-primary-subtle, #f0f7ff);\n  border-color: var(--color-primary, #0084ff);\n  color: var(--color-primary, #0084ff);\n}\n.payments-container .dev-mode-wrapper .dev-mode-content {\n  margin-top: 1rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column {\n  padding: 1.5rem 1.75rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .payment-error-banner {\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: #b91c1c;\n  font-size: 0.84rem;\n  font-weight: 600;\n  padding: 0.65rem 0.9rem;\n  border-radius: 8px;\n  margin-bottom: 1rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel h4 {\n  margin-top: 0;\n  font-size: 1.1rem;\n  color: #1e293b;\n  margin-bottom: 1.5rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .form-group {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .form-group label {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.4rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .form-group input {\n  padding: 0.75rem 0.9rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: border-color 0.15s;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .form-group input:focus {\n  outline: none;\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .banks-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .banks-grid .bank-pill {\n  padding: 0.8rem 0.9rem;\n  border: 1.5px solid #e2e8f0;\n  background: #ffffff;\n  border-radius: 10px;\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #334155;\n  transition: all 0.18s ease;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .banks-grid .bank-pill:hover {\n  border-color: var(--color-primary, #0084ff);\n  background: var(--color-primary-subtle, #f0f7ff);\n  color: var(--color-primary-dark, #0066cc);\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .btn-pay {\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  padding: 0.9rem 1.75rem;\n  font-weight: 700;\n  border-radius: 10px;\n  cursor: pointer;\n  width: 100%;\n  font-size: 0.98rem;\n  margin-top: 0.5rem;\n  letter-spacing: 0.4px;\n  box-shadow: 0 4px 14px rgba(0, 132, 255, 0.28);\n  transition:\n    transform 0.18s ease,\n    box-shadow 0.18s ease,\n    filter 0.18s ease;\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .btn-pay:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 18px rgba(0, 132, 255, 0.36);\n  filter: brightness(1.03);\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .btn-pay:active:not(:disabled) {\n  transform: translateY(0);\n}\n.payments-container .payment-box .payment-layout .payment-form-column .form-panel .btn-pay:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n  box-shadow: none;\n  transform: none;\n}\n@keyframes pulse {\n  0% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  }\n  70% {\n    transform: scale(1);\n    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);\n  }\n  100% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);\n  }\n}\n@media (max-width: 768px) {\n  .payments-container .booking-stepper {\n    overflow-x: auto;\n    gap: 0.5rem;\n  }\n  .payments-container .booking-stepper .step-item .step-label {\n    display: none;\n  }\n  .payments-container .payload-inspection-card .payload-header {\n    flex-direction: column;\n  }\n  .payments-container .payment-box .payment-layout {\n    grid-template-columns: 1fr;\n  }\n  .payments-container .payment-box .payment-layout .payment-tabs-column {\n    flex-direction: row;\n    overflow-x: auto;\n  }\n  .payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn {\n    border-left: none;\n    border-bottom: 3px solid transparent;\n  }\n  .payments-container .payment-box .payment-layout .payment-tabs-column .mode-btn.active {\n    border-left: none;\n    border-bottom: 3px solid #2563eb;\n  }\n}\n.api-booking-section {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.api-booking-section .api-action-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n}\n.api-booking-section .api-action-bar .action-info {\n  flex: 1;\n  min-width: 280px;\n}\n.api-booking-section .api-action-bar .action-info .action-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.35rem;\n}\n.api-booking-section .api-action-bar .action-info .action-title-row .action-badge {\n  background: #eff6ff;\n  color: #2563eb;\n  border: 1px solid #bfdbfe;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.api-booking-section .api-action-bar .action-info .action-title-row h4 {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.api-booking-section .api-action-bar .action-info .action-desc {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.65rem 0;\n  line-height: 1.4;\n}\n.api-booking-section .api-action-bar .action-info .action-desc code {\n  background: #f1f5f9;\n  color: #0f172a;\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n  font-family: monospace;\n  font-weight: 600;\n}\n.api-booking-section .api-action-bar .action-info .endpoint-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.api-booking-section .api-action-bar .action-info .endpoint-pill .method-tag {\n  background: #2563eb;\n  color: #ffffff;\n  padding: 0.15rem 0.4rem;\n  border-radius: 3px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.api-booking-section .api-action-bar .action-info .endpoint-pill .url-text {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  color: #334155;\n  font-weight: 600;\n  word-break: break-all;\n}\n.api-booking-section .api-action-bar .action-buttons {\n  flex-shrink: 0;\n}\n.api-booking-section .api-action-bar .action-buttons .btn-trigger-api {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  background:\n    linear-gradient(\n      135deg,\n      #2563eb,\n      #1d4ed8);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.6rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);\n}\n.api-booking-section .api-action-bar .action-buttons .btn-trigger-api:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #1d4ed8,\n      #1e40af);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);\n}\n.api-booking-section .api-action-bar .action-buttons .btn-trigger-api:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.api-booking-section .api-action-bar .action-buttons .btn-trigger-api .spinner-small {\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  border-top-color: #ffffff;\n  animation: spin 0.8s linear infinite;\n}\n.api-booking-section {\n}\n.api-booking-section .api-response-loading {\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  background: #f0f7ff;\n  border: 1px dashed #93c5fd;\n  border-radius: 8px;\n  margin-top: 1.25rem;\n}\n.api-booking-section .api-response-loading .spinner-large {\n  width: 28px;\n  height: 28px;\n  border: 3px solid rgba(37, 99, 235, 0.2);\n  border-radius: 50%;\n  border-top-color: #2563eb;\n  animation: spin 0.8s linear infinite;\n  flex-shrink: 0;\n}\n.api-booking-section .api-response-loading .loading-text h5 {\n  margin: 0 0 0.2rem 0;\n  font-size: 0.95rem;\n  color: #1e3a8a;\n  font-weight: 700;\n}\n.api-booking-section .api-response-loading .loading-text p {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #3b82f6;\n}\n.api-booking-section {\n}\n.api-booking-section .api-response-card {\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.api-booking-section .api-response-card.success {\n  border-color: #86efac;\n  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.08);\n}\n.api-booking-section .api-response-card.error {\n  border-color: #fca5a5;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.08);\n}\n.api-booking-section .api-response-card .response-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fafafa;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.api-booking-section .api-response-card .response-header .response-title-group {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.api-booking-section .api-response-card .response-header .response-title-group .response-icon {\n  font-size: 1.3rem;\n}\n.api-booking-section .api-response-card .response-header .response-title-group h5 {\n  margin: 0;\n  font-size: 0.95rem;\n  color: #0f172a;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.api-booking-section .api-response-card .response-header .response-title-group h5 .status-code-badge {\n  font-size: 0.75rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 700;\n}\n.api-booking-section .api-response-card .response-header .response-title-group h5 .status-code-badge.status-200 {\n  background: #dcfce7;\n  color: #15803d;\n}\n.api-booking-section .api-response-card .response-header .response-title-group h5 .status-code-badge.status-err {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.api-booking-section .api-response-card .response-header .response-title-group .response-timestamp {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.api-booking-section .api-response-card .response-header .response-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-go-final-nav {\n  background:\n    linear-gradient(\n      135deg,\n      #065af3,\n      #0284c7);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 0.38rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.2);\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-go-final-nav:hover {\n  box-shadow: 0 4px 12px rgba(6, 90, 243, 0.35);\n  transform: translateY(-1px);\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-go-final-nav.success-btn {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.2);\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-go-final-nav.success-btn:hover {\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-copy-resp {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-copy-resp:hover {\n  background: #dbeafe;\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-copy-resp .copied-pill {\n  color: #15803d;\n  font-weight: 700;\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-clear-resp {\n  background: #f8fafc;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.api-booking-section .api-response-card .response-header .response-actions .btn-clear-resp:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.api-booking-section .api-response-card .response-message-banner {\n  padding: 0.75rem 1.25rem;\n  font-size: 0.88rem;\n  display: flex;\n  gap: 0.5rem;\n}\n.api-booking-section .api-response-card .response-message-banner.success {\n  background: #f0fdf4;\n  color: #166534;\n  border-bottom: 1px solid #bbf7d0;\n}\n.api-booking-section .api-response-card .response-message-banner.error {\n  background: #fef2f2;\n  color: #991b1b;\n  border-bottom: 1px solid #fecaca;\n}\n.api-booking-section .api-response-card .response-json-wrapper {\n  background: #0f172a;\n}\n.api-booking-section .api-response-card .response-json-wrapper .response-bar {\n  background: #1e293b;\n  padding: 0.45rem 1.25rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.api-booking-section .api-response-card .response-json-wrapper .response-bar .response-bar-title {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.api-booking-section .api-response-card .response-json-wrapper .response-bar .response-bar-url {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.api-booking-section .api-response-card .response-json-wrapper .response-json-code {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #38bdf8;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.api-booking-section .api-response-card .response-json-wrapper .response-json-code code {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.ticket-booking-section {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);\n}\n.ticket-booking-section .ticket-action-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info {\n  flex: 1;\n  min-width: 280px;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.35rem;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-title-row .ticket-badge {\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-title-row h4 {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-desc {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.65rem 0;\n  line-height: 1.4;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-desc code {\n  background: #f1f5f9;\n  color: #0f172a;\n  padding: 0.1rem 0.35rem;\n  border-radius: 4px;\n  font-family: monospace;\n  font-weight: 600;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  margin-top: 0.5rem;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .endpoint-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .endpoint-pill .method-tag {\n  background: #16a34a;\n  color: #ffffff;\n  padding: 0.15rem 0.4rem;\n  border-radius: 3px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .endpoint-pill .url-text {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  color: #334155;\n  font-weight: 600;\n  word-break: break-all;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group .trace-label {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #475569;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group .trace-input {\n  padding: 0.32rem 0.65rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-family: monospace;\n  color: #0f172a;\n  width: 290px;\n  max-width: 100%;\n  transition: border-color 0.15s;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group .trace-input:focus {\n  outline: none;\n  border-color: #16a34a;\n  box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.15);\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group .btn-preset-trace {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n  border-radius: 6px;\n  padding: 0.32rem 0.65rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section .ticket-action-bar .ticket-info .ticket-endpoint-row .trace-input-group .btn-preset-trace:hover {\n  background: #dcfce7;\n}\n.ticket-booking-section .ticket-action-bar .ticket-buttons {\n  flex-shrink: 0;\n}\n.ticket-booking-section .ticket-action-bar .ticket-buttons .btn-trigger-ticket {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.6rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.25);\n}\n.ticket-booking-section .ticket-action-bar .ticket-buttons .btn-trigger-ticket:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #15803d,\n      #166534);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(22, 163, 74, 0.35);\n}\n.ticket-booking-section .ticket-action-bar .ticket-buttons .btn-trigger-ticket:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.ticket-booking-section .ticket-action-bar .ticket-buttons .btn-trigger-ticket .spinner-small {\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  border-top-color: #ffffff;\n  animation: spin 0.8s linear infinite;\n}\n.ticket-booking-section .ticket-response-loading {\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  background: #f0fdf4;\n  border: 1px dashed #86efac;\n  border-radius: 8px;\n  margin-top: 1.25rem;\n}\n.ticket-booking-section .ticket-response-loading .spinner-large {\n  width: 28px;\n  height: 28px;\n  border: 3px solid rgba(22, 163, 74, 0.2);\n  border-radius: 50%;\n  border-top-color: #16a34a;\n  animation: spin 0.8s linear infinite;\n  flex-shrink: 0;\n}\n.ticket-booking-section .ticket-response-loading .loading-text h5 {\n  margin: 0 0 0.2rem 0;\n  font-size: 0.95rem;\n  color: #14532d;\n  font-weight: 700;\n}\n.ticket-booking-section .ticket-response-loading .loading-text p {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #15803d;\n}\n.ticket-booking-section .ticket-response-loading .loading-text p code {\n  font-family: monospace;\n  background: #dcfce7;\n  padding: 0.1rem 0.3rem;\n  border-radius: 3px;\n}\n.ticket-booking-section .ticket-response-card {\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.ticket-booking-section .ticket-response-card.success {\n  border-color: #86efac;\n  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.08);\n}\n.ticket-booking-section .ticket-response-card.error {\n  border-color: #fca5a5;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.08);\n}\n.ticket-booking-section .ticket-response-card .response-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fafafa;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group .response-icon {\n  font-size: 1.3rem;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group h5 {\n  margin: 0;\n  font-size: 0.95rem;\n  color: #0f172a;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group h5 .status-code-badge {\n  font-size: 0.75rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 700;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group h5 .status-code-badge.status-200 {\n  background: #dcfce7;\n  color: #15803d;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group h5 .status-code-badge.status-err {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-title-group .response-timestamp {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-go-final-nav {\n  background:\n    linear-gradient(\n      135deg,\n      #065af3,\n      #0284c7);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 0.38rem 0.85rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.2);\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-go-final-nav:hover {\n  box-shadow: 0 4px 12px rgba(6, 90, 243, 0.35);\n  transform: translateY(-1px);\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-go-final-nav.success-btn {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.2);\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-go-final-nav.success-btn:hover {\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-copy-resp {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-copy-resp:hover {\n  background: #dcfce7;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-copy-resp .copied-pill {\n  color: #15803d;\n  font-weight: 700;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-clear-resp {\n  background: #f8fafc;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.35rem 0.75rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.ticket-booking-section .ticket-response-card .response-header .response-actions .btn-clear-resp:hover {\n  background: #f1f5f9;\n  color: #1e293b;\n}\n.ticket-booking-section .ticket-response-card .response-message-banner {\n  padding: 0.75rem 1.25rem;\n  font-size: 0.88rem;\n  display: flex;\n  gap: 0.5rem;\n}\n.ticket-booking-section .ticket-response-card .response-message-banner.success {\n  background: #f0fdf4;\n  color: #166534;\n  border-bottom: 1px solid #bbf7d0;\n}\n.ticket-booking-section .ticket-response-card .response-message-banner.error {\n  background: #fef2f2;\n  color: #991b1b;\n  border-bottom: 1px solid #fecaca;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 0.75rem;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.65rem 0.85rem;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip .chip-label {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip .chip-val {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip .chip-val.highlight-pnr {\n  font-size: 1.15rem;\n  color: #15803d;\n  font-family: monospace;\n  letter-spacing: 1px;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip .chip-val.status-pill {\n  display: inline-block;\n  background: #dcfce7;\n  color: #15803d;\n  padding: 0.15rem 0.55rem;\n  border-radius: 12px;\n  font-size: 0.78rem;\n  width: fit-content;\n}\n.ticket-booking-section .ticket-response-card .ticket-summary-banner .ticket-summary-chip .chip-val.mono {\n  font-family: monospace;\n  font-size: 0.82rem;\n  word-break: break-all;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper {\n  background: #0f172a;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper .response-bar {\n  background: #1e293b;\n  padding: 0.45rem 1.25rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper .response-bar .response-bar-title {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #86efac;\n  font-weight: 600;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper .response-bar .response-bar-url {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper .response-json-code {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family:\n    "Fira Code",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.82rem;\n  line-height: 1.5;\n}\n.ticket-booking-section .ticket-response-card .response-json-wrapper .response-json-code code {\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.modal-backdrop {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(15, 23, 42, 0.65);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n  padding: 1rem;\n}\n.modal-backdrop .modal-card {\n  background: #ffffff;\n  width: 100%;\n  max-width: 580px;\n  border-radius: 14px;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);\n  overflow: hidden;\n  animation: modalPop 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.modal-backdrop .modal-card .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.2rem 1.5rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-backdrop .modal-card .modal-header .modal-title-group {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.modal-backdrop .modal-card .modal-header .modal-title-group .modal-icon {\n  font-size: 1.5rem;\n}\n.modal-backdrop .modal-card .modal-header .modal-title-group h3 {\n  margin: 0 0 0.2rem 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.modal-backdrop .modal-card .modal-header .modal-title-group .modal-sub {\n  margin: 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.modal-backdrop .modal-card .modal-header .btn-close-modal {\n  background: transparent;\n  border: none;\n  font-size: 1.25rem;\n  color: #94a3b8;\n  cursor: pointer;\n  padding: 0.25rem;\n  border-radius: 4px;\n  transition: color 0.15s;\n}\n.modal-backdrop .modal-card .modal-header .btn-close-modal:hover {\n  color: #0f172a;\n}\n.modal-backdrop .modal-card .modal-body {\n  padding: 1.5rem;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal {\n  margin-bottom: 1.25rem;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal label {\n  display: block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: #334155;\n  margin-bottom: 0.4rem;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .modal-input {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 0.7rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.92rem;\n  font-family: monospace;\n  color: #1e293b;\n  transition: border-color 0.15s;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .modal-input:focus {\n  outline: none;\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .quick-url-pills {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.6rem;\n  flex-wrap: wrap;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .quick-url-pills .quick-label {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .quick-url-pills .url-pill {\n  background: #f1f5f9;\n  border: 1px solid #cbd5e1;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .quick-url-pills .url-pill:hover {\n  background: #e2e8f0;\n  color: #1e293b;\n}\n.modal-backdrop .modal-card .modal-body .form-group-modal .quick-url-pills .url-pill.active {\n  background: #2563eb;\n  color: #ffffff;\n  border-color: #2563eb;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n  margin-bottom: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  font-size: 0.82rem;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row .ep-label {\n  color: #64748b;\n  font-weight: 600;\n  width: 110px;\n  flex-shrink: 0;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row .ep-badge.post {\n  background: #2563eb;\n  color: #ffffff;\n  padding: 0.1rem 0.45rem;\n  border-radius: 3px;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row .ep-code {\n  font-family: monospace;\n  color: #0f172a;\n  font-weight: 700;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row.full-width {\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.25rem;\n}\n.modal-backdrop .modal-card .modal-body .target-endpoint-card .endpoint-row.full-width .ep-url-highlight {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  color: #1d4ed8;\n  font-family: monospace;\n  padding: 0.4rem 0.6rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  word-break: break-all;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary h4 {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #0f172a;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.65rem;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid .kv-item {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid .kv-item .kv-label {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid .kv-item .kv-val {\n  font-size: 0.85rem;\n  color: #1e293b;\n  font-weight: 700;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid .kv-item .kv-val.mono {\n  font-family: monospace;\n  font-size: 0.75rem;\n  color: #2563eb;\n  word-break: break-all;\n}\n.modal-backdrop .modal-card .modal-body .modal-payload-summary .summary-kv-grid .kv-item .kv-val.price {\n  color: #15803d;\n}\n.modal-backdrop .modal-card .modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1rem 1.5rem;\n  background: #f8fafc;\n  border-top: 1px solid #e2e8f0;\n}\n.modal-backdrop .modal-card .modal-footer .btn-modal-reject {\n  background: #ffffff;\n  color: #475569;\n  border: 1px solid #cbd5e1;\n  padding: 0.65rem 1.25rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.modal-backdrop .modal-card .modal-footer .btn-modal-reject:hover {\n  background: #fee2e2;\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n.modal-backdrop .modal-card .modal-footer .btn-modal-confirm {\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  padding: 0.65rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.28);\n  transition: all 0.18s ease;\n}\n.modal-backdrop .modal-card .modal-footer .btn-modal-confirm:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.38);\n  filter: brightness(1.03);\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes modalPop {\n  0% {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*# sourceMappingURL=payments.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentsComponent, { className: "PaymentsComponent", filePath: "src/app/features/payments/payments.component.ts", lineNumber: 23 });
})();

// src/app/features/payments/payments.routes.ts
var PAYMENTS_ROUTES = [
  {
    path: "",
    component: PaymentsComponent
  }
];
export {
  PAYMENTS_ROUTES
};
//# debugId=af1be4cf-b382-5636-9406-656425a751b9
//# sourceMappingURL=chunk-UF7VSL6C.js.map
