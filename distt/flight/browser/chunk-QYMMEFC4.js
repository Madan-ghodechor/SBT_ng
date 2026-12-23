import {
  DEFAULT_FALLBACK_TRACE_ID
} from "./chunk-NK2ZTLEG.js";
import {
  FormsModule
} from "./chunk-D5CA6EKK.js";
import {
  FlightService
} from "./chunk-NW6XRM4Z.js";
import "./chunk-XYOEYHTW.js";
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
  catchError,
  computed,
  forkJoin,
  inject,
  of,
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

// src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.ts
var _forTrack0 = ($index, $item) => $item.flight_no + $index;
var _forTrack1 = ($index, $item) => $item.PaxId || $index;
function RoundTripBookingFinalComponent_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " & Return: ");
    \u0275\u0275domElementStart(1, "code");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.returnTraceId());
  }
}
function RoundTripBookingFinalComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275domElement(1, "div", 3);
    \u0275\u0275domElementStart(2, "h3");
    \u0275\u0275text(3, "Fetching Live Round-Trip E-Tickets...");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "p");
    \u0275\u0275text(5, " Calling ");
    \u0275\u0275domElementStart(6, "code");
    \u0275\u0275text(7, "/getTicketData");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(8, " with Trace ID: ");
    \u0275\u0275domElementStart(9, "code");
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(11, RoundTripBookingFinalComponent_Conditional_1_Conditional_11_Template, 3, 1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r0.onwardTraceId());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.returnTraceId() && ctx_r0.returnTraceId() !== ctx_r0.onwardTraceId() ? 11 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2)(1, "span", 4);
    \u0275\u0275text(2, "\u26A0\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 5)(4, "h4");
    \u0275\u0275text(5, "Unable to Fetch Round-Trip Ticket Confirmation");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "button", 6);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_2_Template_button_click_8_listener() {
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
function RoundTripBookingFinalComponent_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 16)(1, "span", 19);
    \u0275\u0275text(2, "Onward PNR");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 46)(4, "strong", 47);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 48);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const onw_r5 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyPnr("onward", onw_r5.pnr));
    });
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(onw_r5.pnr);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedPnrLeg() === "onward" ? "\u2713 Copied" : "\u{1F4CB} Copy", " ");
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 16)(1, "span", 19);
    \u0275\u0275text(2, "Return PNR");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 46)(4, "strong", 47);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 49);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_16_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ret_r7 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyPnr("return", ret_r7.pnr));
    });
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ret_r7 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ret_r7.pnr);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedPnrLeg() === "return" ? "\u2713 Copied" : "\u{1F4CB} Copy", " ");
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripBookingFinalComponent_Conditional_3_Conditional_16_Conditional_0_Template, 8, 2, "div", 16);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.pnr ? 0 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17)(1, "span", 19);
    \u0275\u0275text(2, "Onward Booking ID");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 50);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", onw_r5.bookingId);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17)(1, "span", 19);
    \u0275\u0275text(2, "Return Booking ID");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 50);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", ctx);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 51);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const onw_r5 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyPnr("onward", onw_r5.pnr));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F4CB} ", ctx_r0.copiedPnrLeg() === "onward" ? "Onward PNR Copied!" : "Copy Onward PNR", " ");
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 54);
    \u0275\u0275text(1, "PNR: ");
    \u0275\u0275domElementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(onw_r5.pnr);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 55)(1, "div", 34)(2, "div", 63)(3, "span", 64);
    \u0275\u0275text(4, "\u2708\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3", 65);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 66);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 67);
    \u0275\u0275text(11, "\u2713 Confirmed");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 68)(13, "div", 69)(14, "span", 70);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "span", 71);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "strong", 72);
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "div", 73)(23, "span", 74);
    \u0275\u0275text(24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "div", 75)(26, "span", 76);
    \u0275\u0275text(27, "\u2708");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "span", 77);
    \u0275\u0275text(29);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 78)(31, "span", 70);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "span", 71);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "strong", 72);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(39, "div", 79)(40, "div", 80)(41, "span", 81);
    \u0275\u0275text(42, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "span");
    \u0275\u0275text(44, "Cabin Baggage: ");
    \u0275\u0275domElementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(47, "div", 80)(48, "span", 81);
    \u0275\u0275text(49, "\u{1F6C4}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(50, "span");
    \u0275\u0275text(51, "Check-in Baggage: ");
    \u0275\u0275domElementStart(52, "strong");
    \u0275\u0275text(53);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const flight_r9 = ctx.$implicit;
    const $index_r10 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", flight_r9.flight, " (", flight_r9.flight_no, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", flight_r9.CabinClass, " \u2022 ", flight_r9.seat_type, " \u2022 ", ctx_r0.formatDuration(flight_r9.FlightTime), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 15, flight_r9.departure_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 18, flight_r9.departure_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r9.from_city);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(flight_r9.TravelTime));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Onward Sector ", $index_r10 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(33, 21, flight_r9.arrival_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 24, flight_r9.arrival_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r9.to_city);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(flight_r9.cabin_bg);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(flight_r9.checked_bg);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r12.ContactNo);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 96);
    \u0275\u0275text(1, "\u2022");
    \u0275\u0275domElementEnd();
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r12.Email);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 90);
    \u0275\u0275conditionalCreate(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_1_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(2, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_2_Template, 2, 0, "span", 96);
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r12.ContactNo ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r12.ContactNo && pax_r12.Email ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r12.Email ? 3 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 97);
    \u0275\u0275domElement(1, "div", 99)(2, "div", 99)(3, "div", 99);
    \u0275\u0275domElementEnd();
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const seatSummary_r14 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, seatSummary_r14.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const bagSummary_r15 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, bagSummary_r15.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const mealSummary_r16 = \u0275\u0275readContextLet(23);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, mealSummary_r16.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 98);
    \u0275\u0275declareLet(1);
    \u0275\u0275domElementStart(2, "div", 100)(3, "span", 101);
    \u0275\u0275text(4, "\u{1F4BA}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 102)(6, "div", 103)(7, "span", 104);
    \u0275\u0275text(8, "Seat");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_9_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "strong", 106);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(12);
    \u0275\u0275domElementStart(13, "div", 107)(14, "span", 101);
    \u0275\u0275text(15, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "div", 102)(17, "div", 103)(18, "span", 104);
    \u0275\u0275text(19, "Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(20, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_20_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "strong", 106);
    \u0275\u0275text(22);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(23);
    \u0275\u0275domElementStart(24, "div", 108)(25, "span", 101);
    \u0275\u0275text(26, "\u{1F37D}\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(27, "div", 102)(28, "div", 103)(29, "span", 104);
    \u0275\u0275text(30, "Meal");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(31, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Conditional_31_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(32, "strong", 106);
    \u0275\u0275text(33);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const pax_r12 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    const seatSummary_r17 = \u0275\u0275storeLet(ctx_r0.getPaxSeatSummary(pax_r12));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", seatSummary_r17.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(seatSummary_r17.price > 0 ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(seatSummary_r17.text);
    \u0275\u0275advance();
    const bagSummary_r18 = \u0275\u0275storeLet(ctx_r0.getPaxBaggageSummary(pax_r12));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", bagSummary_r18.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(bagSummary_r18.price > 0 ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bagSummary_r18.text);
    \u0275\u0275advance();
    const mealSummary_r19 = \u0275\u0275storeLet(ctx_r0.getPaxMealSummary(pax_r12));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", mealSummary_r19.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(mealSummary_r19.price > 0 ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mealSummary_r19.text);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_0_Template, 4, 0, "div", 97)(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Conditional_1_Template, 34, 15, "div", 98);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const addonsLoading_r20 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(addonsLoading_r20 ? 0 : 1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275domElementStart(1, "div", 82)(2, "div", 83)(3, "div", 84)(4, "span", 85);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div", 86)(7, "div", 87)(8, "h4", 88);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 89);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(12, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_12_Template, 4, 3, "div", 90);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "div", 91)(14, "span", 92);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "span", 93);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "button", 94);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Template_button_click_18_listener() {
      const \u0275$index_292_r13 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.togglePaxAddons("onward", \u0275$index_292_r13));
    });
    \u0275\u0275domElementStart(19, "span");
    \u0275\u0275text(20, "Optional Services");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "span", 95);
    \u0275\u0275text(22, "\u25BE");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275conditionalCreate(23, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Conditional_23_Template, 2, 1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r12 = ctx.$implicit;
    const \u0275$index_292_r13 = ctx.$index;
    const onw_r5 = \u0275\u0275nextContext(2);
    const ctx_r0 = \u0275\u0275nextContext();
    const addonsExpanded_r21 = ctx_r0.isAddonsExpanded("onward", \u0275$index_292_r13);
    \u0275\u0275storeLet(ctx_r0.isAddonsLoading("onward", \u0275$index_292_r13));
    \u0275\u0275advance();
    \u0275\u0275classProp("addons-collapsed", !addonsExpanded_r21);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275$index_292_r13 + 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", pax_r12.Title, " ", pax_r12.FirstName, " ", pax_r12.LastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pax_r12.PaxType === 2 ? "Child" : pax_r12.PaxType === 3 ? "Infant" : "Adult");
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r12.ContactNo || pax_r12.Email ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Ticket #", pax_r12.Ticket?.TicketNumber || onw_r5.pnr);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u2713 ", pax_r12.Ticket?.Status || "OK");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", addonsExpanded_r21);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("collapsed", !addonsExpanded_r21);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(addonsExpanded_r21 ? 23 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 52)(1, "span", 53);
    \u0275\u0275text(2, "\u{1F6EB} Onward Journey");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Conditional_3_Template, 4, 1, "span", 54);
    \u0275\u0275domElementEnd();
    \u0275\u0275repeaterCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_5_Template, 54, 27, "div", 55, _forTrack0);
    \u0275\u0275domElementStart(6, "div", 56)(7, "div", 34)(8, "div", 57)(9, "span", 58);
    \u0275\u0275text(10, "\u{1F465}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "div")(12, "h3");
    \u0275\u0275text(13, "Onward Travellers & Add-ons");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "p", 59);
    \u0275\u0275text(15, "Confirmed ticket numbers, seats, baggage & meal preferences");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(16, "span", 60);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(18, "div", 61);
    \u0275\u0275repeaterCreate(19, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_20_Template, 24, 15, "div", 62, _forTrack1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(onw_r5.pnr ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(onw_r5.flightDetails);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate2("", onw_r5.passengers.length, " ", onw_r5.passengers.length === 1 ? "Traveller" : "Travellers");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(onw_r5.passengers);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 54);
    \u0275\u0275text(1, "PNR: ");
    \u0275\u0275domElementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ret_r22 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ret_r22.pnr);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 55)(1, "div", 34)(2, "div", 63)(3, "span", 64);
    \u0275\u0275text(4, "\u2708\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3", 65);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 66);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 67);
    \u0275\u0275text(11, "\u2713 Confirmed");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 68)(13, "div", 69)(14, "span", 70);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "span", 71);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "strong", 72);
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "div", 73)(23, "span", 74);
    \u0275\u0275text(24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "div", 75)(26, "span", 76);
    \u0275\u0275text(27, "\u2708");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "span", 77);
    \u0275\u0275text(29);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 78)(31, "span", 70);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "span", 71);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "strong", 72);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(39, "div", 79)(40, "div", 80)(41, "span", 81);
    \u0275\u0275text(42, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "span");
    \u0275\u0275text(44, "Cabin Baggage: ");
    \u0275\u0275domElementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(47, "div", 80)(48, "span", 81);
    \u0275\u0275text(49, "\u{1F6C4}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(50, "span");
    \u0275\u0275text(51, "Check-in Baggage: ");
    \u0275\u0275domElementStart(52, "strong");
    \u0275\u0275text(53);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const flight_r23 = ctx.$implicit;
    const $index_r24 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", flight_r23.flight, " (", flight_r23.flight_no, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", flight_r23.CabinClass, " \u2022 ", flight_r23.seat_type, " \u2022 ", ctx_r0.formatDuration(flight_r23.FlightTime), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 15, flight_r23.departure_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 18, flight_r23.departure_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r23.from_city);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(flight_r23.TravelTime));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Return Sector ", $index_r24 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(33, 21, flight_r23.arrival_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 24, flight_r23.arrival_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r23.to_city);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(flight_r23.cabin_bg);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(flight_r23.checked_bg);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r26 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r26.ContactNo);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 96);
    \u0275\u0275text(1, "\u2022");
    \u0275\u0275domElementEnd();
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r26 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pax_r26.Email);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 90);
    \u0275\u0275conditionalCreate(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_1_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(2, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_2_Template, 2, 0, "span", 96);
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r26.ContactNo ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r26.ContactNo && pax_r26.Email ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r26.Email ? 3 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 97);
    \u0275\u0275domElement(1, "div", 99)(2, "div", 99)(3, "div", 99);
    \u0275\u0275domElementEnd();
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const seatSummary_r28 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, seatSummary_r28.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const bagSummary_r29 = \u0275\u0275readContextLet(12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, bagSummary_r29.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currencyFormat");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const mealSummary_r30 = \u0275\u0275readContextLet(23);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, mealSummary_r30.price));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 98);
    \u0275\u0275declareLet(1);
    \u0275\u0275domElementStart(2, "div", 100)(3, "span", 101);
    \u0275\u0275text(4, "\u{1F4BA}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 102)(6, "div", 103)(7, "span", 104);
    \u0275\u0275text(8, "Seat");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_9_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "strong", 106);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(12);
    \u0275\u0275domElementStart(13, "div", 107)(14, "span", 101);
    \u0275\u0275text(15, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "div", 102)(17, "div", 103)(18, "span", 104);
    \u0275\u0275text(19, "Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(20, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_20_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "strong", 106);
    \u0275\u0275text(22);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275declareLet(23);
    \u0275\u0275domElementStart(24, "div", 108)(25, "span", 101);
    \u0275\u0275text(26, "\u{1F37D}\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(27, "div", 102)(28, "div", 103)(29, "span", 104);
    \u0275\u0275text(30, "Meal");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(31, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Conditional_31_Template, 3, 3, "span", 105);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(32, "strong", 106);
    \u0275\u0275text(33);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const pax_r26 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    const seatSummary_r31 = \u0275\u0275storeLet(ctx_r0.getPaxSeatSummary(pax_r26));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", seatSummary_r31.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(seatSummary_r31.price > 0 ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(seatSummary_r31.text);
    \u0275\u0275advance();
    const bagSummary_r32 = \u0275\u0275storeLet(ctx_r0.getPaxBaggageSummary(pax_r26));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", bagSummary_r32.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(bagSummary_r32.price > 0 ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(bagSummary_r32.text);
    \u0275\u0275advance();
    const mealSummary_r33 = \u0275\u0275storeLet(ctx_r0.getPaxMealSummary(pax_r26));
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", mealSummary_r33.assigned);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(mealSummary_r33.price > 0 ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mealSummary_r33.text);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_0_Template, 4, 0, "div", 97)(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Conditional_1_Template, 34, 15, "div", 98);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const addonsLoading_r34 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(addonsLoading_r34 ? 0 : 1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275domElementStart(1, "div", 82)(2, "div", 83)(3, "div", 84)(4, "span", 85);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div", 86)(7, "div", 87)(8, "h4", 88);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 89);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(12, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_12_Template, 4, 3, "div", 90);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "div", 91)(14, "span", 92);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "span", 93);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "button", 94);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Template_button_click_18_listener() {
      const \u0275$index_543_r27 = \u0275\u0275restoreView(_r25).$index;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.togglePaxAddons("return", \u0275$index_543_r27));
    });
    \u0275\u0275domElementStart(19, "span");
    \u0275\u0275text(20, "Optional Services");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "span", 95);
    \u0275\u0275text(22, "\u25BE");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275conditionalCreate(23, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Conditional_23_Template, 2, 1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const pax_r26 = ctx.$implicit;
    const \u0275$index_543_r27 = ctx.$index;
    const ret_r22 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(3);
    const addonsExpanded_r35 = ctx_r0.isAddonsExpanded("return", \u0275$index_543_r27);
    \u0275\u0275storeLet(ctx_r0.isAddonsLoading("return", \u0275$index_543_r27));
    \u0275\u0275advance();
    \u0275\u0275classProp("addons-collapsed", !addonsExpanded_r35);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275$index_543_r27 + 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", pax_r26.Title, " ", pax_r26.FirstName, " ", pax_r26.LastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pax_r26.PaxType === 2 ? "Child" : pax_r26.PaxType === 3 ? "Infant" : "Adult");
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r26.ContactNo || pax_r26.Email ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Ticket #", pax_r26.Ticket?.TicketNumber || ret_r22.pnr);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u2713 ", pax_r26.Ticket?.Status || "OK");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", addonsExpanded_r35);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("collapsed", !addonsExpanded_r35);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(addonsExpanded_r35 ? 23 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 109)(1, "span", 110);
    \u0275\u0275text(2, "\u{1F6EC} Return Journey");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Conditional_3_Template, 4, 1, "span", 54);
    \u0275\u0275domElementEnd();
    \u0275\u0275repeaterCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_5_Template, 54, 27, "div", 55, _forTrack0);
    \u0275\u0275domElementStart(6, "div", 56)(7, "div", 34)(8, "div", 57)(9, "span", 58);
    \u0275\u0275text(10, "\u{1F465}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "div")(12, "h3");
    \u0275\u0275text(13, "Return Travellers & Add-ons");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "p", 59);
    \u0275\u0275text(15, "Confirmed ticket numbers, seats, baggage & meal preferences");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(16, "span", 60);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(18, "div", 61);
    \u0275\u0275repeaterCreate(19, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_20_Template, 24, 15, "div", 62, _forTrack1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ret_r22 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ret_r22.pnr ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ret_r22.flightDetails);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate2("", ret_r22.passengers.length, " ", ret_r22.passengers.length === 1 ? "Traveller" : "Travellers");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ret_r22.passengers);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Template, 21, 3);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r0.returnLeg()) ? 0 : -1, tmp_3_0);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40)(1, "span", 38);
    \u0275\u0275text(2, "Excess Baggage Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().extraBaggage, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40)(1, "span", 38);
    \u0275\u0275text(2, "Seat Selection Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().seatCharges, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40)(1, "span", 38);
    \u0275\u0275text(2, "Meal Add-on");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().mealCharges, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 37)(1, "span", 38);
    \u0275\u0275text(2, "Convenience & Other Charges");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().otherCharges, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40)(1, "span", 38);
    \u0275\u0275text(2, "Discount");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("- ", \u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().discount, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 111)(1, "span");
    \u0275\u0275text(2, "Company");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const gst_r36 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gst_r36.companyName);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 111)(1, "span");
    \u0275\u0275text(2, "GSTIN");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong", 112);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const gst_r36 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gst_r36.gstNumber);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 111)(1, "span");
    \u0275\u0275text(2, "Address");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const gst_r36 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gst_r36.companyAddress);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 44)(1, "h4");
    \u0275\u0275text(2, "\u{1F3E2} GST Tax Details");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_3_Template, 5, 1, "div", 111);
    \u0275\u0275conditionalCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_4_Template, 5, 1, "div", 111);
    \u0275\u0275conditionalCreate(5, RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Conditional_5_Template, 5, 1, "div", 111);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const gst_r36 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275conditional(gst_r36.companyName ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(gst_r36.gstNumber ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(gst_r36.companyAddress ? 5 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_86_For_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const rule_r37 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", rule_r37.origin, " \u2192 ", rule_r37.destination, ":");
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_86_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li");
    \u0275\u0275conditionalCreate(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_86_For_5_Conditional_1_Template, 2, 2, "strong");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const rule_r37 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(rule_r37.origin && rule_r37.destination ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rule_r37.detail, " ");
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 45)(1, "h4");
    \u0275\u0275text(2, "Fare Rules");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "ul", 113);
    \u0275\u0275repeaterCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_86_For_5_Template, 3, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(onw_r5.fareRules);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 7)(1, "div", 8)(2, "div", 9);
    \u0275\u0275text(3, "\u2713");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 10)(5, "div", 11)(6, "span", 12);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 13);
    \u0275\u0275text(9, "Round-Trip E-Ticket");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(10, "h1");
    \u0275\u0275text(11, "Your Round-Trip Booking is Confirmed");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "p", 14);
    \u0275\u0275text(13, " E-tickets for your onward and return flights are ready. Please carry a valid photo ID at check-in. ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(14, "div", 15);
    \u0275\u0275conditionalCreate(15, RoundTripBookingFinalComponent_Conditional_3_Conditional_15_Template, 8, 2, "div", 16);
    \u0275\u0275conditionalCreate(16, RoundTripBookingFinalComponent_Conditional_3_Conditional_16_Template, 1, 1);
    \u0275\u0275conditionalCreate(17, RoundTripBookingFinalComponent_Conditional_3_Conditional_17_Template, 5, 1, "div", 17);
    \u0275\u0275conditionalCreate(18, RoundTripBookingFinalComponent_Conditional_3_Conditional_18_Template, 5, 1, "div", 17);
    \u0275\u0275domElementStart(19, "div", 18)(20, "span", 19);
    \u0275\u0275text(21, "Total Amount Paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "strong", 20);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "currencyFormat");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275domElementStart(25, "div", 21)(26, "div", 22)(27, "button", 23);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.printTicket());
    });
    \u0275\u0275text(28, " \u{1F5A8}\uFE0F Print E-Tickets ");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(29, RoundTripBookingFinalComponent_Conditional_3_Conditional_29_Template, 2, 1, "button", 24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(30, "div", 25)(31, "button", 26);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToSearch());
    });
    \u0275\u0275text(32, " \u{1F50D} Book Another Flight ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(33, "button", 26);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToMyTrips());
    });
    \u0275\u0275text(34, " \u{1F9F3} My Trips ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(35, "div", 27)(36, "button", 28);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeLegTab.set("all"));
    });
    \u0275\u0275domElementStart(37, "span");
    \u0275\u0275text(38, "\u{1F504} All Journeys");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(39, "button", 28);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeLegTab.set("onward"));
    });
    \u0275\u0275domElementStart(40, "span");
    \u0275\u0275text(41, "\u{1F6EB} Onward Flight");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(42, "span", 29);
    \u0275\u0275text(43);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(44, "button", 28);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeLegTab.set("return"));
    });
    \u0275\u0275domElementStart(45, "span");
    \u0275\u0275text(46, "\u{1F6EC} Return Flight");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(47, "span", 29);
    \u0275\u0275text(48);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(49, "div", 30)(50, "div", 31);
    \u0275\u0275conditionalCreate(51, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Template, 21, 3);
    \u0275\u0275conditionalCreate(52, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Template, 1, 1);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(53, "div", 32)(54, "div", 33)(55, "div", 34)(56, "h3");
    \u0275\u0275text(57, "Payment Summary");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(58, "span", 35);
    \u0275\u0275text(59, "\u2713 Paid in Full");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(60, "div", 36)(61, "div", 37)(62, "span", 38);
    \u0275\u0275text(63, "Base Airfare (Onward + Return)");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(64, "span", 39);
    \u0275\u0275text(65);
    \u0275\u0275pipe(66, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(67, "div", 37)(68, "span", 38);
    \u0275\u0275text(69, "Taxes & Airline Surcharges");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(70, "span", 39);
    \u0275\u0275text(71);
    \u0275\u0275pipe(72, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(73, RoundTripBookingFinalComponent_Conditional_3_Conditional_73_Template, 6, 4, "div", 40);
    \u0275\u0275conditionalCreate(74, RoundTripBookingFinalComponent_Conditional_3_Conditional_74_Template, 6, 4, "div", 40);
    \u0275\u0275conditionalCreate(75, RoundTripBookingFinalComponent_Conditional_3_Conditional_75_Template, 6, 4, "div", 40);
    \u0275\u0275conditionalCreate(76, RoundTripBookingFinalComponent_Conditional_3_Conditional_76_Template, 6, 4, "div", 37);
    \u0275\u0275conditionalCreate(77, RoundTripBookingFinalComponent_Conditional_3_Conditional_77_Template, 6, 4, "div", 40);
    \u0275\u0275domElement(78, "div", 41);
    \u0275\u0275domElementStart(79, "div", 42)(80, "span", 38);
    \u0275\u0275text(81, "Grand Total Paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(82, "strong", 43);
    \u0275\u0275text(83);
    \u0275\u0275pipe(84, "currencyFormat");
    \u0275\u0275domElementEnd()()()();
    \u0275\u0275conditionalCreate(85, RoundTripBookingFinalComponent_Conditional_3_Conditional_85_Template, 6, 3, "div", 44);
    \u0275\u0275conditionalCreate(86, RoundTripBookingFinalComponent_Conditional_3_Conditional_86_Template, 6, 0, "div", 45);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    let tmp_24_0;
    const onw_r5 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("\u2713 ", onw_r5.reservationStatus);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(onw_r5.pnr ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r0.returnLeg()) ? 16 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(onw_r5.bookingId ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r0.returnLeg()?.bookingId) ? 18 : -1, tmp_6_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 27, ctx_r0.combinedFare().publishedFare, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(onw_r5.pnr ? 29 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("active", ctx_r0.activeLegTab() === "all");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r0.activeLegTab() === "onward");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(onw_r5.portalUsed);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r0.activeLegTab() === "return");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.returnLeg()?.portalUsed || onw_r5.portalUsed);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.activeLegTab() === "all" || ctx_r0.activeLegTab() === "onward" ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.activeLegTab() === "all" || ctx_r0.activeLegTab() === "return" ? 52 : -1);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(66, 30, ctx_r0.combinedFare().baseFare, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(72, 33, ctx_r0.combinedFare().tax, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.combinedFare().extraBaggage > 0 ? 73 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().seatCharges > 0 ? 74 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().mealCharges > 0 ? 75 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().otherCharges > 0 ? 76 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().discount > 0 ? 77 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(84, 36, ctx_r0.combinedFare().publishedFare, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_24_0 = onw_r5.gst) ? 85 : -1, tmp_24_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(onw_r5.fareRules.length > 0 ? 86 : -1);
  }
}
var RoundTripBookingFinalComponent = class _RoundTripBookingFinalComponent {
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
  onwardTraceId = signal(
    DEFAULT_FALLBACK_TRACE_ID,
    ...ngDevMode ? [{ debugName: "onwardTraceId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnTraceId = signal(
    "",
    ...ngDevMode ? [{ debugName: "returnTraceId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeLegTab = signal(
    "all",
    ...ngDevMode ? [{ debugName: "activeLegTab" }] : (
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
  onwardTicketResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "onwardTicketResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnTicketResponse = signal(
    null,
    ...ngDevMode ? [{ debugName: "returnTicketResponse" }] : (
      /* istanbul ignore next */
      []
    )
  );
  finalBookingState = signal(
    null,
    ...ngDevMode ? [{ debugName: "finalBookingState" }] : (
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
  copiedPnrLeg = signal(
    null,
    ...ngDevMode ? [{ debugName: "copiedPnrLeg" }] : (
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
  normalizeTicketResponse(resp) {
    if (!resp)
      return null;
    const raw = resp?.data || resp;
    const nested = raw?.data || null;
    const pnr = raw?.PNR || raw?.universallocatorCode || nested?.PNR || raw?.locatorCode?.UniversalLocatorCode || "";
    const bookingId = nested?.BookingId || raw?.BookingId || raw?.bookingId || "";
    const confNo = nested?.TBOConfNo || "";
    const reservationStatus = raw?.reservationStatus ? String(raw.reservationStatus) : nested?.Status === 5 ? "Confirmed" : String(nested?.Status || "Confirmed");
    const portalVal = String(raw?.portal_used || raw?.source_type || "").trim();
    const portalUsed = !portalVal || portalVal.toUpperCase() === "TB" || portalVal.toUpperCase() === "TBO" ? "TBO" : portalVal.toUpperCase() === "UAPI" ? "UAPI" : portalVal;
    let flightDetails = [];
    if (Array.isArray(raw?.flight_details) && raw.flight_details.length > 0) {
      flightDetails = raw.flight_details;
    } else if (Array.isArray(nested?.Segments) && nested.Segments.length > 0) {
      flightDetails = nested.Segments.map((s) => {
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
    let passengers = [];
    if (Array.isArray(nested?.Passenger) && nested.Passenger.length > 0) {
      passengers = nested.Passenger;
    } else if (Array.isArray(raw?.flight_details?.[0]?.Passengers) && raw.flight_details[0].Passengers.length > 0) {
      const basePaxList = raw.flight_details[0].Passengers;
      passengers = basePaxList.map((p, idx) => {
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
            TicketNumber: pnr,
            Status: "OK"
          },
          SeatDynamic: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("seat")),
          Baggage: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("bag")),
          MealDynamic: allOptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("meal"))
        };
      });
    }
    const fareObj = nested?.Fare || raw?.fareDetails || {};
    const baseFare = Number(fareObj?.BaseFare ?? raw?.fareDetails?.total_ex_tax_fees ?? 0);
    const tax = Number(fareObj?.Tax ?? raw?.fareDetails?.tax_and_fees ?? 0);
    const extraBaggage = Number(fareObj?.TotalBaggageCharges ?? raw?.extra_baggage_charges ?? 0);
    const mealCharges = Number(fareObj?.TotalMealCharges ?? raw?.meal_charges ?? 0);
    const seatCharges = Number(fareObj?.TotalSeatCharges ?? raw?.seat_charges ?? 0);
    const otherCharges = Number(fareObj?.OtherCharges ?? raw?.fareDetails?.OtherCharges ?? 0);
    const discount = Number(fareObj?.Discount ?? raw?.discount ?? 0);
    const publishedFare = Number(fareObj?.PublishedFare ?? nested?.InvoiceAmount ?? raw?.fareDetails?.total ?? baseFare + tax + extraBaggage + mealCharges + seatCharges + otherCharges - discount);
    const taxBreakup = Array.isArray(fareObj?.TaxBreakup) ? fareObj.TaxBreakup.filter((t) => t?.key && String(t.key).toLowerCase() !== "totaltax") : [];
    const rules = nested?.FareRules;
    const fareRules = Array.isArray(rules) ? rules.filter((r) => r?.FareRuleDetail).map((r) => ({
      origin: r.Origin || "",
      destination: r.Destination || "",
      detail: String(r.FareRuleDetail).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    })) : [];
    let invoice = null;
    if (Array.isArray(nested?.Invoice) && nested.Invoice.length > 0) {
      invoice = nested.Invoice[0];
    } else if (nested?.InvoiceNo) {
      invoice = {
        InvoiceNo: nested.InvoiceNo,
        InvoiceAmount: nested.InvoiceAmount || publishedFare,
        InvoiceCreatedOn: nested.InvoiceCreatedOn,
        QRCode: null
      };
    }
    let gst = null;
    if (passengers.length > 0) {
      const p = passengers[0];
      if (p?.GSTNumber || p?.GSTCompanyName) {
        gst = {
          gstNumber: p.GSTNumber,
          companyName: p.GSTCompanyName,
          companyAddress: p.GSTCompanyAddress,
          contactEmail: p.GSTCompanyEmail,
          contactNumber: p.GSTCompanyContactNumber
        };
      }
    }
    return {
      pnr,
      bookingId: bookingId ? String(bookingId) : "",
      confNo: confNo ? String(confNo) : "",
      reservationStatus,
      portalUsed,
      flightDetails,
      passengers,
      fare: {
        baseFare,
        tax,
        extraBaggage,
        mealCharges,
        seatCharges,
        otherCharges,
        discount,
        publishedFare,
        taxBreakup,
        currency: fareObj?.Currency || "INR"
      },
      fareRules,
      invoice,
      gst
    };
  }
  onwardLeg = computed(
    () => {
      const resp = this.onwardTicketResponse();
      if (!resp)
        return null;
      const onwardSource = resp?.onward || resp?.data?.onward || resp;
      return this.normalizeTicketResponse(onwardSource);
    },
    ...ngDevMode ? [{ debugName: "onwardLeg" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnLeg = computed(
    () => {
      const retResp = this.returnTicketResponse();
      if (retResp) {
        const retSource = retResp?.return || retResp?.data?.return || retResp;
        return this.normalizeTicketResponse(retSource);
      }
      const resp = this.onwardTicketResponse();
      const embeddedReturn = resp?.return || resp?.data?.return || null;
      if (embeddedReturn) {
        return this.normalizeTicketResponse(embeddedReturn);
      }
      return null;
    },
    ...ngDevMode ? [{ debugName: "returnLeg" }] : (
      /* istanbul ignore next */
      []
    )
  );
  combinedFare = computed(
    () => {
      const onw = this.onwardLeg()?.fare;
      const ret = this.returnLeg()?.fare;
      const baseFare = (onw?.baseFare || 0) + (ret?.baseFare || 0);
      const tax = (onw?.tax || 0) + (ret?.tax || 0);
      const extraBaggage = (onw?.extraBaggage || 0) + (ret?.extraBaggage || 0);
      const mealCharges = (onw?.mealCharges || 0) + (ret?.mealCharges || 0);
      const seatCharges = (onw?.seatCharges || 0) + (ret?.seatCharges || 0);
      const otherCharges = (onw?.otherCharges || 0) + (ret?.otherCharges || 0);
      const discount = (onw?.discount || 0) + (ret?.discount || 0);
      const publishedFare = (onw?.publishedFare || 0) + (ret?.publishedFare || 0);
      return {
        baseFare,
        tax,
        extraBaggage,
        mealCharges,
        seatCharges,
        otherCharges,
        discount,
        publishedFare,
        currency: onw?.currency || ret?.currency || "INR"
      };
    },
    ...ngDevMode ? [{ debugName: "combinedFare" }] : (
      /* istanbul ignore next */
      []
    )
  );
  rawJsonString = computed(
    () => {
      const payload = __spreadValues({
        onward: this.onwardTicketResponse()
      }, this.returnTicketResponse() ? { return: this.returnTicketResponse() } : {});
      return JSON.stringify(payload, null, 2);
    },
    ...ngDevMode ? [{ debugName: "rawJsonString" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    const qTraceId = this.route.snapshot.queryParamMap.get("traceId");
    const qReturnTraceId = this.route.snapshot.queryParamMap.get("returnTraceId");
    const paramTraceId = this.route.snapshot.paramMap.get("traceId");
    const navState = history.state || {};
    this.finalBookingState.set(navState);
    const stateTraceId = navState.traceId || navState.finalPriceResponse?.traceId || "";
    const stateReturnTraceId = navState.returnTraceId || navState.bookingPayload?.returnKeys?.TraceId || navState.bookingPayload?.returnKeys?.traceId || "";
    let sessionTraceId = "";
    let sessionReturnTraceId = "";
    if (typeof sessionStorage !== "undefined") {
      sessionTraceId = sessionStorage.getItem("CURRENT_TICKET_TRACE_ID") || "";
      sessionReturnTraceId = sessionStorage.getItem("CURRENT_RETURN_TICKET_TRACE_ID") || "";
    }
    const resolvedOnward = (qTraceId || paramTraceId || stateTraceId || sessionTraceId || DEFAULT_FALLBACK_TRACE_ID).trim();
    const resolvedReturn = (qReturnTraceId || stateReturnTraceId || sessionReturnTraceId || "").trim();
    this.onwardTraceId.set(resolvedOnward);
    this.returnTraceId.set(resolvedReturn);
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem("CURRENT_TICKET_TRACE_ID", resolvedOnward);
      if (resolvedReturn) {
        sessionStorage.setItem("CURRENT_RETURN_TICKET_TRACE_ID", resolvedReturn);
      }
    }
    if (environment.bookApi === false) {
      let dummyTicket = navState.ticketResponse || null;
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
        this.onwardTicketResponse.set(dummyTicket?.onward || dummyTicket);
        this.returnTicketResponse.set(dummyTicket?.return || null);
        this.executionTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        return;
      }
    }
    this.fetchRoundTripTickets(resolvedOnward, resolvedReturn);
  }
  fetchRoundTripTickets(onwardId, returnId) {
    const cleanOnward = (onwardId || DEFAULT_FALLBACK_TRACE_ID).trim();
    const cleanReturn = (returnId || "").trim();
    const fetchSeparateReturn = Boolean(cleanReturn && cleanReturn !== cleanOnward);
    this.isLoading.set(true);
    this.errorMessage.set(null);
    const onward$ = this.flightService.getTicketData({ traceId: cleanOnward }, this.baseUrl()).pipe(catchError((err) => {
      console.error(`\u274C [RoundTripBookingFinal] Error fetching onward ticket (${cleanOnward}):`, err);
      return of(null);
    }));
    const return$ = fetchSeparateReturn ? this.flightService.getTicketData({ traceId: cleanReturn }, this.baseUrl()).pipe(catchError((err) => {
      console.error(`\u274C [RoundTripBookingFinal] Error fetching return ticket (${cleanReturn}):`, err);
      return of(null);
    })) : of(null);
    forkJoin({ onward: onward$, ret: return$ }).subscribe({
      next: ({ onward, ret }) => {
        this.isLoading.set(false);
        this.executionTime.set((/* @__PURE__ */ new Date()).toLocaleTimeString());
        if (onward && onward.status !== false && (onward.data || onward.flight_details || onward.PNR || onward.onward)) {
          this.onwardTicketResponse.set(onward);
        } else if (cleanOnward !== DEFAULT_FALLBACK_TRACE_ID) {
          this.retryFallbackOnward();
        } else {
          this.onwardTicketResponse.set(onward);
        }
        if (ret && ret.status !== false && (ret.data || ret.flight_details || ret.PNR || ret.return)) {
          this.returnTicketResponse.set(ret);
        } else {
          this.returnTicketResponse.set(null);
        }
        if (!onward && !ret && cleanOnward === DEFAULT_FALLBACK_TRACE_ID) {
          this.errorMessage.set("Failed to retrieve round-trip ticket confirmation from airline.");
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err?.error?.message || err?.message || "Failed to retrieve round-trip ticket confirmation.");
      }
    });
  }
  retryFallbackOnward() {
    this.onwardTraceId.set(DEFAULT_FALLBACK_TRACE_ID);
    this.flightService.getTicketData({ traceId: DEFAULT_FALLBACK_TRACE_ID }, this.baseUrl()).subscribe({
      next: (resp) => {
        this.onwardTicketResponse.set(resp);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || err?.message || "Failed to retrieve ticket confirmation from airline.");
      }
    });
  }
  setSampleTraceId() {
    this.fetchRoundTripTickets(DEFAULT_FALLBACK_TRACE_ID, this.returnTraceId());
  }
  copyPnr(leg, pnrValue) {
    if (!pnrValue)
      return;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(pnrValue).then(() => {
        this.copiedPnrLeg.set(leg);
        setTimeout(() => this.copiedPnrLeg.set(null), 2500);
      });
    }
  }
  copyJson() {
    const jsonStr = this.rawJsonString();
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
  isAddonsExpanded(leg, idx) {
    return Boolean(this.expandedAddons()[`${leg}-${idx}`]);
  }
  isAddonsLoading(leg, idx) {
    return Boolean(this.loadingAddons()[`${leg}-${idx}`]);
  }
  togglePaxAddons(leg, idx) {
    const key = `${leg}-${idx}`;
    const currentlyExpanded = Boolean(this.expandedAddons()[key]);
    if (currentlyExpanded) {
      this.expandedAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: false }));
      this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: false }));
      return;
    }
    this.expandedAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: true }));
    this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: true }));
    setTimeout(() => {
      if (this.expandedAddons()[key]) {
        this.loadingAddons.update((prev) => __spreadProps(__spreadValues({}, prev), { [key]: false }));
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
  static \u0275fac = function RoundTripBookingFinalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoundTripBookingFinalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoundTripBookingFinalComponent, selectors: [["app-round-trip-booking-final"]], decls: 4, vars: 3, consts: [[1, "booking-final-container"], [1, "booking-loading-card"], [1, "booking-error-banner"], [1, "loading-spinner"], [1, "error-icon"], [1, "error-content"], ["type", "button", 1, "btn-retry", 3, "click"], [1, "confirmation-hero-banner"], [1, "hero-status-row"], [1, "status-check-circle"], [1, "hero-titles"], [1, "badge-row"], [1, "status-badge", "success"], [1, "portal-badge"], [1, "hero-subtitle"], [1, "quick-ref-strip"], [1, "ref-item", "pnr-item"], [1, "ref-item"], [1, "ref-item", "total-item"], [1, "ref-label"], [1, "ref-val", "price"], [1, "ticket-action-bar"], [1, "left-actions"], ["type", "button", 1, "btn-action", "primary", 3, "click"], ["type", "button", 1, "btn-action", "secondary"], [1, "right-actions"], ["type", "button", 1, "btn-action", "outline", 3, "click"], [1, "sector-tabs-bar"], ["type", "button", 1, "btn-sector-tab", 3, "click"], [1, "sector-badge"], [1, "booking-layout-grid"], [1, "layout-main-column"], [1, "layout-side-column"], [1, "booking-card", "fare-card"], [1, "card-header"], [1, "paid-badge"], [1, "fare-rows-list"], [1, "fare-row"], [1, "fare-label"], [1, "fare-val"], [1, "fare-row", "addon"], [1, "fare-divider"], [1, "fare-row", "grand-total"], [1, "fare-val", "total-price"], [1, "booking-card", "gst-info-card"], [1, "booking-card", "guidelines-card"], [1, "pnr-val-row"], [1, "pnr-code"], ["type", "button", "title", "Copy Onward PNR", 1, "btn-copy-pnr", 3, "click"], ["type", "button", "title", "Copy Return PNR", 1, "btn-copy-pnr", 3, "click"], [1, "ref-val", "mono"], ["type", "button", 1, "btn-action", "secondary", 3, "click"], [1, "journey-section-header"], [1, "journey-pill"], [1, "journey-pnr"], [1, "booking-card", "flight-card"], [1, "booking-card", "passengers-card"], [1, "header-title-row"], [1, "header-icon"], [1, "header-sub"], [1, "pax-count-badge"], [1, "passenger-tickets-list"], [1, "pax-ticket-item", 3, "addons-collapsed"], [1, "airline-brand"], [1, "airline-icon"], [1, "airline-name"], [1, "flight-meta-sub"], [1, "confirmed-tag"], [1, "route-timeline"], [1, "stop-point", "departure"], [1, "stop-time"], [1, "stop-date"], [1, "stop-city"], [1, "flight-duration-track"], [1, "duration-label"], [1, "duration-line"], [1, "plane-icon"], [1, "nonstop-pill"], [1, "stop-point", "arrival"], [1, "baggage-allowance-bar"], [1, "bag-pill"], [1, "bag-icon"], [1, "pax-ticket-item"], [1, "pax-ticket-top"], [1, "pax-identity"], [1, "pax-number"], [1, "pax-identity-text"], [1, "pax-name-row"], [1, "pax-name"], [1, "pax-type-chip"], [1, "pax-contact-line"], [1, "ticket-status-box"], [1, "ticket-no", "mono"], [1, "ticket-status-pill"], ["type", "button", 1, "btn-addons-toggle", 3, "click"], [1, "toggle-chevron"], [1, "dot-sep"], ["aria-label", "Loading optional services", 1, "pax-addons-skeleton"], [1, "pax-addons-grid"], [1, "skeleton-tile"], [1, "addon-tile", "seat"], [1, "addon-icon-box"], [1, "addon-body"], [1, "addon-top-line"], [1, "addon-label"], [1, "addon-price"], [1, "addon-value"], [1, "addon-tile", "bag"], [1, "addon-tile", "meal"], [1, "journey-section-header", "return"], [1, "journey-pill", "return"], [1, "gst-meta-row"], [1, "mono"], [1, "guidelines-list"]], template: function RoundTripBookingFinalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, RoundTripBookingFinalComponent_Conditional_1_Template, 12, 2, "div", 1);
      \u0275\u0275conditionalCreate(2, RoundTripBookingFinalComponent_Conditional_2_Template, 10, 1, "div", 2);
      \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Template, 87, 39);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() && ctx.errorMessage() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_2_0 = !ctx.isLoading() && ctx.onwardLeg()) ? 3 : -1, tmp_2_0);
    }
  }, dependencies: [CommonModule, RouterModule, FormsModule, DatePipe, CurrencyFormatPipe], styles: ['\n.booking-final-container[_ngcontent-%COMP%] {\n  max-width: 1120px;\n  margin: 1rem auto 2.5rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%] {\n  text-align: center;\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 3.5rem 2rem;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 4px solid var(--%NS%color-primary-light);\n  border-top-color: var(--%NS%color-primary, #0084ff);\n  border-radius: 50%;\n  margin: 0 auto 1.25rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%color-primary, #0084ff);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  color: #991b1b;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #b91c1c;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%] {\n  background: #dc2626;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-error-banner[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  font-weight: 900;\n  flex-shrink: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .status-badge.success[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .portal-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.12rem;\n  font-size: 1.1rem;\n  font-weight: 800;\n  letter-spacing: -0.2px;\n  color: #ffffff;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .hero-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--%NS%bg-card);\n  border: none;\n  border-top: 2px dashed var(--%NS%color-primary-border);\n  border-radius: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before, \n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--%NS%bg-main);\n  border: 1px solid var(--%NS%color-primary-border);\n  z-index: 2;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before {\n  left: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  right: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--%NS%color-primary-subtle);\n  border: 1px solid var(--%NS%border-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.pnr-item[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.total-item[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n  font-size: 0.64rem;\n  text-transform: uppercase;\n  color: var(--%NS%text-muted);\n  font-weight: 700;\n  letter-spacing: 0.45px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.trace-val[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  max-width: 170px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n  font-size: 1.02rem;\n  color: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n  letter-spacing: 0.6px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 6px;\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .left-actions[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .right-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  flex-wrap: wrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.24);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.34);\n  transform: translateY(-1px);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.secondary[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%text-title, #0f172a);\n  border: 1px solid #cbd5e1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.secondary[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border-color: #94a3b8;\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.outline[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  color: var(--%NS%color-primary-dark, #0066cc);\n  border: 1px solid rgba(0, 132, 255, 0.35);\n}\n.booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%]   .btn-action.outline[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border-color: var(--%NS%color-primary, #0084ff);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  gap: 1.25rem;\n  align-items: start;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-main-column[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n}\n@media (max-width: 992px) {\n  .booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .booking-layout-grid[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.1rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--%NS%border-light, #f1f5f9);\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-row[_ngcontent-%COMP%]   .header-sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .confirmed-tag[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .invoice-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  color: var(--%NS%text-sub, #475569);\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-name[_ngcontent-%COMP%] {\n  margin: 0 0 0.15rem 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .flight-meta-sub[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 0.75rem 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point.arrival[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-time[_ngcontent-%COMP%] {\n  font-size: 1.38rem;\n  font-weight: 800;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-date[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted, #64748b);\n  font-weight: 600;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-city[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: var(--%NS%text-main, #1e293b);\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  min-width: 140px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 2px;\n  background: #cbd5e1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%]   .plane-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  color: var(--%NS%color-primary, #0084ff);\n  background: var(--%NS%bg-card, #ffffff);\n  padding: 0 4px;\n  font-size: 0.9rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .nonstop-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #059669;\n  font-weight: 700;\n  background: #ecfdf5;\n  padding: 0.1rem 0.5rem;\n  border-radius: 12px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding-top: 1rem;\n  border-top: 1px dashed var(--%NS%border-light, #e2e8f0);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%]   .bag-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  color: var(--%NS%text-sub, #475569);\n}\n.booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .baggage-allowance-bar[_ngcontent-%COMP%]   .bag-pill[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-left: 3.5px solid var(--%NS%color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--%NS%shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-md);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item.addons-collapsed[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--%NS%border-light);\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-number[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-type-chip[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%]   .dot-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-no[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-status-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--%NS%color-success) 12%, transparent);\n  color: var(--%NS%color-success);\n  border: 1px solid color-mix(in srgb, var(--%NS%color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--%NS%bg-subtle);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron.collapsed[_ngcontent-%COMP%] {\n  transform: rotate(-90deg);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%]   .skeleton-tile[_ngcontent-%COMP%] {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--%NS%bg-subtle) 25%,\n      var(--%NS%color-primary-light) 50%,\n      var(--%NS%bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_bfAddonsShimmer 1.1s infinite linear;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: _ngcontent-%COMP%_bfAddonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-price[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%]   .barcode-lines[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 26px;\n  flex-shrink: 0;\n  border-radius: 3px;\n  background:\n    repeating-linear-gradient(\n      90deg,\n      #0f172a 0 2px,\n      transparent 2px 4px,\n      #0f172a 4px 7px,\n      transparent 7px 9px,\n      #0f172a 9px 10px,\n      transparent 10px 13px);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-graphic[_ngcontent-%COMP%]   .barcode-code-mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  background: var(--%NS%bg-subtle, #f1f5f9);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 260px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .boarding-barcode-strip[_ngcontent-%COMP%]   .barcode-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.9rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-val[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .meta-field[_ngcontent-%COMP%]   .field-val.price[_ngcontent-%COMP%] {\n  color: #059669;\n  font-size: 1.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.75rem 1rem;\n  margin-top: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%]   .gst-title[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--%NS%text-sub, #475569);\n  margin-bottom: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-meta-column[_ngcontent-%COMP%]   .gst-company-box[_ngcontent-%COMP%]   .gst-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.82rem;\n  color: var(--%NS%text-main, #334155);\n  margin-bottom: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   .qr-img[_ngcontent-%COMP%] {\n  width: 140px;\n  height: 140px;\n  object-fit: contain;\n}\n.booking-final-container[_ngcontent-%COMP%]   .invoice-card[_ngcontent-%COMP%]   .invoice-details-grid[_ngcontent-%COMP%]   .invoice-qrcode-column[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   .qr-caption[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n  margin-top: 0.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .paid-badge[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0.2rem 0.6rem;\n  border-radius: 20px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.88rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #64748b);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%]   .fare-val[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.addon[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary, #0084ff);\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%]   .fare-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title, #0f172a);\n  font-weight: 800;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-row.grand-total[_ngcontent-%COMP%]   .total-price[_ngcontent-%COMP%] {\n  color: #059669;\n  font-size: 1.35rem;\n  font-weight: 900;\n}\n.booking-final-container[_ngcontent-%COMP%]   .fare-card[_ngcontent-%COMP%]   .fare-rows-list[_ngcontent-%COMP%]   .fare-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 0.5rem 0;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 1.25rem;\n  font-size: 0.82rem;\n  color: var(--%NS%text-muted, #64748b);\n  line-height: 1.6;\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 0.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .guidelines-card[_ngcontent-%COMP%]   .guidelines-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-main, #334155);\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  border: 1px dashed var(--%NS%border-light, #cbd5e1);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-header[_ngcontent-%COMP%]   .method-tag[_ngcontent-%COMP%] {\n  background: #16a34a;\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .tester-sub[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.4rem;\n  margin-bottom: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .trace-field[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.4rem 0.65rem;\n  border: 1px solid var(--%NS%border-light, #cbd5e1);\n  border-radius: 6px;\n  background: var(--%NS%bg-card, #ffffff);\n  font-family: monospace;\n  font-size: 0.78rem;\n  color: var(--%NS%text-title, #0f172a);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .trace-field[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.4rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .trace-input-wrap[_ngcontent-%COMP%]   .btn-fetch-trace[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-sample-preset[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%color-primary);\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-sample-preset[_ngcontent-%COMP%]:hover, \n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .sample-preset-row[_ngcontent-%COMP%]   .btn-toggle-json[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .tester-card[_ngcontent-%COMP%]   .exec-time[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.booking-final-container[_ngcontent-%COMP%] {\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%] {\n  background: #0f172a;\n  border: none;\n  color: #f8fafc;\n  padding: 0;\n  overflow: hidden;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #1e293b;\n  padding: 0.65rem 1.25rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-title[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.8rem;\n  color: #86efac;\n  font-weight: 700;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-copy-json[_ngcontent-%COMP%], \n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-close-json[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n  padding: 0.2rem 0.5rem;\n  font-size: 0.75rem;\n  cursor: pointer;\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-copy-json[_ngcontent-%COMP%]:hover, \n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .raw-json-header[_ngcontent-%COMP%]   .json-actions[_ngcontent-%COMP%]   .btn-close-json[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.booking-final-container[_ngcontent-%COMP%]   .raw-json-card[_ngcontent-%COMP%]   .json-content[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family: "Fira Code", monospace;\n  font-size: 0.8rem;\n  line-height: 1.5;\n}\n@media (max-width: 640px) {\n  .booking-final-container[_ngcontent-%COMP%] {\n    padding: 0 0.85rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n    padding: 1.25rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.85rem;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 0.85rem;\n    text-align: left;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .stop-point.arrival[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .flight-card[_ngcontent-%COMP%]   .route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%] {\n    min-width: 0;\n    width: 100%;\n  }\n  .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media print {\n  body[_ngcontent-%COMP%] {\n    background: #ffffff !important;\n  }\n  .ticket-action-bar[_ngcontent-%COMP%], \n   .tester-card[_ngcontent-%COMP%], \n   .raw-json-card[_ngcontent-%COMP%], \n   .btn-copy-pnr[_ngcontent-%COMP%], \n   .booking-error-banner[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .booking-final-container[_ngcontent-%COMP%] {\n    max-width: 100% !important;\n    margin: 0 !important;\n    padding: 0 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%] {\n    background: #f8fafc !important;\n    color: #0f172a !important;\n    border: 2px solid #0f172a !important;\n    box-shadow: none !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n    border: 1px solid #16a34a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], \n   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n    background: #ffffff !important;\n    border: 1px solid #cbd5e1 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n    color: #475569 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n    color: #059669 !important;\n  }\n  .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n    color: #0f172a !important;\n  }\n  .booking-layout-grid[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n  .booking-card[_ngcontent-%COMP%] {\n    box-shadow: none !important;\n    border: 1px solid #cbd5e1 !important;\n    page-break-inside: avoid;\n  }\n}\n@media (max-width: 768px) {\n  .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%], \n   .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes _ngcontent-%COMP%_bfAddonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_bfAddonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%] {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n  gap: 0.85rem;\n  align-items: center;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  font-size: 1rem;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  margin-bottom: 0.2rem;\n  gap: 0.4rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .status-badge.success[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  padding: 0.12rem 0.55rem;\n  font-size: 0.68rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .portal-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.12rem 0.55rem;\n  font-size: 0.68rem;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #ffffff;\n  margin: 0 0 0.12rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-titles[_ngcontent-%COMP%]   .hero-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n  margin: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--%NS%bg-card);\n  border: none;\n  border-top: 2px dashed var(--%NS%color-primary-border);\n  border-radius: 0;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before, \n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--%NS%bg-main);\n  border: 1px solid var(--%NS%color-primary-border);\n  z-index: 2;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::before {\n  left: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]::after {\n  right: -9px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%] {\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--%NS%color-primary-subtle);\n  border: 1px solid var(--%NS%border-light);\n  gap: 0.15rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.pnr-item[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item.total-item[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n  font-size: 0.64rem;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%] {\n  justify-content: space-between;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n  font-size: 0.96rem;\n  letter-spacing: 0.6px;\n  color: var(--%NS%color-primary-dark);\n  font-weight: 800;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%] {\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n  border: 1px solid var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n  font-size: 0.86rem;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n  font-size: 1.02rem;\n  color: var(--%NS%color-primary-dark);\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-bottom: 1.25rem;\n  background: var(--%NS%bg-card);\n  padding: 0.35rem;\n  border-radius: 12px;\n  border: 1px solid var(--%NS%border-light);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  padding: 0.6rem 0.9rem;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--%NS%text-muted);\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--%NS%color-primary-subtle);\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  color: var(--%NS%color-primary-dark);\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--%NS%color-primary) 14%, transparent);\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.14rem 0.5rem;\n  border-radius: 999px;\n  background: var(--%NS%bg-tabs);\n  border: 1px solid var(--%NS%border-light);\n  color: var(--%NS%text-sub);\n  letter-spacing: 0.3px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.55rem 0.9rem;\n  margin: 0.25rem 0 0.85rem;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-left: 4px solid var(--%NS%color-primary);\n  border-radius: 10px;\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header.return[_ngcontent-%COMP%] {\n  margin-top: 1.6rem;\n  border-left-color: var(--%NS%color-return);\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header.return[_ngcontent-%COMP%]:first-child {\n  margin-top: 0.25rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header[_ngcontent-%COMP%]   .journey-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.84rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n  letter-spacing: 0.2px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header[_ngcontent-%COMP%]   .journey-pill.return[_ngcontent-%COMP%] {\n  color: var(--%NS%color-return);\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header[_ngcontent-%COMP%]   .journey-pnr[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.8rem;\n  color: var(--%NS%text-muted);\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  padding: 0.22rem 0.65rem;\n  border-radius: 999px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .journey-section-header[_ngcontent-%COMP%]   .journey-pnr[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n  font-size: 0.85rem;\n}\n@media (min-width: 960px) {\n  .booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%] {\n    position: sticky;\n    top: 76px;\n  }\n}\n.booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%]   .gst-info-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem;\n  font-size: 0.95rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%]   .gst-info-card[_ngcontent-%COMP%]   .gst-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.35rem 0;\n  font-size: 0.82rem;\n  border-bottom: 1px dashed var(--%NS%border-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%]   .gst-info-card[_ngcontent-%COMP%]   .gst-meta-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%]   .gst-info-card[_ngcontent-%COMP%]   .gst-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .layout-side-column[_ngcontent-%COMP%]   .gst-info-card[_ngcontent-%COMP%]   .gst-meta-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n  text-align: right;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%] {\n  gap: 0.85rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-left: 3.5px solid var(--%NS%color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--%NS%shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: var(--%NS%shadow-md);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item.addons-collapsed[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--%NS%border-light);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-number[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 800;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-name-row[_ngcontent-%COMP%]   .pax-type-chip[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-contact-line[_ngcontent-%COMP%]   .dot-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-no[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .ticket-status-pill[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--%NS%color-success) 12%, transparent);\n  color: var(--%NS%color-success);\n  border: 1px solid color-mix(in srgb, var(--%NS%color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--%NS%bg-subtle);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-ticket-top[_ngcontent-%COMP%]   .ticket-status-box[_ngcontent-%COMP%]   .btn-addons-toggle[_ngcontent-%COMP%]   .toggle-chevron.collapsed[_ngcontent-%COMP%] {\n  transform: rotate(-90deg);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%]   .skeleton-tile[_ngcontent-%COMP%] {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--%NS%bg-subtle) 25%,\n      var(--%NS%color-primary-light) 50%,\n      var(--%NS%bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_addonsShimmer 1.1s infinite linear;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: _ngcontent-%COMP%_addonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--%NS%text-muted);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-top-line[_ngcontent-%COMP%]   .addon-price[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-icon-box[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary-border);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%]   .addon-tile.assigned[_ngcontent-%COMP%]   .addon-value[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n}\n@media (max-width: 768px) {\n  .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-skeleton[_ngcontent-%COMP%], \n   .booking-final-container[_ngcontent-%COMP%]   .passengers-card[_ngcontent-%COMP%]   .passenger-tickets-list[_ngcontent-%COMP%]   .pax-ticket-item[_ngcontent-%COMP%]   .pax-addons-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes _ngcontent-%COMP%_addonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_addonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media print {\n  .booking-final-container[_ngcontent-%COMP%]   .ticket-action-bar[_ngcontent-%COMP%], \n   .booking-final-container[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=round-trip-booking-final.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoundTripBookingFinalComponent, [{
    type: Component,
    args: [{ selector: "app-round-trip-booking-final", standalone: true, imports: [CommonModule, RouterModule, FormsModule, CurrencyFormatPipe, DatePipe], template: `<div class="booking-final-container">
  <!-- Loading State -->
  @if (isLoading()) {
    <div class="booking-loading-card">
      <div class="loading-spinner"></div>
      <h3>Fetching Live Round-Trip E-Tickets...</h3>
      <p>
        Calling <code>/getTicketData</code> with Trace ID: <code>{{ onwardTraceId() }}</code>
        @if (returnTraceId() && returnTraceId() !== onwardTraceId()) {
          &amp; Return: <code>{{ returnTraceId() }}</code>
        }
      </p>
    </div>
  }

  <!-- Error State -->
  @if (!isLoading() && errorMessage()) {
    <div class="booking-error-banner">
      <span class="error-icon">\u26A0\uFE0F</span>
      <div class="error-content">
        <h4>Unable to Fetch Round-Trip Ticket Confirmation</h4>
        <p>{{ errorMessage() }}</p>
      </div>
      <button type="button" class="btn-retry" (click)="setSampleTraceId()">
        Retry with Sample Trace ID
      </button>
    </div>
  }

  <!-- Success Main Content -->
  @if (!isLoading() && onwardLeg(); as onw) {
    <!-- 1. Confirmation Header Banner -->
    <div class="confirmation-hero-banner">
      <div class="hero-status-row">
        <div class="status-check-circle">\u2713</div>
        <div class="hero-titles">
          <div class="badge-row">
            <span class="status-badge success">\u2713 {{ onw.reservationStatus }}</span>
            <span class="portal-badge">Round-Trip E-Ticket</span>
          </div>
          <h1>Your Round-Trip Booking is Confirmed</h1>
          <p class="hero-subtitle">
            E-tickets for your onward and return flights are ready. Please carry a valid photo ID at check-in.
          </p>
        </div>
      </div>

      <!-- Quick Reference Highlights Bar -->
      <div class="quick-ref-strip">
        @if (onw.pnr) {
          <div class="ref-item pnr-item">
            <span class="ref-label">Onward PNR</span>
            <div class="pnr-val-row">
              <strong class="pnr-code">{{ onw.pnr }}</strong>
              <button type="button" class="btn-copy-pnr" (click)="copyPnr('onward', onw.pnr)" title="Copy Onward PNR">
                {{ copiedPnrLeg() === 'onward' ? '\u2713 Copied' : '\u{1F4CB} Copy' }}
              </button>
            </div>
          </div>
        }

        @if (returnLeg(); as ret) {
          @if (ret.pnr) {
            <div class="ref-item pnr-item">
              <span class="ref-label">Return PNR</span>
              <div class="pnr-val-row">
                <strong class="pnr-code">{{ ret.pnr }}</strong>
                <button type="button" class="btn-copy-pnr" (click)="copyPnr('return', ret.pnr)" title="Copy Return PNR">
                  {{ copiedPnrLeg() === 'return' ? '\u2713 Copied' : '\u{1F4CB} Copy' }}
                </button>
              </div>
            </div>
          }
        }

        @if (onw.bookingId) {
          <div class="ref-item">
            <span class="ref-label">Onward Booking ID</span>
            <span class="ref-val mono">#{{ onw.bookingId }}</span>
          </div>
        }

        @if (returnLeg()?.bookingId; as retBid) {
          <div class="ref-item">
            <span class="ref-label">Return Booking ID</span>
            <span class="ref-val mono">#{{ retBid }}</span>
          </div>
        }

        <div class="ref-item total-item">
          <span class="ref-label">Total Amount Paid</span>
          <strong class="ref-val price">{{ combinedFare().publishedFare | currencyFormat: combinedFare().currency }}</strong>
        </div>
      </div>
    </div>

    <!-- 2. Action Controls Toolbar -->
    <div class="ticket-action-bar">
      <div class="left-actions">
        <button type="button" class="btn-action primary" (click)="printTicket()">
          \u{1F5A8}\uFE0F Print E-Tickets
        </button>
        @if (onw.pnr) {
          <button type="button" class="btn-action secondary" (click)="copyPnr('onward', onw.pnr)">
            \u{1F4CB} {{ copiedPnrLeg() === 'onward' ? 'Onward PNR Copied!' : 'Copy Onward PNR' }}
          </button>
        }
      </div>
      <div class="right-actions">
        <button type="button" class="btn-action outline" (click)="goToSearch()">
          \u{1F50D} Book Another Flight
        </button>
        <button type="button" class="btn-action outline" (click)="goToMyTrips()">
          \u{1F9F3} My Trips
        </button>
      </div>
    </div>

    <!-- Leg Switcher Tabs -->
    <div class="sector-tabs-bar">
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'all'"
        (click)="activeLegTab.set('all')"
      >
        <span>\u{1F504} All Journeys</span>
      </button>
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'onward'"
        (click)="activeLegTab.set('onward')"
      >
        <span>\u{1F6EB} Onward Flight</span>
        <span class="sector-badge">{{ onw.portalUsed }}</span>
      </button>
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'return'"
        (click)="activeLegTab.set('return')"
      >
        <span>\u{1F6EC} Return Flight</span>
        <span class="sector-badge">{{ returnLeg()?.portalUsed || onw.portalUsed }}</span>
      </button>
    </div>

    <!-- 3. Two-Column Booking Details Layout (exact BookingFinal UI) -->
    <div class="booking-layout-grid">
      <div class="layout-main-column">
        <!-- ONWARD JOURNEY -->
        @if (activeLegTab() === 'all' || activeLegTab() === 'onward') {
          <div class="journey-section-header">
            <span class="journey-pill">\u{1F6EB} Onward Journey</span>
            @if (onw.pnr) {
              <span class="journey-pnr">PNR: <strong>{{ onw.pnr }}</strong></span>
            }
          </div>

          @for (flight of onw.flightDetails; track flight.flight_no + $index) {
            <div class="booking-card flight-card">
              <div class="card-header">
                <div class="airline-brand">
                  <span class="airline-icon">\u2708\uFE0F</span>
                  <div>
                    <h3 class="airline-name">{{ flight.flight }} ({{ flight.flight_no }})</h3>
                    <span class="flight-meta-sub">
                      {{ flight.CabinClass }} &bull; {{ flight.seat_type }} &bull; {{ formatDuration(flight.FlightTime) }}
                    </span>
                  </div>
                </div>
                <span class="confirmed-tag">\u2713 Confirmed</span>
              </div>

              <div class="route-timeline">
                <div class="stop-point departure">
                  <span class="stop-time">{{ flight.departure_datetime | date:'HH:mm' }}</span>
                  <span class="stop-date">{{ flight.departure_datetime | date:'EEE, dd MMM yyyy' }}</span>
                  <strong class="stop-city">{{ flight.from_city }}</strong>
                </div>

                <div class="flight-duration-track">
                  <span class="duration-label">{{ formatDuration(flight.TravelTime) }}</span>
                  <div class="duration-line">
                    <span class="plane-icon">\u2708</span>
                  </div>
                  <span class="nonstop-pill">Onward Sector {{ $index + 1 }}</span>
                </div>

                <div class="stop-point arrival">
                  <span class="stop-time">{{ flight.arrival_datetime | date:'HH:mm' }}</span>
                  <span class="stop-date">{{ flight.arrival_datetime | date:'EEE, dd MMM yyyy' }}</span>
                  <strong class="stop-city">{{ flight.to_city }}</strong>
                </div>
              </div>

              <div class="baggage-allowance-bar">
                <div class="bag-pill">
                  <span class="bag-icon">\u{1F9F3}</span>
                  <span>Cabin Baggage: <strong>{{ flight.cabin_bg }}</strong></span>
                </div>
                <div class="bag-pill">
                  <span class="bag-icon">\u{1F6C4}</span>
                  <span>Check-in Baggage: <strong>{{ flight.checked_bg }}</strong></span>
                </div>
              </div>
            </div>
          }

          <!-- Confirmed Onward Travellers Card -->
          <div class="booking-card passengers-card">
            <div class="card-header">
              <div class="header-title-row">
                <span class="header-icon">\u{1F465}</span>
                <div>
                  <h3>Onward Travellers &amp; Add-ons</h3>
                  <p class="header-sub">Confirmed ticket numbers, seats, baggage &amp; meal preferences</p>
                </div>
              </div>
              <span class="pax-count-badge">{{ onw.passengers.length }} {{ onw.passengers.length === 1 ? 'Traveller' : 'Travellers' }}</span>
            </div>

            <div class="passenger-tickets-list">
              @for (pax of onw.passengers; track pax.PaxId || $index; let idx = $index) {
                @let addonsExpanded = isAddonsExpanded('onward', idx);
                @let addonsLoading = isAddonsLoading('onward', idx);
                <div class="pax-ticket-item" [class.addons-collapsed]="!addonsExpanded">
                  <div class="pax-ticket-top">
                    <div class="pax-identity">
                      <span class="pax-number">{{ idx + 1 }}</span>
                      <div class="pax-identity-text">
                        <div class="pax-name-row">
                          <h4 class="pax-name">{{ pax.Title }} {{ pax.FirstName }} {{ pax.LastName }}</h4>
                          <span class="pax-type-chip">{{ pax.PaxType === 2 ? 'Child' : (pax.PaxType === 3 ? 'Infant' : 'Adult') }}</span>
                        </div>
                        @if (pax.ContactNo || pax.Email) {
                          <div class="pax-contact-line">
                            @if (pax.ContactNo) {
                              <span>{{ pax.ContactNo }}</span>
                            }
                            @if (pax.ContactNo && pax.Email) {
                              <span class="dot-sep">&bull;</span>
                            }
                            @if (pax.Email) {
                              <span>{{ pax.Email }}</span>
                            }
                          </div>
                        }
                      </div>
                    </div>

                    <div class="ticket-status-box">
                      <span class="ticket-no mono">Ticket #{{ pax.Ticket?.TicketNumber || onw.pnr }}</span>
                      <span class="ticket-status-pill">\u2713 {{ pax.Ticket?.Status || 'OK' }}</span>
                      <button
                        type="button"
                        class="btn-addons-toggle"
                        (click)="togglePaxAddons('onward', idx)"
                        [attr.aria-expanded]="addonsExpanded"
                      >
                        <span>Optional Services</span>
                        <span class="toggle-chevron" [class.collapsed]="!addonsExpanded">\u25BE</span>
                      </button>
                    </div>
                  </div>

                  @if (addonsExpanded) {
                    @if (addonsLoading) {
                      <div class="pax-addons-skeleton" aria-label="Loading optional services">
                        <div class="skeleton-tile"></div>
                        <div class="skeleton-tile"></div>
                        <div class="skeleton-tile"></div>
                      </div>
                    } @else {
                      <div class="pax-addons-grid">
                    @let seatSummary = getPaxSeatSummary(pax);
                    <div class="addon-tile seat" [class.assigned]="seatSummary.assigned">
                      <span class="addon-icon-box">\u{1F4BA}</span>
                      <div class="addon-body">
                        <div class="addon-top-line">
                          <span class="addon-label">Seat</span>
                          @if (seatSummary.price > 0) {
                            <span class="addon-price">{{ seatSummary.price | currencyFormat }}</span>
                          }
                        </div>
                        <strong class="addon-value">{{ seatSummary.text }}</strong>
                      </div>
                    </div>

                    @let bagSummary = getPaxBaggageSummary(pax);
                    <div class="addon-tile bag" [class.assigned]="bagSummary.assigned">
                      <span class="addon-icon-box">\u{1F9F3}</span>
                      <div class="addon-body">
                        <div class="addon-top-line">
                          <span class="addon-label">Baggage</span>
                          @if (bagSummary.price > 0) {
                            <span class="addon-price">{{ bagSummary.price | currencyFormat }}</span>
                          }
                        </div>
                        <strong class="addon-value">{{ bagSummary.text }}</strong>
                      </div>
                    </div>

                    @let mealSummary = getPaxMealSummary(pax);
                    <div class="addon-tile meal" [class.assigned]="mealSummary.assigned">
                      <span class="addon-icon-box">\u{1F37D}\uFE0F</span>
                      <div class="addon-body">
                        <div class="addon-top-line">
                          <span class="addon-label">Meal</span>
                          @if (mealSummary.price > 0) {
                            <span class="addon-price">{{ mealSummary.price | currencyFormat }}</span>
                          }
                        </div>
                        <strong class="addon-value">{{ mealSummary.text }}</strong>
                      </div>
                    </div>
                      </div>
                    }
                  }
                </div>
              }
            </div>
          </div>
        }

        <!-- RETURN JOURNEY -->
        @if (activeLegTab() === 'all' || activeLegTab() === 'return') {
          @if (returnLeg(); as ret) {
            <div class="journey-section-header return">
              <span class="journey-pill return">\u{1F6EC} Return Journey</span>
              @if (ret.pnr) {
                <span class="journey-pnr">PNR: <strong>{{ ret.pnr }}</strong></span>
              }
            </div>

            @for (flight of ret.flightDetails; track flight.flight_no + $index) {
              <div class="booking-card flight-card">
                <div class="card-header">
                  <div class="airline-brand">
                    <span class="airline-icon">\u2708\uFE0F</span>
                    <div>
                      <h3 class="airline-name">{{ flight.flight }} ({{ flight.flight_no }})</h3>
                      <span class="flight-meta-sub">
                        {{ flight.CabinClass }} &bull; {{ flight.seat_type }} &bull; {{ formatDuration(flight.FlightTime) }}
                      </span>
                    </div>
                  </div>
                  <span class="confirmed-tag">\u2713 Confirmed</span>
                </div>

                <div class="route-timeline">
                  <div class="stop-point departure">
                    <span class="stop-time">{{ flight.departure_datetime | date:'HH:mm' }}</span>
                    <span class="stop-date">{{ flight.departure_datetime | date:'EEE, dd MMM yyyy' }}</span>
                    <strong class="stop-city">{{ flight.from_city }}</strong>
                  </div>

                  <div class="flight-duration-track">
                    <span class="duration-label">{{ formatDuration(flight.TravelTime) }}</span>
                    <div class="duration-line">
                      <span class="plane-icon">\u2708</span>
                    </div>
                    <span class="nonstop-pill">Return Sector {{ $index + 1 }}</span>
                  </div>

                  <div class="stop-point arrival">
                    <span class="stop-time">{{ flight.arrival_datetime | date:'HH:mm' }}</span>
                    <span class="stop-date">{{ flight.arrival_datetime | date:'EEE, dd MMM yyyy' }}</span>
                    <strong class="stop-city">{{ flight.to_city }}</strong>
                  </div>
                </div>

                <div class="baggage-allowance-bar">
                  <div class="bag-pill">
                    <span class="bag-icon">\u{1F9F3}</span>
                    <span>Cabin Baggage: <strong>{{ flight.cabin_bg }}</strong></span>
                  </div>
                  <div class="bag-pill">
                    <span class="bag-icon">\u{1F6C4}</span>
                    <span>Check-in Baggage: <strong>{{ flight.checked_bg }}</strong></span>
                  </div>
                </div>
              </div>
            }

            <!-- Confirmed Return Travellers Card -->
            <div class="booking-card passengers-card">
              <div class="card-header">
                <div class="header-title-row">
                  <span class="header-icon">\u{1F465}</span>
                  <div>
                    <h3>Return Travellers &amp; Add-ons</h3>
                    <p class="header-sub">Confirmed ticket numbers, seats, baggage &amp; meal preferences</p>
                  </div>
                </div>
                <span class="pax-count-badge">{{ ret.passengers.length }} {{ ret.passengers.length === 1 ? 'Traveller' : 'Travellers' }}</span>
              </div>

              <div class="passenger-tickets-list">
                @for (pax of ret.passengers; track pax.PaxId || $index; let idx = $index) {
                  @let addonsExpanded = isAddonsExpanded('return', idx);
                  @let addonsLoading = isAddonsLoading('return', idx);
                  <div class="pax-ticket-item" [class.addons-collapsed]="!addonsExpanded">
                    <div class="pax-ticket-top">
                      <div class="pax-identity">
                        <span class="pax-number">{{ idx + 1 }}</span>
                        <div class="pax-identity-text">
                          <div class="pax-name-row">
                            <h4 class="pax-name">{{ pax.Title }} {{ pax.FirstName }} {{ pax.LastName }}</h4>
                            <span class="pax-type-chip">{{ pax.PaxType === 2 ? 'Child' : (pax.PaxType === 3 ? 'Infant' : 'Adult') }}</span>
                          </div>
                          @if (pax.ContactNo || pax.Email) {
                            <div class="pax-contact-line">
                              @if (pax.ContactNo) {
                                <span>{{ pax.ContactNo }}</span>
                              }
                              @if (pax.ContactNo && pax.Email) {
                                <span class="dot-sep">&bull;</span>
                              }
                              @if (pax.Email) {
                                <span>{{ pax.Email }}</span>
                              }
                            </div>
                          }
                        </div>
                      </div>

                      <div class="ticket-status-box">
                        <span class="ticket-no mono">Ticket #{{ pax.Ticket?.TicketNumber || ret.pnr }}</span>
                        <span class="ticket-status-pill">\u2713 {{ pax.Ticket?.Status || 'OK' }}</span>
                        <button
                          type="button"
                          class="btn-addons-toggle"
                          (click)="togglePaxAddons('return', idx)"
                          [attr.aria-expanded]="addonsExpanded"
                        >
                          <span>Optional Services</span>
                          <span class="toggle-chevron" [class.collapsed]="!addonsExpanded">\u25BE</span>
                        </button>
                      </div>
                    </div>

                    @if (addonsExpanded) {
                      @if (addonsLoading) {
                        <div class="pax-addons-skeleton" aria-label="Loading optional services">
                          <div class="skeleton-tile"></div>
                          <div class="skeleton-tile"></div>
                          <div class="skeleton-tile"></div>
                        </div>
                      } @else {
                        <div class="pax-addons-grid">
                      @let seatSummary = getPaxSeatSummary(pax);
                      <div class="addon-tile seat" [class.assigned]="seatSummary.assigned">
                        <span class="addon-icon-box">\u{1F4BA}</span>
                        <div class="addon-body">
                          <div class="addon-top-line">
                            <span class="addon-label">Seat</span>
                            @if (seatSummary.price > 0) {
                              <span class="addon-price">{{ seatSummary.price | currencyFormat }}</span>
                            }
                          </div>
                          <strong class="addon-value">{{ seatSummary.text }}</strong>
                        </div>
                      </div>

                      @let bagSummary = getPaxBaggageSummary(pax);
                      <div class="addon-tile bag" [class.assigned]="bagSummary.assigned">
                        <span class="addon-icon-box">\u{1F9F3}</span>
                        <div class="addon-body">
                          <div class="addon-top-line">
                            <span class="addon-label">Baggage</span>
                            @if (bagSummary.price > 0) {
                              <span class="addon-price">{{ bagSummary.price | currencyFormat }}</span>
                            }
                          </div>
                          <strong class="addon-value">{{ bagSummary.text }}</strong>
                        </div>
                      </div>

                      @let mealSummary = getPaxMealSummary(pax);
                      <div class="addon-tile meal" [class.assigned]="mealSummary.assigned">
                        <span class="addon-icon-box">\u{1F37D}\uFE0F</span>
                        <div class="addon-body">
                          <div class="addon-top-line">
                            <span class="addon-label">Meal</span>
                            @if (mealSummary.price > 0) {
                              <span class="addon-price">{{ mealSummary.price | currencyFormat }}</span>
                            }
                          </div>
                          <strong class="addon-value">{{ mealSummary.text }}</strong>
                        </div>
                      </div>
                        </div>
                      }
                    }
                  </div>
                }
              </div>
            </div>
          }
        }
      </div>

      <!-- Right Column: Fare Breakdown & Rules (exact BookingFinal UI) -->
      <div class="layout-side-column">
        <div class="booking-card fare-card">
          <div class="card-header">
            <h3>Payment Summary</h3>
            <span class="paid-badge">\u2713 Paid in Full</span>
          </div>

          <div class="fare-rows-list">
            <div class="fare-row">
              <span class="fare-label">Base Airfare (Onward + Return)</span>
              <span class="fare-val">{{ combinedFare().baseFare | currencyFormat: combinedFare().currency }}</span>
            </div>
            <div class="fare-row">
              <span class="fare-label">Taxes &amp; Airline Surcharges</span>
              <span class="fare-val">{{ combinedFare().tax | currencyFormat: combinedFare().currency }}</span>
            </div>

            @if (combinedFare().extraBaggage > 0) {
              <div class="fare-row addon">
                <span class="fare-label">Excess Baggage Add-on</span>
                <span class="fare-val">{{ combinedFare().extraBaggage | currencyFormat: combinedFare().currency }}</span>
              </div>
            }

            @if (combinedFare().seatCharges > 0) {
              <div class="fare-row addon">
                <span class="fare-label">Seat Selection Add-on</span>
                <span class="fare-val">{{ combinedFare().seatCharges | currencyFormat: combinedFare().currency }}</span>
              </div>
            }

            @if (combinedFare().mealCharges > 0) {
              <div class="fare-row addon">
                <span class="fare-label">Meal Add-on</span>
                <span class="fare-val">{{ combinedFare().mealCharges | currencyFormat: combinedFare().currency }}</span>
              </div>
            }

            @if (combinedFare().otherCharges > 0) {
              <div class="fare-row">
                <span class="fare-label">Convenience &amp; Other Charges</span>
                <span class="fare-val">{{ combinedFare().otherCharges | currencyFormat: combinedFare().currency }}</span>
              </div>
            }

            @if (combinedFare().discount > 0) {
              <div class="fare-row addon">
                <span class="fare-label">Discount</span>
                <span class="fare-val">- {{ combinedFare().discount | currencyFormat: combinedFare().currency }}</span>
              </div>
            }

            <div class="fare-divider"></div>

            <div class="fare-row grand-total">
              <span class="fare-label">Grand Total Paid</span>
              <strong class="fare-val total-price">{{ combinedFare().publishedFare | currencyFormat: combinedFare().currency }}</strong>
            </div>
          </div>
        </div>

        @if (onw.gst; as gst) {
          <div class="booking-card gst-info-card">
            <h4>\u{1F3E2} GST Tax Details</h4>
            @if (gst.companyName) {
              <div class="gst-meta-row">
                <span>Company</span>
                <strong>{{ gst.companyName }}</strong>
              </div>
            }
            @if (gst.gstNumber) {
              <div class="gst-meta-row">
                <span>GSTIN</span>
                <strong class="mono">{{ gst.gstNumber }}</strong>
              </div>
            }
            @if (gst.companyAddress) {
              <div class="gst-meta-row">
                <span>Address</span>
                <strong>{{ gst.companyAddress }}</strong>
              </div>
            }
          </div>
        }

        @if (onw.fareRules.length > 0) {
          <div class="booking-card guidelines-card">
            <h4>Fare Rules</h4>
            <ul class="guidelines-list">
              @for (rule of onw.fareRules; track $index) {
                <li>
                  @if (rule.origin && rule.destination) {
                    <strong>{{ rule.origin }} \u2192 {{ rule.destination }}:</strong>
                  }
                  {{ rule.detail }}
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  }
</div>
`, styles: ['/* src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.scss */\n.booking-final-container {\n  max-width: 1120px;\n  margin: 1rem auto 2.5rem;\n  padding: 0 1.25rem;\n  font-family: inherit;\n}\n.booking-final-container .booking-loading-card {\n  text-align: center;\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 3.5rem 2rem;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container .booking-loading-card .loading-spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid var(--color-primary-light);\n  border-top-color: var(--color-primary, #0084ff);\n  border-radius: 50%;\n  margin: 0 auto 1.25rem;\n  animation: spin 0.8s linear infinite;\n}\n.booking-final-container .booking-loading-card h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .booking-loading-card p {\n  color: var(--text-muted, #64748b);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.booking-final-container .booking-loading-card p code {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--color-primary, #0084ff);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container {\n}\n.booking-final-container .booking-error-banner {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.booking-final-container .booking-error-banner .error-icon {\n  font-size: 1.5rem;\n}\n.booking-final-container .booking-error-banner .error-content {\n  flex: 1;\n}\n.booking-final-container .booking-error-banner .error-content h4 {\n  margin: 0 0 0.2rem 0;\n  color: #991b1b;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.booking-final-container .booking-error-banner .error-content p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #b91c1c;\n}\n.booking-final-container .booking-error-banner .btn-retry {\n  background: #dc2626;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container .booking-error-banner .btn-retry:hover {\n  background: #b91c1c;\n}\n.booking-final-container {\n}\n.booking-final-container .confirmation-hero-banner {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--bg-card);\n  border: 1px solid var(--color-primary-border);\n  box-shadow: var(--shadow-sm);\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .status-check-circle {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  font-weight: 900;\n  flex-shrink: 0;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.2rem;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .status-badge.success {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .portal-badge {\n  background: var(--bg-card);\n  color: var(--color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.12rem 0.55rem;\n  border-radius: 999px;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles h1 {\n  margin: 0 0 0.12rem;\n  font-size: 1.1rem;\n  font-weight: 800;\n  letter-spacing: -0.2px;\n  color: #ffffff;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .hero-subtitle {\n  margin: 0;\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n}\n.booking-final-container .confirmation-hero-banner {\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--bg-card);\n  border: none;\n  border-top: 2px dashed var(--color-primary-border);\n  border-radius: 0;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before,\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--bg-main);\n  border: 1px solid var(--color-primary-border);\n  z-index: 2;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before {\n  left: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  right: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--color-primary-subtle);\n  border: 1px solid var(--border-light);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.pnr-item {\n  border-color: var(--color-primary-border);\n  background: var(--color-primary-light);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.total-item {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n  font-size: 0.64rem;\n  text-transform: uppercase;\n  color: var(--text-muted);\n  font-weight: 700;\n  letter-spacing: 0.45px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--text-title);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.mono {\n  font-family: monospace;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.trace-val {\n  font-size: 0.8rem;\n  max-width: 170px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n  font-size: 1.02rem;\n  color: var(--color-primary-dark);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .pnr-code {\n  font-size: 0.96rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n  font-family: monospace;\n  letter-spacing: 0.6px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr {\n  background: var(--bg-card);\n  color: var(--color-primary);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 6px;\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr:hover {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.booking-final-container {\n}\n.booking-final-container .ticket-action-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container .ticket-action-bar .left-actions,\n.booking-final-container .ticket-action-bar .right-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  flex-wrap: wrap;\n}\n.booking-final-container .ticket-action-bar .btn-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.5rem 0.95rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.booking-final-container .ticket-action-bar .btn-action.primary {\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.24);\n}\n.booking-final-container .ticket-action-bar .btn-action.primary:hover {\n  box-shadow: 0 6px 16px rgba(0, 132, 255, 0.34);\n  transform: translateY(-1px);\n}\n.booking-final-container .ticket-action-bar .btn-action.secondary {\n  background: var(--bg-card, #ffffff);\n  color: var(--text-title, #0f172a);\n  border: 1px solid #cbd5e1;\n}\n.booking-final-container .ticket-action-bar .btn-action.secondary:hover {\n  background: var(--bg-subtle, #f8fafc);\n  border-color: #94a3b8;\n}\n.booking-final-container .ticket-action-bar .btn-action.outline {\n  background: var(--bg-card, #ffffff);\n  color: var(--color-primary-dark, #0066cc);\n  border: 1px solid rgba(0, 132, 255, 0.35);\n}\n.booking-final-container .ticket-action-bar .btn-action.outline:hover {\n  background: var(--color-primary-subtle, #f0f7ff);\n  border-color: var(--color-primary, #0084ff);\n}\n.booking-final-container {\n}\n.booking-final-container .booking-layout-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  gap: 1.25rem;\n  align-items: start;\n}\n.booking-final-container .booking-layout-grid .layout-main-column,\n.booking-final-container .booking-layout-grid .layout-side-column {\n  min-width: 0;\n}\n.booking-final-container .booking-layout-grid .layout-side-column {\n  position: sticky;\n  top: 90px;\n}\n@media (max-width: 992px) {\n  .booking-final-container .booking-layout-grid {\n    grid-template-columns: 1fr;\n  }\n  .booking-final-container .booking-layout-grid .layout-side-column {\n    position: static;\n  }\n}\n.booking-final-container {\n}\n.booking-final-container .booking-card {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 1.1rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);\n}\n.booking-final-container .booking-card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--border-light, #f1f5f9);\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-final-container .booking-card .card-header h3 {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .booking-card .card-header .header-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.booking-final-container .booking-card .card-header .header-title-row .header-icon {\n  font-size: 1.4rem;\n}\n.booking-final-container .booking-card .card-header .header-title-row .header-sub {\n  margin: 0;\n  font-size: 0.8rem;\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .booking-card .card-header .confirmed-tag {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container .booking-card .card-header .pax-count-badge,\n.booking-final-container .booking-card .card-header .invoice-badge {\n  background: var(--bg-subtle, #f1f5f9);\n  color: var(--text-sub, #475569);\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 20px;\n}\n.booking-final-container {\n}\n.booking-final-container .flight-card .airline-brand {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-final-container .flight-card .airline-brand .airline-icon {\n  font-size: 1.5rem;\n}\n.booking-final-container .flight-card .airline-brand .airline-name {\n  margin: 0 0 0.15rem 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .flight-card .airline-brand .flight-meta-sub {\n  font-size: 0.82rem;\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .flight-card .route-timeline {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 0.75rem 0;\n}\n.booking-final-container .flight-card .route-timeline .stop-point {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.booking-final-container .flight-card .route-timeline .stop-point.arrival {\n  text-align: right;\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-time {\n  font-size: 1.38rem;\n  font-weight: 800;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-date {\n  font-size: 0.78rem;\n  color: var(--text-muted, #64748b);\n  font-weight: 600;\n}\n.booking-final-container .flight-card .route-timeline .stop-point .stop-city {\n  font-size: 0.88rem;\n  color: var(--text-main, #1e293b);\n  font-weight: 700;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  min-width: 140px;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-label {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-line {\n  position: relative;\n  width: 100%;\n  height: 2px;\n  background: #cbd5e1;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .duration-line .plane-icon {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  color: var(--color-primary, #0084ff);\n  background: var(--bg-card, #ffffff);\n  padding: 0 4px;\n  font-size: 0.9rem;\n}\n.booking-final-container .flight-card .route-timeline .flight-duration-track .nonstop-pill {\n  font-size: 0.72rem;\n  color: #059669;\n  font-weight: 700;\n  background: #ecfdf5;\n  padding: 0.1rem 0.5rem;\n  border-radius: 12px;\n}\n.booking-final-container .flight-card .baggage-allowance-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding-top: 1rem;\n  border-top: 1px dashed var(--border-light, #e2e8f0);\n}\n.booking-final-container .flight-card .baggage-allowance-bar .bag-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  color: var(--text-sub, #475569);\n}\n.booking-final-container .flight-card .baggage-allowance-bar .bag-pill strong {\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container {\n}\n.booking-final-container .passengers-card .pax-count-badge {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-left: 3.5px solid var(--color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item:hover {\n  border-color: var(--color-primary-border);\n  box-shadow: var(--shadow-md);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item.addons-collapsed .pax-ticket-top {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--border-light);\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-number {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-name {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-type-chip {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line .dot-sep {\n  opacity: 0.6;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-no {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-title);\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-status-pill {\n  display: inline-block;\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--color-success) 12%, transparent);\n  color: var(--color-success);\n  border: 1px solid color-mix(in srgb, var(--color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--bg-subtle);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle:hover {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron.collapsed {\n  transform: rotate(-90deg);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton .skeleton-tile {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg-subtle) 25%,\n      var(--color-primary-light) 50%,\n      var(--bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: bfAddonsShimmer 1.1s infinite linear;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: bfAddonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-icon-box {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-body {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-label {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-price {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-value {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned {\n  background: var(--bg-card);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-icon-box {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-label {\n  color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-value {\n  color: var(--text-title);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip {\n  background: var(--bg-card, #ffffff);\n  border: 1px dashed var(--border-light, #cbd5e1);\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-width: 0;\n  max-width: 100%;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic .barcode-lines {\n  width: 84px;\n  height: 26px;\n  flex-shrink: 0;\n  border-radius: 3px;\n  background:\n    repeating-linear-gradient(\n      90deg,\n      #0f172a 0 2px,\n      transparent 2px 4px,\n      #0f172a 4px 7px,\n      transparent 7px 9px,\n      #0f172a 9px 10px,\n      transparent 10px 13px);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-graphic .barcode-code-mono {\n  font-family: monospace;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  background: var(--bg-subtle, #f1f5f9);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 260px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .boarding-barcode-strip .barcode-label {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.booking-final-container {\n}\n.booking-final-container .invoice-card .invoice-details-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .booking-final-container .invoice-card .invoice-details-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.9rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-label {\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-val {\n  color: var(--text-title, #0f172a);\n  font-weight: 700;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .meta-field .field-val.price {\n  color: #059669;\n  font-size: 1.15rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 8px;\n  padding: 0.75rem 1rem;\n  margin-top: 0.5rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box .gst-title {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--text-sub, #475569);\n  margin-bottom: 0.35rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-meta-column .gst-company-box .gst-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.82rem;\n  color: var(--text-main, #334155);\n  margin-bottom: 0.2rem;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column {\n  text-align: center;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame .qr-img {\n  width: 140px;\n  height: 140px;\n  object-fit: contain;\n}\n.booking-final-container .invoice-card .invoice-details-grid .invoice-qrcode-column .qr-frame .qr-caption {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n  margin-top: 0.4rem;\n}\n.booking-final-container {\n}\n.booking-final-container .fare-card .paid-badge {\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0.2rem 0.6rem;\n  border-radius: 20px;\n}\n.booking-final-container .fare-card .fare-rows-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.88rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row .fare-label {\n  color: var(--text-muted, #64748b);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row .fare-val {\n  font-weight: 600;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.addon .fare-label {\n  color: var(--color-primary, #0084ff);\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total {\n  font-size: 1.15rem;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total .fare-label {\n  color: var(--text-title, #0f172a);\n  font-weight: 800;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-row.grand-total .total-price {\n  color: #059669;\n  font-size: 1.35rem;\n  font-weight: 900;\n}\n.booking-final-container .fare-card .fare-rows-list .fare-divider {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 0.5rem 0;\n}\n.booking-final-container {\n}\n.booking-final-container .guidelines-card h4 {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .guidelines-card .guidelines-list {\n  margin: 0;\n  padding-left: 1.25rem;\n  font-size: 0.82rem;\n  color: var(--text-muted, #64748b);\n  line-height: 1.6;\n}\n.booking-final-container .guidelines-card .guidelines-list li {\n  margin-bottom: 0.4rem;\n}\n.booking-final-container .guidelines-card .guidelines-list li strong {\n  color: var(--text-main, #334155);\n}\n.booking-final-container {\n}\n.booking-final-container .tester-card {\n  background: var(--bg-subtle, #f8fafc);\n  border: 1px dashed var(--border-light, #cbd5e1);\n}\n.booking-final-container .tester-card .tester-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.booking-final-container .tester-card .tester-header h4 {\n  margin: 0;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .tester-card .tester-header .method-tag {\n  background: #16a34a;\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.booking-final-container .tester-card .tester-sub {\n  margin: 0 0 0.65rem 0;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.booking-final-container .tester-card .trace-input-wrap {\n  display: flex;\n  gap: 0.4rem;\n  margin-bottom: 0.5rem;\n}\n.booking-final-container .tester-card .trace-input-wrap .trace-field {\n  flex: 1;\n  padding: 0.4rem 0.65rem;\n  border: 1px solid var(--border-light, #cbd5e1);\n  border-radius: 6px;\n  background: var(--bg-card, #ffffff);\n  font-family: monospace;\n  font-size: 0.78rem;\n  color: var(--text-title, #0f172a);\n}\n.booking-final-container .tester-card .trace-input-wrap .trace-field:focus {\n  outline: none;\n  border-color: var(--color-primary);\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace {\n  background: var(--color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.4rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace:hover:not(:disabled) {\n  background: var(--color-primary-dark);\n}\n.booking-final-container .tester-card .trace-input-wrap .btn-fetch-trace:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.booking-final-container .tester-card .sample-preset-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.booking-final-container .tester-card .sample-preset-row .btn-sample-preset,\n.booking-final-container .tester-card .sample-preset-row .btn-toggle-json {\n  background: transparent;\n  border: none;\n  color: var(--color-primary);\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n.booking-final-container .tester-card .sample-preset-row .btn-sample-preset:hover,\n.booking-final-container .tester-card .sample-preset-row .btn-toggle-json:hover {\n  color: var(--color-primary-dark);\n}\n.booking-final-container .tester-card .exec-time {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.booking-final-container {\n}\n.booking-final-container .raw-json-card {\n  background: #0f172a;\n  border: none;\n  color: #f8fafc;\n  padding: 0;\n  overflow: hidden;\n}\n.booking-final-container .raw-json-card .raw-json-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #1e293b;\n  padding: 0.65rem 1.25rem;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-title {\n  font-family: monospace;\n  font-size: 0.8rem;\n  color: #86efac;\n  font-weight: 700;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions {\n  display: flex;\n  gap: 0.5rem;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-copy-json,\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-close-json {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n  padding: 0.2rem 0.5rem;\n  font-size: 0.75rem;\n  cursor: pointer;\n}\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-copy-json:hover,\n.booking-final-container .raw-json-card .raw-json-header .json-actions .btn-close-json:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.booking-final-container .raw-json-card .json-content {\n  margin: 0;\n  padding: 1.25rem;\n  max-height: 400px;\n  overflow-y: auto;\n  color: #86efac;\n  font-family: "Fira Code", monospace;\n  font-size: 0.8rem;\n  line-height: 1.5;\n}\n@media (max-width: 640px) {\n  .booking-final-container {\n    padding: 0 0.85rem;\n  }\n  .booking-final-container .confirmation-hero-banner {\n    padding: 1.25rem;\n  }\n  .booking-final-container .confirmation-hero-banner .hero-status-row {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.85rem;\n  }\n  .booking-final-container .flight-card .route-timeline {\n    grid-template-columns: 1fr;\n    gap: 0.85rem;\n    text-align: left;\n  }\n  .booking-final-container .flight-card .route-timeline .stop-point.arrival {\n    text-align: left;\n  }\n  .booking-final-container .flight-card .route-timeline .flight-duration-track {\n    min-width: 0;\n    width: 100%;\n  }\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box {\n    text-align: left;\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media print {\n  body {\n    background: #ffffff !important;\n  }\n  .ticket-action-bar,\n  .tester-card,\n  .raw-json-card,\n  .btn-copy-pnr,\n  .booking-error-banner {\n    display: none !important;\n  }\n  .booking-final-container {\n    max-width: 100% !important;\n    margin: 0 !important;\n    padding: 0 !important;\n  }\n  .confirmation-hero-banner {\n    background: #f8fafc !important;\n    color: #0f172a !important;\n    border: 2px solid #0f172a !important;\n    box-shadow: none !important;\n  }\n  .confirmation-hero-banner .status-check-circle {\n    border: 1px solid #16a34a !important;\n  }\n  .confirmation-hero-banner .hero-titles h1,\n  .confirmation-hero-banner .hero-titles p {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip {\n    background: #ffffff !important;\n    border: 1px solid #cbd5e1 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n    color: #475569 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n    color: #0f172a !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n    color: #059669 !important;\n  }\n  .confirmation-hero-banner .quick-ref-strip .pnr-code {\n    color: #0f172a !important;\n  }\n  .booking-layout-grid {\n    display: block !important;\n  }\n  .booking-card {\n    box-shadow: none !important;\n    border: 1px solid #cbd5e1 !important;\n    page-break-inside: avoid;\n  }\n}\n@media (max-width: 768px) {\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton,\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes bfAddonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes bfAddonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.booking-final-container .confirmation-hero-banner {\n  padding: 0;\n  margin-bottom: 1rem;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--bg-card);\n  border: 1px solid var(--color-primary-border);\n  box-shadow: var(--shadow-sm);\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  padding: 0.85rem 1.25rem;\n  margin-bottom: 0;\n  gap: 0.85rem;\n  align-items: center;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .status-check-circle {\n  width: 34px;\n  height: 34px;\n  font-size: 1rem;\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border: 1.5px solid rgba(255, 255, 255, 0.45);\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row {\n  margin-bottom: 0.2rem;\n  gap: 0.4rem;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .status-badge.success {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  padding: 0.12rem 0.55rem;\n  font-size: 0.68rem;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .badge-row .portal-badge {\n  background: var(--bg-card);\n  color: var(--color-primary-dark);\n  padding: 0.12rem 0.55rem;\n  font-size: 0.68rem;\n  letter-spacing: 0.35px;\n  text-transform: uppercase;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles h1 {\n  font-size: 1.1rem;\n  color: #ffffff;\n  margin: 0 0 0.12rem;\n}\n.booking-final-container .confirmation-hero-banner .hero-status-row .hero-titles .hero-subtitle {\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.88);\n  margin: 0;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.6rem;\n  padding: 0.85rem 1.25rem;\n  background: var(--bg-card);\n  border: none;\n  border-top: 2px dashed var(--color-primary-border);\n  border-radius: 0;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before,\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--bg-main);\n  border: 1px solid var(--color-primary-border);\n  z-index: 2;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::before {\n  left: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip::after {\n  right: -9px;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item {\n  padding: 0.48rem 0.75rem;\n  border-radius: 8px;\n  background: var(--color-primary-subtle);\n  border: 1px solid var(--border-light);\n  gap: 0.15rem;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.pnr-item {\n  border-color: var(--color-primary-border);\n  background: var(--color-primary-light);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item.total-item {\n  background: var(--primary-soft-gradient);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n  font-size: 0.64rem;\n  letter-spacing: 0.45px;\n  color: var(--text-muted);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row {\n  justify-content: space-between;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .pnr-code {\n  font-size: 0.96rem;\n  letter-spacing: 0.6px;\n  color: var(--color-primary-dark);\n  font-weight: 800;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr {\n  padding: 0.12rem 0.42rem;\n  font-size: 0.66rem;\n  background: var(--bg-card);\n  color: var(--color-primary);\n  border: 1px solid var(--color-primary-border);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row .btn-copy-pnr:hover {\n  background: var(--color-primary);\n  color: #ffffff;\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n  font-size: 0.86rem;\n  color: var(--text-title);\n}\n.booking-final-container .confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n  font-size: 1.02rem;\n  color: var(--color-primary-dark);\n}\n.booking-final-container .sector-tabs-bar {\n  display: flex;\n  gap: 0.5rem;\n  margin-bottom: 1.25rem;\n  background: var(--bg-card);\n  padding: 0.35rem;\n  border-radius: 12px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n}\n.booking-final-container .sector-tabs-bar .btn-sector-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  padding: 0.6rem 0.9rem;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.booking-final-container .sector-tabs-bar .btn-sector-tab:hover:not(.active) {\n  background: var(--color-primary-subtle);\n  color: var(--text-title);\n}\n.booking-final-container .sector-tabs-bar .btn-sector-tab.active {\n  background: var(--primary-soft-gradient);\n  color: var(--color-primary-dark);\n  border-color: var(--color-primary-border);\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--color-primary) 14%, transparent);\n}\n.booking-final-container .sector-tabs-bar .btn-sector-tab.active .sector-badge {\n  background: var(--bg-card);\n  color: var(--color-primary);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .sector-tabs-bar .btn-sector-tab .sector-badge {\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.14rem 0.5rem;\n  border-radius: 999px;\n  background: var(--bg-tabs);\n  border: 1px solid var(--border-light);\n  color: var(--text-sub);\n  letter-spacing: 0.3px;\n}\n.booking-final-container .journey-section-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.55rem 0.9rem;\n  margin: 0.25rem 0 0.85rem;\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-left: 4px solid var(--color-primary);\n  border-radius: 10px;\n  box-shadow: var(--shadow-sm);\n}\n.booking-final-container .journey-section-header.return {\n  margin-top: 1.6rem;\n  border-left-color: var(--color-return);\n}\n.booking-final-container .journey-section-header.return:first-child {\n  margin-top: 0.25rem;\n}\n.booking-final-container .journey-section-header .journey-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.84rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n  letter-spacing: 0.2px;\n}\n.booking-final-container .journey-section-header .journey-pill.return {\n  color: var(--color-return);\n}\n.booking-final-container .journey-section-header .journey-pnr {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.8rem;\n  color: var(--text-muted);\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  padding: 0.22rem 0.65rem;\n  border-radius: 999px;\n}\n.booking-final-container .journey-section-header .journey-pnr strong {\n  color: var(--color-primary-dark);\n  font-family: monospace;\n  font-size: 0.85rem;\n}\n@media (min-width: 960px) {\n  .booking-final-container .layout-side-column {\n    position: sticky;\n    top: 76px;\n  }\n}\n.booking-final-container .layout-side-column .gst-info-card h4 {\n  margin: 0 0 0.75rem;\n  font-size: 0.95rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.booking-final-container .layout-side-column .gst-info-card .gst-meta-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.35rem 0;\n  font-size: 0.82rem;\n  border-bottom: 1px dashed var(--border-light);\n}\n.booking-final-container .layout-side-column .gst-info-card .gst-meta-row:last-child {\n  border-bottom: none;\n}\n.booking-final-container .layout-side-column .gst-info-card .gst-meta-row span {\n  color: var(--text-muted);\n}\n.booking-final-container .layout-side-column .gst-info-card .gst-meta-row strong {\n  color: var(--text-title);\n  text-align: right;\n}\n.booking-final-container .passengers-card .pax-count-badge {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  font-size: 0.76rem;\n  font-weight: 700;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list {\n  gap: 0.85rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-left: 3.5px solid var(--color-primary);\n  border-radius: 12px;\n  padding: 0.9rem 1.05rem;\n  box-shadow: var(--shadow-sm);\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item:hover {\n  border-color: var(--color-primary-border);\n  box-shadow: var(--shadow-md);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item.addons-collapsed .pax-ticket-top {\n  margin-bottom: 0;\n  padding-bottom: 0;\n  border-bottom: none;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top {\n  align-items: flex-start;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.7rem;\n  border-bottom: 1px dashed var(--border-light);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity {\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-number {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 800;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-name {\n  margin: 0;\n  font-size: 0.98rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-name-row .pax-type-chip {\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  font-size: 0.78rem;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .pax-identity .pax-identity-text .pax-contact-line .dot-sep {\n  opacity: 0.6;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-no {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-title);\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  padding: 0.2rem 0.55rem;\n  border-radius: 6px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .ticket-status-pill {\n  margin-bottom: 0;\n  background: color-mix(in srgb, var(--color-success) 12%, transparent);\n  color: var(--color-success);\n  border: 1px solid color-mix(in srgb, var(--color-success) 30%, transparent);\n  font-size: 0.73rem;\n  font-weight: 700;\n  padding: 0.2rem 0.55rem;\n  border-radius: 999px;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  background: var(--bg-subtle);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 999px;\n  padding: 0.2rem 0.6rem;\n  font-size: 0.73rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle:hover {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron {\n  display: inline-block;\n  font-size: 0.75rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-ticket-top .ticket-status-box .btn-addons-toggle .toggle-chevron.collapsed {\n  transform: rotate(-90deg);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton .skeleton-tile {\n  height: 54px;\n  border-radius: 10px;\n  border: 1px solid var(--border-light);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg-subtle) 25%,\n      var(--color-primary-light) 50%,\n      var(--bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: addonsShimmer 1.1s infinite linear;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.65rem;\n  animation: addonsReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  border-radius: 10px;\n  padding: 0.55rem 0.7rem;\n  min-width: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-icon-box {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-body {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n  flex: 1;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.35rem;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-label {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.45px;\n  color: var(--text-muted);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-top-line .addon-price {\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n  white-space: nowrap;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile .addon-value {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  line-height: 1.3;\n  word-break: break-word;\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned {\n  background: var(--bg-card);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-icon-box {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary-border);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-label {\n  color: var(--color-primary);\n}\n.booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid .addon-tile.assigned .addon-value {\n  color: var(--text-title);\n}\n@media (max-width: 768px) {\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-skeleton,\n  .booking-final-container .passengers-card .passenger-tickets-list .pax-ticket-item .pax-addons-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@keyframes addonsShimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@keyframes addonsReveal {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media print {\n  .booking-final-container .ticket-action-bar,\n  .booking-final-container .sector-tabs-bar {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=round-trip-booking-final.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoundTripBookingFinalComponent, { className: "RoundTripBookingFinalComponent", filePath: "src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.ts", lineNumber: 44 });
})();
export {
  RoundTripBookingFinalComponent
};
//# debugId=7267cd46-c91e-5c5e-b143-cfcd7d0ffe69
//# sourceMappingURL=chunk-QYMMEFC4.js.map
