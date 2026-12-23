import {
  FormsModule
} from "./chunk-D5CA6EKK.js";
import {
  FlightService
} from "./chunk-NW6XRM4Z.js";
import {
  CurrencyFormatPipe
} from "./chunk-P277PWK6.js";
import {
  ActivatedRoute,
  Router,
  RouterModule,
  environment
} from "./chunk-UCX4IO37.js";
import {
  CommonModule,
  DatePipe
} from "./chunk-IQY4SCLO.js";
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
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-UAXFDH4S.js";

// src/app/features/flights/booking-final/booking-final.component.ts
var _forTrack0 = ($index, $item) => $item.flight_no + $index;
var _forTrack1 = ($index, $item) => $item.PaxId || $index;
var _forTrack2 = ($index, $item) => $item.key;
function BookingFinalComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275domElement(1, "div", 3);
    \u0275\u0275domElementStart(2, "h3");
    \u0275\u0275text(3, "Fetching Live E-Ticket & Booking Details...");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "p");
    \u0275\u0275text(5, "Calling ");
    \u0275\u0275domElementStart(6, "code");
    \u0275\u0275text(7, "/getTicketData");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(8, " with Trace ID: ");
    \u0275\u0275domElementStart(9, "code");
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r0.currentTraceId());
  }
}
function BookingFinalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2)(1, "span", 4);
    \u0275\u0275text(2, "\u26A0\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 5)(4, "h4");
    \u0275\u0275text(5, "Unable to Fetch Ticket Confirmation");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "button", 6);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setSampleTraceId());
    });
    \u0275\u0275text(9, " Retry with Sample Trace ID ");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function BookingFinalComponent_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 16)(1, "span", 19);
    \u0275\u0275text(2, "Airline PNR");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 51)(4, "strong", 52);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 53);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_Conditional_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyPnr());
    });
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.pnr());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedPnr() ? "\u2713 Copied" : "\u{1F4CB} Copy", " ");
  }
}
function BookingFinalComponent_Conditional_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17)(1, "span", 19);
    \u0275\u0275text(2, "Booking ID");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 54);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", ctx_r0.bookingId());
  }
}
function BookingFinalComponent_Conditional_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17)(1, "span", 19);
    \u0275\u0275text(2, "Confirmation No");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 54);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17)(1, "span", 19);
    \u0275\u0275text(2, "Invoice No");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 54);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.InvoiceNo);
  }
}
function BookingFinalComponent_Conditional_3_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 29)(1, "div", 31)(2, "div", 55)(3, "span", 56);
    \u0275\u0275text(4, "\u2708\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3", 57);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 58);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 59);
    \u0275\u0275text(11, "\u2713 Confirmed");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 60)(13, "div", 61)(14, "span", 62);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "span", 63);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "strong", 64);
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "div", 65)(23, "span", 66);
    \u0275\u0275text(24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "div", 67)(26, "span", 68);
    \u0275\u0275text(27, "\u2708");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "span", 69);
    \u0275\u0275text(29);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 70)(31, "span", 62);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "span", 63);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "strong", 64);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(39, "div", 71)(40, "div", 72)(41, "span", 73);
    \u0275\u0275text(42, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "span");
    \u0275\u0275text(44, "Cabin Baggage: ");
    \u0275\u0275domElementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(47, "div", 72)(48, "span", 73);
    \u0275\u0275text(49, "\u{1F6C4}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(50, "span");
    \u0275\u0275text(51, "Check-in Baggage: ");
    \u0275\u0275domElementStart(52, "strong");
    \u0275\u0275text(53);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const flight_r5 = ctx.$implicit;
    const $index_r6 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", flight_r5.flight, " (", flight_r5.flight_no, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", flight_r5.CabinClass, " \u2022 ", flight_r5.seat_type, " \u2022 ", ctx_r0.formatDuration(flight_r5.FlightTime), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 15, flight_r5.departure_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 18, flight_r5.departure_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r5.from_city);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(flight_r5.TravelTime));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Sector ", $index_r6 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(33, 21, flight_r5.arrival_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 24, flight_r5.arrival_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r5.to_city);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(flight_r5.cabin_bg);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(flight_r5.checked_bg);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r8.ContactNo);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 89);
    \u0275\u0275text(1, "\u2022");
    \u0275\u0275domElementEnd();
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r8.Email);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 82);
    \u0275\u0275conditionalCreate(1, BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_1_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(2, BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_2_Template, 2, 0, "span", 89);
    \u0275\u0275conditionalCreate(3, BookingFinalComponent_Conditional_3_For_54_Conditional_12_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r8.ContactNo ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r8.ContactNo && pax_r8.Email ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r8.Email ? 3 : -1);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 90);
    \u0275\u0275domElement(1, "div", 92)(2, "div", 92)(3, "div", 92);
    \u0275\u0275domElementEnd();
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const seatSummary_r10 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, seatSummary_r10.price));
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const bagSummary_r11 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, bagSummary_r11.price));
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const mealSummary_r12 = \u0275\u0275readContextLet(23);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, mealSummary_r12.price));
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 91);
    \u0275\u0275declareLet(1);
    \u0275\u0275domElementStart(2, "div", 93)(3, "span", 94);
    \u0275\u0275text(4, "\u{1F4BA}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 95)(6, "div", 96)(7, "span", 97);
    \u0275\u0275text(8, "Seat");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_9_Template, 3, 3, "span", 98);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "strong", 99);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(12);
    \u0275\u0275domElementStart(13, "div", 100)(14, "span", 94);
    \u0275\u0275text(15, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "div", 95)(17, "div", 96)(18, "span", 97);
    \u0275\u0275text(19, "Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(20, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_20_Template, 3, 3, "span", 98);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "strong", 99);
    \u0275\u0275text(22);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(23);
    \u0275\u0275domElementStart(24, "div", 101)(25, "span", 94);
    \u0275\u0275text(26, "\u{1F37D}\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(27, "div", 95)(28, "div", 96)(29, "span", 97);
    \u0275\u0275text(30, "Meal");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(31, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Conditional_31_Template, 3, 3, "span", 98);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(32, "strong", 99);
    \u0275\u0275text(33);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const pax_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    const seatSummary_r13 = \u0275\u0275storeLet(ctx_r0.getPaxSeatSummary(pax_r8));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", seatSummary_r13.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(seatSummary_r13.price > 0 ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(seatSummary_r13.text);
    \u0275\u0275advance();
    const bagSummary_r14 = \u0275\u0275storeLet(ctx_r0.getPaxBaggageSummary(pax_r8));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", bagSummary_r14.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(bagSummary_r14.price > 0 ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bagSummary_r14.text);
    \u0275\u0275advance();
    const mealSummary_r15 = \u0275\u0275storeLet(ctx_r0.getPaxMealSummary(pax_r8));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", mealSummary_r15.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(mealSummary_r15.price > 0 ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mealSummary_r15.text);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_0_Template, 4, 0, "div", 90)(1, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Conditional_1_Template, 34, 15, "div", 91);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const addonsLoading_r16 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(addonsLoading_r16 ? 0 : 1);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 88)(1, "div", 102);
    \u0275\u0275domElement(2, "div", 103);
    \u0275\u0275domElementStart(3, "span", 104);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(5, "span", 105);
    \u0275\u0275text(6, "Boarding Pass 2D Barcode (Scan at Gate)");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx);
  }
}
function BookingFinalComponent_Conditional_3_For_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275domElementStart(1, "div", 74)(2, "div", 75)(3, "div", 76)(4, "span", 77);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div", 78)(7, "div", 79)(8, "h4", 80);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 81);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(12, BookingFinalComponent_Conditional_3_For_54_Conditional_12_Template, 4, 3, "div", 82);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "div", 83)(14, "span", 84);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "span", 85);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "button", 86);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_For_54_Template_button_click_18_listener() {
      const \u0275$index_244_r9 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.togglePaxAddons(\u0275$index_244_r9));
    });
    \u0275\u0275domElementStart(19, "span");
    \u0275\u0275text(20, "Optional Services");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "span", 87);
    \u0275\u0275text(22, "\u25BE");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275conditionalCreate(23, BookingFinalComponent_Conditional_3_For_54_Conditional_23_Template, 2, 1);
    \u0275\u0275conditionalCreate(24, BookingFinalComponent_Conditional_3_For_54_Conditional_24_Template, 7, 1, "div", 88);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    let tmp_24_0;
    const pax_r8 = ctx.$implicit;
    const \u0275$index_244_r9 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const addonsExpanded_r17 = ctx_r0.isAddonsExpanded(\u0275$index_244_r9);
    \u0275\u0275storeLet(ctx_r0.isAddonsLoading(\u0275$index_244_r9));
    \u0275\u0275advance();
    \u0275\u0275classProp("addons-collapsed", !addonsExpanded_r17);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275$index_244_r9 + 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", pax_r8.Title, " ", pax_r8.FirstName, " ", pax_r8.LastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pax_r8.PaxType === 2 ? "Child" : pax_r8.PaxType === 3 ? "Infant" : "Adult");
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r8.ContactNo || pax_r8.Email ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Ticket #", pax_r8.Ticket?.TicketNumber || ctx_r0.pnr());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u2713 ", pax_r8.Ticket?.Status || "OK");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", addonsExpanded_r17);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("collapsed", !addonsExpanded_r17);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(addonsExpanded_r17 ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_24_0 = pax_r8.BarcodeDetails?.Barcode?.[0]?.Content) ? 24 : -1, tmp_24_0);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_55_Conditional_31_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 117)(1, "span");
    \u0275\u0275text(2, "Address:");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const gst_r18 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gst_r18.companyAddress);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_55_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 114)(1, "span", 116);
    \u0275\u0275text(2, "GST Information");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 117)(4, "span");
    \u0275\u0275text(5, "Company:");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "div", 117)(9, "span");
    \u0275\u0275text(10, "GSTIN:");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "strong", 118);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(13, BookingFinalComponent_Conditional_3_Conditional_55_Conditional_31_Conditional_13_Template, 5, 1, "div", 117);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const gst_r18 = ctx;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(gst_r18.companyName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(gst_r18.gstNumber);
    \u0275\u0275advance();
    \u0275\u0275conditional(gst_r18.companyAddress ? 13 : -1);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_55_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 115)(1, "div", 119);
    \u0275\u0275domElement(2, "img", 120);
    \u0275\u0275domElementStart(3, "span", 121);
    \u0275\u0275text(4, "Scan to Verify Tax Invoice");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const inv_r19 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("src", inv_r19.QRCode);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 38)(1, "div", 31)(2, "div", 32)(3, "span", 33);
    \u0275\u0275text(4, "\u{1F9FE}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3");
    \u0275\u0275text(7, "Official Tax Invoice");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "p", 34);
    \u0275\u0275text(9, "Authorized GST invoice issued by airline portal");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 106);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 107)(13, "div", 108)(14, "div", 109)(15, "span", 110);
    \u0275\u0275text(16, "Invoice Number");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "strong", 111);
    \u0275\u0275text(18);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(19, "div", 109)(20, "span", 110);
    \u0275\u0275text(21, "Invoice Date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "span", 112);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "date");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(25, "div", 109)(26, "span", 110);
    \u0275\u0275text(27, "Total Invoice Amount");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(28, "strong", 113);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(31, BookingFinalComponent_Conditional_3_Conditional_55_Conditional_31_Template, 14, 3, "div", 114);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(32, BookingFinalComponent_Conditional_3_Conditional_55_Conditional_32_Template, 5, 1, "div", 115);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const inv_r19 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("Tax Invoice: ", inv_r19.InvoiceNo);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(inv_r19.InvoiceNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 6, inv_r19.InvoiceCreatedOn, "dd MMM yyyy, HH:mm"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 9, inv_r19.InvoiceAmount));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_7_0 = ctx_r0.gstData()) ? 31 : -1, tmp_7_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(inv_r19.QRCode ? 32 : -1);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 46)(1, "span", 44);
    \u0275\u0275text(2, "Excess Baggage Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.fareDetails().extraBaggage));
  }
}
function BookingFinalComponent_Conditional_3_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 46)(1, "span", 44);
    \u0275\u0275text(2, "Seat Selection Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.fareDetails().seatCharges));
  }
}
function BookingFinalComponent_Conditional_3_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 46)(1, "span", 44);
    \u0275\u0275text(2, "Meal Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.fareDetails().mealCharges));
  }
}
function BookingFinalComponent_Conditional_3_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 43)(1, "span", 44);
    \u0275\u0275text(2, "Convenience & Other Charges");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.fareDetails().otherCharges, ctx_r0.fareDetails().currency));
  }
}
function BookingFinalComponent_Conditional_3_Conditional_80_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 43)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const tb_r20 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r20.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, tb_r20.value, ctx_r0.fareDetails().currency));
  }
}
function BookingFinalComponent_Conditional_3_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "div", 47);
    \u0275\u0275repeaterCreate(1, BookingFinalComponent_Conditional_3_Conditional_80_For_2_Template, 6, 5, "div", 43, _forTrack2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.fareDetails().taxBreakup);
  }
}
function BookingFinalComponent_Conditional_3_Conditional_88_For_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const rule_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", rule_r21.origin, " \u2192 ", rule_r21.destination, ":");
  }
}
function BookingFinalComponent_Conditional_3_Conditional_88_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li");
    \u0275\u0275conditionalCreate(1, BookingFinalComponent_Conditional_3_Conditional_88_For_5_Conditional_1_Template, 2, 2, "strong");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const rule_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(rule_r21.origin && rule_r21.destination ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rule_r21.detail, " ");
  }
}
function BookingFinalComponent_Conditional_3_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 50)(1, "h4");
    \u0275\u0275text(2, "Fare Rules");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "ul", 122);
    \u0275\u0275repeaterCreate(4, BookingFinalComponent_Conditional_3_Conditional_88_For_5_Template, 3, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.fareRulesList());
  }
}
function BookingFinalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 7)(1, "div", 8)(2, "div", 9);
    \u0275\u0275text(3, "\u2713");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 10)(5, "div", 11)(6, "span", 12);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 13);
    \u0275\u0275text(9, "E-Ticket");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(10, "h1");
    \u0275\u0275text(11, "Your Flight Booking is Confirmed");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "p", 14);
    \u0275\u0275text(13, " Your e-ticket is ready. Please carry a valid photo ID at check-in. ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(14, "div", 15);
    \u0275\u0275conditionalCreate(15, BookingFinalComponent_Conditional_3_Conditional_15_Template, 8, 2, "div", 16);
    \u0275\u0275conditionalCreate(16, BookingFinalComponent_Conditional_3_Conditional_16_Template, 5, 1, "div", 17);
    \u0275\u0275conditionalCreate(17, BookingFinalComponent_Conditional_3_Conditional_17_Template, 5, 1, "div", 17);
    \u0275\u0275conditionalCreate(18, BookingFinalComponent_Conditional_3_Conditional_18_Template, 5, 1, "div", 17);
    \u0275\u0275domElementStart(19, "div", 18)(20, "span", 19);
    \u0275\u0275text(21, "Total Amount Paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "strong", 20);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "currencyFormat");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275domElementStart(25, "div", 21)(26, "div", 22)(27, "button", 23);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.printTicket());
    });
    \u0275\u0275text(28, " \u{1F5A8}\uFE0F Print E-Tickets ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(29, "button", 24);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyPnr());
    });
    \u0275\u0275text(30);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(31, "div", 25)(32, "button", 26);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToSearch());
    });
    \u0275\u0275text(33, " \u{1F50D} Book Another Flight ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "button", 26);
    \u0275\u0275domListener("click", function BookingFinalComponent_Conditional_3_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToMyTrips());
    });
    \u0275\u0275text(35, " \u{1F9F3} My Trips ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(36, "div", 27)(37, "div", 28);
    \u0275\u0275repeaterCreate(38, BookingFinalComponent_Conditional_3_For_39_Template, 54, 27, "div", 29, _forTrack0);
    \u0275\u0275domElementStart(40, "div", 30)(41, "div", 31)(42, "div", 32)(43, "span", 33);
    \u0275\u0275text(44, "\u{1F465}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(45, "div")(46, "h3");
    \u0275\u0275text(47, "Travellers & Add-ons");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(48, "p", 34);
    \u0275\u0275text(49, "Confirmed ticket numbers, seats, baggage & meal preferences");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(50, "span", 35);
    \u0275\u0275text(51);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(52, "div", 36);
    \u0275\u0275repeaterCreate(53, BookingFinalComponent_Conditional_3_For_54_Template, 25, 16, "div", 37, _forTrack1);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(55, BookingFinalComponent_Conditional_3_Conditional_55_Template, 33, 11, "div", 38);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(56, "div", 39)(57, "div", 40)(58, "div", 31)(59, "h3");
    \u0275\u0275text(60, "Payment Summary");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(61, "span", 41);
    \u0275\u0275text(62, "\u2713 Paid in Full");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(63, "div", 42)(64, "div", 43)(65, "span", 44);
    \u0275\u0275text(66, "Base Airfare");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(67, "span", 45);
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(70, "div", 43)(71, "span", 44);
    \u0275\u0275text(72, "Taxes & Airline Surcharges");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(73, "span", 45);
    \u0275\u0275text(74);
    \u0275\u0275pipe(75, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(76, BookingFinalComponent_Conditional_3_Conditional_76_Template, 6, 3, "div", 46);
    \u0275\u0275conditionalCreate(77, BookingFinalComponent_Conditional_3_Conditional_77_Template, 6, 3, "div", 46);
    \u0275\u0275conditionalCreate(78, BookingFinalComponent_Conditional_3_Conditional_78_Template, 6, 3, "div", 46);
    \u0275\u0275conditionalCreate(79, BookingFinalComponent_Conditional_3_Conditional_79_Template, 6, 4, "div", 43);
    \u0275\u0275conditionalCreate(80, BookingFinalComponent_Conditional_3_Conditional_80_Template, 3, 0);
    \u0275\u0275domElement(81, "div", 47);
    \u0275\u0275domElementStart(82, "div", 48)(83, "span", 44);
    \u0275\u0275text(84, "Grand Total Paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(85, "strong", 49);
    \u0275\u0275text(86);
    \u0275\u0275pipe(87, "currencyFormat");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275conditionalCreate(88, BookingFinalComponent_Conditional_3_Conditional_88_Template, 6, 0, "div", 50);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_11_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("\u2713 ", ctx_r0.reservationStatus());
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.pnr() ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.bookingId() ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r0.nestedData()?.TBOConfNo) ? 17 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r0.invoiceData()) ? 18 : -1, tmp_5_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 19, ctx_r0.fareDetails().publishedFare, ctx_r0.fareDetails().currency));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" \u{1F4CB} ", ctx_r0.copiedPnr() ? "PNR Copied!" : "Copy PNR", " ");
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r0.flightDetailsList());
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate2("", ctx_r0.passengersList().length, " ", ctx_r0.passengersList().length === 1 ? "Traveller" : "Travellers");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.passengersList());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_11_0 = ctx_r0.invoiceData()) ? 55 : -1, tmp_11_0);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(69, 22, ctx_r0.fareDetails().baseFare));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(75, 24, ctx_r0.fareDetails().tax));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.fareDetails().extraBaggage > 0 ? 76 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.fareDetails().seatCharges > 0 ? 77 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.fareDetails().mealCharges > 0 ? 78 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.fareDetails().otherCharges > 0 ? 79 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.fareDetails().taxBreakup.length > 0 ? 80 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(87, 26, ctx_r0.fareDetails().publishedFare, ctx_r0.fareDetails().currency));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.fareRulesList().length > 0 ? 88 : -1);
  }
}
var DEFAULT_FALLBACK_TRACE_ID = "2319479a-77f6-4daf-a5eb-dd51f5c9b198";
var BookingFinalComponent = class _BookingFinalComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  flightService = inject(FlightService);
  baseUrl = signal(
    environment.flightApiBaseUrl,
    ...ngDevMode ? [{ debugName: "baseUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentTraceId = signal(
    DEFAULT_FALLBACK_TRACE_ID,
    ...ngDevMode ? [{ debugName: "currentTraceId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  customTraceInput = signal(
    "",
    ...ngDevMode ? [{ debugName: "customTraceInput" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "errorMessage" }] : (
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
  executionTime = signal(
    null,
    ...ngDevMode ? [{ debugName: "executionTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedPnr = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedPnr" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copiedJson = signal(
    false,
    ...ngDevMode ? [{ debugName: "copiedJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showRawJson = signal(
    false,
    ...ngDevMode ? [{ debugName: "showRawJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expandedAddons = signal(
    {},
    ...ngDevMode ? [{ debugName: "expandedAddons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loadingAddons = signal(
    {},
    ...ngDevMode ? [{ debugName: "loadingAddons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // --- Computed Extracted Properties from Real /getTicketData Response ---
  rawData = computed(
    () => {
      const resp = this.ticketResponse();
      return resp?.data || resp;
    },
    ...ngDevMode ? [{ debugName: "rawData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nestedData = computed(
    () => {
      return this.rawData()?.data || null;
    },
    ...ngDevMode ? [{ debugName: "nestedData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pnr = computed(
    () => {
      const raw = this.rawData();
      const nested = this.nestedData();
      return raw?.PNR || raw?.universallocatorCode || nested?.PNR || raw?.locatorCode?.UniversalLocatorCode || "";
    },
    ...ngDevMode ? [{ debugName: "pnr" }] : (
      /* istanbul ignore next */
      []
    )
  );
  bookingId = computed(
    () => {
      const raw = this.rawData();
      const nested = this.nestedData();
      return nested?.BookingId || raw?.BookingId || raw?.bookingId || "";
    },
    ...ngDevMode ? [{ debugName: "bookingId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  reservationStatus = computed(
    () => {
      const raw = this.rawData();
      const nested = this.nestedData();
      if (raw?.reservationStatus)
        return raw.reservationStatus;
      if (nested?.Status === 5)
        return "Confirmed";
      return nested?.Status || "Confirmed";
    },
    ...ngDevMode ? [{ debugName: "reservationStatus" }] : (
      /* istanbul ignore next */
      []
    )
  );
  portalUsed = computed(
    () => {
      const raw = this.rawData();
      const val = String(raw?.portal_used || raw?.source_type || "").trim();
      if (!val || val.toUpperCase() === "TB" || val.toUpperCase() === "TBO")
        return "TBO";
      if (val.toUpperCase() === "UAPI")
        return "UAPI";
      return val;
    },
    ...ngDevMode ? [{ debugName: "portalUsed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  flightDetailsList = computed(
    () => {
      const raw = this.rawData();
      if (Array.isArray(raw?.flight_details) && raw.flight_details.length > 0) {
        return raw.flight_details;
      }
      const segments = this.nestedData()?.Segments;
      if (Array.isArray(segments) && segments.length > 0) {
        return segments.map((s) => {
          const origCode = s?.Origin?.Airport?.AirportCode || "";
          const origCity = s?.Origin?.Airport?.CityName || origCode;
          const origTerm = s?.Origin?.Airport?.Terminal ? ` \xB7 T${s.Origin.Airport.Terminal}` : "";
          const destCode = s?.Destination?.Airport?.AirportCode || "";
          const destCity = s?.Destination?.Airport?.CityName || destCode;
          const destTerm = s?.Destination?.Airport?.Terminal ? ` \xB7 T${s.Destination.Airport.Terminal}` : "";
          return {
            flight: s?.Airline?.AirlineName || "Airline",
            flight_no: `${s?.Airline?.AirlineCode || ""} ${s?.Airline?.FlightNumber || ""}`.trim(),
            carrier: s?.Airline?.AirlineCode || "SG",
            from_city: `${origCity} (${origCode})${origTerm}`,
            to_city: `${destCity} (${destCode})${destTerm}`,
            departure_datetime: s?.Origin?.DepTime,
            arrival_datetime: s?.Destination?.ArrTime,
            FlightTime: String(s?.Duration || 140),
            TravelTime: String(s?.Duration || 140),
            CabinClass: s?.CabinClass === 2 ? "Economy" : "Economy",
            checked_bg: s?.Baggage || "15 KG",
            cabin_bg: s?.CabinBaggage || "7 KG",
            seat_type: "Economy",
            Passengers: []
          };
        });
      }
      return [];
    },
    ...ngDevMode ? [{ debugName: "flightDetailsList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  passengersList = computed(
    () => {
      const raw = this.rawData();
      const nested = this.nestedData();
      if (Array.isArray(nested?.Passenger) && nested.Passenger.length > 0) {
        return nested.Passenger;
      }
      if (Array.isArray(raw?.flight_details?.[0]?.Passengers) && raw.flight_details[0].Passengers.length > 0) {
        return raw.flight_details[0].Passengers.map((p, idx) => {
          const allOptionalServices = [];
          (raw.flight_details || []).forEach((fd) => {
            const segPax = fd?.Passengers?.[idx];
            if (Array.isArray(segPax?.OptionalServices)) {
              allOptionalServices.push(...segPax.OptionalServices);
            }
          });
          const tType = String(p?.TravelerType || "").toUpperCase();
          return {
            PaxId: idx + 1,
            Title: p?.Prefix || "Mr",
            FirstName: p?.First || "Passenger",
            LastName: p?.Last || "",
            PaxType: tType === "ADT" ? 1 : tType === "CNN" || tType === "CHD" ? 2 : tType === "INF" ? 3 : 1,
            Gender: p?.Gender === "M" ? 1 : 2,
            Ticket: {
              TicketNumber: this.pnr(),
              Status: "OK"
            },
            SeatDynamic: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("seat")),
            Baggage: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("bag")),
            MealDynamic: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("meal"))
          };
        });
      }
      return [];
    },
    ...ngDevMode ? [{ debugName: "passengersList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fareDetails = computed(
    () => {
      const raw = this.rawData();
      const nested = this.nestedData();
      const fare = nested?.Fare || raw?.fareDetails || {};
      const baseFare = Number(fare?.BaseFare ?? raw?.fareDetails?.total_ex_tax_fees ?? 0);
      const tax = Number(fare?.Tax ?? raw?.fareDetails?.tax_and_fees ?? 0);
      const extraBaggage = Number(fare?.TotalBaggageCharges ?? raw?.extra_baggage_charges ?? 0);
      const mealCharges = Number(fare?.TotalMealCharges ?? raw?.meal_charges ?? 0);
      const seatCharges = Number(fare?.TotalSeatCharges ?? raw?.seat_charges ?? 0);
      const otherCharges = Number(fare?.OtherCharges ?? raw?.fareDetails?.OtherCharges ?? 0);
      const discount = Number(fare?.Discount ?? raw?.discount ?? 0);
      const publishedFare = Number(fare?.PublishedFare ?? nested?.InvoiceAmount ?? raw?.fareDetails?.total ?? baseFare + tax + extraBaggage + mealCharges + seatCharges + otherCharges - discount);
      const taxBreakup = Array.isArray(fare?.TaxBreakup) ? fare.TaxBreakup.filter((t) => t?.key && String(t.key).toLowerCase() !== "totaltax") : [];
      return {
        baseFare,
        tax,
        extraBaggage,
        mealCharges,
        seatCharges,
        otherCharges,
        discount,
        publishedFare,
        taxBreakup,
        currency: fare?.Currency || "INR"
      };
    },
    ...ngDevMode ? [{ debugName: "fareDetails" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fareRulesList = computed(
    () => {
      const rules = this.nestedData()?.FareRules;
      if (!Array.isArray(rules))
        return [];
      return rules.filter((r) => r?.FareRuleDetail).map((r) => ({
        origin: r.Origin || "",
        destination: r.Destination || "",
        detail: String(r.FareRuleDetail).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
      }));
    },
    ...ngDevMode ? [{ debugName: "fareRulesList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  invoiceData = computed(
    () => {
      const nested = this.nestedData();
      if (Array.isArray(nested?.Invoice) && nested.Invoice.length > 0) {
        return nested.Invoice[0];
      }
      if (nested?.InvoiceNo) {
        return {
          InvoiceNo: nested.InvoiceNo,
          InvoiceAmount: nested.InvoiceAmount || this.fareDetails().publishedFare,
          InvoiceCreatedOn: nested.InvoiceCreatedOn,
          QRCode: null
        };
      }
      return null;
    },
    ...ngDevMode ? [{ debugName: "invoiceData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  gstData = computed(
    () => {
      const passengers = this.passengersList();
      if (passengers.length > 0) {
        const p = passengers[0];
        if (p?.GSTNumber || p?.GSTCompanyName) {
          return {
            gstNumber: p.GSTNumber,
            companyName: p.GSTCompanyName,
            companyAddress: p.GSTCompanyAddress,
            contactEmail: p.GSTCompanyEmail,
            contactNumber: p.GSTCompanyContactNumber
          };
        }
      }
      return null;
    },
    ...ngDevMode ? [{ debugName: "gstData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ticketJson = computed(
    () => {
      const resp = this.ticketResponse();
      if (!resp)
        return "";
      return JSON.stringify(resp, null, 2);
    },
    ...ngDevMode ? [{ debugName: "ticketJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    const qTraceId = this.route.snapshot.queryParamMap.get("traceId");
    const paramTraceId = this.route.snapshot.paramMap.get("traceId");
    const stateTraceId = history.state?.traceId || history.state?.finalPriceResponse?.traceId;
    let sessionTraceId = "";
    if (typeof sessionStorage !== "undefined") {
      sessionTraceId = sessionStorage.getItem("CURRENT_TICKET_TRACE_ID") || "";
    }
    const resolvedTraceId = (qTraceId || paramTraceId || stateTraceId || sessionTraceId || DEFAULT_FALLBACK_TRACE_ID).trim();
    this.currentTraceId.set(resolvedTraceId);
    this.customTraceInput.set(resolvedTraceId);
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem("CURRENT_TICKET_TRACE_ID", resolvedTraceId);
    }
    if (environment.bookApi === false) {
      let dummyTicket = history.state?.ticketResponse || null;
      if (!dummyTicket && typeof sessionStorage !== "undefined") {
        try {
          const rawDummy = sessionStorage.getItem("DUMMY_BOOKING_TICKET_RESPONSE");
          if (rawDummy)
            dummyTicket = JSON.parse(rawDummy);
        } catch {
        }
      }
      if (dummyTicket) {
        this.isLoading.set(false);
        this.errorMessage.set(null);
        this.ticketResponse.set(dummyTicket);
        this.executionTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        return;
      }
    }
    this.fetchTicketData(resolvedTraceId);
  }
  fetchTicketData(traceIdToFetch) {
    const cleanTraceId = (traceIdToFetch || this.currentTraceId() || DEFAULT_FALLBACK_TRACE_ID).trim();
    this.currentTraceId.set(cleanTraceId);
    this.customTraceInput.set(cleanTraceId);
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem("CURRENT_TICKET_TRACE_ID", cleanTraceId);
    }
    this.isLoading.set(true);
    this.errorMessage.set(null);
    console.log("========================================================================");
    console.log(`\u{1F3AB} [BookingFinal] Fetching /getTicketData with traceId: ${cleanTraceId}`);
    console.log("========================================================================");
    this.flightService.getTicketData({ traceId: cleanTraceId }, this.baseUrl()).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.executionTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        if (response && response.status !== false && (response.data || response.flight_details || response.PNR)) {
          this.ticketResponse.set(response);
          console.log("\u{1F389} [BookingFinal] /getTicketData SUCCESS:", response);
        } else {
          console.warn(`\u26A0\uFE0F [BookingFinal] No valid data returned for traceId ${cleanTraceId}. Falling back to default: ${DEFAULT_FALLBACK_TRACE_ID}`);
          if (cleanTraceId !== DEFAULT_FALLBACK_TRACE_ID) {
            this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
          } else {
            this.ticketResponse.set(response);
          }
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error(`\u274C [BookingFinal] Error fetching ticket data for ${cleanTraceId}:`, err);
        if (cleanTraceId !== DEFAULT_FALLBACK_TRACE_ID) {
          console.log(`\u{1F504} [BookingFinal] Retrying with authentic sample traceId: ${DEFAULT_FALLBACK_TRACE_ID}`);
          this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
        } else {
          this.errorMessage.set(err?.error?.message || err?.message || "Failed to retrieve ticket confirmation from airline.");
        }
      }
    });
  }
  setSampleTraceId() {
    this.customTraceInput.set(DEFAULT_FALLBACK_TRACE_ID);
    this.fetchTicketData(DEFAULT_FALLBACK_TRACE_ID);
  }
  copyPnr() {
    const pnrVal = this.pnr();
    if (!pnrVal)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(pnrVal).then(() => {
        this.copiedPnr.set(true);
        setTimeout(() => this.copiedPnr.set(false), 2500);
      });
    }
  }
  copyJson() {
    const jsonStr = this.ticketJson();
    if (!jsonStr)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(jsonStr).then(() => {
        this.copiedJson.set(true);
        setTimeout(() => this.copiedJson.set(false), 2500);
      });
    }
  }
  toggleJson() {
    this.showRawJson.update((v) => !v);
  }
  isAddonsExpanded(idx) {
    return Boolean(this.expandedAddons()[idx]);
  }
  isAddonsLoading(idx) {
    return Boolean(this.loadingAddons()[idx]);
  }
  togglePaxAddons(idx) {
    const currentlyExpanded = Boolean(this.expandedAddons()[idx]);
    if (currentlyExpanded) {
      this.expandedAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [idx]: false }));
      this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [idx]: false }));
      return;
    }
    this.expandedAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [idx]: true }));
    this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [idx]: true }));
    setTimeout(() => {
      if (this.expandedAddons()[idx]) {
        this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [idx]: false }));
      }
    }, 280);
  }
  printTicket() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }
  formatDuration(mins) {
    const total = Number(mins) || 0;
    if (total <= 0)
      return "\u2014";
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h > 0 ? m > 0 ? `${h}h ${m}m` : `${h}h` : `${m}m`;
  }
  getPaxSeatSummary(pax) {
    const seats = Array.isArray(pax?.SeatDynamic) && pax.SeatDynamic.length > 0 ? pax.SeatDynamic : Array.isArray(pax?.OptionalServices) ? pax.OptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("seat")) : [];
    const valid = seats.filter((s) => {
      const code = s?.Code || s?.Seat || s?.SeatCode || s?.ServiceData?.Data;
      return Boolean(code) && !String(code).toLowerCase().includes("noseat");
    });
    if (valid.length === 0) {
      const segSeat = pax?.SegmentAdditionalInfo?.[0]?.Seat;
      if (segSeat)
        return { text: segSeat, price: 0, assigned: true };
      return { text: "Auto-Allocated", price: 0, assigned: false };
    }
    const codes = valid.map((s) => s.Code || s.Seat || s.SeatCode || s.ServiceData?.Data).join(", ");
    const price = valid.reduce((sum, s) => sum + (Number(s?.Price ?? s?.TotalPrice ?? 0) || 0), 0);
    return { text: codes, price, assigned: true };
  }
  getPaxBaggageSummary(pax) {
    const bags = Array.isArray(pax?.Baggage) && pax.Baggage.length > 0 ? pax.Baggage : Array.isArray(pax?.OptionalServices) ? pax.OptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("bag")) : [];
    const valid = bags.filter((b) => Number(b?.Weight || 0) > 0 || Boolean(b?.Value || b?.Description) && !String(b?.Code || "").toLowerCase().includes("nobag"));
    if (valid.length === 0)
      return { text: "Standard Included", price: 0, assigned: false };
    const text = valid.map((b) => Number(b?.Weight || 0) > 0 ? `${b.Weight} kg (${b.Code || b.Value || ""})`.replace(/\s*\(\)$/, "") : b.Value || b.Description || b.Code).join(", ");
    const price = valid.reduce((sum, b) => sum + (Number(b?.Price ?? b?.TotalPrice ?? 0) || 0), 0);
    return { text, price, assigned: true };
  }
  getPaxMealSummary(pax) {
    const meals = Array.isArray(pax?.MealDynamic) && pax.MealDynamic.length > 0 ? pax.MealDynamic : Array.isArray(pax?.OptionalServices) ? pax.OptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("meal")) : [];
    const valid = meals.filter((m) => m?.Code && String(m.Code).toLowerCase() !== "nomeal" || Boolean(m?.Value || m?.AirlineDescription || m?.Description));
    if (valid.length === 0)
      return { text: "No Meal Selected", price: 0, assigned: false };
    const text = valid.map((m) => m.AirlineDescription || m.Description || m.Value || m.Code).join(", ");
    const price = valid.reduce((sum, m) => sum + (Number(m?.Price ?? m?.TotalPrice ?? 0) || 0), 0);
    return { text, price, assigned: true };
  }
  goToSearch() {
    this.router.navigate(["/flights/search"]);
  }
  goToMyTrips() {
    this.router.navigate(["/my-trips"]);
  }
  static \u0275fac = function BookingFinalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingFinalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingFinalComponent, selectors: [["app-booking-final"]], decls: 4, vars: 3, consts: [[1, "booking-final-container"], [1, "booking-loading-card"], [1, "booking-error-banner"], [1, "loading-spinner"], [1, "error-icon"], [1, "error-content"], ["type", "button", 1, "btn-retry", 3, "click"], [1, "confirmation-hero-banner"], [1, "hero-status-row"], [1, "status-check-circle"], [1, "hero-titles"], [1, "badge-row"], [1, "status-badge", "success"], [1, "portal-badge"], [1, "hero-subtitle"], [1, "quick-ref-strip"], [1, "ref-item", "pnr-item"], [1, "ref-item"], [1, "ref-item", "total-item"], [1, "ref-label"], [1, "ref-val", "price"], [1, "ticket-action-bar"], [1, "left-actions"], ["type", "button", 1, "btn-action", "primary", 3, "click"], ["type", "button", 1, "btn-action", "secondary", 3, "click"], [1, "right-actions"], ["type", "button", 1, "btn-action", "outline", 3, "click"], [1, "booking-layout-grid"], [1, "layout-main-column"], [1, "booking-card", "flight-card"], [1, "booking-card", "passengers-card"], [1, "card-header"], [1, "header-title-row"], [1, "header-icon"], [1, "header-sub"], [1, "pax-count-badge"], [1, "passenger-tickets-list"], [1, "pax-ticket-item", 3, "addons-collapsed"], [1, "booking-card", "invoice-card"], [1, "layout-side-column"], [1, "booking-card", "fare-card"], [1, "paid-badge"], [1, "fare-rows-list"], [1, "fare-row"], [1, "fare-label"], [1, "fare-val"], [1, "fare-row", "addon"], [1, "fare-divider"], [1, "fare-row", "grand-total"], [1, "fare-val", "total-price"], [1, "booking-card", "guidelines-card"], [1, "pnr-val-row"], [1, "pnr-code"], ["type", "button", "title", "Copy PNR", 1, "btn-copy-pnr", 3, "click"], [1, "ref-val", "mono"], [1, "airline-brand"], [1, "airline-icon"], [1, "airline-name"], [1, "flight-meta-sub"], [1, "confirmed-tag"], [1, "route-timeline"], [1, "stop-point", "departure"], [1, "stop-time"], [1, "stop-date"], [1, "stop-city"], [1, "flight-duration-track"], [1, "duration-label"], [1, "duration-line"], [1, "plane-icon"], [1, "nonstop-pill"], [1, "stop-point", "arrival"], [1, "baggage-allowance-bar"], [1, "bag-pill"], [1, "bag-icon"], [1, "pax-ticket-item"], [1, "pax-ticket-top"], [1, "pax-identity"], [1, "pax-number"], [1, "pax-identity-text"], [1, "pax-name-row"], [1, "pax-name"], [1, "pax-type-chip"], [1, "pax-contact-line"], [1, "ticket-status-box"], [1, "ticket-no", "mono"], [1, "ticket-status-pill"], ["type", "button", 1, "btn-addons-toggle", 3, "click"], [1, "toggle-chevron"], [1, "boarding-barcode-strip"], [1, "dot-sep"], ["aria-label", "Loading optional services", 1, "pax-addons-skeleton"], [1, "pax-addons-grid"], [1, "skeleton-tile"], [1, "addon-tile", "seat"], [1, "addon-icon-box"], [1, "addon-body"], [1, "addon-top-line"], [1, "addon-label"], [1, "addon-price"], [1, "addon-value"], [1, "addon-tile", "bag"], [1, "addon-tile", "meal"], [1, "barcode-graphic"], [1, "barcode-lines"], [1, "barcode-code-mono"], [1, "barcode-label"], [1, "invoice-badge"], [1, "invoice-details-grid"], [1, "invoice-meta-column"], [1, "meta-field"], [1, "field-label"], [1, "field-val", "mono"], [1, "field-val"], [1, "field-val", "price"], [1, "gst-company-box"], [1, "invoice-qrcode-column"], [1, "gst-title"], [1, "gst-row"], [1, "mono"], [1, "qr-frame"], ["alt", "Invoice QR Code", 1, "qr-img", 3, "src"], [1, "qr-caption"], [1, "guidelines-list"]], template: function BookingFinalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, BookingFinalComponent_Conditional_1_Template, 11, 1, "div", 1);
      \u0275\u0275conditionalCreate(2, BookingFinalComponent_Conditional_2_Template, 10, 1, "div", 2);
      \u0275\u0275conditionalCreate(3, BookingFinalComponent_Conditional_3_Template, 89, 29);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() && ctx.errorMessage() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() && ctx.ticketResponse() ? 3 : -1);
    }
  }, dependencies: [CommonModule, RouterModule, FormsModule, DatePipe, CurrencyFormatPipe], styles: ['\n.booking-final-container[_ngcontent-%COMP%] {\n  max-width: 1120px;\n  margin: 1rem auto 2.5rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%] {\n  text-align: center;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 3.5rem 2rem;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 4px solid var(--%NS%color-primary-light);\n  border-top-color: var(--%NS%color-primary, #0084ff);\n  border-radius: 50%;\n  margin: 0 auto 1.25rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%color-primary, #0084ff);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  color: #991b1b;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #b91c1c;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%] {\n  background: #dc2626;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  font-weight: 900;\n  flex-shrink: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .status-badge.success[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .portal-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.12rem;\n  font-size: 1.1rem;\n  font-weight: 800;\n  letter-spacing: -0.2px;\n  color: #ffffff;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .hero-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--%NS%bg-card);\n  border: none;\n  border-top: 2px dashed var(--%NS%color-primary-border);\n  border-radius: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before, \n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--%NS%bg-main);\n  border: 1px solid var(--%NS%color-primary-border);\n  z-index: 2;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before {\n  left: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  right: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--%NS%color-primary-subtle);\n  border: 1px solid var(--%NS%border-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.pnr-item[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.total-item[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n  font-size: 0.64rem;\n  text-transform: uppercase;\n  color: var(--%NS%text-muted);\n  font-weight: 700;\n  letter-spacing: 0.45px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.trace-val[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  max-width: 170px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n  font-size: 1.02rem;\n  color: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n  letter-spacing: 0.6px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 6px;\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .left-actions[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .right-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  flex-wrap: wrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.24);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.34);\n  transform: translateY(-1px);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.secondary[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%text-title, #0f172a);\n  border: 1px solid #cbd5e1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.secondary[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border-color: #94a3b8;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.outline[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary-dark, #0066cc);\n  border: 1px solid rgba(0, 132, 255, 0.35);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.outline[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border-color: var(--%NS%color-primary, #0084ff);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  gap: 1.25rem;\n  align-items: start;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-main-column[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n}\n@media (max-width: 992px) {\n  .booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.1rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--%NS%border-light, #f1f5f9);\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%]   .header-sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .confirmed-tag[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .invoice-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-sub, #475569);\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-name[_ngcontent-%COMP%] {\n  margin: 0 0 0.15rem 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .flight-meta-sub[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 0.75rem 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point.arrival[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-time[_ngcontent-%COMP%] {\n  font-size: 1.38rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-date[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted, #64748b);\n  font-weight: 600;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-city[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: var(--%NS%text-main, #1e293b);\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  min-width: 140px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 2px;\n  background: #cbd5e1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%]   .plane-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  color: var(--%NS%color-primary, #0084ff);\n  background: var(--%NS%bg-card, #ffffff);\n  padding: 0 4px;\n  font-size: 0.9rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .nonstop-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #059669;\n  font-weight: 700;\n  background: #ecfdf5;\n  padding: 0.1rem 0.5rem;\n  border-radius: 12px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding-top: 1rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%]   .bag-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-sub, #475569);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%]   .bag-pill[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-left: 3.5px solid var(--%NS%color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--%NS%shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-md);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item.addons-collapsed[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--%NS%border-light);\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-number[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-type-chip[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%]   .dot-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-no[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-status-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--%NS%color-success) 12%, transparent);\n  color: var(--%NS%color-success);\n  border: 1px solid color-mix(in srgb, var(--%NS%color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--%NS%bg-subtle);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron.collapsed[_ngcontent-%COMP%] {\n  transform: rotate(-90deg);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%]   .skeleton-tile[_ngcontent-%COMP%] {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--%NS%bg-subtle) 25%,\n      var(--%NS%color-primary-light) 50%,\n      var(--%NS%bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_bfAddonsShimmer 1.1s infinite linear;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: _ngcontent-%COMP%_bfAddonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-price[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%]   .barcode-lines[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 26px;\n  flex-shrink: 0;\n  border-radius: 3px;\n  background:\n    repeating-linear-gradient(\n      90deg,\n      #0f172a 0 2px,\n      transparent 2px 4px,\n      #0f172a 4px 7px,\n      transparent 7px 9px,\n      #0f172a 9px 10px,\n      transparent 10px 13px);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%]   .barcode-code-mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 260px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.9rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-val[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-val.price[_ngcontent-%COMP%] {\n  color: #059669;\n  font-size: 1.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.75rem 1rem;\n  margin-top: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%]   .gst-title[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--%NS%text-sub, #475569);\n  margin-bottom: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%]   .gst-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n  margin-bottom: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   .qr-img[_ngcontent-%COMP%] {\n  width: 140px;\n  height: 140px;\n  object-fit: contain;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   .qr-caption[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n  margin-top: 0.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .paid-badge[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0.2rem 0.6rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.88rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%]   .fare-val[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.addon[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary, #0084ff);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 800;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%]   .total-price[_ngcontent-%COMP%] {\n  color: #059669;\n  font-size: 1.35rem;\n  font-weight: 900;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 0.5rem 0;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 1.25rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.6;\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 0.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-main, #334155);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%]   .method-tag[_ngcontent-%COMP%] {\n  background: #16a34a;\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-sub[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.4rem;\n  margin-bottom: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .trace-field[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.4rem 0.65rem;\n  border: 1px solid var(--%NS%border-light, #cbd5e1);\n  border-radius: 6px;\n  background: var(--%NS%bg-card, #ffffff);\n  font-family: monospace;\n  font-size: 0.78rem;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .trace-field[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.4rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-sample-preset[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-primary);\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-sample-preset[_ngcontent-%COMP%]:hover, \n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .exec-time[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%] {\n  background: #0f172a;\n  border: none;\n  color: #f8fafc;\n  padding: 0;\n  overflow: hidden;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #1e293b;\n  padding: 0.65rem 1.25rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-title[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.8rem;\n  color: #86efac;\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-copy-json[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-close-json[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n  padding: 0.2rem 0.5rem;\n  font-size: 0.75rem;\n  cursor: pointer;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-copy-json[_ngcontent-%COMP%]:hover, \n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-close-json[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .json-content[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family: "Fira Code", monospace;\n  font-size: 0.8rem;\n  line-height: 1.5;\n}\n@media (max-width: 640px) {\n  .booking-final-container[_ngcontent-%COMP%] {\n    padding: 0 0.85rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n    padding: 1.25rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.85rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 0.85rem;\n    text-align: left;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point.arrival[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%] {\n    min-width: 0;\n    width: 100%;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media print {\n  body[_ngcontent-%COMP%] {\n    background: #ffffff !important;\n  }\n  .ticket-action-bar[_ngcontent-%COMP%], \n   .tester-card[_ngcontent-%COMP%], \n   .raw-json-card[_ngcontent-%COMP%], \n   .btn-copy-pnr[_ngcontent-%COMP%], \n   .booking-error-banner[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .booking-final-container[_ngcontent-%COMP%] {\n    max-width: 100% !important;\n    margin: 0 !important;\n    padding: 0 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%] {\n    background: #f8fafc !important;\n    color: #0f172a !important;\n    border: 2px solid #0f172a !important;\n    box-shadow: none !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n    border: 1px solid #16a34a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], \n   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n    background: #ffffff !important;\n    border: 1px solid #cbd5e1 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n    color: #475569 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n    color: #059669 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .booking-layout-grid[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n  .booking-card[_ngcontent-%COMP%] {\n    box-shadow: none !important;\n    border: 1px solid #cbd5e1 !important;\n    page-break-inside: avoid;\n  }\n}\n@media (max-width: 768px) {\n  .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%], \n   .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes _ngcontent-%COMP%_bfAddonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_bfAddonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=booking-final.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookingFinalComponent, [{
    type: Component,
    args: [{ selector: "app-booking-final", standalone: true, imports: [CommonModule, RouterModule, FormsModule, CurrencyFormatPipe, DatePipe], template: `<div class="booking-final-container">\r
  <!-- Loading State -->\r
  @if (isLoading()) {\r
    <div class="booking-loading-card">\r
      <div class="loading-spinner"></div>\r
      <h3>Fetching Live E-Ticket &amp; Booking Details...</h3>\r
      <p>Calling <code>/getTicketData</code> with Trace ID: <code>{{ currentTraceId() }}</code></p>\r
    </div>\r
  }\r
\r
  <!-- Error State (with retry toolbar) -->\r
  @if (!isLoading() && errorMessage()) {\r
    <div class="booking-error-banner">\r
      <span class="error-icon">\u26A0\uFE0F</span>\r
      <div class="error-content">\r
        <h4>Unable to Fetch Ticket Confirmation</h4>\r
        <p>{{ errorMessage() }}</p>\r
      </div>\r
      <button type="button" class="btn-retry" (click)="setSampleTraceId()">\r
        Retry with Sample Trace ID\r
      </button>\r
    </div>\r
  }\r
\r
  <!-- Success Main Content -->\r
  @if (!isLoading() && ticketResponse()) {\r
    <!-- 1. Confirmation Header Banner -->\r
    <div class="confirmation-hero-banner">\r
      <div class="hero-status-row">\r
        <div class="status-check-circle">\u2713</div>\r
        <div class="hero-titles">\r
          <div class="badge-row">\r
            <span class="status-badge success">\u2713 {{ reservationStatus() }}</span>\r
            <span class="portal-badge">E-Ticket</span>\r
          </div>\r
          <h1>Your Flight Booking is Confirmed</h1>\r
          <p class="hero-subtitle">\r
            Your e-ticket is ready. Please carry a valid photo ID at check-in.\r
          </p>\r
        </div>\r
      </div>\r
\r
      <!-- Quick Reference Highlights Bar -->\r
      <div class="quick-ref-strip">\r
        @if (pnr()) {\r
          <div class="ref-item pnr-item">\r
            <span class="ref-label">Airline PNR</span>\r
            <div class="pnr-val-row">\r
              <strong class="pnr-code">{{ pnr() }}</strong>\r
              <button type="button" class="btn-copy-pnr" (click)="copyPnr()" title="Copy PNR">\r
                {{ copiedPnr() ? '\u2713 Copied' : '\u{1F4CB} Copy' }}\r
              </button>\r
            </div>\r
          </div>\r
        }\r
\r
        @if (bookingId()) {\r
          <div class="ref-item">\r
            <span class="ref-label">Booking ID</span>\r
            <span class="ref-val mono">#{{ bookingId() }}</span>\r
          </div>\r
        }\r
\r
        @if (nestedData()?.TBOConfNo; as confNo) {\r
          <div class="ref-item">\r
            <span class="ref-label">Confirmation No</span>\r
            <span class="ref-val mono">{{ confNo }}</span>\r
          </div>\r
        }\r
\r
        @if (invoiceData(); as inv) {\r
          <div class="ref-item">\r
            <span class="ref-label">Invoice No</span>\r
            <span class="ref-val mono">{{ inv.InvoiceNo }}</span>\r
          </div>\r
        }\r
\r
        <div class="ref-item total-item">\r
          <span class="ref-label">Total Amount Paid</span>\r
          <strong class="ref-val price">{{ fareDetails().publishedFare | currencyFormat: fareDetails().currency }}</strong>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- 2. Action Controls Toolbar -->\r
    <div class="ticket-action-bar">\r
      <div class="left-actions">\r
        <button type="button" class="btn-action primary" (click)="printTicket()">\r
          \u{1F5A8}\uFE0F Print E-Tickets\r
        </button>\r
        <button type="button" class="btn-action secondary" (click)="copyPnr()">\r
          \u{1F4CB} {{ copiedPnr() ? 'PNR Copied!' : 'Copy PNR' }}\r
        </button>\r
      </div>\r
      <div class="right-actions">\r
        <button type="button" class="btn-action outline" (click)="goToSearch()">\r
          \u{1F50D} Book Another Flight\r
        </button>\r
        <button type="button" class="btn-action outline" (click)="goToMyTrips()">\r
          \u{1F9F3} My Trips\r
        </button>\r
      </div>\r
    </div>\r
\r
    <!-- 3. Two-Column Booking Details Layout -->\r
    <div class="booking-layout-grid">\r
      <!-- Left Column: Flight Sectors, Travellers, E-Ticket Barcode -->\r
      <div class="layout-main-column">\r
        <!-- Flight Sectors Card -->\r
        @for (flight of flightDetailsList(); track flight.flight_no + $index) {\r
          <div class="booking-card flight-card">\r
            <div class="card-header">\r
              <div class="airline-brand">\r
                <span class="airline-icon">\u2708\uFE0F</span>\r
                <div>\r
                  <h3 class="airline-name">{{ flight.flight }} ({{ flight.flight_no }})</h3>\r
                  <span class="flight-meta-sub">\r
                    {{ flight.CabinClass }} &bull; {{ flight.seat_type }} &bull; {{ formatDuration(flight.FlightTime) }}\r
                  </span>\r
                </div>\r
              </div>\r
              <span class="confirmed-tag">\u2713 Confirmed</span>\r
            </div>\r
\r
            <!-- Route Timeline -->\r
            <div class="route-timeline">\r
              <div class="stop-point departure">\r
                <span class="stop-time">{{ flight.departure_datetime | date:'HH:mm' }}</span>\r
                <span class="stop-date">{{ flight.departure_datetime | date:'EEE, dd MMM yyyy' }}</span>\r
                <strong class="stop-city">{{ flight.from_city }}</strong>\r
              </div>\r
\r
              <div class="flight-duration-track">\r
                <span class="duration-label">{{ formatDuration(flight.TravelTime) }}</span>\r
                <div class="duration-line">\r
                  <span class="plane-icon">\u2708</span>\r
                </div>\r
                <span class="nonstop-pill">Sector {{ $index + 1 }}</span>\r
              </div>\r
\r
              <div class="stop-point arrival">\r
                <span class="stop-time">{{ flight.arrival_datetime | date:'HH:mm' }}</span>\r
                <span class="stop-date">{{ flight.arrival_datetime | date:'EEE, dd MMM yyyy' }}</span>\r
                <strong class="stop-city">{{ flight.to_city }}</strong>\r
              </div>\r
            </div>\r
\r
            <!-- Baggage Allowance Bar -->\r
            <div class="baggage-allowance-bar">\r
              <div class="bag-pill">\r
                <span class="bag-icon">\u{1F9F3}</span>\r
                <span>Cabin Baggage: <strong>{{ flight.cabin_bg }}</strong></span>\r
              </div>\r
              <div class="bag-pill">\r
                <span class="bag-icon">\u{1F6C4}</span>\r
                <span>Check-in Baggage: <strong>{{ flight.checked_bg }}</strong></span>\r
              </div>\r
            </div>\r
          </div>\r
        }\r
\r
        <!-- Confirmed Travellers Card -->\r
        <div class="booking-card passengers-card">\r
          <div class="card-header">\r
            <div class="header-title-row">\r
              <span class="header-icon">\u{1F465}</span>\r
              <div>\r
                <h3>Travellers &amp; Add-ons</h3>\r
                <p class="header-sub">Confirmed ticket numbers, seats, baggage &amp; meal preferences</p>\r
              </div>\r
            </div>\r
            <span class="pax-count-badge">{{ passengersList().length }} {{ passengersList().length === 1 ? 'Traveller' : 'Travellers' }}</span>\r
          </div>\r
\r
          <div class="passenger-tickets-list">\r
            @for (pax of passengersList(); track pax.PaxId || $index; let idx = $index) {\r
              @let addonsExpanded = isAddonsExpanded(idx);\r
              @let addonsLoading = isAddonsLoading(idx);\r
              <div class="pax-ticket-item" [class.addons-collapsed]="!addonsExpanded">\r
                <div class="pax-ticket-top">\r
                  <div class="pax-identity">\r
                    <span class="pax-number">{{ idx + 1 }}</span>\r
                    <div class="pax-identity-text">\r
                      <div class="pax-name-row">\r
                        <h4 class="pax-name">{{ pax.Title }} {{ pax.FirstName }} {{ pax.LastName }}</h4>\r
                        <span class="pax-type-chip">{{ pax.PaxType === 2 ? 'Child' : (pax.PaxType === 3 ? 'Infant' : 'Adult') }}</span>\r
                      </div>\r
                      @if (pax.ContactNo || pax.Email) {\r
                        <div class="pax-contact-line">\r
                          @if (pax.ContactNo) {\r
                            <span>{{ pax.ContactNo }}</span>\r
                          }\r
                          @if (pax.ContactNo && pax.Email) {\r
                            <span class="dot-sep">&bull;</span>\r
                          }\r
                          @if (pax.Email) {\r
                            <span>{{ pax.Email }}</span>\r
                          }\r
                        </div>\r
                      }\r
                    </div>\r
                  </div>\r
\r
                  <div class="ticket-status-box">\r
                    <span class="ticket-no mono">Ticket #{{ pax.Ticket?.TicketNumber || pnr() }}</span>\r
                    <span class="ticket-status-pill">\u2713 {{ pax.Ticket?.Status || 'OK' }}</span>\r
                    <button\r
                      type="button"\r
                      class="btn-addons-toggle"\r
                      (click)="togglePaxAddons(idx)"\r
                      [attr.aria-expanded]="addonsExpanded"\r
                    >\r
                      <span>Optional Services</span>\r
                      <span class="toggle-chevron" [class.collapsed]="!addonsExpanded">\u25BE</span>\r
                    </button>\r
                  </div>\r
                </div>\r
\r
                @if (addonsExpanded) {\r
                  @if (addonsLoading) {\r
                    <div class="pax-addons-skeleton" aria-label="Loading optional services">\r
                      <div class="skeleton-tile"></div>\r
                      <div class="skeleton-tile"></div>\r
                      <div class="skeleton-tile"></div>\r
                    </div>\r
                  } @else {\r
                    <div class="pax-addons-grid">\r
                      @let seatSummary = getPaxSeatSummary(pax);\r
                      <div class="addon-tile seat" [class.assigned]="seatSummary.assigned">\r
                        <span class="addon-icon-box">\u{1F4BA}</span>\r
                        <div class="addon-body">\r
                          <div class="addon-top-line">\r
                            <span class="addon-label">Seat</span>\r
                            @if (seatSummary.price > 0) {\r
                              <span class="addon-price">{{ seatSummary.price | currencyFormat }}</span>\r
                            }\r
                          </div>\r
                          <strong class="addon-value">{{ seatSummary.text }}</strong>\r
                        </div>\r
                      </div>\r
\r
                      @let bagSummary = getPaxBaggageSummary(pax);\r
                      <div class="addon-tile bag" [class.assigned]="bagSummary.assigned">\r
                        <span class="addon-icon-box">\u{1F9F3}</span>\r
                        <div class="addon-body">\r
                          <div class="addon-top-line">\r
                            <span class="addon-label">Baggage</span>\r
                            @if (bagSummary.price > 0) {\r
                              <span class="addon-price">{{ bagSummary.price | currencyFormat }}</span>\r
                            }\r
                          </div>\r
                          <strong class="addon-value">{{ bagSummary.text }}</strong>\r
                        </div>\r
                      </div>\r
\r
                      @let mealSummary = getPaxMealSummary(pax);\r
                      <div class="addon-tile meal" [class.assigned]="mealSummary.assigned">\r
                        <span class="addon-icon-box">\u{1F37D}\uFE0F</span>\r
                        <div class="addon-body">\r
                          <div class="addon-top-line">\r
                            <span class="addon-label">Meal</span>\r
                            @if (mealSummary.price > 0) {\r
                              <span class="addon-price">{{ mealSummary.price | currencyFormat }}</span>\r
                            }\r
                          </div>\r
                          <strong class="addon-value">{{ mealSummary.text }}</strong>\r
                        </div>\r
                      </div>\r
                    </div>\r
                  }\r
                }\r
\r
                <!-- E-Ticket Boarding Barcode -->\r
                @if (pax.BarcodeDetails?.Barcode?.[0]?.Content; as bc) {\r
                  <div class="boarding-barcode-strip">\r
                    <div class="barcode-graphic">\r
                      <div class="barcode-lines"></div>\r
                      <span class="barcode-code-mono">{{ bc }}</span>\r
                    </div>\r
                    <span class="barcode-label">Boarding Pass 2D Barcode (Scan at Gate)</span>\r
                  </div>\r
                }\r
              </div>\r
            }\r
          </div>\r
        </div>\r
\r
        <!-- Official Tax Invoice Card -->\r
        @if (invoiceData(); as inv) {\r
          <div class="booking-card invoice-card">\r
            <div class="card-header">\r
              <div class="header-title-row">\r
                <span class="header-icon">\u{1F9FE}</span>\r
                <div>\r
                  <h3>Official Tax Invoice</h3>\r
                  <p class="header-sub">Authorized GST invoice issued by airline portal</p>\r
                </div>\r
              </div>\r
              <span class="invoice-badge">Tax Invoice: {{ inv.InvoiceNo }}</span>\r
            </div>\r
\r
            <div class="invoice-details-grid">\r
              <div class="invoice-meta-column">\r
                <div class="meta-field">\r
                  <span class="field-label">Invoice Number</span>\r
                  <strong class="field-val mono">{{ inv.InvoiceNo }}</strong>\r
                </div>\r
                <div class="meta-field">\r
                  <span class="field-label">Invoice Date</span>\r
                  <span class="field-val">{{ inv.InvoiceCreatedOn | date:'dd MMM yyyy, HH:mm' }}</span>\r
                </div>\r
                <div class="meta-field">\r
                  <span class="field-label">Total Invoice Amount</span>\r
                  <strong class="field-val price">{{ inv.InvoiceAmount | currencyFormat }}</strong>\r
                </div>\r
\r
                @if (gstData(); as gst) {\r
                  <div class="gst-company-box">\r
                    <span class="gst-title">GST Information</span>\r
                    <div class="gst-row">\r
                      <span>Company:</span>\r
                      <strong>{{ gst.companyName }}</strong>\r
                    </div>\r
                    <div class="gst-row">\r
                      <span>GSTIN:</span>\r
                      <strong class="mono">{{ gst.gstNumber }}</strong>\r
                    </div>\r
                    @if (gst.companyAddress) {\r
                      <div class="gst-row">\r
                        <span>Address:</span>\r
                        <span>{{ gst.companyAddress }}</span>\r
                      </div>\r
                    }\r
                  </div>\r
                }\r
              </div>\r
\r
              <!-- QR Code Display -->\r
              @if (inv.QRCode) {\r
                <div class="invoice-qrcode-column">\r
                  <div class="qr-frame">\r
                    <img [src]="inv.QRCode" alt="Invoice QR Code" class="qr-img" />\r
                    <span class="qr-caption">Scan to Verify Tax Invoice</span>\r
                  </div>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
        }\r
      </div>\r
\r
      <!-- Right Column: Fare Breakdown, Rules, Trace ID Testing Bar -->\r
      <div class="layout-side-column">\r
        <!-- Fare Breakdown Card -->\r
        <div class="booking-card fare-card">\r
          <div class="card-header">\r
            <h3>Payment Summary</h3>\r
            <span class="paid-badge">\u2713 Paid in Full</span>\r
          </div>\r
\r
          <div class="fare-rows-list">\r
            <div class="fare-row">\r
              <span class="fare-label">Base Airfare</span>\r
              <span class="fare-val">{{ fareDetails().baseFare | currencyFormat }}</span>\r
            </div>\r
            <div class="fare-row">\r
              <span class="fare-label">Taxes &amp; Airline Surcharges</span>\r
              <span class="fare-val">{{ fareDetails().tax | currencyFormat }}</span>\r
            </div>\r
\r
            @if (fareDetails().extraBaggage > 0) {\r
              <div class="fare-row addon">\r
                <span class="fare-label">Excess Baggage Add-on</span>\r
                <span class="fare-val">{{ fareDetails().extraBaggage | currencyFormat }}</span>\r
              </div>\r
            }\r
\r
            @if (fareDetails().seatCharges > 0) {\r
              <div class="fare-row addon">\r
                <span class="fare-label">Seat Selection Add-on</span>\r
                <span class="fare-val">{{ fareDetails().seatCharges | currencyFormat }}</span>\r
              </div>\r
            }\r
\r
            @if (fareDetails().mealCharges > 0) {\r
              <div class="fare-row addon">\r
                <span class="fare-label">Meal Add-on</span>\r
                <span class="fare-val">{{ fareDetails().mealCharges | currencyFormat }}</span>\r
              </div>\r
            }\r
\r
            @if (fareDetails().otherCharges > 0) {\r
              <div class="fare-row">\r
                <span class="fare-label">Convenience &amp; Other Charges</span>\r
                <span class="fare-val">{{ fareDetails().otherCharges | currencyFormat: fareDetails().currency }}</span>\r
              </div>\r
            }\r
\r
            @if (fareDetails().taxBreakup.length > 0) {\r
              <div class="fare-divider"></div>\r
              @for (tb of fareDetails().taxBreakup; track tb.key) {\r
                <div class="fare-row">\r
                  <span class="fare-label">{{ tb.key }}</span>\r
                  <span class="fare-val">{{ tb.value | currencyFormat: fareDetails().currency }}</span>\r
                </div>\r
              }\r
            }\r
\r
            <div class="fare-divider"></div>\r
\r
            <div class="fare-row grand-total">\r
              <span class="fare-label">Grand Total Paid</span>\r
              <strong class="fare-val total-price">{{ fareDetails().publishedFare | currencyFormat: fareDetails().currency }}</strong>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- Fare Rules from Response -->\r
        @if (fareRulesList().length > 0) {\r
          <div class="booking-card guidelines-card">\r
            <h4>Fare Rules</h4>\r
            <ul class="guidelines-list">\r
              @for (rule of fareRulesList(); track $index) {\r
                <li>\r
                  @if (rule.origin && rule.destination) {\r
                    <strong>{{ rule.origin }} \u2192 {{ rule.destination }}:</strong>\r
                  }\r
                  {{ rule.detail }}\r
                </li>\r
              }\r
            </ul>\r
          </div>\r
        }\r
      </div>\r
    </div>\r
  }\r
</div>\r
`, styles: ['/* src/app/features/flights/booking-final/booking-final.component.scss */\n.booking-final-container {\n  max-width: 1120px;\n  margin: 1rem auto 2.5rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.booking-final-container .booking-loading-card {\n  text-align: center;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 3.5rem 2rem;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container .booking-loading-card .loading-spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid var(--color-primary-light);\n  border-top-color: var(--color-primary, #0084ff);\n  border-radius: 50%;\n  margin: 0 auto 1.25rem;\n  animation: spin 0.8s linear infinite;\n}\n.booking-final-container .booking-loading-card h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .booking-loading-card p {\n  color: var(--text-muted, #64748b);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.booking-final-container .booking-loading-card p code {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--color-primary, #0084ff);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container {\n}\n.booking-final-container .booking-error-banner {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.booking-final-container .booking-error-banner .error-icon {\n  font-size: 1.5rem;\n}\n.booking-final-container .booking-error-banner .error-content {\n  flex: 1;\n}\n.booking-final-container .booking-error-banner .error-content h4 {\n  margin: 0 0 0.2rem 0;\n  color: #991b1b;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.booking-final-container .booking-error-banner .error-content p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #b91c1c;\n}\n.booking-final-container .booking-error-banner .btn-retry {\n  background: #dc2626;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container .booking-error-banner .btn-retry:hover {\n  background: #b91c1c;\n}\n.booking-final-container {\n}\n.booking-final-container .confirmation-hero-banner {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--bg-card);\n  border: 1px solid var(--color-primary-border);\n  box-shadow: var(--shadow-sm);\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .status-check-circle {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  font-weight: 900;\n  flex-shrink: 0;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.2rem;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .status-badge.success {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .portal-badge {\n  background: var(--bg-card);\n  color: var(--color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles h1 {\n  margin: 0 0 0.12rem;\n  font-size: 1.1rem;\n  font-weight: 800;\n  letter-spacing: -0.2px;\n  color: #ffffff;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .hero-subtitle {\n  margin: 0;\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n}\n.booking-final-container .confirmation-hero-banner {\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--bg-card);\n  border: none;\n  border-top: 2px dashed var(--color-primary-border);\n  border-radius: 0;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before,\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--bg-main);\n  border: 1px solid var(--color-primary-border);\n  z-index: 2;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before {\n  left: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  right: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--color-primary-subtle);\n  border: 1px solid var(--border-light);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.pnr-item {\n  border-color: var(--color-primary-border);\n  background: var(--color-primary-light);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.total-item {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n  font-size: 0.64rem;\n  text-transform: uppercase;\n  color: var(--text-muted);\n  font-weight: 700;\n  letter-spacing: 0.45px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--text-title);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.mono {\n  font-family: monospace;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.trace-val {\n  font-size: 0.8rem;\n  max-width: 170px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n  font-size: 1.02rem;\n  color: var(--color-primary-dark);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .pnr-code {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n  font-family: monospace;\n  letter-spacing: 0.6px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr {\n  background: var(--bg-card);\n  color: var(--color-primary);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 6px;\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr:hover {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.booking-final-container {\n}\n.booking-final-container .ticket-action-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container .ticket-action-bar .left-actions,\n.booking-final-container .ticket-action-bar .right-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  flex-wrap: wrap;\n}\n.booking-final-container .ticket-action-bar .btn-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.booking-final-container .ticket-action-bar .btn-action.primary {\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.24);\n}\n.booking-final-container .ticket-action-bar .btn-action.primary:hover {\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.34);\n  transform: translateY(-1px);\n}\n.booking-final-container .ticket-action-bar .btn-action.secondary {\n  background: var(--bg-card, #ffffff);\n  color: var(--text-title, #0f172a);\n  border: 1px solid #cbd5e1;\n}\n.booking-final-container .ticket-action-bar .btn-action.secondary:hover {\n  background: var(--bg-subtle, #f8fafc);\n  border-color: #94a3b8;\n}\n.booking-final-container .ticket-action-bar .btn-action.outline {\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary-dark, #0066cc);\n  border: 1px solid rgba(0, 132, 255, 0.35);\n}\n.booking-final-container .ticket-action-bar .btn-action.outline:hover {\n  background: var(--color-primary-subtle, #f0f7ff);\n  border-color: var(--color-primary, #0084ff);\n}\n.booking-final-container {\n}\n.booking-final-container .booking-layout-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  gap: 1.25rem;\n  align-items: start;\n}\n.booking-final-container .booking-layout-grid .layout-main-column,\n.booking-final-container .booking-layout-grid .layout-side-column {\n  min-width: 0;\n}\n.booking-final-container .booking-layout-grid .layout-side-column {\n  position: sticky;\n  top: 90px;\n}\n@media (max-width: 992px) {\n  .booking-final-container .booking-layout-grid {\n    grid-template-columns: 1fr;\n  }\n  .booking-final-container .booking-layout-grid .layout-side-column {\n    position: static;\n  }\n}\n.booking-final-container {\n}\n.booking-final-container .booking-card {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.1rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);\n}\n.booking-final-container .booking-card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--border-light, #f1f5f9);\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container .booking-card .card-header h3 {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .booking-card .card-header .header-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.booking-final-container .booking-card .card-header .header-title-row .header-icon {\n  font-size: 1.4rem;\n}\n.booking-final-container .booking-card .card-header .header-title-row .header-sub {\n  margin: 0;\n  font-size: 0.8rem;\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .booking-card .card-header .confirmed-tag {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container .booking-card .card-header .pax-count-badge,\n.booking-final-container .booking-card .card-header .invoice-badge {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-sub, #475569);\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container {\n}\n.booking-final-container .flight-card .airline-brand {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-final-container .flight-card .airline-brand .airline-icon {\n  font-size: 1.5rem;\n}\n.booking-final-container .flight-card .airline-brand .airline-name {\n  margin: 0 0 0.15rem 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .flight-card .airline-brand .flight-meta-sub {\n  font-size: 0.82rem;\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .flight-card .route-timeline {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 0.75rem 0;\n}\n.booking-final-container .flight-card .route-timeline .stop-point {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.booking-final-container .flight-card .route-timeline .stop-point.arrival {\n  text-align: right;\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-time {\n  font-size: 1.38rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-date {\n  font-size: 0.78rem;\n  color: var(--text-muted, #64748b);\n  font-weight: 600;\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-city {\n  font-size: 0.88rem;\n  color: var(--text-main, #1e293b);\n  font-weight: 700;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  min-width: 140px;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-label {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-line {\n  position: relative;\n  width: 100%;\n  height: 2px;\n  background: #cbd5e1;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-line .plane-icon {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  color: var(--color-primary, #0084ff);\n  background: var(--bg-card, #ffffff);\n  padding: 0 4px;\n  font-size: 0.9rem;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .nonstop-pill {\n  font-size: 0.72rem;\n  color: #059669;\n  font-weight: 700;\n  background: #ecfdf5;\n  padding: 0.1rem 0.5rem;\n  border-radius: 12px;\n}\n.booking-final-container .flight-card .baggage-allowance-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding-top: 1rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n}\n.booking-final-container .flight-card .baggage-allowance-bar .bag-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  color: var(--text-sub, #475569);\n}\n.booking-final-container .flight-card .baggage-allowance-bar .bag-pill strong {\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container {\n}\n.booking-final-container .passengers-card .pax-count-badge {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-left: 3.5px solid var(--color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item:hover {\n  border-color: var(--color-primary-border);\n  box-shadow: var(--shadow-md);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item.addons-collapsed .pax-ticket-top {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--border-light);\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-number {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-name {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-type-chip {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line .dot-sep {\n  opacity: 0.6;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-no {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-title);\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-status-pill {\n  display: inline-block;\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--color-success) 12%, transparent);\n  color: var(--color-success);\n  border: 1px solid color-mix(in srgb, var(--color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--bg-subtle);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle:hover {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron.collapsed {\n  transform: rotate(-90deg);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton .skeleton-tile {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg-subtle) 25%,\n      var(--color-primary-light) 50%,\n      var(--bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: bfAddonsShimmer 1.1s infinite linear;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: bfAddonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-icon-box {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-body {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-label {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-price {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-value {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned {\n  background: var(--bg-card);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-icon-box {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-label {\n  color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-value {\n  color: var(--text-title);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px dashed var(--border-light, #cbd5e1);\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic .barcode-lines {\n  width: 84px;\n  height: 26px;\n  flex-shrink: 0;\n  border-radius: 3px;\n  background:\n    repeating-linear-gradient(\n      90deg,\n      #0f172a 0 2px,\n      transparent 2px 4px,\n      #0f172a 4px 7px,\n      transparent 7px 9px,\n      #0f172a 9px 10px,\n      transparent 10px 13px);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic .barcode-code-mono {\n  font-family: monospace;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 260px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-label {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.booking-final-container {\n}\n.booking-final-container .invoice-card .invoice-details-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .booking-final-container .invoice-card .invoice-details-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.9rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-label {\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-val {\n  color: var(--text-title, #0f172a);\n  font-weight: 700;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-val.price {\n  color: #059669;\n  font-size: 1.15rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.75rem 1rem;\n  margin-top: 0.5rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box .gst-title {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--text-sub, #475569);\n  margin-bottom: 0.35rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box .gst-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n  margin-bottom: 0.2rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column {\n  text-align: center;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame .qr-img {\n  width: 140px;\n  height: 140px;\n  object-fit: contain;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame .qr-caption {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n  margin-top: 0.4rem;\n}\n.booking-final-container {\n}\n.booking-final-container .fare-card .paid-badge {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0.2rem 0.6rem;\n  border-radius: 20px;\n}\n.booking-final-container .fare-card .fare-rows-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.88rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row .fare-label {\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row .fare-val {\n  font-weight: 600;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.addon .fare-label {\n  color: var(--color-primary, #0084ff);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total {\n  font-size: 1.15rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total .fare-label {\n  color: var(--text-title, #0f172a);\n  font-weight: 800;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total .total-price {\n  color: #059669;\n  font-size: 1.35rem;\n  font-weight: 900;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-divider {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 0.5rem 0;\n}\n.booking-final-container {\n}\n.booking-final-container .guidelines-card h4 {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .guidelines-card .guidelines-list {\n  margin: 0;\n  padding-left: 1.25rem;\n  font-size: 0.82rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.6;\n}\n.booking-final-container .guidelines-card .guidelines-list li {\n  margin-bottom: 0.4rem;\n}\n.booking-final-container .guidelines-card .guidelines-list li strong {\n  color: var(--text-main, #334155);\n}\n.booking-final-container {\n}\n.booking-final-container .tester-card {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px dashed var(--border-light, #cbd5e1);\n}\n.booking-final-container .tester-card .tester-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.booking-final-container .tester-card .tester-header h4 {\n  margin: 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .tester-card .tester-header .method-tag {\n  background: #16a34a;\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container .tester-card .tester-sub {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.booking-final-container .tester-card .trace-input-wrap {\n  display: flex;\n  gap: 0.4rem;\n  margin-bottom: 0.5rem;\n}\n.booking-final-container .tester-card .trace-input-wrap .trace-field {\n  flex: 1;\n  padding: 0.4rem 0.65rem;\n  border: 1px solid var(--border-light, #cbd5e1);\n  border-radius: 6px;\n  background: var(--bg-card, #ffffff);\n  font-family: monospace;\n  font-size: 0.78rem;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .tester-card .trace-input-wrap .trace-field:focus {\n  outline: none;\n  border-color: var(--color-primary);\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace {\n  background: var(--color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.4rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace:hover:not(:disabled) {\n  background: var(--color-primary-dark);\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.booking-final-container .tester-card .sample-preset-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container .tester-card .sample-preset-row .btn-sample-preset,\n.booking-final-container .tester-card .sample-preset-row .btn-toggle-json {\n  background: transparent;\n  border: none;\n  color: var(--color-primary);\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n.booking-final-container .tester-card .sample-preset-row .btn-sample-preset:hover,\n.booking-final-container .tester-card .sample-preset-row .btn-toggle-json:hover {\n  color: var(--color-primary-dark);\n}\n.booking-final-container .tester-card .exec-time {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.booking-final-container {\n}\n.booking-final-container .raw-json-card {\n  background: #0f172a;\n  border: none;\n  color: #f8fafc;\n  padding: 0;\n  overflow: hidden;\n}\n.booking-final-container .raw-json-card .raw-json-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #1e293b;\n  padding: 0.65rem 1.25rem;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-title {\n  font-family: monospace;\n  font-size: 0.8rem;\n  color: #86efac;\n  font-weight: 700;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions {\n  display: flex;\n  gap: 0.5rem;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-copy-json,\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-close-json {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n  padding: 0.2rem 0.5rem;\n  font-size: 0.75rem;\n  cursor: pointer;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-copy-json:hover,\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-close-json:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.booking-final-container .raw-json-card .json-content {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family: "Fira Code", monospace;\n  font-size: 0.8rem;\n  line-height: 1.5;\n}\n@media (max-width: 640px) {\n  .booking-final-container {\n    padding: 0 0.85rem;\n  }\n  .booking-final-container .confirmation-hero-banner {\n    padding: 1.25rem;\n  }\n  .booking-final-container .confirmation-hero-banner .hero-status-row {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.85rem;\n  }\n  .booking-final-container .flight-card .route-timeline {\n    grid-template-columns: 1fr;\n    gap: 0.85rem;\n    text-align: left;\n  }\n  .booking-final-container .flight-card .route-timeline .stop-point.arrival {\n    text-align: left;\n  }\n  .booking-final-container .flight-card .route-timeline .flight-duration-track {\n    min-width: 0;\n    width: 100%;\n  }\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box {\n    text-align: left;\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media print {\n  body {\n    background: #ffffff !important;\n  }\n  .ticket-action-bar,\n  .tester-card,\n  .raw-json-card,\n  .btn-copy-pnr,\n  .booking-error-banner {\n    display: none !important;\n  }\n  .booking-final-container {\n    max-width: 100% !important;\n    margin: 0 !important;\n    padding: 0 !important;\n  }\n  .confirmation-hero-banner {\n    background: #f8fafc !important;\n    color: #0f172a !important;\n    border: 2px solid #0f172a !important;\n    box-shadow: none !important;\n  }\n  .confirmation-hero-banner .status-check-circle {\n    border: 1px solid #16a34a !important;\n  }\n  .confirmation-hero-banner .hero-titles h1,\n  .confirmation-hero-banner .hero-titles p {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip {\n    background: #ffffff !important;\n    border: 1px solid #cbd5e1 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n    color: #475569 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n    color: #059669 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .pnr-code {\n    color: #0f172a !important;\n  }\n  .booking-layout-grid {\n    display: block !important;\n  }\n  .booking-card {\n    box-shadow: none !important;\n    border: 1px solid #cbd5e1 !important;\n    page-break-inside: avoid;\n  }\n}\n@media (max-width: 768px) {\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton,\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes bfAddonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes bfAddonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=booking-final.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingFinalComponent, { className: "BookingFinalComponent", filePath: "src/app/features/flights/booking-final/booking-final.component.ts", lineNumber: 18 });
})();

export {
  DEFAULT_FALLBACK_TRACE_ID,
  BookingFinalComponent
};
//# debugId=9c8bdc7f-7b07-594b-ab0a-20eb70335fed
//# sourceMappingURL=chunk-NK2ZTLEG.js.map
