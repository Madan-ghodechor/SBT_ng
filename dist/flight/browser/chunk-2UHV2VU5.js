import {
  DEFAULT_FALLBACK_TRACE_ID
} from "./chunk-MFLYKRLM.js";
import {
  FormsModule
} from "./chunk-VHJWPRVI.js";
import {
  FlightService
} from "./chunk-WYMJVCAS.js";
import "./chunk-L5FZKIJX.js";
import {
  CurrencyFormatPipe
} from "./chunk-TK2NVON2.js";
import {
  ActivatedRoute,
  Router,
  RouterModule,
  environment
} from "./chunk-4G7NO3WO.js";
import {
  CommonModule,
  DatePipe
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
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
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-R7SIHSNF.js";

// src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.ts
var _forTrack0 = ($index, $item) => $item.flight_no + $index;
var _forTrack1 = ($index, $item) => $item.PaxId || $index;
function RoundTripBookingFinalComponent_Conditional_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " & Return (");
    \u0275\u0275domElementStart(1, "code");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(3, ") ");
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
    \u0275\u0275text(8, " for Onward (");
    \u0275\u0275domElementStart(9, "code");
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(11, ") ");
    \u0275\u0275conditionalCreate(12, RoundTripBookingFinalComponent_Conditional_1_Conditional_12_Template, 4, 1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r0.onwardTraceId());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.returnTraceId() && ctx_r0.returnTraceId() !== ctx_r0.onwardTraceId() ? 12 : -1);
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
    \u0275\u0275domElementStart(3, "div", 42)(4, "strong", 43);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 44);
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
    \u0275\u0275domElementStart(3, "div", 42)(4, "strong", 43);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 45);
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
    \u0275\u0275domElementStart(3, "span", 46);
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
    \u0275\u0275domElementStart(3, "span", 46);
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
    \u0275\u0275domElementStart(0, "button", 47);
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
    \u0275\u0275domElementStart(0, "span", 50);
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
    \u0275\u0275domElementStart(0, "div", 51)(1, "div", 53)(2, "div", 57)(3, "span", 58);
    \u0275\u0275text(4, "\u2708\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3", 59);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 60);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 61);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 62)(13, "div", 63)(14, "span", 64);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "span", 65);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "strong", 66);
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "div", 67)(23, "span", 68);
    \u0275\u0275text(24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "div", 69)(26, "span", 70);
    \u0275\u0275text(27, "\u2708");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "span", 71);
    \u0275\u0275text(29);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 72)(31, "span", 64);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "span", 65);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "strong", 66);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(39, "div", 73)(40, "div", 74)(41, "span", 75);
    \u0275\u0275text(42, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "span");
    \u0275\u0275text(44, "Cabin Baggage: ");
    \u0275\u0275domElementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(47, "div", 74)(48, "span", 75);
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
    const onw_r5 = \u0275\u0275nextContext(2);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", flight_r9.flight, " (", flight_r9.flight_no, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", flight_r9.CabinClass, " \u2022 ", flight_r9.seat_type, " \u2022 ", ctx_r0.formatDuration(flight_r9.FlightTime), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u2713 ", onw_r5.reservationStatus);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 16, flight_r9.departure_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 19, flight_r9.departure_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r9.from_city);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(flight_r9.TravelTime));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Onward Sector ", $index_r10 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(33, 22, flight_r9.arrival_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 25, flight_r9.arrival_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r9.to_city);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(flight_r9.cabin_bg);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(flight_r9.checked_bg);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 81)(1, "span", 87);
    \u0275\u0275text(2, "Ticket No:");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong", 88);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const pax_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(pax_r11.Ticket.TicketNumber);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 56)(1, "div", 76)(2, "div", 77)(3, "span", 78);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "strong", 79);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 80);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275conditionalCreate(10, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_14_Conditional_10_Template, 5, 1, "div", 81);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "div", 82)(12, "div", 83)(13, "span", 84);
    \u0275\u0275text(14, "\u{1F4BA}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "div")(16, "span", 85);
    \u0275\u0275text(17, "Seat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "strong", 86);
    \u0275\u0275text(19);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(20, "div", 83)(21, "span", 84);
    \u0275\u0275text(22, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(23, "div")(24, "span", 85);
    \u0275\u0275text(25, "Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(26, "strong", 86);
    \u0275\u0275text(27);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(28, "div", 83)(29, "span", 84);
    \u0275\u0275text(30, "\u{1F371}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(31, "div")(32, "span", 85);
    \u0275\u0275text(33, "Meal");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "strong", 86);
    \u0275\u0275text(35);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const pax_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((pax_r11.FirstName || "P")[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", pax_r11.Title, " ", pax_r11.FirstName, " ", pax_r11.LastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", pax_r11.PaxType === 1 ? "Adult" : pax_r11.PaxType === 2 ? "Child" : "Infant", " \u2022 ", pax_r11.Gender === 1 ? "Male" : "Female", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r11.Ticket?.TicketNumber ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("assigned", ctx_r0.getPaxSeatSummary(pax_r11).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxSeatSummary(pax_r11).text);
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", ctx_r0.getPaxBaggageSummary(pax_r11).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxBaggageSummary(pax_r11).text);
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", ctx_r0.getPaxMealSummary(pax_r11).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxMealSummary(pax_r11).text);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 48)(1, "span", 49);
    \u0275\u0275text(2, "\u{1F6EB} Onward Journey");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Conditional_3_Template, 4, 1, "span", 50);
    \u0275\u0275domElementEnd();
    \u0275\u0275repeaterCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_5_Template, 54, 28, "div", 51, _forTrack0);
    \u0275\u0275domElementStart(6, "div", 52)(7, "div", 53)(8, "h3");
    \u0275\u0275text(9, "\u{1F465} Onward Travellers & Seat / Meal / Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 54);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 55);
    \u0275\u0275repeaterCreate(13, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_For_14_Template, 36, 16, "div", 56, _forTrack1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const onw_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(onw_r5.pnr ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(onw_r5.flightDetails);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", onw_r5.passengers.length, " Traveller(s)");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(onw_r5.passengers);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 50);
    \u0275\u0275text(1, "PNR: ");
    \u0275\u0275domElementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ret_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ret_r12.pnr);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 51)(1, "div", 53)(2, "div", 57)(3, "span", 58);
    \u0275\u0275text(4, "\u2708\uFE0F");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "h3", 59);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 60);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "span", 61);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 62)(13, "div", 63)(14, "span", 64);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "span", 65);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "strong", 66);
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "div", 67)(23, "span", 68);
    \u0275\u0275text(24);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "div", 69)(26, "span", 70);
    \u0275\u0275text(27, "\u2708");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "span", 71);
    \u0275\u0275text(29);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 72)(31, "span", 64);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "span", 65);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "strong", 66);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(39, "div", 73)(40, "div", 74)(41, "span", 75);
    \u0275\u0275text(42, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "span");
    \u0275\u0275text(44, "Cabin Baggage: ");
    \u0275\u0275domElementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(47, "div", 74)(48, "span", 75);
    \u0275\u0275text(49, "\u{1F6C4}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(50, "span");
    \u0275\u0275text(51, "Check-in Baggage: ");
    \u0275\u0275domElementStart(52, "strong");
    \u0275\u0275text(53);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const flight_r13 = ctx.$implicit;
    const $index_r14 = ctx.$index;
    const ret_r12 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", flight_r13.flight, " (", flight_r13.flight_no, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", flight_r13.CabinClass, " \u2022 ", flight_r13.seat_type, " \u2022 ", ctx_r0.formatDuration(flight_r13.FlightTime), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u2713 ", ret_r12.reservationStatus);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 16, flight_r13.departure_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 19, flight_r13.departure_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r13.from_city);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(flight_r13.TravelTime));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Return Sector ", $index_r14 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(33, 22, flight_r13.arrival_datetime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 25, flight_r13.arrival_datetime, "EEE, dd MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(flight_r13.to_city);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(flight_r13.cabin_bg);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(flight_r13.checked_bg);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 81)(1, "span", 87);
    \u0275\u0275text(2, "Ticket No:");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong", 88);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const pax_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(pax_r15.Ticket.TicketNumber);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 56)(1, "div", 76)(2, "div", 77)(3, "span", 78);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div")(6, "strong", 79);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 80);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275conditionalCreate(10, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_14_Conditional_10_Template, 5, 1, "div", 81);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "div", 82)(12, "div", 83)(13, "span", 84);
    \u0275\u0275text(14, "\u{1F4BA}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "div")(16, "span", 85);
    \u0275\u0275text(17, "Seat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "strong", 86);
    \u0275\u0275text(19);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(20, "div", 83)(21, "span", 84);
    \u0275\u0275text(22, "\u{1F9F3}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(23, "div")(24, "span", 85);
    \u0275\u0275text(25, "Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(26, "strong", 86);
    \u0275\u0275text(27);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(28, "div", 83)(29, "span", 84);
    \u0275\u0275text(30, "\u{1F371}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(31, "div")(32, "span", 85);
    \u0275\u0275text(33, "Meal");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "strong", 86);
    \u0275\u0275text(35);
    \u0275\u0275domElementEnd()()()()();
  }
  if (rf & 2) {
    const pax_r15 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((pax_r15.FirstName || "P")[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", pax_r15.Title, " ", pax_r15.FirstName, " ", pax_r15.LastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", pax_r15.PaxType === 1 ? "Adult" : pax_r15.PaxType === 2 ? "Child" : "Infant", " \u2022 ", pax_r15.Gender === 1 ? "Male" : "Female", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(pax_r15.Ticket?.TicketNumber ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("assigned", ctx_r0.getPaxSeatSummary(pax_r15).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxSeatSummary(pax_r15).text);
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", ctx_r0.getPaxBaggageSummary(pax_r15).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxBaggageSummary(pax_r15).text);
    \u0275\u0275advance();
    \u0275\u0275classProp("assigned", ctx_r0.getPaxMealSummary(pax_r15).assigned);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getPaxMealSummary(pax_r15).text);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 90)(1, "span", 91);
    \u0275\u0275text(2, "\u{1F6EC} Return Journey");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Conditional_3_Template, 4, 1, "span", 50);
    \u0275\u0275domElementEnd();
    \u0275\u0275repeaterCreate(4, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_5_Template, 54, 28, "div", 51, _forTrack0);
    \u0275\u0275domElementStart(6, "div", 52)(7, "div", 53)(8, "h3");
    \u0275\u0275text(9, "\u{1F465} Return Travellers & Seat / Meal / Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 54);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 55);
    \u0275\u0275repeaterCreate(13, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_For_14_Template, 36, 16, "div", 56, _forTrack1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ret_r12 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ret_r12.pnr ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ret_r12.flightDetails);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ret_r12.passengers.length, " Traveller(s)");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ret_r12.passengers);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "Return Trace ID: ");
    \u0275\u0275domElementStart(2, "code");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.returnTraceId());
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 89)(1, "h3");
    \u0275\u0275text(2, "\u{1F6EC} Return Journey Details");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "p");
    \u0275\u0275text(4, " Return ticket details were not returned separately by ");
    \u0275\u0275domElementStart(5, "code");
    \u0275\u0275text(6, "/getTicketData");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(7, ". ");
    \u0275\u0275conditionalCreate(8, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_1_Conditional_8_Template, 4, 1, "span");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.returnTraceId() ? 8 : -1);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_0_Template, 15, 2)(1, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Conditional_1_Template, 9, 1, "div", 89);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r0.returnLeg()) ? 0 : 1, tmp_3_0);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2, "Excess Baggage");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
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
function RoundTripBookingFinalComponent_Conditional_3_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2, "In-Flight Meals");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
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
function RoundTripBookingFinalComponent_Conditional_3_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2, "Seat Selection");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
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
function RoundTripBookingFinalComponent_Conditional_3_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 36)(1, "span");
    \u0275\u0275text(2, "Discount");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currencyFormat");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind2(5, 1, ctx_r0.combinedFare().discount, ctx_r0.combinedFare().currency));
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 38)(1, "h4");
    \u0275\u0275text(2, "\u{1F3E2} GST Details");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "p")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "p", 92);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const gst_r16 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(gst_r16.companyName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("GSTIN: ", gst_r16.gstNumber);
  }
}
function RoundTripBookingFinalComponent_Conditional_3_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 93)(1, "button", 41);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Conditional_87_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyJson());
    });
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(3, "pre", 94)(4, "code");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedJson() ? "\u2713 Copied" : "Copy JSON", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.rawJsonString());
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
    \u0275\u0275text(9, "E-Tickets Issued");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(10, "h1");
    \u0275\u0275text(11, "Round-Trip Booking Confirmed & E-Tickets Issued!");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "p", 14);
    \u0275\u0275text(13, " Both your onward and return journey details are confirmed below. Please carry a valid government-issued photo ID at the airport. ");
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
    \u0275\u0275text(28, " \u{1F5A8}\uFE0F Print Round-Trip E-Ticket ");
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
    \u0275\u0275text(34, " \u{1F9F3} View My Trips ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(35, "div", 27)(36, "button", 28);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeLegTab.set("all"));
    });
    \u0275\u0275domElementStart(37, "span");
    \u0275\u0275text(38, "\u{1F504} Both Journeys");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(39, "button", 28);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeLegTab.set("onward"));
    });
    \u0275\u0275domElementStart(40, "span");
    \u0275\u0275text(41, "\u{1F6EB} Onward Journey");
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
    \u0275\u0275text(46, "\u{1F6EC} Return Journey");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(47, "span", 29);
    \u0275\u0275text(48);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(49, "div", 30)(50, "div", 31);
    \u0275\u0275conditionalCreate(51, RoundTripBookingFinalComponent_Conditional_3_Conditional_51_Template, 15, 2);
    \u0275\u0275conditionalCreate(52, RoundTripBookingFinalComponent_Conditional_3_Conditional_52_Template, 2, 1);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(53, "aside", 32)(54, "div", 33)(55, "h3");
    \u0275\u0275text(56, "\u{1F4B3} Round-Trip Fare Summary");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(57, "div", 34)(58, "div", 35)(59, "span");
    \u0275\u0275text(60, "Base Fare (Onward + Return)");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(61, "strong");
    \u0275\u0275text(62);
    \u0275\u0275pipe(63, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(64, "div", 35)(65, "span");
    \u0275\u0275text(66, "Taxes & Surcharges");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(67, "strong");
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(70, RoundTripBookingFinalComponent_Conditional_3_Conditional_70_Template, 6, 4, "div", 35);
    \u0275\u0275conditionalCreate(71, RoundTripBookingFinalComponent_Conditional_3_Conditional_71_Template, 6, 4, "div", 35);
    \u0275\u0275conditionalCreate(72, RoundTripBookingFinalComponent_Conditional_3_Conditional_72_Template, 6, 4, "div", 35);
    \u0275\u0275conditionalCreate(73, RoundTripBookingFinalComponent_Conditional_3_Conditional_73_Template, 6, 4, "div", 36);
    \u0275\u0275domElementStart(74, "div", 37)(75, "span");
    \u0275\u0275text(76, "Total Paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(77, "strong");
    \u0275\u0275text(78);
    \u0275\u0275pipe(79, "currencyFormat");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275conditionalCreate(80, RoundTripBookingFinalComponent_Conditional_3_Conditional_80_Template, 8, 2, "div", 38);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(81, "div", 39)(82, "div", 40)(83, "span");
    \u0275\u0275text(84, "\u{1F50D} Raw Ticket Response");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(85, "button", 41);
    \u0275\u0275domListener("click", function RoundTripBookingFinalComponent_Conditional_3_Template_button_click_85_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleJson());
    });
    \u0275\u0275text(86);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(87, RoundTripBookingFinalComponent_Conditional_3_Conditional_87_Template, 6, 2);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    let tmp_23_0;
    const onw_r5 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Round-Trip ", onw_r5.reservationStatus);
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
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(63, 30, ctx_r0.combinedFare().baseFare, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(69, 33, ctx_r0.combinedFare().tax, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.combinedFare().extraBaggage > 0 ? 70 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().mealCharges > 0 ? 71 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().seatCharges > 0 ? 72 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.combinedFare().discount > 0 ? 73 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(79, 36, ctx_r0.combinedFare().publishedFare, ctx_r0.combinedFare().currency));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_23_0 = onw_r5.gst) ? 80 : -1, tmp_23_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.showRawJson() ? "Hide" : "Show", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showRawJson() ? 87 : -1);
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
      passengers = raw.flight_details[0].Passengers.map((p, idx) => ({
        PaxId: idx + 1,
        Title: p?.Prefix || "Mr",
        FirstName: p?.First || "Passenger",
        LastName: p?.Last || "",
        PaxType: p?.TravelerType === "ADT" ? 1 : p?.TravelerType === "CNN" ? 2 : 1,
        Gender: p?.Gender === "M" ? 1 : 2,
        Ticket: {
          TicketNumber: pnr,
          Status: "OK"
        },
        SeatDynamic: p?.OptionalServices?.filter((s) => s.Type?.includes("Seat")) || [],
        Baggage: p?.OptionalServices?.filter((s) => s.Type?.includes("Baggage")) || [],
        MealDynamic: p?.OptionalServices?.filter((s) => s.Type?.includes("Meal")) || []
      }));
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
    const valid = seats.filter((s) => (s?.Code || s?.Seat || s?.SeatCode) && !String(s?.Code || "").toLowerCase().includes("noseat"));
    if (valid.length === 0) {
      const segSeat = pax?.SegmentAdditionalInfo?.[0]?.Seat;
      if (segSeat)
        return { text: segSeat, price: 0, assigned: true };
      return { text: "Auto-Allocated", price: 0, assigned: false };
    }
    const codes = valid.map((s) => s.Code || s.Seat || s.SeatCode).join(", ");
    const price = valid.reduce((sum, s) => sum + (Number(s?.Price || 0) || 0), 0);
    return { text: codes, price, assigned: true };
  }
  getPaxBaggageSummary(pax) {
    const bags = Array.isArray(pax?.Baggage) && pax.Baggage.length > 0 ? pax.Baggage : Array.isArray(pax?.OptionalServices) ? pax.OptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("bag")) : [];
    const valid = bags.filter((b) => Number(b?.Weight || 0) > 0);
    if (valid.length === 0)
      return { text: "Standard Included", price: 0, assigned: false };
    const text = valid.map((b) => `${b.Weight} kg (${b.Code})`).join(", ");
    const price = valid.reduce((sum, b) => sum + (Number(b?.Price || 0) || 0), 0);
    return { text, price, assigned: true };
  }
  getPaxMealSummary(pax) {
    const meals = Array.isArray(pax?.MealDynamic) && pax.MealDynamic.length > 0 ? pax.MealDynamic : Array.isArray(pax?.OptionalServices) ? pax.OptionalServices.filter((s) => String(s?.Type || "").toLowerCase().includes("meal")) : [];
    const valid = meals.filter((m) => m?.Code && String(m.Code).toLowerCase() !== "nomeal");
    if (valid.length === 0)
      return { text: "No Meal Selected", price: 0, assigned: false };
    const text = valid.map((m) => m.AirlineDescription || m.Description || m.Code).join(", ");
    const price = valid.reduce((sum, m) => sum + (Number(m?.Price || 0) || 0), 0);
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoundTripBookingFinalComponent, selectors: [["app-round-trip-booking-final"]], decls: 4, vars: 3, consts: [[1, "rt-booking-final-container"], [1, "booking-loading-card"], [1, "booking-error-banner"], [1, "loading-spinner"], [1, "error-icon"], [1, "error-content"], ["type", "button", 1, "btn-retry", 3, "click"], [1, "confirmation-hero-banner"], [1, "hero-status-row"], [1, "status-check-circle"], [1, "hero-titles"], [1, "badge-row"], [1, "status-badge", "success"], [1, "portal-badge"], [1, "hero-subtitle"], [1, "quick-ref-strip"], [1, "ref-item", "pnr-item"], [1, "ref-item"], [1, "ref-item", "total-item"], [1, "ref-label"], [1, "ref-val", "price"], [1, "ticket-action-bar"], [1, "left-actions"], ["type", "button", 1, "btn-action", "primary", 3, "click"], ["type", "button", 1, "btn-action", "secondary"], [1, "right-actions"], ["type", "button", 1, "btn-action", "outline", 3, "click"], [1, "sector-tabs-bar"], ["type", "button", 1, "btn-sector-tab", 3, "click"], [1, "sector-badge"], [1, "booking-layout-grid"], [1, "layout-main-column"], [1, "layout-sidebar"], [1, "booking-card", "fare-card"], [1, "fare-rows"], [1, "fare-row"], [1, "fare-row", "discount"], [1, "fare-total-row"], [1, "gst-summary-box"], [1, "booking-card", "debug-card"], [1, "debug-header"], ["type", "button", 1, "btn-mini", 3, "click"], [1, "pnr-val-row"], [1, "pnr-code"], ["type", "button", "title", "Copy Onward PNR", 1, "btn-copy-pnr", 3, "click"], ["type", "button", "title", "Copy Return PNR", 1, "btn-copy-pnr", 3, "click"], [1, "ref-val", "mono"], ["type", "button", 1, "btn-action", "secondary", 3, "click"], [1, "journey-section-header"], [1, "journey-pill", "onward"], [1, "journey-pnr"], [1, "booking-card", "flight-card"], [1, "booking-card", "passengers-card"], [1, "card-header"], [1, "pax-count-badge"], [1, "passengers-list"], [1, "pax-detail-box"], [1, "airline-brand"], [1, "airline-icon"], [1, "airline-name"], [1, "flight-meta-sub"], [1, "confirmed-tag"], [1, "route-timeline"], [1, "stop-point", "departure"], [1, "stop-time"], [1, "stop-date"], [1, "stop-city"], [1, "flight-duration-track"], [1, "duration-label"], [1, "duration-line"], [1, "plane-icon"], [1, "nonstop-pill"], [1, "stop-point", "arrival"], [1, "baggage-allowance-bar"], [1, "bag-pill"], [1, "bag-icon"], [1, "pax-top-bar"], [1, "pax-identity"], [1, "pax-avatar"], [1, "pax-fullname"], [1, "pax-type-tag"], [1, "ticket-num-badge"], [1, "pax-ssr-grid"], [1, "ssr-pill"], [1, "ssr-ico"], [1, "ssr-lbl"], [1, "ssr-val"], [1, "t-lbl"], [1, "t-val", "mono"], [1, "booking-card", "empty-return-card"], [1, "journey-section-header", "return"], [1, "journey-pill", "return"], [1, "mono"], [1, "debug-actions"], [1, "json-pre"]], template: function RoundTripBookingFinalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, RoundTripBookingFinalComponent_Conditional_1_Template, 13, 2, "div", 1);
      \u0275\u0275conditionalCreate(2, RoundTripBookingFinalComponent_Conditional_2_Template, 10, 1, "div", 2);
      \u0275\u0275conditionalCreate(3, RoundTripBookingFinalComponent_Conditional_3_Template, 88, 39);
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
  }, dependencies: [CommonModule, RouterModule, FormsModule, DatePipe, CurrencyFormatPipe], styles: ["\n.rt-booking-final-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family: var(--%NS%font-family-base);\n  color: var(--%NS%text-main);\n}\n.booking-loading-card[_ngcontent-%COMP%], \n.booking-error-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 14px;\n  padding: 2rem;\n  text-align: center;\n  box-shadow: var(--%NS%shadow-sm);\n  margin-bottom: 1.5rem;\n}\n.booking-loading-card[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%], \n.booking-error-banner[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border: 3px solid var(--%NS%color-primary-light);\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  margin: 0 auto 1rem;\n  animation: _ngcontent-%COMP%_rtSpin 0.8s linear infinite;\n}\n.booking-loading-card[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%], \n.booking-error-banner[_ngcontent-%COMP%]   .btn-retry[_ngcontent-%COMP%] {\n  margin-top: 0.75rem;\n  padding: 0.55rem 1.15rem;\n  border: none;\n  border-radius: 8px;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  font-weight: 700;\n  cursor: pointer;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%color-primary-border);\n  border-radius: 14px;\n  padding: 1.5rem;\n  margin-bottom: 1.25rem;\n  box-shadow: var(--%NS%shadow-sm);\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .status-check-circle[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--%NS%color-success);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.35rem;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.35rem;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .status-badge.success[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%color-success) 14%, transparent);\n  color: var(--%NS%color-success);\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 800;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .badge-row[_ngcontent-%COMP%]   .portal-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 800;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.35rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .hero-status-row[_ngcontent-%COMP%]   .hero-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.88rem;\n  color: var(--%NS%text-muted);\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: 0.75rem;\n  padding-top: 1rem;\n  border-top: 1px solid var(--%NS%border-light);\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 10px;\n  padding: 0.65rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n  text-transform: uppercase;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-val-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.4rem;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .pnr-code[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .btn-copy-pnr[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%color-primary-border);\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n  border-radius: 6px;\n  padding: 0.15rem 0.45rem;\n  font-size: 0.7rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--%NS%text-title);\n}\n.confirmation-hero-banner[_ngcontent-%COMP%]   .quick-ref-strip[_ngcontent-%COMP%]   .ref-item[_ngcontent-%COMP%]   .ref-val.price[_ngcontent-%COMP%] {\n  font-size: 1.08rem;\n  color: var(--%NS%color-primary-dark);\n  font-weight: 800;\n}\n.ticket-action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .left-actions[_ngcontent-%COMP%], \n.ticket-action-bar[_ngcontent-%COMP%]   .right-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  padding: 0.6rem 1rem;\n  border-radius: 9px;\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1px solid var(--%NS%border-light);\n  background: var(--%NS%bg-card);\n  color: var(--%NS%text-title);\n  transition: all 0.15s ease;\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border-color: var(--%NS%color-primary-dark);\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .btn-action.primary[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--%NS%shadow-hover);\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .btn-action.secondary[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border-color: var(--%NS%color-primary-border);\n}\n.ticket-action-bar[_ngcontent-%COMP%]   .btn-action.outline[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  color: var(--%NS%color-primary);\n}\n.sector-tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n  background: var(--%NS%bg-tabs);\n  padding: 0.28rem;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%border-light);\n}\n.sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.85rem;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--%NS%text-muted);\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.16s ease;\n}\n.sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  color: var(--%NS%color-primary-dark);\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 12%, transparent);\n}\n.sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n}\n.sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.45rem;\n  border-radius: 999px;\n  background: var(--%NS%border-light);\n  color: var(--%NS%text-sub);\n}\n.booking-layout-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.25rem;\n  align-items: start;\n}\n@media (max-width: 920px) {\n  .booking-layout-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.journey-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 0.25rem 0 0.75rem;\n}\n.journey-section-header.return[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n}\n.journey-section-header[_ngcontent-%COMP%]   .journey-pill[_ngcontent-%COMP%] {\n  padding: 0.35rem 0.85rem;\n  border-radius: 999px;\n  font-size: 0.8rem;\n  font-weight: 800;\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n}\n.journey-section-header[_ngcontent-%COMP%]   .journey-pill.return[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%color-return) 12%, transparent);\n  color: var(--%NS%color-return);\n  border-color: color-mix(in srgb, var(--%NS%color-return) 35%, transparent);\n}\n.journey-section-header[_ngcontent-%COMP%]   .journey-pnr[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  color: var(--%NS%text-muted);\n}\n.journey-section-header[_ngcontent-%COMP%]   .journey-pnr[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n}\n.booking-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 12px;\n  padding: 1.15rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: var(--%NS%shadow-sm);\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.98rem;\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .flight-meta-sub[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted);\n}\n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .confirmed-tag[_ngcontent-%COMP%], \n.booking-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .pax-count-badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n}\n.route-timeline[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  gap: 1rem;\n  align-items: center;\n  padding: 0.75rem 0;\n}\n.route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.route-timeline[_ngcontent-%COMP%]   .stop-point.arrival[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-time[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-date[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--%NS%text-muted);\n}\n.route-timeline[_ngcontent-%COMP%]   .stop-point[_ngcontent-%COMP%]   .stop-city[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--%NS%text-main);\n}\n.route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 110px;\n}\n.route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n}\n.route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 2px;\n  background: var(--%NS%color-primary-border);\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .duration-line[_ngcontent-%COMP%]   .plane-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  padding: 0 0.35rem;\n  color: var(--%NS%color-primary);\n  font-size: 0.85rem;\n}\n.route-timeline[_ngcontent-%COMP%]   .flight-duration-track[_ngcontent-%COMP%]   .nonstop-pill[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n}\n.baggage-allowance-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px dashed var(--%NS%border-light);\n}\n.baggage-allowance-bar[_ngcontent-%COMP%]   .bag-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  color: var(--%NS%text-sub);\n  background: var(--%NS%bg-subtle);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.passengers-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 10px;\n  padding: 0.85rem 1rem;\n  background: var(--%NS%bg-subtle);\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.65rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-avatar[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.82rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-fullname[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.9rem;\n  color: var(--%NS%text-title);\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-type-tag[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: var(--%NS%text-muted);\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .ticket-num-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 6px;\n  padding: 0.2rem 0.55rem;\n  font-size: 0.75rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .ticket-num-badge[_ngcontent-%COMP%]   .t-lbl[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted);\n  margin-right: 0.3rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-top-bar[_ngcontent-%COMP%]   .ticket-num-badge[_ngcontent-%COMP%]   .t-val[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-family: monospace;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.5rem;\n}\n@media (max-width: 640px) {\n  .passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%]   .ssr-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border-light);\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%]   .ssr-pill.assigned[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-subtle);\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%]   .ssr-pill[_ngcontent-%COMP%]   .ssr-lbl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.68rem;\n  color: var(--%NS%text-muted);\n}\n.passengers-list[_ngcontent-%COMP%]   .pax-detail-box[_ngcontent-%COMP%]   .pax-ssr-grid[_ngcontent-%COMP%]   .ssr-pill[_ngcontent-%COMP%]   .ssr-val[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-title);\n}\n.fare-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.85rem;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.fare-card[_ngcontent-%COMP%]   .fare-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.fare-card[_ngcontent-%COMP%]   .fare-rows[_ngcontent-%COMP%]   .fare-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.85rem;\n  color: var(--%NS%text-sub);\n}\n.fare-card[_ngcontent-%COMP%]   .fare-rows[_ngcontent-%COMP%]   .fare-row.discount[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-success);\n}\n.fare-card[_ngcontent-%COMP%]   .fare-rows[_ngcontent-%COMP%]   .fare-total-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding-top: 0.75rem;\n  margin-top: 0.35rem;\n  border-top: 1px solid var(--%NS%border-light);\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary-dark);\n}\n.fare-card[_ngcontent-%COMP%]   .gst-summary-box[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  padding-top: 0.85rem;\n  border-top: 1px dashed var(--%NS%border-light);\n  font-size: 0.8rem;\n}\n.fare-card[_ngcontent-%COMP%]   .gst-summary-box[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.35rem;\n  font-size: 0.85rem;\n}\n.fare-card[_ngcontent-%COMP%]   .gst-summary-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.15rem 0;\n}\n.debug-card[_ngcontent-%COMP%]   .debug-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.debug-card[_ngcontent-%COMP%]   .btn-mini[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  border-radius: 6px;\n  padding: 0.2rem 0.55rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.debug-card[_ngcontent-%COMP%]   .debug-actions[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n}\n.debug-card[_ngcontent-%COMP%]   .json-pre[_ngcontent-%COMP%] {\n  margin: 0.65rem 0 0;\n  max-height: 300px;\n  overflow: auto;\n  background: #0f172a;\n  color: #e2e8f0;\n  padding: 0.75rem;\n  border-radius: 8px;\n  font-size: 0.72rem;\n}\n@keyframes _ngcontent-%COMP%_rtSpin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=round-trip-booking-final.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoundTripBookingFinalComponent, [{
    type: Component,
    args: [{ selector: "app-round-trip-booking-final", standalone: true, imports: [CommonModule, RouterModule, FormsModule, CurrencyFormatPipe, DatePipe], template: `<div class="rt-booking-final-container">
  <!-- Loading State -->
  @if (isLoading()) {
    <div class="booking-loading-card">
      <div class="loading-spinner"></div>
      <h3>Fetching Live Round-Trip E-Tickets...</h3>
      <p>
        Calling <code>/getTicketData</code> for Onward (<code>{{ onwardTraceId() }}</code>)
        @if (returnTraceId() && returnTraceId() !== onwardTraceId()) {
          &amp; Return (<code>{{ returnTraceId() }}</code>)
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
            <span class="status-badge success">Round-Trip {{ onw.reservationStatus }}</span>
            <span class="portal-badge">E-Tickets Issued</span>
          </div>
          <h1>Round-Trip Booking Confirmed &amp; E-Tickets Issued!</h1>
          <p class="hero-subtitle">
            Both your onward and return journey details are confirmed below. Please carry a valid government-issued photo ID at the airport.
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
          \u{1F5A8}\uFE0F Print Round-Trip E-Ticket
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
          \u{1F9F3} View My Trips
        </button>
      </div>
    </div>

    <!-- 3. Leg Filter Tabs (All / Onward / Return) -->
    <div class="sector-tabs-bar">
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'all'"
        (click)="activeLegTab.set('all')"
      >
        <span>\u{1F504} Both Journeys</span>
      </button>
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'onward'"
        (click)="activeLegTab.set('onward')"
      >
        <span>\u{1F6EB} Onward Journey</span>
        <span class="sector-badge">{{ onw.portalUsed }}</span>
      </button>
      <button
        type="button"
        class="btn-sector-tab"
        [class.active]="activeLegTab() === 'return'"
        (click)="activeLegTab.set('return')"
      >
        <span>\u{1F6EC} Return Journey</span>
        <span class="sector-badge">{{ returnLeg()?.portalUsed || onw.portalUsed }}</span>
      </button>
    </div>

    <!-- 4. Two-Column Round-Trip Layout -->
    <div class="booking-layout-grid">
      <div class="layout-main-column">
        <!-- ONWARD JOURNEY SECTION -->
        @if (activeLegTab() === 'all' || activeLegTab() === 'onward') {
          <div class="journey-section-header">
            <span class="journey-pill onward">\u{1F6EB} Onward Journey</span>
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
                <span class="confirmed-tag">\u2713 {{ onw.reservationStatus }}</span>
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

          <!-- Onward Travellers & Add-ons -->
          <div class="booking-card passengers-card">
            <div class="card-header">
              <h3>\u{1F465} Onward Travellers &amp; Seat / Meal / Baggage</h3>
              <span class="pax-count-badge">{{ onw.passengers.length }} Traveller(s)</span>
            </div>
            <div class="passengers-list">
              @for (pax of onw.passengers; track pax.PaxId || $index) {
                <div class="pax-detail-box">
                  <div class="pax-top-bar">
                    <div class="pax-identity">
                      <span class="pax-avatar">{{ (pax.FirstName || 'P')[0] }}</span>
                      <div>
                        <strong class="pax-fullname">{{ pax.Title }} {{ pax.FirstName }} {{ pax.LastName }}</strong>
                        <span class="pax-type-tag">
                          {{ pax.PaxType === 1 ? 'Adult' : (pax.PaxType === 2 ? 'Child' : 'Infant') }}
                          &bull; {{ pax.Gender === 1 ? 'Male' : 'Female' }}
                        </span>
                      </div>
                    </div>
                    @if (pax.Ticket?.TicketNumber) {
                      <div class="ticket-num-badge">
                        <span class="t-lbl">Ticket No:</span>
                        <strong class="t-val mono">{{ pax.Ticket.TicketNumber }}</strong>
                      </div>
                    }
                  </div>
                  <div class="pax-ssr-grid">
                    <div class="ssr-pill" [class.assigned]="getPaxSeatSummary(pax).assigned">
                      <span class="ssr-ico">\u{1F4BA}</span>
                      <div>
                        <span class="ssr-lbl">Seat</span>
                        <strong class="ssr-val">{{ getPaxSeatSummary(pax).text }}</strong>
                      </div>
                    </div>
                    <div class="ssr-pill" [class.assigned]="getPaxBaggageSummary(pax).assigned">
                      <span class="ssr-ico">\u{1F9F3}</span>
                      <div>
                        <span class="ssr-lbl">Baggage</span>
                        <strong class="ssr-val">{{ getPaxBaggageSummary(pax).text }}</strong>
                      </div>
                    </div>
                    <div class="ssr-pill" [class.assigned]="getPaxMealSummary(pax).assigned">
                      <span class="ssr-ico">\u{1F371}</span>
                      <div>
                        <span class="ssr-lbl">Meal</span>
                        <strong class="ssr-val">{{ getPaxMealSummary(pax).text }}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- RETURN JOURNEY SECTION -->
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
                  <span class="confirmed-tag">\u2713 {{ ret.reservationStatus }}</span>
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

            <div class="booking-card passengers-card">
              <div class="card-header">
                <h3>\u{1F465} Return Travellers &amp; Seat / Meal / Baggage</h3>
                <span class="pax-count-badge">{{ ret.passengers.length }} Traveller(s)</span>
              </div>
              <div class="passengers-list">
                @for (pax of ret.passengers; track pax.PaxId || $index) {
                  <div class="pax-detail-box">
                    <div class="pax-top-bar">
                      <div class="pax-identity">
                        <span class="pax-avatar">{{ (pax.FirstName || 'P')[0] }}</span>
                        <div>
                          <strong class="pax-fullname">{{ pax.Title }} {{ pax.FirstName }} {{ pax.LastName }}</strong>
                          <span class="pax-type-tag">
                            {{ pax.PaxType === 1 ? 'Adult' : (pax.PaxType === 2 ? 'Child' : 'Infant') }}
                            &bull; {{ pax.Gender === 1 ? 'Male' : 'Female' }}
                          </span>
                        </div>
                      </div>
                      @if (pax.Ticket?.TicketNumber) {
                        <div class="ticket-num-badge">
                          <span class="t-lbl">Ticket No:</span>
                          <strong class="t-val mono">{{ pax.Ticket.TicketNumber }}</strong>
                        </div>
                      }
                    </div>
                    <div class="pax-ssr-grid">
                      <div class="ssr-pill" [class.assigned]="getPaxSeatSummary(pax).assigned">
                        <span class="ssr-ico">\u{1F4BA}</span>
                        <div>
                          <span class="ssr-lbl">Seat</span>
                          <strong class="ssr-val">{{ getPaxSeatSummary(pax).text }}</strong>
                        </div>
                      </div>
                      <div class="ssr-pill" [class.assigned]="getPaxBaggageSummary(pax).assigned">
                        <span class="ssr-ico">\u{1F9F3}</span>
                        <div>
                          <span class="ssr-lbl">Baggage</span>
                          <strong class="ssr-val">{{ getPaxBaggageSummary(pax).text }}</strong>
                        </div>
                      </div>
                      <div class="ssr-pill" [class.assigned]="getPaxMealSummary(pax).assigned">
                        <span class="ssr-ico">\u{1F371}</span>
                        <div>
                          <span class="ssr-lbl">Meal</span>
                          <strong class="ssr-val">{{ getPaxMealSummary(pax).text }}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          } @else {
            <div class="booking-card empty-return-card">
              <h3>\u{1F6EC} Return Journey Details</h3>
              <p>
                Return ticket details were not returned separately by <code>/getTicketData</code>.
                @if (returnTraceId()) {
                  <span>Return Trace ID: <code>{{ returnTraceId() }}</code></span>
                }
              </p>
            </div>
          }
        }
      </div>

      <!-- Right Sidebar: Combined Fare Summary & Developer Payload -->
      <aside class="layout-sidebar">
        <div class="booking-card fare-card">
          <h3>\u{1F4B3} Round-Trip Fare Summary</h3>
          <div class="fare-rows">
            <div class="fare-row">
              <span>Base Fare (Onward + Return)</span>
              <strong>{{ combinedFare().baseFare | currencyFormat: combinedFare().currency }}</strong>
            </div>
            <div class="fare-row">
              <span>Taxes &amp; Surcharges</span>
              <strong>{{ combinedFare().tax | currencyFormat: combinedFare().currency }}</strong>
            </div>
            @if (combinedFare().extraBaggage > 0) {
              <div class="fare-row">
                <span>Excess Baggage</span>
                <strong>{{ combinedFare().extraBaggage | currencyFormat: combinedFare().currency }}</strong>
              </div>
            }
            @if (combinedFare().mealCharges > 0) {
              <div class="fare-row">
                <span>In-Flight Meals</span>
                <strong>{{ combinedFare().mealCharges | currencyFormat: combinedFare().currency }}</strong>
              </div>
            }
            @if (combinedFare().seatCharges > 0) {
              <div class="fare-row">
                <span>Seat Selection</span>
                <strong>{{ combinedFare().seatCharges | currencyFormat: combinedFare().currency }}</strong>
              </div>
            }
            @if (combinedFare().discount > 0) {
              <div class="fare-row discount">
                <span>Discount</span>
                <strong>-{{ combinedFare().discount | currencyFormat: combinedFare().currency }}</strong>
              </div>
            }
            <div class="fare-total-row">
              <span>Total Paid</span>
              <strong>{{ combinedFare().publishedFare | currencyFormat: combinedFare().currency }}</strong>
            </div>
          </div>

          @if (onw.gst; as gst) {
            <div class="gst-summary-box">
              <h4>\u{1F3E2} GST Details</h4>
              <p><strong>{{ gst.companyName }}</strong></p>
              <p class="mono">GSTIN: {{ gst.gstNumber }}</p>
            </div>
          }
        </div>

        <div class="booking-card debug-card">
          <div class="debug-header">
            <span>\u{1F50D} Raw Ticket Response</span>
            <button type="button" class="btn-mini" (click)="toggleJson()">
              {{ showRawJson() ? 'Hide' : 'Show' }}
            </button>
          </div>
          @if (showRawJson()) {
            <div class="debug-actions">
              <button type="button" class="btn-mini" (click)="copyJson()">
                {{ copiedJson() ? '\u2713 Copied' : 'Copy JSON' }}
              </button>
            </div>
            <pre class="json-pre"><code>{{ rawJsonString() }}</code></pre>
          }
        </div>
      </aside>
    </div>
  }
</div>
`, styles: ["/* src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.scss */\n.rt-booking-final-container {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family: var(--font-family-base);\n  color: var(--text-main);\n}\n.booking-loading-card,\n.booking-error-banner {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-radius: 14px;\n  padding: 2rem;\n  text-align: center;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 1.5rem;\n}\n.booking-loading-card .loading-spinner,\n.booking-error-banner .loading-spinner {\n  width: 38px;\n  height: 38px;\n  border: 3px solid var(--color-primary-light);\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  margin: 0 auto 1rem;\n  animation: rtSpin 0.8s linear infinite;\n}\n.booking-loading-card .btn-retry,\n.booking-error-banner .btn-retry {\n  margin-top: 0.75rem;\n  padding: 0.55rem 1.15rem;\n  border: none;\n  border-radius: 8px;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  font-weight: 700;\n  cursor: pointer;\n}\n.confirmation-hero-banner {\n  background: var(--bg-card);\n  border: 1px solid var(--color-primary-border);\n  border-radius: 14px;\n  padding: 1.5rem;\n  margin-bottom: 1.25rem;\n  box-shadow: var(--shadow-sm);\n}\n.confirmation-hero-banner .hero-status-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.confirmation-hero-banner .hero-status-row .status-check-circle {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--color-success);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.35rem;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.confirmation-hero-banner .hero-status-row .badge-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.35rem;\n}\n.confirmation-hero-banner .hero-status-row .badge-row .status-badge.success {\n  background: color-mix(in srgb, var(--color-success) 14%, transparent);\n  color: var(--color-success);\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 800;\n}\n.confirmation-hero-banner .hero-status-row .badge-row .portal-badge {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  padding: 0.2rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 800;\n}\n.confirmation-hero-banner .hero-status-row h1 {\n  margin: 0 0 0.25rem;\n  font-size: 1.35rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.confirmation-hero-banner .hero-status-row .hero-subtitle {\n  margin: 0;\n  font-size: 0.88rem;\n  color: var(--text-muted);\n}\n.confirmation-hero-banner .quick-ref-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: 0.75rem;\n  padding-top: 1rem;\n  border-top: 1px solid var(--border-light);\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item {\n  background: var(--color-primary-subtle);\n  border: 1px solid var(--border-light);\n  border-radius: 10px;\n  padding: 0.65rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .ref-label {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-transform: uppercase;\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .pnr-val-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.4rem;\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .pnr-code {\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n  font-family: monospace;\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .btn-copy-pnr {\n  border: 1px solid var(--color-primary-border);\n  background: var(--bg-card);\n  color: var(--color-primary);\n  border-radius: 6px;\n  padding: 0.15rem 0.45rem;\n  font-size: 0.7rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .ref-val {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-title);\n}\n.confirmation-hero-banner .quick-ref-strip .ref-item .ref-val.price {\n  font-size: 1.08rem;\n  color: var(--color-primary-dark);\n  font-weight: 800;\n}\n.ticket-action-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.ticket-action-bar .left-actions,\n.ticket-action-bar .right-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n}\n.ticket-action-bar .btn-action {\n  padding: 0.6rem 1rem;\n  border-radius: 9px;\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1px solid var(--border-light);\n  background: var(--bg-card);\n  color: var(--text-title);\n  transition: all 0.15s ease;\n}\n.ticket-action-bar .btn-action.primary {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border-color: var(--color-primary-dark);\n}\n.ticket-action-bar .btn-action.primary:hover {\n  box-shadow: var(--shadow-hover);\n}\n.ticket-action-bar .btn-action.secondary {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border-color: var(--color-primary-border);\n}\n.ticket-action-bar .btn-action.outline:hover {\n  border-color: var(--color-primary);\n  color: var(--color-primary);\n}\n.sector-tabs-bar {\n  display: flex;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n  background: var(--bg-tabs);\n  padding: 0.28rem;\n  border-radius: 10px;\n  border: 1px solid var(--border-light);\n}\n.sector-tabs-bar .btn-sector-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.85rem;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 0.84rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.16s ease;\n}\n.sector-tabs-bar .btn-sector-tab.active {\n  background: var(--primary-soft-gradient);\n  color: var(--color-primary-dark);\n  border-color: var(--color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 12%, transparent);\n}\n.sector-tabs-bar .btn-sector-tab.active .sector-badge {\n  background: var(--bg-card);\n  color: var(--color-primary);\n}\n.sector-tabs-bar .btn-sector-tab .sector-badge {\n  font-size: 0.68rem;\n  font-weight: 800;\n  padding: 0.12rem 0.45rem;\n  border-radius: 999px;\n  background: var(--border-light);\n  color: var(--text-sub);\n}\n.booking-layout-grid {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.25rem;\n  align-items: start;\n}\n@media (max-width: 920px) {\n  .booking-layout-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.journey-section-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 0.25rem 0 0.75rem;\n}\n.journey-section-header.return {\n  margin-top: 1.5rem;\n}\n.journey-section-header .journey-pill {\n  padding: 0.35rem 0.85rem;\n  border-radius: 999px;\n  font-size: 0.8rem;\n  font-weight: 800;\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n}\n.journey-section-header .journey-pill.return {\n  background: color-mix(in srgb, var(--color-return) 12%, transparent);\n  color: var(--color-return);\n  border-color: color-mix(in srgb, var(--color-return) 35%, transparent);\n}\n.journey-section-header .journey-pnr {\n  font-size: 0.84rem;\n  color: var(--text-muted);\n}\n.journey-section-header .journey-pnr strong {\n  color: var(--color-primary-dark);\n  font-family: monospace;\n}\n.booking-card {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-radius: 12px;\n  padding: 1.15rem 1.25rem;\n  margin-bottom: 1rem;\n  box-shadow: var(--shadow-sm);\n}\n.booking-card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.booking-card .card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.booking-card .card-header .airline-brand {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.booking-card .card-header .airline-brand .airline-icon {\n  font-size: 1.3rem;\n}\n.booking-card .card-header .airline-brand .airline-name {\n  margin: 0;\n  font-size: 0.98rem;\n}\n.booking-card .card-header .airline-brand .flight-meta-sub {\n  font-size: 0.78rem;\n  color: var(--text-muted);\n}\n.booking-card .card-header .confirmed-tag,\n.booking-card .card-header .pax-count-badge {\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n}\n.route-timeline {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  gap: 1rem;\n  align-items: center;\n  padding: 0.75rem 0;\n}\n.route-timeline .stop-point {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.route-timeline .stop-point.arrival {\n  text-align: right;\n}\n.route-timeline .stop-point .stop-time {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.route-timeline .stop-point .stop-date {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n}\n.route-timeline .stop-point .stop-city {\n  font-size: 0.85rem;\n  color: var(--text-main);\n}\n.route-timeline .flight-duration-track {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  min-width: 110px;\n}\n.route-timeline .flight-duration-track .duration-label {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.route-timeline .flight-duration-track .duration-line {\n  width: 100%;\n  height: 2px;\n  background: var(--color-primary-border);\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.route-timeline .flight-duration-track .duration-line .plane-icon {\n  background: var(--bg-card);\n  padding: 0 0.35rem;\n  color: var(--color-primary);\n  font-size: 0.85rem;\n}\n.route-timeline .flight-duration-track .nonstop-pill {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n}\n.baggage-allowance-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px dashed var(--border-light);\n}\n.baggage-allowance-bar .bag-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  color: var(--text-sub);\n  background: var(--bg-subtle);\n  padding: 0.3rem 0.65rem;\n  border-radius: 6px;\n}\n.passengers-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.passengers-list .pax-detail-box {\n  border: 1px solid var(--border-light);\n  border-radius: 10px;\n  padding: 0.85rem 1rem;\n  background: var(--bg-subtle);\n}\n.passengers-list .pax-detail-box .pax-top-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.65rem;\n}\n.passengers-list .pax-detail-box .pax-top-bar .pax-identity {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.passengers-list .pax-detail-box .pax-top-bar .pax-identity .pax-avatar {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 0.82rem;\n}\n.passengers-list .pax-detail-box .pax-top-bar .pax-identity .pax-fullname {\n  display: block;\n  font-size: 0.9rem;\n  color: var(--text-title);\n}\n.passengers-list .pax-detail-box .pax-top-bar .pax-identity .pax-type-tag {\n  font-size: 0.74rem;\n  color: var(--text-muted);\n}\n.passengers-list .pax-detail-box .pax-top-bar .ticket-num-badge {\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-radius: 6px;\n  padding: 0.2rem 0.55rem;\n  font-size: 0.75rem;\n}\n.passengers-list .pax-detail-box .pax-top-bar .ticket-num-badge .t-lbl {\n  color: var(--text-muted);\n  margin-right: 0.3rem;\n}\n.passengers-list .pax-detail-box .pax-top-bar .ticket-num-badge .t-val {\n  color: var(--color-primary-dark);\n  font-family: monospace;\n}\n.passengers-list .pax-detail-box .pax-ssr-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.5rem;\n}\n@media (max-width: 640px) {\n  .passengers-list .pax-detail-box .pax-ssr-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.passengers-list .pax-detail-box .pax-ssr-grid .ssr-pill {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: var(--bg-card);\n  border: 1px solid var(--border-light);\n  border-radius: 8px;\n  padding: 0.45rem 0.65rem;\n}\n.passengers-list .pax-detail-box .pax-ssr-grid .ssr-pill.assigned {\n  border-color: var(--color-primary-border);\n  background: var(--color-primary-subtle);\n}\n.passengers-list .pax-detail-box .pax-ssr-grid .ssr-pill .ssr-lbl {\n  display: block;\n  font-size: 0.68rem;\n  color: var(--text-muted);\n}\n.passengers-list .pax-detail-box .pax-ssr-grid .ssr-pill .ssr-val {\n  font-size: 0.78rem;\n  color: var(--text-title);\n}\n.fare-card h3 {\n  margin: 0 0 0.85rem;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.fare-card .fare-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.fare-card .fare-rows .fare-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.85rem;\n  color: var(--text-sub);\n}\n.fare-card .fare-rows .fare-row.discount strong {\n  color: var(--color-success);\n}\n.fare-card .fare-rows .fare-total-row {\n  display: flex;\n  justify-content: space-between;\n  padding-top: 0.75rem;\n  margin-top: 0.35rem;\n  border-top: 1px solid var(--border-light);\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: var(--color-primary-dark);\n}\n.fare-card .gst-summary-box {\n  margin-top: 1rem;\n  padding-top: 0.85rem;\n  border-top: 1px dashed var(--border-light);\n  font-size: 0.8rem;\n}\n.fare-card .gst-summary-box h4 {\n  margin: 0 0 0.35rem;\n  font-size: 0.85rem;\n}\n.fare-card .gst-summary-box p {\n  margin: 0.15rem 0;\n}\n.debug-card .debug-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.debug-card .btn-mini {\n  border: 1px solid var(--color-primary-border);\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  border-radius: 6px;\n  padding: 0.2rem 0.55rem;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.debug-card .debug-actions {\n  margin-top: 0.5rem;\n}\n.debug-card .json-pre {\n  margin: 0.65rem 0 0;\n  max-height: 300px;\n  overflow: auto;\n  background: #0f172a;\n  color: #e2e8f0;\n  padding: 0.75rem;\n  border-radius: 8px;\n  font-size: 0.72rem;\n}\n@keyframes rtSpin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=round-trip-booking-final.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoundTripBookingFinalComponent, { className: "RoundTripBookingFinalComponent", filePath: "src/app/features/flights/round-trip-booking-final/round-trip-booking-final.component.ts", lineNumber: 44 });
})();
export {
  RoundTripBookingFinalComponent
};
//# debugId=cc73f7ed-2d3e-54e8-b858-3398730101b1
//# sourceMappingURL=chunk-2UHV2VU5.js.map
