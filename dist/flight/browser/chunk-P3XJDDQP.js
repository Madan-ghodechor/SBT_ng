import {
  ClickOutsideDirective,
  DurationPipe,
  PhoneInputComponent,
  TboBaggageSelectionComponent,
  TboMealSelectionComponent,
  UapiBaggageSelectionComponent,
  UapiMealSelectionComponent
} from "./chunk-PTLXTEC3.js";
import "./chunk-RWVE36FT.js";
import "./chunk-APBDXUQP.js";
import {
  LoadingSpinnerComponent
} from "./chunk-WW55GWZT.js";
import {
  AppValidators
} from "./chunk-CFEFHHGC.js";
import {
  EnvironmentService,
  FareSummarySidebarComponent
} from "./chunk-JA6UFPRQ.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-VHJWPRVI.js";
import {
  FlightService,
  POPULAR_AIRPORTS_FALLBACK
} from "./chunk-HCO4Q4FM.js";
import "./chunk-L5FZKIJX.js";
import {
  CurrencyFormatPipe
} from "./chunk-TK2NVON2.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-JS7G5TJL.js";
import {
  CommonModule,
  UpperCasePipe
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  merge,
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
  ɵɵpureFunction1,
  ɵɵpureFunction5,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate5,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-R7SIHSNF.js";

// src/app/features/flights/round-trip-details/round-trip-details.component.ts
var _c0 = (a0) => ({ label: "RETURN", kind: "return", offer: a0 });
var _c1 = (a0) => ({ label: "ONWARD", kind: "onward", offer: a0 });
var _c2 = () => ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
var _c3 = (a0, a1, a2, a3, a4) => ({ flightNumber: a0, airlineCode: a1, airlineName: a2, origin: a3, destination: a4 });
var _forTrack0 = ($index, $item) => $item.flightNumber + $index;
function RoundTripDetailsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275pipe(1, "uppercase");
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.fillAllTestData());
    });
    \u0275\u0275elementStart(2, "span", 31);
    \u0275\u0275text(3, "\u26A1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5, "Fill User & GST");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 33);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "uppercase");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", "[" + \u0275\u0275pipeBind1(1, 2, ctx_r2.currentEnv()) + "] One-click auto-fill traveller & GST details");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, ctx_r2.currentEnv()));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onPrevStep());
    });
    \u0275\u0275elementStart(1, "span", 18);
    \u0275\u0275text(2, "\u2190");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4, "Prev");
    \u0275\u0275elementEnd()();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "button", 172);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.activeItinerarySector.set("onward"));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 173);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 172);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_9_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.activeItinerarySector.set("return"));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 173);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rf_r7 = ctx;
    const f_r8 = \u0275\u0275nextContext(2);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeItinerarySector() === "onward");
    \u0275\u0275attribute("aria-selected", ctx_r2.activeItinerarySector() === "onward");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EB} Onward: ", f_r8.segments[0].departureAirport.code, " \u2192 ", f_r8.segments[f_r8.segments.length - 1].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", f_r8.segments[0].airlineCode, " ", f_r8.segments[0].flightNumber);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeItinerarySector() === "return");
    \u0275\u0275attribute("aria-selected", ctx_r2.activeItinerarySector() === "return");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EC} Return: ", rf_r7.segments[0].departureAirport.code, " \u2192 ", rf_r7.segments[rf_r7.segments.length - 1].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", rf_r7.segments[0].airlineCode, " ", rf_r7.segments[0].flightNumber);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275element(1, "span", 174);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const leg_r9 = \u0275\u0275readContextLet(10);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatTerminal(leg_r9.offer.segments[0].departureAirport.terminal), " ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275element(1, "span", 174);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const leg_r9 = \u0275\u0275readContextLet(10);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatTerminal(leg_r9.offer.segments[leg_r9.offer.segments.length - 1].arrivalAirport.terminal), " ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 181)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const seg_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u23F1 Layover in ", seg_r10.arrivalAirport.city, " (", seg_r10.arrivalAirport.code, "): Change of planes");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 175)(1, "div", 176)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 177);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 178)(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 179);
    \u0275\u0275text(10, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 180);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_For_2_Conditional_15_Template, 3, 2, "div", 181);
  }
  if (rf & 2) {
    const seg_r10 = ctx.$implicit;
    const \u0275$index_269_r11 = ctx.$index;
    const \u0275$count_269_r12 = ctx.$count;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("Leg ", \u0275$index_269_r11 + 1, ": ", seg_r10.airlineName, " (", seg_r10.flightNumber, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(seg_r10.aircraft);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", seg_r10.departureAirport.code, " (", seg_r10.departureTime, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", seg_r10.arrivalAirport.code, " (", seg_r10.arrivalTime, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", seg_r10.durationMinutes, "m)");
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_269_r11 === \u0275$count_269_r12 - 1) ? 15 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275repeaterCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_For_2_Template, 16, 10, null, null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const leg_r9 = \u0275\u0275readContextLet(10);
    \u0275\u0275advance();
    \u0275\u0275repeater(leg_r9.offer.segments);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Email address is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid email address (e.g. traveller@example.com) ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.passengerForm.get("contactEmail")?.hasError("required") ? 1 : 2);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Mobile number is required for flight SMS updates ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid 10-digit mobile number (starts with 6-9) ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.primaryContactPhone() ? 1 : 2);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 223);
    \u0275\u0275element(1, "polyline", 224);
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 222);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_For_2_Template_div_click_0_listener() {
      const opt_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const \u0275$index_446_r14 = \u0275\u0275nextContext(2).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectTitle(\u0275$index_446_r14, opt_r16));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_For_2_Conditional_3_Template, 2, 0, "svg", 223);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r16 = ctx.$implicit;
    const passenger_r17 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("selected", passenger_r17.get("title")?.value === opt_r16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r16);
    \u0275\u0275advance();
    \u0275\u0275conditional(passenger_r17.get("title")?.value === opt_r16 ? 3 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 220);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275repeaterCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_For_2_Template, 4, 4, "div", 221, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const passenger_r17 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.getTitleOptions(passenger_r17.get("type")?.value));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1, "Title is required");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " First name is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " First name must be at least 2 characters ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Only English letters and spaces allowed ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_2_Template, 1, 0)(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const passenger_r17 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(passenger_r17.get("firstName")?.hasError("required") ? 1 : passenger_r17.get("firstName")?.hasError("minlength") ? 2 : 3);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Last name is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Last name must be at least 2 characters ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Only English letters and spaces allowed ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_2_Template, 1, 0)(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const passenger_r17 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(passenger_r17.get("lastName")?.hasError("required") ? 1 : passenger_r17.get("lastName")?.hasError("minlength") ? 2 : 3);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 223);
    \u0275\u0275element(1, "polyline", 224);
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 222);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_For_2_Template_div_click_0_listener() {
      const opt_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const \u0275$index_446_r14 = \u0275\u0275nextContext(2).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectGender(\u0275$index_446_r14, opt_r19));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_For_2_Conditional_3_Template, 2, 0, "svg", 223);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r19 = ctx.$implicit;
    const passenger_r17 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("selected", passenger_r17.get("gender")?.value === opt_r19);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r19);
    \u0275\u0275advance();
    \u0275\u0275conditional(passenger_r17.get("gender")?.value === opt_r19 ? 3 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 220);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275repeaterCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_For_2_Template, 4, 4, "div", 221, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.genderOptions);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1, "Gender is required");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 215);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 225);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_78_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const \u0275$index_446_r14 = \u0275\u0275nextContext().$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearDob(\u0275$index_446_r14, $event));
    });
    \u0275\u0275text(1, "\xD7");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 250);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_22_Template_button_click_0_listener($event) {
      const dec_r25 = \u0275\u0275restoreView(_r24).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.jumpDobDecade(dec_r25, $event));
    });
    \u0275\u0275elementStart(1, "span", 251);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 252);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dec_r25 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275classProp("active", ctx_r2.dobViewYear() >= dec_r25 && ctx_r2.dobViewYear() < dec_r25 + 10);
    \u0275\u0275property("title", dec_r25 + "s: " + ctx_r2.getDecadeAgeRange(dec_r25));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", dec_r25, "s");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r2.getDecadeAgeRange(dec_r25), ")");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 253);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dayName_r26 = ctx.$implicit;
    const \u0275$index_692_r27 = ctx.$index;
    \u0275\u0275classProp("weekend", \u0275$index_692_r27 === 0 || \u0275$index_692_r27 === 6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dayName_r26);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 254);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 256);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const cell_r29 = \u0275\u0275nextContext().$implicit;
      const \u0275$index_446_r14 = \u0275\u0275nextContext(3).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectDobDate(\u0275$index_446_r14, cell_r29.fullDateString));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r29 = \u0275\u0275nextContext().$implicit;
    const \u0275$index_446_r14 = \u0275\u0275nextContext(3).$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r2.isDobSelected(\u0275$index_446_r14, cell_r29.fullDateString))("today", cell_r29.isToday)("disabled", cell_r29.isDisabled);
    \u0275\u0275property("disabled", cell_r29.isDisabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cell_r29.dayNumber, " ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Conditional_0_Template, 1, 0, "span", 254)(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Conditional_1_Template, 2, 8, "button", 255);
  }
  if (rf & 2) {
    const cell_r29 = ctx.$implicit;
    \u0275\u0275conditional(cell_r29.dayNumber === null ? 0 : 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 234)(1, "button", 235);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.prevDobMonth($event));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 236);
    \u0275\u0275element(3, "polyline", 237);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 238)(5, "button", 239);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.setDobViewMode("months", $event));
    });
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(8, "svg", 240);
    \u0275\u0275element(9, "polyline", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(10, "button", 241);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.setDobViewMode("years", $event));
    });
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 242);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(15, "svg", 240);
    \u0275\u0275element(16, "polyline", 96);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(17, "button", 243);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template_button_click_17_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.nextDobMonth($event));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(18, "svg", 236);
    \u0275\u0275element(19, "polyline", 244);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(20, "div", 245);
    \u0275\u0275repeaterCreate(21, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_22_Template, 5, 5, "button", 246, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 247);
    \u0275\u0275repeaterCreate(24, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_25_Template, 2, 3, "span", 248, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 249);
    \u0275\u0275repeaterCreate(27, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_For_28_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.dobMonths[ctx_r2.dobViewMonth()]);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.dobViewYear());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r2.getYearAge(ctx_r2.dobViewYear()), ")");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r2.canDobGoNext());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.dobDecades);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(4, _c2));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.dobDaysCells());
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 262);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_For_10_Template_button_click_0_listener($event) {
      const \u0275$index_723_r32 = \u0275\u0275restoreView(_r31).$index;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.pickDobMonth(\u0275$index_723_r32, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r33 = ctx.$implicit;
    const \u0275$index_723_r32 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275classProp("active", ctx_r2.dobViewMonth() === \u0275$index_723_r32);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r33.slice(0, 3), " ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 257)(1, "button", 258);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.setDobViewMode("days", $event));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 128);
    \u0275\u0275element(3, "polyline", 237);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Days");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 259);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 260);
    \u0275\u0275repeaterCreate(9, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_For_10_Template, 2, 3, "button", 261, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Select Month \u2022 ", ctx_r2.dobViewYear());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.dobMonths);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 266);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_For_11_Template_button_click_0_listener($event) {
      const y_r36 = \u0275\u0275restoreView(_r35).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.pickDobYear(y_r36, $event));
    });
    \u0275\u0275elementStart(1, "span", 267);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 268);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const y_r36 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275classProp("active", ctx_r2.dobViewYear() === y_r36);
    \u0275\u0275property("title", y_r36 + " (" + ctx_r2.getYearAge(y_r36) + ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(y_r36);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getYearAge(y_r36));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 257)(1, "button", 258);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.setDobViewMode("days", $event));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 128);
    \u0275\u0275element(3, "polyline", 237);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Days");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 259);
    \u0275\u0275text(7, "Select Birth Year");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 263)(9, "div", 264);
    \u0275\u0275repeaterCreate(10, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_For_11_Template, 5, 5, "button", 265, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.dobYears);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 269);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx, ")");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 229)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_6_Conditional_3_Template, 2, 1, "span", 269);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const dobVal_r37 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatDobDisplay(dobVal_r37));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.getDobAge(dobVal_r37)) ? 3 : -1, tmp_19_0);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 230);
    \u0275\u0275text(1, "Viewing: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 270);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r2.dobMonths[ctx_r2.dobViewMonth()].slice(0, 3), " ", ctx_r2.dobViewYear());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r2.getYearAge(ctx_r2.dobViewYear()), ")");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 271);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_9_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r38);
      const \u0275$index_446_r14 = \u0275\u0275nextContext(2).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearDob(\u0275$index_446_r14, $event));
    });
    \u0275\u0275text(1, "Clear");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 226);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_1_Template, 29, 5);
    \u0275\u0275conditionalCreate(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_2_Template, 11, 1);
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_3_Template, 12, 0);
    \u0275\u0275elementStart(4, "div", 227)(5, "div", 228);
    \u0275\u0275conditionalCreate(6, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_6_Template, 4, 2, "span", 229)(7, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_7_Template, 6, 3, "span", 230);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 231);
    \u0275\u0275conditionalCreate(9, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Conditional_9_Template, 2, 0, "button", 232);
    \u0275\u0275elementStart(10, "button", 233);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.closeSelects());
    });
    \u0275\u0275text(11, "Done");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const passenger_r17 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.dobViewMode() === "days" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.dobViewMode() === "months" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.dobViewMode() === "years" ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_19_0 = passenger_r17.get("dateOfBirth")?.value) ? 6 : 7, tmp_19_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(passenger_r17.get("dateOfBirth")?.value ? 9 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1, "DOB required");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 129)(1, "div", 182)(2, "div", 183)(3, "span", 184);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 185)(6, "strong", 186);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 187);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "div", 188);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(11, "svg", 189);
    \u0275\u0275element(12, "circle", 70)(13, "line", 149)(14, "line", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Name must match government-issued photo ID (Passport / Aadhaar / Voter ID). Title & Gender cannot be altered after ticket issuance.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 190)(18, "div", 191)(19, "div", 192)(20, "label");
    \u0275\u0275text(21, "Title ");
    \u0275\u0275elementStart(22, "span", 112);
    \u0275\u0275text(23, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 193);
    \u0275\u0275listener("clickOutside", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_div_clickOutside_24_listener() {
      const \u0275$index_446_r14 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.closeSelectIfOpen("title-" + \u0275$index_446_r14));
    });
    \u0275\u0275elementStart(25, "button", 194);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_button_click_25_listener($event) {
      const \u0275$index_446_r14 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleSelect("title-" + \u0275$index_446_r14, $event));
    });
    \u0275\u0275elementStart(26, "span", 195);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(28, "svg", 196);
    \u0275\u0275element(29, "polyline", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_30_Template, 3, 0, "div", 197);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(31, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_31_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(32, "div", 198)(33, "label");
    \u0275\u0275text(34, "First & Middle Name ");
    \u0275\u0275elementStart(35, "span", 112);
    \u0275\u0275text(36, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "input", 199);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(38, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_38_Template, 4, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 200)(40, "label");
    \u0275\u0275text(41, "Last Name / Surname ");
    \u0275\u0275elementStart(42, "span", 112);
    \u0275\u0275text(43, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "input", 201);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(45, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_45_Template, 4, 1, "span", 116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 202)(47, "div", 203)(48, "label");
    \u0275\u0275text(49, "Gender ");
    \u0275\u0275elementStart(50, "span", 112);
    \u0275\u0275text(51, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 193);
    \u0275\u0275listener("clickOutside", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_div_clickOutside_52_listener() {
      const \u0275$index_446_r14 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.closeSelectIfOpen("gender-" + \u0275$index_446_r14));
    });
    \u0275\u0275elementStart(53, "button", 194);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_button_click_53_listener($event) {
      const \u0275$index_446_r14 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleSelect("gender-" + \u0275$index_446_r14, $event));
    });
    \u0275\u0275elementStart(54, "span", 195);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(56, "svg", 196);
    \u0275\u0275element(57, "polyline", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(58, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_58_Template, 3, 0, "div", 197);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(59, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_59_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(60, "div", 204)(61, "label");
    \u0275\u0275text(62, "Date of Birth ");
    \u0275\u0275elementStart(63, "span", 112);
    \u0275\u0275text(64, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 205);
    \u0275\u0275listener("clickOutside", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_div_clickOutside_65_listener() {
      const \u0275$index_446_r14 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.closeSelectIfOpen("dob-" + \u0275$index_446_r14));
    });
    \u0275\u0275elementStart(66, "div", 206);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template_div_click_66_listener($event) {
      const ctx_r19 = \u0275\u0275restoreView(_r13);
      const passenger_r17 = ctx_r19.$implicit;
      const \u0275$index_446_r14 = ctx_r19.$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openDobCalendar(\u0275$index_446_r14, passenger_r17.get("dateOfBirth")?.value, $event));
    });
    \u0275\u0275elementStart(67, "div", 207);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(68, "svg", 208);
    \u0275\u0275element(69, "rect", 209)(70, "line", 210)(71, "line", 211)(72, "line", 212);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(73, "div", 213)(74, "span", 214);
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(76, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_76_Template, 2, 1, "span", 215);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "div", 216);
    \u0275\u0275conditionalCreate(78, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_78_Template, 2, 0, "button", 217);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(79, "svg", 218);
    \u0275\u0275element(80, "polyline", 96);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(81, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_81_Template, 12, 5, "div", 219);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(82, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Conditional_82_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_42_0;
    const passenger_r17 = ctx.$implicit;
    const \u0275$index_446_r14 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroupName", \u0275$index_446_r14);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275$index_446_r14 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Passenger ", \u0275$index_446_r14 + 1);
    \u0275\u0275advance();
    \u0275\u0275classProp("child", passenger_r17.get("type")?.value === "CHILD")("infant", passenger_r17.get("type")?.value === "INFANT");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", passenger_r17.get("type")?.value === "CHILD" ? "Child (2-12 yrs)" : passenger_r17.get("type")?.value === "INFANT" ? "Infant (<2 yrs)" : "Adult (12+ yrs)", " ");
    \u0275\u0275advance(16);
    \u0275\u0275classProp("is-open", ctx_r2.openSelectKey() === "title-" + \u0275$index_446_r14)("is-invalid", (ctx_r2.passengerFormSubmitted() || passenger_r17.get("title")?.touched || passenger_r17.get("title")?.dirty) && passenger_r17.get("title")?.invalid);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(passenger_r17.get("title")?.value || "Select");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.openSelectKey() === "title-" + \u0275$index_446_r14 ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || passenger_r17.get("title")?.touched || passenger_r17.get("title")?.dirty) && passenger_r17.get("title")?.invalid ? 31 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", (ctx_r2.passengerFormSubmitted() || passenger_r17.get("firstName")?.touched || passenger_r17.get("firstName")?.dirty) && passenger_r17.get("firstName")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || passenger_r17.get("firstName")?.touched || passenger_r17.get("firstName")?.dirty) && passenger_r17.get("firstName")?.invalid ? 38 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", (ctx_r2.passengerFormSubmitted() || passenger_r17.get("lastName")?.touched || passenger_r17.get("lastName")?.dirty) && passenger_r17.get("lastName")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || passenger_r17.get("lastName")?.touched || passenger_r17.get("lastName")?.dirty) && passenger_r17.get("lastName")?.invalid ? 45 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("is-open", ctx_r2.openSelectKey() === "gender-" + \u0275$index_446_r14)("is-invalid", (ctx_r2.passengerFormSubmitted() || passenger_r17.get("gender")?.touched || passenger_r17.get("gender")?.dirty) && passenger_r17.get("gender")?.invalid);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(passenger_r17.get("gender")?.value || "Select");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.openSelectKey() === "gender-" + \u0275$index_446_r14 ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || passenger_r17.get("gender")?.touched || passenger_r17.get("gender")?.dirty) && passenger_r17.get("gender")?.invalid ? 59 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("is-open", ctx_r2.openSelectKey() === "dob-" + \u0275$index_446_r14)("has-value", !!passenger_r17.get("dateOfBirth")?.value)("is-invalid", ctx_r2.passengerFormSubmitted() && passenger_r17.get("dateOfBirth")?.invalid);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("placeholder", !passenger_r17.get("dateOfBirth")?.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatDobDisplay(passenger_r17.get("dateOfBirth")?.value), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_42_0 = ctx_r2.getDobAge(passenger_r17.get("dateOfBirth")?.value)) ? 76 : -1, tmp_42_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(passenger_r17.get("dateOfBirth")?.value ? 78 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("chevron-open", ctx_r2.openSelectKey() === "dob-" + \u0275$index_446_r14);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.openSelectKey() === "dob-" + \u0275$index_446_r14 ? 81 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || passenger_r17.get("dateOfBirth")?.touched) && passenger_r17.get("dateOfBirth")?.invalid ? 82 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_204_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1, "Enter a valid 15-character GSTIN (e.g. 07AAAAA0000A1Z5)");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Registered company name is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Company name must be at least 2 characters ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid company name ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_2_Template, 1, 0)(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.gstForm.get("companyName")?.hasError("required") ? 1 : ctx_r2.gstForm.get("companyName")?.hasError("minlength") ? 2 : 3);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Registered GST office address is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Address must be at least 5 characters ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid registered address ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_2_Template, 1, 0)(3, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.gstForm.get("companyAddress")?.hasError("required") ? 1 : ctx_r2.gstForm.get("companyAddress")?.hasError("minlength") ? 2 : 3);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Registered business contact number is required ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid 10-digit contact number starting with 6-9 ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Conditional_1_Template, 1, 0)(2, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.gstContactPhone() ? 1 : 2);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "div", 37)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6, "Round Trip");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 39);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_9_Template, 11, 14, "div", 40);
    \u0275\u0275declareLet(10);
    \u0275\u0275elementStart(11, "div", 41)(12, "div", 42)(13, "div", 43)(14, "div", 44)(15, "span", 45);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "h3");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "span", 46);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 47)(22, "span", 48);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 49);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 50)(27, "div", 51)(28, "div", 52)(29, "img", 53);
    \u0275\u0275listener("error", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_img_error_29_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onImageError($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 54);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 55)(33, "strong");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 56);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 57)(38, "span");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 58)(41, "div", 59)(42, "div", 60)(43, "span", 61);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 62)(46, "span", 63);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 64);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "span", 65);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(52, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_52_Template, 3, 1, "span", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 67)(54, "div", 68);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(55, "svg", 69);
    \u0275\u0275element(56, "circle", 70)(57, "polyline", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(58, "span");
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "duration");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 72);
    \u0275\u0275element(62, "span", 73)(63, "div", 74);
    \u0275\u0275elementStart(64, "div", 75);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(65, "svg", 76);
    \u0275\u0275element(66, "path", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275element(67, "div", 74)(68, "span", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 79);
    \u0275\u0275element(70, "span", 80);
    \u0275\u0275elementStart(71, "span");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 81)(74, "div", 60)(75, "span", 61);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "div", 62)(78, "span", 64);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "span", 63);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "span", 65);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(84, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_84_Template, 3, 1, "span", 66);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(85, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_85_Template, 3, 0, "div", 82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(86, "div", 83)(87, "div", 84);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_click_87_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleTravellerInfoCollapse());
    })("keydown.enter", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_keydown_enter_87_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleTravellerInfoCollapse());
    })("keydown.space", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_keydown_space_87_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.toggleTravellerInfoCollapse();
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275elementStart(88, "div", 85)(89, "div", 86);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(90, "svg", 87);
    \u0275\u0275element(91, "path", 88)(92, "circle", 89)(93, "path", 90)(94, "path", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(95, "div", 92)(96, "h3");
    \u0275\u0275text(97, "Traveller Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "p");
    \u0275\u0275text(99, "Names must match government-issued photo ID (Passport / Aadhaar / Voter ID) for flight check-in");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(100, "div", 93)(101, "span", 94);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(102, "svg", 95);
    \u0275\u0275element(103, "polyline", 96);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(104, "div", 97)(105, "form", 98)(106, "div", 99)(107, "div", 100)(108, "div", 101)(109, "div", 102);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(110, "svg", 103);
    \u0275\u0275element(111, "path", 104)(112, "polyline", 105);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(113, "div", 106)(114, "h4");
    \u0275\u0275text(115, "Booking Contact Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "span", 107);
    \u0275\u0275text(117, "E-ticket, invoice & real-time flight updates will be delivered here");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(118, "span", 108);
    \u0275\u0275text(119, "Primary Contact");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(120, "div", 109)(121, "div", 110)(122, "label", 111);
    \u0275\u0275text(123, "Email Address ");
    \u0275\u0275elementStart(124, "span", 112);
    \u0275\u0275text(125, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "div", 113);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(127, "svg", 114);
    \u0275\u0275element(128, "path", 104)(129, "polyline", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(130, "input", 115);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(131, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_131_Template, 3, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "div", 110)(133, "label");
    \u0275\u0275text(134, "Mobile Number ");
    \u0275\u0275elementStart(135, "span", 112);
    \u0275\u0275text(136, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(137, "app-phone-input", 117);
    \u0275\u0275twoWayListener("countryCodeChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_countryCodeChange_137_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.primaryCountryCode, $event) || (ctx_r2.primaryCountryCode = $event);
      return \u0275\u0275resetView($event);
    })("phoneNumberChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_phoneNumberChange_137_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.primaryContactPhone, $event) || (ctx_r2.primaryContactPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("phoneNumberChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_phoneNumberChange_137_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onPrimaryPhoneChange($event));
    })("blurred", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_blurred_137_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onPrimaryPhoneBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(138, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_138_Template, 3, 1, "span", 116);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(139, "div", 118)(140, "div", 119)(141, "div", 120)(142, "div", 121);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(143, "svg", 103);
    \u0275\u0275element(144, "rect", 122)(145, "circle", 123)(146, "line", 124)(147, "line", 125)(148, "line", 126);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(149, "div", 106)(150, "h4");
    \u0275\u0275text(151, "Traveller Identification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(152, "span", 107);
    \u0275\u0275text(153, "Please enter names exactly as on government ID");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(154, "div", 127);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(155, "svg", 128);
    \u0275\u0275element(156, "path", 88)(157, "circle", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(158, "span");
    \u0275\u0275text(159);
    \u0275\u0275elementEnd()()();
    \u0275\u0275repeaterCreate(160, RoundTripDetailsComponent_Conditional_2_Conditional_40_For_161_Template, 83, 43, "div", 129, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(162, "div", 130)(163, "form", 131)(164, "div", 132);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_click_164_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleGstDetailsCollapse());
    })("keydown.enter", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_keydown_enter_164_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleGstDetailsCollapse());
    })("keydown.space", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_div_keydown_space_164_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.toggleGstDetailsCollapse();
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275elementStart(165, "div", 133)(166, "div", 134);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(167, "svg", 135);
    \u0275\u0275element(168, "rect", 136)(169, "path", 137);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(170, "div", 92)(171, "div", 138)(172, "h3");
    \u0275\u0275text(173, "GST Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(174, "span", 139);
    \u0275\u0275text(175, "Corporate / ITC");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(176, "span", 140);
    \u0275\u0275text(177, "Claim up to 18% Input Tax Credit on business bookings");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(178, "div", 141)(179, "span", 94);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(180, "svg", 95);
    \u0275\u0275element(181, "polyline", 96);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(182, "div", 97)(183, "div", 142)(184, "div", 143)(185, "div", 144)(186, "label", 145)(187, "span", 146);
    \u0275\u0275text(188, "GSTIN ");
    \u0275\u0275elementStart(189, "span", 112);
    \u0275\u0275text(190, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(191, "span", 147);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(192, "svg", 148);
    \u0275\u0275element(193, "circle", 70)(194, "line", 149)(195, "line", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(196, "span", 151);
    \u0275\u0275text(197, "15-digit alphanumeric GST registration number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(198, "div", 113);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(199, "svg", 114);
    \u0275\u0275element(200, "rect", 122)(201, "line", 152)(202, "line", 153);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(203, "input", 154);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("input", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_input_input_203_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onGstinInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(204, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_204_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(205, "div", 155)(206, "label", 156);
    \u0275\u0275text(207, "Name ");
    \u0275\u0275elementStart(208, "span", 112);
    \u0275\u0275text(209, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(210, "div", 113);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(211, "svg", 114);
    \u0275\u0275element(212, "path", 157)(213, "path", 158)(214, "path", 159)(215, "path", 160)(216, "path", 161)(217, "path", 162)(218, "path", 163);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(219, "input", 164);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(220, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_220_Template, 4, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(221, "div", 165)(222, "label", 166);
    \u0275\u0275text(223, "GST Address ");
    \u0275\u0275elementStart(224, "span", 112);
    \u0275\u0275text(225, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(226, "div", 113);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(227, "svg", 114);
    \u0275\u0275element(228, "path", 167)(229, "circle", 168);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(230, "input", 169);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(231, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_231_Template, 4, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(232, "div", 170)(233, "label");
    \u0275\u0275text(234, "GST Contact ");
    \u0275\u0275elementStart(235, "span", 112);
    \u0275\u0275text(236, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(237, "app-phone-input", 171);
    \u0275\u0275twoWayListener("countryCodeChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_countryCodeChange_237_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.gstContactCountryCode, $event) || (ctx_r2.gstContactCountryCode = $event);
      return \u0275\u0275resetView($event);
    })("phoneNumberChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_phoneNumberChange_237_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.gstContactPhone, $event) || (ctx_r2.gstContactPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("phoneNumberChange", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_phoneNumberChange_237_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onGstPhoneChange($event));
    })("blurred", function RoundTripDetailsComponent_Conditional_2_Conditional_40_Template_app_phone_input_blurred_237_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onGstPhoneBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(238, RoundTripDetailsComponent_Conditional_2_Conditional_40_Conditional_238_Template, 3, 1, "span", 116);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const f_r8 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", f_r8.segments[0].departureAirport.city, " \u21C4 ", f_r8.segments[f_r8.segments.length - 1].arrivalAirport.city);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.returnFlight() ? "2 Flights (Onward & Return)" : "1 Flight");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r2.returnFlight()) ? 9 : -1, tmp_5_0);
    \u0275\u0275advance();
    const leg_r39 = \u0275\u0275storeLet(ctx_r2.activeItinerarySector() === "return" && ctx_r2.returnFlight() ? \u0275\u0275pureFunction1(84, _c0, ctx_r2.returnFlight()) : \u0275\u0275pureFunction1(86, _c1, f_r8));
    \u0275\u0275advance(5);
    \u0275\u0275classProp("return", leg_r39.kind === "return");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(leg_r39.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", leg_r39.offer.segments[0].departureAirport.city, " \u2192 ", leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.city);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", leg_r39.offer.segments[0].aircraft, " \u2022 ", leg_r39.offer.stops === 0 ? "Non Stop" : leg_r39.offer.stops + " Stop" + (leg_r39.offer.stops > 1 ? "s" : ""), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leg_r39.offer.fareClass || "Corporate Value");
    \u0275\u0275advance();
    \u0275\u0275classProp("partially", leg_r39.offer.refundable);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2713 ", leg_r39.offer.refundable ? "Partially Refundable" : "Non-Refundable", " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-airline", leg_r39.offer.segments[0].airlineCode);
    \u0275\u0275advance();
    \u0275\u0275property("src", "https://devapi.taxivaxi.com/airline_logo_images/" + leg_r39.offer.segments[0].airlineCode + ".png")("alt", leg_r39.offer.segments[0].airlineName || leg_r39.offer.segments[0].airlineCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", leg_r39.offer.segments[0].airlineCode, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[0].airlineName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[0].flightNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Aircraft: ", leg_r39.offer.segments[0].aircraft);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[0].departureTime);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[0].departureAirport.city);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[0].departureAirport.code);
    \u0275\u0275advance();
    \u0275\u0275property("title", leg_r39.offer.segments[0].departureAirport.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", leg_r39.offer.segments[0].departureAirport.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(leg_r39.offer.segments[0].departureAirport.terminal ? 52 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(60, 82, leg_r39.offer.totalDurationMinutes));
    \u0275\u0275advance(10);
    \u0275\u0275classProp("direct", leg_r39.offer.stops === 0)("has-stops", leg_r39.offer.stops > 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leg_r39.offer.stops === 0 ? "Direct Flight" : leg_r39.offer.stops === 1 ? "1 Stop Flight" : leg_r39.offer.stops + " Stops");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalTime);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.city);
    \u0275\u0275advance();
    \u0275\u0275property("title", leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(leg_r39.offer.segments[leg_r39.offer.segments.length - 1].arrivalAirport.terminal ? 84 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(leg_r39.offer.segments.length > 1 ? 85 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("header-collapsed", ctx_r2.isTravellerInfoCollapsed());
    \u0275\u0275attribute("aria-expanded", !ctx_r2.isTravellerInfoCollapsed());
    \u0275\u0275advance(14);
    \u0275\u0275classProp("is-open", !ctx_r2.isTravellerInfoCollapsed());
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-collapsed", ctx_r2.isTravellerInfoCollapsed());
    \u0275\u0275property("hidden", ctx_r2.isTravellerInfoCollapsed());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.passengerForm);
    \u0275\u0275advance(25);
    \u0275\u0275classProp("is-invalid", (ctx_r2.passengerFormSubmitted() || ctx_r2.passengerForm.get("contactEmail")?.touched || ctx_r2.passengerForm.get("contactEmail")?.dirty) && ctx_r2.passengerForm.get("contactEmail")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || ctx_r2.passengerForm.get("contactEmail")?.touched || ctx_r2.passengerForm.get("contactEmail")?.dirty) && ctx_r2.passengerForm.get("contactEmail")?.invalid ? 131 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("countryCode", ctx_r2.primaryCountryCode)("phoneNumber", ctx_r2.primaryContactPhone);
    \u0275\u0275property("hasError", (ctx_r2.passengerFormSubmitted() || ctx_r2.isPrimaryPhoneTouched()) && (!ctx_r2.primaryContactPhone() || !ctx_r2.isPhoneValid(ctx_r2.primaryContactPhone())));
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.passengerFormSubmitted() || ctx_r2.isPrimaryPhoneTouched()) && (!ctx_r2.primaryContactPhone() || !ctx_r2.isPhoneValid(ctx_r2.primaryContactPhone())) ? 138 : -1);
    \u0275\u0275advance(21);
    \u0275\u0275textInterpolate2("", ctx_r2.groupedPassengerKeys().totalCount, " Traveller", ctx_r2.groupedPassengerKeys().totalCount > 1 ? "s" : "");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.passengersArray.controls);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r2.gstForm);
    \u0275\u0275advance();
    \u0275\u0275classProp("header-collapsed", ctx_r2.isGstDetailsCollapsed());
    \u0275\u0275attribute("aria-expanded", !ctx_r2.isGstDetailsCollapsed());
    \u0275\u0275advance(15);
    \u0275\u0275classProp("is-open", !ctx_r2.isGstDetailsCollapsed());
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-collapsed", ctx_r2.isGstDetailsCollapsed());
    \u0275\u0275property("hidden", ctx_r2.isGstDetailsCollapsed());
    \u0275\u0275advance(21);
    \u0275\u0275classProp("is-invalid", (ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("gstin")?.touched || ctx_r2.gstForm.get("gstin")?.dirty) && ctx_r2.gstForm.get("gstin")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("gstin")?.touched || ctx_r2.gstForm.get("gstin")?.dirty) && ctx_r2.gstForm.get("gstin")?.invalid ? 204 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275classProp("is-invalid", (ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("companyName")?.touched || ctx_r2.gstForm.get("companyName")?.dirty) && ctx_r2.gstForm.get("companyName")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("companyName")?.touched || ctx_r2.gstForm.get("companyName")?.dirty) && ctx_r2.gstForm.get("companyName")?.invalid ? 220 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275classProp("is-invalid", (ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("companyAddress")?.touched || ctx_r2.gstForm.get("companyAddress")?.dirty) && ctx_r2.gstForm.get("companyAddress")?.invalid);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("companyAddress")?.touched || ctx_r2.gstForm.get("companyAddress")?.dirty) && ctx_r2.gstForm.get("companyAddress")?.invalid ? 231 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("countryCode", ctx_r2.gstContactCountryCode)("phoneNumber", ctx_r2.gstContactPhone);
    \u0275\u0275property("hasError", (ctx_r2.gstFormSubmitted() || !!ctx_r2.gstForm.get("contactNumber")?.touched || !!ctx_r2.gstForm.get("contactNumber")?.dirty) && (!ctx_r2.gstContactPhone() || !ctx_r2.isPhoneValid(ctx_r2.gstContactPhone())));
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r2.gstFormSubmitted() || ctx_r2.gstForm.get("contactNumber")?.touched || ctx_r2.gstForm.get("contactNumber")?.dirty) && (!ctx_r2.gstContactPhone() || !ctx_r2.isPhoneValid(ctx_r2.gstContactPhone())) ? 238 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 277)(1, "span", 287);
    \u0275\u0275text(2, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 288)(4, "strong");
    \u0275\u0275text(5, "Review Required:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx, " ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currencyFormat");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" ", ctx_r2.selectedBaggageCount(), " pax (+", \u0275\u0275pipeBind1(1, 2, ctx_r2.baggagePrice()), ") ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Checking live rates... ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.baggageOptions().length, " options available ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.includedBaggage().checkIn, " included ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currencyFormat");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate3(" ", ctx_r2.selectedMealCount(), " meal", ctx_r2.selectedMealCount() > 1 ? "s" : "", " (+", \u0275\u0275pipeBind1(1, 3, ctx_r2.mealPrice()), ") ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Pre-book fresh snacks ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 289)(1, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r42);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("onward"));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 173);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r42);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("return"));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 173);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ret_r43 = ctx;
    const f_r8 = \u0275\u0275nextContext(3);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "onward");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EB} Onward: ", f_r8.segments[0].departureAirport.code, " \u2192 ", f_r8.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isOnwardUapi() ? "UAPI" : "TBO");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "return");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EC} Return: ", ret_r43.segments[0].departureAirport.code, " \u2192 ", ret_r43.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isReturnUapi() ? "UAPI" : "TBO");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-uapi-baggage-selection", 298);
    \u0275\u0275twoWayListener("assignedBaggageChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_0_Template_app_uapi_baggage_selection_assignedBaggageChange_0_listener($event) {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedBaggageMap, $event) || (ctx_r2.selectedBaggageMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("baggageSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_0_Template_app_uapi_baggage_selection_baggageSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onUapiBaggageChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r8 = \u0275\u0275nextContext(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("optionalServices", ctx_r2.onwardUapiOptionalServices())("passengers", ctx_r2.passengersList())("includedBaggageFallback", ctx_r2.includedBaggage());
    \u0275\u0275twoWayProperty("assignedBaggage", ctx_r2.selectedBaggageMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(6, _c3, f_r8.segments[0].flightNumber, f_r8.segments[0].airlineCode, f_r8.segments[0].airlineName, f_r8.segments[0].departureAirport.code, f_r8.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tbo-baggage-selection", 299);
    \u0275\u0275twoWayListener("assignedBaggageChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_1_Template_app_tbo_baggage_selection_assignedBaggageChange_0_listener($event) {
      \u0275\u0275restoreView(_r45);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedBaggageMap, $event) || (ctx_r2.selectedBaggageMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("baggageSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_1_Template_app_tbo_baggage_selection_baggageSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r45);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onTboBaggageChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r8 = \u0275\u0275nextContext(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("baggageData", ctx_r2.flightSsr()?.Baggage)("passengers", ctx_r2.passengersList())("includedBaggage", ctx_r2.includedBaggage());
    \u0275\u0275twoWayProperty("assignedBaggage", ctx_r2.selectedBaggageMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(6, _c3, f_r8.segments[0].flightNumber, f_r8.segments[0].airlineCode, f_r8.segments[0].airlineName, f_r8.segments[0].departureAirport.code, f_r8.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_0_Template, 1, 12, "app-uapi-baggage-selection", 296)(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Conditional_1_Template, 1, 12, "app-tbo-baggage-selection", 297);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isOnwardUapi() ? 0 : 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-uapi-baggage-selection", 298);
    \u0275\u0275twoWayListener("assignedBaggageChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_0_Template_app_uapi_baggage_selection_assignedBaggageChange_0_listener($event) {
      \u0275\u0275restoreView(_r46);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedReturnBaggageMap, $event) || (ctx_r2.selectedReturnBaggageMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("baggageSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_0_Template_app_uapi_baggage_selection_baggageSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r46);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onReturnUapiBaggageChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r47 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("optionalServices", ctx_r2.returnUapiOptionalServices())("passengers", ctx_r2.passengersList())("includedBaggageFallback", ctx_r2.returnIncludedBaggage());
    \u0275\u0275twoWayProperty("assignedBaggage", ctx_r2.selectedReturnBaggageMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(6, _c3, ret_r47.segments[0].flightNumber, ret_r47.segments[0].airlineCode, ret_r47.segments[0].airlineName, ret_r47.segments[0].departureAirport.code, ret_r47.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tbo-baggage-selection", 299);
    \u0275\u0275twoWayListener("assignedBaggageChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_1_Template_app_tbo_baggage_selection_assignedBaggageChange_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedReturnBaggageMap, $event) || (ctx_r2.selectedReturnBaggageMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("baggageSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_1_Template_app_tbo_baggage_selection_baggageSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onReturnTboBaggageChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r47 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("baggageData", ctx_r2.returnFlightSsr()?.Baggage)("passengers", ctx_r2.passengersList())("includedBaggage", ctx_r2.returnIncludedBaggage());
    \u0275\u0275twoWayProperty("assignedBaggage", ctx_r2.selectedReturnBaggageMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(6, _c3, ret_r47.segments[0].flightNumber, ret_r47.segments[0].airlineCode, ret_r47.segments[0].airlineName, ret_r47.segments[0].departureAirport.code, ret_r47.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_0_Template, 1, 12, "app-uapi-baggage-selection", 296)(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Conditional_1_Template, 1, 12, "app-tbo-baggage-selection", 297);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isReturnUapi() ? 0 : 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 284);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_1_Template, 11, 10, "div", 289);
    \u0275\u0275conditionalCreate(2, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_2_Template, 2, 1);
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Conditional_3_Template, 2, 1);
    \u0275\u0275elementStart(4, "div", 290)(5, "div", 291)(6, "span", 292);
    \u0275\u0275text(7, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " Step 1 of 3: Excess Baggage Reviewed ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 293)(10, "button", 294);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.goToNextAddonTab("meals"));
    });
    \u0275\u0275text(11, " Continue to In-flight Meals \u2192 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.returnFlight()) ? 1 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeAddonSector() === "onward" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r2.activeAddonSector() === "return" && ctx_r2.returnFlight()) ? 3 : -1, tmp_6_0);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 289)(1, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("onward"));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 173);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("return"));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 173);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ret_r51 = ctx;
    const f_r8 = \u0275\u0275nextContext(3);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "onward");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EB} Onward: ", f_r8.segments[0].departureAirport.code, " \u2192 ", f_r8.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isOnwardUapi() ? "UAPI" : "TBO");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "return");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EC} Return: ", ret_r51.segments[0].departureAirport.code, " \u2192 ", ret_r51.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isReturnUapi() ? "UAPI" : "TBO");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-uapi-meal-selection", 303);
    \u0275\u0275twoWayListener("assignedMealsChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_0_Template_app_uapi_meal_selection_assignedMealsChange_0_listener($event) {
      \u0275\u0275restoreView(_r52);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedMealMap, $event) || (ctx_r2.selectedMealMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("mealSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_0_Template_app_uapi_meal_selection_mealSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r52);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onUapiMealChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r8 = \u0275\u0275nextContext(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("optionalServices", ctx_r2.onwardUapiOptionalServices())("passengers", ctx_r2.passengersList());
    \u0275\u0275twoWayProperty("assignedMeals", ctx_r2.selectedMealMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(5, _c3, f_r8.segments[0].flightNumber, f_r8.segments[0].airlineCode, f_r8.segments[0].airlineName, f_r8.segments[0].departureAirport.code, f_r8.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r53 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tbo-meal-selection", 304);
    \u0275\u0275twoWayListener("assignedMealsChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_1_Template_app_tbo_meal_selection_assignedMealsChange_0_listener($event) {
      \u0275\u0275restoreView(_r53);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedMealMap, $event) || (ctx_r2.selectedMealMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("mealSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_1_Template_app_tbo_meal_selection_mealSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r53);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onTboMealChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r8 = \u0275\u0275nextContext(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("mealsData", ctx_r2.flightSsr()?.MealDynamic || ctx_r2.flightSsr()?.Meal)("passengers", ctx_r2.passengersList());
    \u0275\u0275twoWayProperty("assignedMeals", ctx_r2.selectedMealMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(5, _c3, f_r8.segments[0].flightNumber, f_r8.segments[0].airlineCode, f_r8.segments[0].airlineName, f_r8.segments[0].departureAirport.code, f_r8.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_0_Template, 1, 11, "app-uapi-meal-selection", 301)(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Conditional_1_Template, 1, 11, "app-tbo-meal-selection", 302);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isOnwardUapi() ? 0 : 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-uapi-meal-selection", 303);
    \u0275\u0275twoWayListener("assignedMealsChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_0_Template_app_uapi_meal_selection_assignedMealsChange_0_listener($event) {
      \u0275\u0275restoreView(_r54);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedReturnMealMap, $event) || (ctx_r2.selectedReturnMealMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("mealSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_0_Template_app_uapi_meal_selection_mealSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r54);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onReturnUapiMealChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r55 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("optionalServices", ctx_r2.returnUapiOptionalServices())("passengers", ctx_r2.passengersList());
    \u0275\u0275twoWayProperty("assignedMeals", ctx_r2.selectedReturnMealMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(5, _c3, ret_r55.segments[0].flightNumber, ret_r55.segments[0].airlineCode, ret_r55.segments[0].airlineName, ret_r55.segments[0].departureAirport.code, ret_r55.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tbo-meal-selection", 304);
    \u0275\u0275twoWayListener("assignedMealsChange", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_1_Template_app_tbo_meal_selection_assignedMealsChange_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      const ctx_r2 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedReturnMealMap, $event) || (ctx_r2.selectedReturnMealMap = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("mealSelectionChanged", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_1_Template_app_tbo_meal_selection_mealSelectionChanged_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.onReturnTboMealChanged($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r55 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("mealsData", ctx_r2.returnFlightSsr()?.MealDynamic || ctx_r2.returnFlightSsr()?.Meal)("passengers", ctx_r2.passengersList());
    \u0275\u0275twoWayProperty("assignedMeals", ctx_r2.selectedReturnMealMap);
    \u0275\u0275property("isLoading", ctx_r2.isPriceRequestLoading())("flightMeta", \u0275\u0275pureFunction5(5, _c3, ret_r55.segments[0].flightNumber, ret_r55.segments[0].airlineCode, ret_r55.segments[0].airlineName, ret_r55.segments[0].departureAirport.code, ret_r55.segments[0].arrivalAirport.code));
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_0_Template, 1, 11, "app-uapi-meal-selection", 301)(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Conditional_1_Template, 1, 11, "app-tbo-meal-selection", 302);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isReturnUapi() ? 0 : 1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 285);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_1_Template, 11, 10, "div", 289);
    \u0275\u0275conditionalCreate(2, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_2_Template, 2, 1);
    \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Conditional_3_Template, 2, 1);
    \u0275\u0275elementStart(4, "div", 290)(5, "button", 300);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.goToNextAddonTab("baggage"));
    });
    \u0275\u0275text(6, " \u2190 Back to Baggage ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 291)(8, "span", 292);
    \u0275\u0275text(9, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " Step 2 of 3: In-flight Meals Reviewed ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 293)(12, "button", 294);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.goToNextAddonTab("rules"));
    });
    \u0275\u0275text(13, " Continue to Fare Rules \u2192 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.returnFlight()) ? 1 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeAddonSector() === "onward" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r2.activeAddonSector() === "return" && ctx_r2.returnFlight()) ? 3 : -1, tmp_6_0);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r58 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 289)(1, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r58);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("onward"));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 173);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 295);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r58);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.activeAddonSector.set("return"));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 173);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ret_r59 = ctx;
    const f_r8 = \u0275\u0275nextContext(3);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "onward");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EB} Onward: ", f_r8.segments[0].departureAirport.code, " \u2192 ", f_r8.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isOnwardUapi() ? "UAPI" : "TBO");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r2.activeAddonSector() === "return");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\u{1F6EC} Return: ", ret_r59.segments[0].departureAirport.code, " \u2192 ", ret_r59.segments[0].arrivalAirport.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isReturnUapi() ? "UAPI" : "TBO");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 305)(1, "div", 288)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rf_r60 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.activeAddonSector() === "return" ? "Return" : "Onward", " Cancellation & Date Change Policy ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate5(" Live airline fare rules for ", rf_r60.segments[0].airlineName, " ", rf_r60.segments[0].flightNumber, " (", rf_r60.segments[0].departureAirport.code, " \u2192 ", rf_r60.segments[0].arrivalAirport.code, " \u2022 Fare Basis: ", ctx_r2.activeFareRule()?.FareRules?.[0]?.FareBasisCode || rf_r60.fareClass || "Standard", ") ");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 313);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 314);
    \u0275\u0275text(7, "Partial Refund");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rule_r61 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatRuleTimeframe(rule_r61));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(rule_r61.Details);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_ForEmpty_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 315);
    \u0275\u0275text(2, "Cancellation rules are not available at the moment. Standard airline rules apply.");
    \u0275\u0275elementEnd()();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 313);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6, "Applicable if new flight fare is higher");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rule_r62 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatRuleTimeframe(rule_r62));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(rule_r62.Details);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_ForEmpty_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 315);
    \u0275\u0275text(2, "Reschedule rules are not available at the moment. Standard airline rules apply.");
    \u0275\u0275elementEnd()();
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 311)(1, "h4", 308);
    \u0275\u0275text(2, "Official Airline Fare Rules & Sector Penalties");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "div", 316);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275property("innerHTML", ctx_r2.fareRuleDetailHtml(), \u0275\u0275sanitizeHtml);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 286);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_1_Template, 11, 10, "div", 289);
    \u0275\u0275conditionalCreate(2, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_2_Template, 6, 6, "div", 305);
    \u0275\u0275elementStart(3, "div", 306)(4, "div", 307)(5, "h4", 308);
    \u0275\u0275text(6, "Cancellation Charges (Per Passenger)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "table", 309)(8, "thead")(9, "tr")(10, "th");
    \u0275\u0275text(11, "Timeframe Before Departure");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Airline Cancellation Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Refund Eligibility");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_For_18_Template, 8, 2, "tr", null, \u0275\u0275repeaterTrackByIndex, false, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_ForEmpty_19_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 310)(21, "h4", 308);
    \u0275\u0275text(22, "Date Change / Rescheduling Charges (Per Passenger)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "table", 309)(24, "thead")(25, "tr")(26, "th");
    \u0275\u0275text(27, "Timeframe Before Departure");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "th");
    \u0275\u0275text(29, "Airline Reschedule Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "th");
    \u0275\u0275text(31, "Fare Difference");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "tbody");
    \u0275\u0275repeaterCreate(33, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_For_34_Template, 7, 2, "tr", null, \u0275\u0275repeaterTrackByIndex, false, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_ForEmpty_35_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(36, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Conditional_36_Template, 4, 1, "div", 311);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 290)(38, "button", 300);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r57);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.goToNextAddonTab("meals"));
    });
    \u0275\u0275text(39, " \u2190 Back to Meals ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 291)(41, "span", 292);
    \u0275\u0275text(42, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43, " Step 3 of 3: Fare Policies Reviewed ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 293)(45, "button", 312);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r57);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.proceedToPassengerDetails());
    });
    \u0275\u0275text(46, " Proceed to Seat Selection \u2192 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.returnFlight()) ? 1 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r2.activeRulesFlight()) ? 2 : -1, tmp_5_0);
    \u0275\u0275advance(15);
    \u0275\u0275repeater(ctx_r2.cancellationRules());
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r2.reissueRules());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.fareRuleDetailHtml() ? 36 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", !ctx_r2.isReviewFormValid())("title", !ctx_r2.isReviewFormValid() ? "Please fill all required traveller and GST details to proceed" : "Proceed to Seat Selection");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 272)(2, "div", 273)(3, "h3");
    \u0275\u0275text(4, "Customize Your Flight (Add-on Services)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 274)(6, "span", 275);
    \u0275\u0275text(7, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 276);
    \u0275\u0275text(9, " Pre-book baggage, meals & check fare rules before proceeding to Seat Selection ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(10, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_10_Template, 7, 1, "div", 277);
    \u0275\u0275elementStart(11, "div", 278)(12, "button", 279);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.switchAddonTab("baggage"));
    });
    \u0275\u0275elementStart(13, "span", 280);
    \u0275\u0275text(14, "\u{1F9F3}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 281)(16, "strong", 282);
    \u0275\u0275text(17, "Excess Baggage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 283);
    \u0275\u0275conditionalCreate(19, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_19_Template, 2, 4)(20, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_20_Template, 1, 0)(21, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_21_Template, 1, 1)(22, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_22_Template, 1, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "button", 279);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.switchAddonTab("meals"));
    });
    \u0275\u0275elementStart(24, "span", 280);
    \u0275\u0275text(25, "\u{1F371}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 281)(27, "strong", 282);
    \u0275\u0275text(28, "In-flight Meals");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 283);
    \u0275\u0275conditionalCreate(30, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_30_Template, 2, 5)(31, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_31_Template, 1, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "button", 279);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_41_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.switchAddonTab("rules"));
    });
    \u0275\u0275elementStart(33, "span", 280);
    \u0275\u0275text(34, "\u{1F4CB}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 281)(36, "strong", 282);
    \u0275\u0275text(37, "Fare Rules & Policy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 283);
    \u0275\u0275text(39, "Cancellation & Change");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(40, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_40_Template, 12, 3, "div", 284);
    \u0275\u0275conditionalCreate(41, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_41_Template, 14, 3, "div", 285);
    \u0275\u0275conditionalCreate(42, RoundTripDetailsComponent_Conditional_2_Conditional_41_Conditional_42_Template, 47, 7, "div", 286);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275conditional((tmp_3_0 = ctx_r2.tabValidationMessage()) ? 10 : -1, tmp_3_0);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.activeTab() === "baggage");
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.selectedBaggageCount() > 0 ? 19 : ctx_r2.isPriceRequestLoading() ? 20 : ctx_r2.baggageOptions().length > 0 ? 21 : 22);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r2.activeTab() === "meals");
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.selectedMealCount() > 0 ? 30 : 31);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.activeTab() === "rules");
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r2.activeTab() === "baggage" ? 40 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeTab() === "meals" ? 41 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeTab() === "rules" ? 42 : -1);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u26A0\uFE0F ", ctx);
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r63 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "button", 317);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_46_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r63);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onNextStep());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "CONTINUE TO ADD-ONS");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 318);
    \u0275\u0275element(5, "line", 319)(6, "polyline", 320);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("btn-disabled", !ctx_r2.isReviewFormValid());
    \u0275\u0275property("title", !ctx_r2.isReviewFormValid() ? "Please fill all required traveller and GST details to proceed" : "Continue to Add-on Services");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_47_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r65 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 324);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_47_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r65);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onPrevStep());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 323);
    \u0275\u0275element(2, "line", 325)(3, "polyline", 326);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("title", ctx_r2.getPrevStepTitle());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.getPrevStepShortLabel());
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r64 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_2_Conditional_47_Conditional_1_Template, 6, 2, "button", 321);
    \u0275\u0275elementStart(2, "button", 322);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Conditional_47_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r64);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onNextStep());
    });
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(5, "svg", 323);
    \u0275\u0275element(6, "line", 319)(7, "polyline", 320);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeMainStep() !== "review" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("unlocked", ctx_r2.activeTab() === "rules" && ctx_r2.allAddonTabsVisited());
    \u0275\u0275property("disabled", !ctx_r2.isReviewFormValid())("title", ctx_r2.getNextStepTitle());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getSidebarNextLabel());
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u26A1 Mandatory: Visit all 3 add-on tabs (", ctx_r2.visitedTabCount(), "/3 visited)");
  }
}
function RoundTripDetailsComponent_Conditional_2_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, "\u{1F512} 100% Safe & Secure 256-bit SSL Checkout");
    \u0275\u0275elementEnd();
  }
}
function RoundTripDetailsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, RoundTripDetailsComponent_Conditional_2_Conditional_0_Template, 9, 6, "button", 3);
    \u0275\u0275elementStart(1, "div", 4);
    \u0275\u0275conditionalCreate(2, RoundTripDetailsComponent_Conditional_2_Conditional_2_Template, 5, 0, "button", 5);
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Template_div_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.backToResults());
    });
    \u0275\u0275elementStart(5, "span", 8);
    \u0275\u0275text(6, "\u2713");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 9);
    \u0275\u0275text(8, "Flight Selection");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "div", 10);
    \u0275\u0275elementStart(10, "div", 11);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Template_div_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToReviewStep());
    });
    \u0275\u0275elementStart(11, "span", 8);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 9);
    \u0275\u0275text(14, "Review Itinerary");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(15, "div", 12);
    \u0275\u0275elementStart(16, "div", 13);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Template_div_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.activeMainStep() === "review" ? ctx_r2.onNextStep() : null);
    });
    \u0275\u0275elementStart(17, "span", 8);
    \u0275\u0275text(18, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 9);
    \u0275\u0275text(20, "Add-on Services");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(21, "div", 12);
    \u0275\u0275elementStart(22, "div", 14);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Template_div_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.activeMainStep() === "addons" && (ctx_r2.activeTab() === "rules" || ctx_r2.allAddonTabsVisited()) ? ctx_r2.proceedToPassengerDetails() : null);
    });
    \u0275\u0275elementStart(23, "span", 8);
    \u0275\u0275text(24, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 9);
    \u0275\u0275text(26, "Seat Selection");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(27, "div", 12);
    \u0275\u0275elementStart(28, "div", 15)(29, "span", 8);
    \u0275\u0275text(30, "5");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 9);
    \u0275\u0275text(32, "Payment");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "button", 16);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_2_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onNextStep());
    });
    \u0275\u0275elementStart(34, "span", 17);
    \u0275\u0275text(35, "Next");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 18);
    \u0275\u0275text(37, "\u2192");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 19)(39, "div", 20);
    \u0275\u0275conditionalCreate(40, RoundTripDetailsComponent_Conditional_2_Conditional_40_Template, 239, 88)(41, RoundTripDetailsComponent_Conditional_2_Conditional_41_Template, 43, 12, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 22)(43, "app-fare-summary-sidebar", 23);
    \u0275\u0275listener("applyCouponRequest", function RoundTripDetailsComponent_Conditional_2_Template_app_fare_summary_sidebar_applyCouponRequest_43_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.applyCoupon($event));
    })("removeCouponRequest", function RoundTripDetailsComponent_Conditional_2_Template_app_fare_summary_sidebar_removeCouponRequest_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeCoupon());
    });
    \u0275\u0275elementStart(44, "div", 24);
    \u0275\u0275conditionalCreate(45, RoundTripDetailsComponent_Conditional_2_Conditional_45_Template, 3, 1, "div", 25);
    \u0275\u0275conditionalCreate(46, RoundTripDetailsComponent_Conditional_2_Conditional_46_Template, 7, 3, "div", 26)(47, RoundTripDetailsComponent_Conditional_2_Conditional_47_Template, 8, 6, "div", 27);
    \u0275\u0275conditionalCreate(48, RoundTripDetailsComponent_Conditional_2_Conditional_48_Template, 2, 1, "span", 28)(49, RoundTripDetailsComponent_Conditional_2_Conditional_49_Template, 2, 0, "span", 29);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_31_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.isTestMode() ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.activeMainStep() !== "review" ? 2 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("active", ctx_r2.activeMainStep() === "review")("completed", ctx_r2.activeMainStep() === "addons");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.activeMainStep() === "addons" ? "\u2713" : "2");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r2.activeMainStep() === "addons");
    \u0275\u0275advance();
    \u0275\u0275styleProp("cursor", ctx_r2.activeMainStep() === "review" && !ctx_r2.isReviewFormValid() ? "not-allowed" : ctx_r2.activeMainStep() === "review" ? "pointer" : "default");
    \u0275\u0275classProp("active", ctx_r2.activeMainStep() === "addons")("pending", ctx_r2.activeMainStep() === "review")("disabled", ctx_r2.activeMainStep() === "review" && !ctx_r2.isReviewFormValid());
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("cursor", ctx_r2.activeMainStep() === "addons" && (ctx_r2.activeTab() === "rules" || ctx_r2.allAddonTabsVisited()) ? "pointer" : "not-allowed");
    \u0275\u0275classProp("disabled", ctx_r2.activeMainStep() === "review" || ctx_r2.activeMainStep() === "addons" && ctx_r2.activeTab() !== "rules" && !ctx_r2.allAddonTabsVisited());
    \u0275\u0275advance(11);
    \u0275\u0275classProp("btn-disabled", ctx_r2.activeMainStep() === "review" && !ctx_r2.isReviewFormValid());
    \u0275\u0275property("title", ctx_r2.getNextStepTitle());
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.activeMainStep() === "review" ? 40 : ctx_r2.activeMainStep() === "addons" ? 41 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("baseFare", ctx_r2.baseFare())("taxes", ctx_r2.taxes())("taxBreakup", ctx_r2.taxBreakup())("baggagePrice", ctx_r2.baggagePrice())("selectedBaggageCount", ctx_r2.selectedBaggageCount())("mealPrice", ctx_r2.mealPrice())("selectedMealCount", ctx_r2.selectedMealCount())("specialServices", ctx_r2.selectedSpecialServices())("addonSegments", ctx_r2.addonSegmentsList())("showCoupon", true)("appliedCoupon", ctx_r2.appliedCoupon())("couponDiscount", ctx_r2.couponDiscount())("couponMessage", ctx_r2.couponMessage())("grandTotal", ctx_r2.grandTotal());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_31_0 = ctx_r2.tabValidationMessage()) ? 45 : -1, tmp_31_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeMainStep() === "review" ? 46 : 47);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.allAddonTabsVisited() ? 48 : 49);
  }
}
function RoundTripDetailsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r66 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 327)(2, "button", 328);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r66);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.returnToSearch());
    });
    \u0275\u0275text(3, " \u2715 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 329)(5, "div", 330)(6, "span", 331);
    \u0275\u0275text(7, "\u26A0\uFE0F");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 332)(9, "h3", 333);
    \u0275\u0275text(10, "Session Expired");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 334);
    \u0275\u0275text(12, " Your flight booking session has expired. Fares and seat availability are refreshed in real time by the airline. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 335)(14, "div", 336)(15, "span", 337);
    \u0275\u0275text(16, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "strong");
    \u0275\u0275text(18, "Session Expired");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "p", 338);
    \u0275\u0275text(20, "Please search again to fetch the latest live fares and available seats.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 339)(22, "span", 340);
    \u0275\u0275text(23, "\u23F1\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Returning to search in ");
    \u0275\u0275elementStart(26, "strong");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 341)(29, "button", 342);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_3_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r66);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.returnToSearch());
    });
    \u0275\u0275elementStart(30, "span", 343);
    \u0275\u0275text(31, "\u2190");
    \u0275\u0275elementEnd();
    \u0275\u0275text(32, " Search Again ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 344);
    \u0275\u0275listener("click", function RoundTripDetailsComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r66);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToNewSearch());
    });
    \u0275\u0275text(34, " Modify Search ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(27);
    \u0275\u0275textInterpolate1("", ctx_r2.redirectCountdown(), "s");
  }
}
var RoundTripDetailsComponent = class _RoundTripDetailsComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  flightService = inject(FlightService);
  fb = inject(FormBuilder);
  envService = inject(EnvironmentService);
  isTestMode = this.envService.showTestButtons;
  currentEnv = this.envService.currentEnv;
  flightId = signal(
    "",
    ...ngDevMode ? [{ debugName: "flightId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  flight = signal(
    null,
    ...ngDevMode ? [{ debugName: "flight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedTier = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedTier" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnFlight = signal(
    null,
    ...ngDevMode ? [{ debugName: "returnFlight" }] : (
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
  // Seat, Meal & Baggage (SSR) payload & generated keys carried from results page
  ssrPayload = signal(
    null,
    ...ngDevMode ? [{ debugName: "ssrPayload" }] : (
      /* istanbul ignore next */
      []
    )
  );
  generatedKeys = signal(
    null,
    ...ngDevMode ? [{ debugName: "generatedKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showSsrPayloadJson = signal(
    false,
    ...ngDevMode ? [{ debugName: "showSsrPayloadJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Primary Contact Info for Booking
  primaryCountryCode = signal(
    "91",
    ...ngDevMode ? [{ debugName: "primaryCountryCode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  primaryContactPhone = signal(
    "",
    ...ngDevMode ? [{ debugName: "primaryContactPhone" }] : (
      /* istanbul ignore next */
      []
    )
  );
  passengerFormSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "passengerFormSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Collapsible sections state
  isTravellerInfoCollapsed = signal(
    false,
    ...ngDevMode ? [{ debugName: "isTravellerInfoCollapsed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isGstDetailsCollapsed = signal(
    true,
    ...ngDevMode ? [{ debugName: "isGstDetailsCollapsed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggleTravellerInfoCollapse() {
    this.isTravellerInfoCollapsed.update((v) => !v);
  }
  toggleGstDetailsCollapse() {
    this.isGstDetailsCollapsed.update((v) => !v);
  }
  // Grouped Passenger Form mapped to Carried Generated Keys
  passengerForm = this.fb.group({
    contactEmail: ["", [Validators.required, Validators.pattern(AppValidators.EMAIL_REGEX)]],
    passengers: this.fb.array([])
  });
  isPhoneValid(phone) {
    return AppValidators.PHONE_REGEX.test((phone || "").trim());
  }
  get passengersArray() {
    return this.passengerForm.get("passengers");
  }
  // Reactive Form Validity Tracking
  formValidityTick = signal(
    0,
    ...ngDevMode ? [{ debugName: "formValidityTick" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formSub;
  isReviewFormValid = computed(
    () => {
      this.formValidityTick();
      const emailCtrl = this.passengerForm.get("contactEmail");
      const emailVal = emailCtrl?.value ? String(emailCtrl.value).trim() : "";
      const phoneVal = this.primaryContactPhone() ? String(this.primaryContactPhone()).trim() : "";
      if (!emailVal || emailCtrl?.invalid || !phoneVal || !this.isPhoneValid(phoneVal)) {
        return false;
      }
      const paxes = this.passengersArray;
      if (!paxes || paxes.length === 0) {
        return false;
      }
      for (let i = 0; i < paxes.length; i++) {
        const p = paxes.at(i);
        if (!p || p.invalid) {
          return false;
        }
        const title = p.get("title")?.value ? String(p.get("title")?.value).trim() : "";
        const fn = p.get("firstName")?.value ? String(p.get("firstName")?.value).trim() : "";
        const ln = p.get("lastName")?.value ? String(p.get("lastName")?.value).trim() : "";
        const gender = p.get("gender")?.value ? String(p.get("gender")?.value).trim() : "";
        const dob = p.get("dateOfBirth")?.value ? String(p.get("dateOfBirth")?.value).trim() : "";
        if (!title || !fn || !ln || !gender || !dob) {
          return false;
        }
      }
      const gstin = this.gstForm.get("gstin")?.value ? String(this.gstForm.get("gstin")?.value).trim() : "";
      const compName = this.gstForm.get("companyName")?.value ? String(this.gstForm.get("companyName")?.value).trim() : "";
      const compAddr = this.gstForm.get("companyAddress")?.value ? String(this.gstForm.get("companyAddress")?.value).trim() : "";
      const gstContact = (this.gstContactPhone() || "").trim();
      if (this.gstForm.invalid || !gstin || !compName || !compAddr || !gstContact || !this.isPhoneValid(gstContact)) {
        return false;
      }
      return true;
    },
    ...ngDevMode ? [{ debugName: "isReviewFormValid" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Custom Select Dropdowns & DOB Calendar State
  openSelectKey = signal(
    null,
    ...ngDevMode ? [{ debugName: "openSelectKey" }] : (
      /* istanbul ignore next */
      []
    )
  );
  genderOptions = ["Male", "Female", "Other"];
  dobViewMode = signal(
    "days",
    ...ngDevMode ? [{ debugName: "dobViewMode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dobYears = Array.from({ length: 87 }, (_, i) => 2026 - i);
  dobDecades = [2020, 2010, 2e3, 1990, 1980, 1970, 1960, 1950];
  dobMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  dobViewYear = signal(
    1990,
    ...ngDevMode ? [{ debugName: "dobViewYear" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dobViewMonth = signal(
    0,
    ...ngDevMode ? [{ debugName: "dobViewMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dobDaysCells = computed(
    () => {
      const year = this.dobViewYear();
      const month = this.dobViewMonth();
      const firstDayIndex = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const today = /* @__PURE__ */ new Date();
      const todayY = today.getFullYear();
      const todayM = today.getMonth();
      const todayD = today.getDate();
      const endOfToday = new Date(todayY, todayM, todayD, 23, 59, 59, 999);
      const cells = [];
      for (let i = 0; i < firstDayIndex; i++) {
        cells.push({ dayNumber: null, fullDateString: "", isToday: false, isDisabled: true });
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, month, d);
        const isFuture = dateObj > endOfToday;
        const isToday = year === todayY && month === todayM && d === todayD;
        const mm = String(month + 1).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        const fullDate = `${year}-${mm}-${dd}`;
        cells.push({ dayNumber: d, fullDateString: fullDate, isToday, isDisabled: isFuture });
      }
      return cells;
    },
    ...ngDevMode ? [{ debugName: "dobDaysCells" }] : (
      /* istanbul ignore next */
      []
    )
  );
  getTitleOptions(paxType) {
    return paxType === "CHILD" || paxType === "INFANT" ? ["Master", "Miss"] : ["Mr", "Mrs", "Ms"];
  }
  toggleSelect(key, event) {
    event.stopPropagation();
    const current = this.openSelectKey();
    if (current && (current.startsWith("title-") || current.startsWith("gender-"))) {
      const idx = parseInt(current.replace("title-", "").replace("gender-", ""), 10);
      const field = current.startsWith("title-") ? "title" : "gender";
      this.passengersArray.at(idx)?.get(field)?.markAsTouched();
    }
    this.openSelectKey.set(current === key ? null : key);
  }
  closeSelectIfOpen(key) {
    if (this.openSelectKey() === key) {
      if (key.startsWith("title-")) {
        const idx = parseInt(key.replace("title-", ""), 10);
        this.passengersArray.at(idx)?.get("title")?.markAsTouched();
      } else if (key.startsWith("gender-")) {
        const idx = parseInt(key.replace("gender-", ""), 10);
        this.passengersArray.at(idx)?.get("gender")?.markAsTouched();
      }
      this.openSelectKey.set(null);
      this.formValidityTick.update((v) => v + 1);
    }
  }
  closeSelects() {
    this.openSelectKey.set(null);
  }
  selectTitle(index, val) {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get("title")?.setValue(val);
      ctrl.get("title")?.markAsDirty();
      ctrl.get("title")?.markAsTouched();
      ctrl.get("title")?.updateValueAndValidity();
    }
    this.closeSelects();
    this.formValidityTick.update((v) => v + 1);
  }
  selectGender(index, val) {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get("gender")?.setValue(val);
      ctrl.get("gender")?.markAsDirty();
      ctrl.get("gender")?.markAsTouched();
      ctrl.get("gender")?.updateValueAndValidity();
    }
    this.closeSelects();
    this.formValidityTick.update((v) => v + 1);
  }
  openDobCalendar(index, currentDate, event) {
    event.stopPropagation();
    const key = "dob-" + index;
    if (this.openSelectKey() === key) {
      this.openSelectKey.set(null);
      return;
    }
    this.dobViewMode.set("days");
    if (currentDate && currentDate.includes("-")) {
      const parts = currentDate.split("-");
      if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        if (!isNaN(y) && !isNaN(m)) {
          this.dobViewYear.set(y);
          this.dobViewMonth.set(Math.max(0, Math.min(11, m)));
        }
      }
    } else {
      const ctrl = this.passengersArray.at(index);
      const paxType = ctrl?.get("type")?.value;
      const defaultYear = paxType === "CHILD" ? 2016 : paxType === "INFANT" ? 2024 : 1990;
      this.dobViewYear.set(defaultYear);
      this.dobViewMonth.set(0);
    }
    this.openSelectKey.set(key);
  }
  setDobViewMode(mode, event) {
    if (event)
      event.stopPropagation();
    this.dobViewMode.set(mode);
  }
  pickDobMonth(monthIdx, event) {
    event.stopPropagation();
    this.dobViewMonth.set(monthIdx);
    this.dobViewMode.set("days");
  }
  pickDobYear(year, event) {
    event.stopPropagation();
    this.dobViewYear.set(year);
    this.dobViewMode.set("days");
  }
  jumpDobDecade(decade, event) {
    event.stopPropagation();
    this.dobViewYear.set(decade);
  }
  clearDob(index, event) {
    event.stopPropagation();
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get("dateOfBirth")?.setValue("");
      ctrl.get("dateOfBirth")?.markAsDirty();
      ctrl.get("dateOfBirth")?.updateValueAndValidity();
    }
    this.formValidityTick.update((v) => v + 1);
  }
  getDobAge(dateStr) {
    if (!dateStr)
      return null;
    let y = null;
    let m = null;
    let d = null;
    const cleanStr = String(dateStr).trim().split("T")[0];
    if (cleanStr.includes("-")) {
      const parts = cleanStr.split("-");
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          y = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          d = parseInt(parts[2], 10);
        } else if (parts[2].length === 4) {
          d = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          y = parseInt(parts[2], 10);
        }
      }
    } else if (cleanStr.includes("/")) {
      const parts = cleanStr.split("/");
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          y = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          d = parseInt(parts[2], 10);
        } else if (parts[2].length === 4) {
          d = parseInt(parts[0], 10);
          m = parseInt(parts[1], 10) - 1;
          y = parseInt(parts[2], 10);
        }
      }
    }
    if (y === null || m === null || d === null || isNaN(y) || isNaN(m) || isNaN(d)) {
      const parsed = new Date(dateStr);
      if (isNaN(parsed.getTime()))
        return null;
      y = parsed.getFullYear();
      m = parsed.getMonth();
      d = parsed.getDate();
    }
    const today = /* @__PURE__ */ new Date();
    let age = today.getFullYear() - y;
    const mDiff = today.getMonth() - m;
    if (mDiff < 0 || mDiff === 0 && today.getDate() < d) {
      age--;
    }
    if (age < 0)
      return null;
    if (age === 0) {
      let months = (today.getFullYear() - y) * 12 + (today.getMonth() - m);
      if (today.getDate() < d)
        months--;
      return months > 0 ? `${months} mos` : "0 yrs";
    }
    return `${age} yrs`;
  }
  getYearAge(year) {
    const today = /* @__PURE__ */ new Date();
    const age = today.getFullYear() - year;
    return age > 0 ? `${age} yrs` : age === 0 ? "0 yrs" : "";
  }
  getDecadeAgeRange(decade) {
    const currentY = (/* @__PURE__ */ new Date()).getFullYear();
    const minAge = Math.max(0, currentY - (decade + 9));
    const maxAge = Math.max(0, currentY - decade);
    return `${minAge}-${maxAge}y`;
  }
  canDobGoNext() {
    const today = /* @__PURE__ */ new Date();
    if (this.dobViewYear() > today.getFullYear())
      return false;
    if (this.dobViewYear() === today.getFullYear() && this.dobViewMonth() >= today.getMonth())
      return false;
    return true;
  }
  formatDobDisplay(val) {
    if (!val)
      return "DD/MM/YYYY";
    const cleanStr = String(val).trim().split("T")[0];
    if (cleanStr.includes("-")) {
      const parts = cleanStr.split("-");
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          return `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
        }
        return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
      }
    } else if (cleanStr.includes("/")) {
      const parts = cleanStr.split("/");
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          return `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
        }
        return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
      }
    }
    return val;
  }
  setDobYear(y) {
    const num = Number(y);
    if (!isNaN(num)) {
      this.dobViewYear.set(num);
    }
  }
  setDobMonth(m) {
    const num = Number(m);
    if (!isNaN(num)) {
      this.dobViewMonth.set(num);
    }
  }
  prevDobMonth(event) {
    event.stopPropagation();
    let m = this.dobViewMonth() - 1;
    let y = this.dobViewYear();
    if (m < 0) {
      m = 11;
      y -= 1;
    }
    this.dobViewMonth.set(m);
    this.dobViewYear.set(y);
  }
  nextDobMonth(event) {
    event.stopPropagation();
    if (!this.canDobGoNext())
      return;
    let m = this.dobViewMonth() + 1;
    let y = this.dobViewYear();
    if (m > 11) {
      m = 0;
      y += 1;
    }
    this.dobViewMonth.set(m);
    this.dobViewYear.set(y);
  }
  selectDobDate(index, dateString) {
    const ctrl = this.passengersArray.at(index);
    if (ctrl) {
      ctrl.get("dateOfBirth")?.setValue(dateString);
      ctrl.get("dateOfBirth")?.markAsDirty();
      ctrl.get("dateOfBirth")?.updateValueAndValidity();
    }
    this.closeSelects();
    this.formValidityTick.update((v) => v + 1);
  }
  isDobSelected(index, dateString) {
    const ctrl = this.passengersArray.at(index);
    return ctrl?.get("dateOfBirth")?.value === dateString;
  }
  // GST Details Form for Corporate & Business Booking
  gstFormSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "gstFormSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  gstContactPhone = signal(
    "",
    ...ngDevMode ? [{ debugName: "gstContactPhone" }] : (
      /* istanbul ignore next */
      []
    )
  );
  gstContactCountryCode = signal(
    "91",
    ...ngDevMode ? [{ debugName: "gstContactCountryCode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  gstForm = this.fb.group({
    gstin: ["", [
      Validators.required,
      Validators.minLength(15),
      Validators.maxLength(15),
      Validators.pattern(AppValidators.GSTIN_REGEX)
    ]],
    companyName: ["", [
      Validators.required,
      Validators.minLength(2),
      Validators.pattern(AppValidators.COMPANY_NAME_REGEX)
    ]],
    companyAddress: ["", [
      Validators.required,
      Validators.minLength(5),
      Validators.pattern(AppValidators.COMPANY_ADDRESS_REGEX)
    ]],
    contactNumber: ["", [
      Validators.required,
      Validators.pattern(AppValidators.PHONE_REGEX)
    ]]
  });
  onGstinInput(event) {
    const input = event.target;
    if (input) {
      const upper = input.value.toUpperCase().replace(/[^0-9A-Z]/g, "");
      input.value = upper;
      this.gstForm.patchValue({ gstin: upper }, { emitEvent: true });
    }
    this.formValidityTick.update((v) => v + 1);
  }
  isPrimaryPhoneTouched = signal(
    false,
    ...ngDevMode ? [{ debugName: "isPrimaryPhoneTouched" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onPrimaryPhoneChange(phone) {
    this.primaryContactPhone.set(phone);
    this.isPrimaryPhoneTouched.set(true);
    this.formValidityTick.update((v) => v + 1);
  }
  onPrimaryPhoneBlur() {
    this.isPrimaryPhoneTouched.set(true);
    this.formValidityTick.update((v) => v + 1);
  }
  onGstPhoneChange(phone) {
    const sanitized = (phone || "").replace(/\D/g, "");
    this.gstContactPhone.set(sanitized);
    const ctrl = this.gstForm.get("contactNumber");
    if (ctrl) {
      ctrl.setValue(sanitized);
      ctrl.markAsDirty();
    }
    this.formValidityTick.update((v) => v + 1);
  }
  onGstPhoneBlur() {
    const ctrl = this.gstForm.get("contactNumber");
    if (ctrl) {
      ctrl.markAsTouched();
    }
    this.formValidityTick.update((v) => v + 1);
  }
  // Group carried generated keys into Adults, Children, and Infants
  groupedPassengerKeys = computed(
    () => {
      const details = this.generatedKeys()?.passengerDetails || this.ssrPayload()?.passengerDetails || this.flightService.getPassengerDetails() || [{ Code: "ADT", Key: "" }];
      const adults = details.filter((p) => p.Code === "ADT" || p.Code === "ADULT");
      const children = details.filter((p) => p.Code === "CNN" || p.Code === "CHD" || p.Code === "CHILD");
      const infants = details.filter((p) => p.Code === "INF" || p.Code === "INFANT");
      return {
        all: details,
        adults,
        children,
        infants,
        totalCount: details.length,
        adultCount: Math.max(1, adults.length),
        childCount: children.length,
        infantCount: infants.length
      };
    },
    ...ngDevMode ? [{ debugName: "groupedPassengerKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Normalized passenger list for multi-traveller add-on assignments (Baggage, Meals, Seats)
  passengersList = computed(
    () => {
      this.formValidityTick();
      const formPassengers = this.passengersArray?.value;
      const carried = this.groupedPassengerKeys().all;
      if (Array.isArray(formPassengers) && formPassengers.length > 0) {
        return formPassengers.map((p, idx) => {
          const matchingCarried = Array.isArray(carried) ? carried[idx] : null;
          const firstName = String(p.firstName || "").trim();
          const lastName = String(p.lastName || "").trim();
          const hasRealName = Boolean(firstName || lastName);
          const fullName = [p.title, firstName, lastName].map((part) => String(part || "").trim()).filter(Boolean).join(" ");
          return {
            index: idx,
            name: hasRealName ? fullName : `Passenger ${idx + 1}`,
            title: p.title || "Mr",
            type: p.type || "ADULT",
            key: p.passengerKey || matchingCarried?.Key || matchingCarried?.key || "",
            code: p.passengerCode || matchingCarried?.Code || matchingCarried?.code || "ADT"
          };
        });
      }
      if (Array.isArray(carried) && carried.length > 0) {
        return carried.map((p, idx) => ({
          index: idx,
          name: `${p.Prefix || ""} ${p.First || "Passenger " + (idx + 1)} ${p.Last || ""}`.trim(),
          title: p.Prefix,
          type: p.Code,
          key: p.Key || p.key || "",
          code: p.Code || p.code || "ADT"
        }));
      }
      return [{ index: 0, name: "Passenger 1", title: "Mr", type: "ADULT", key: "", code: "ADT" }];
    },
    ...ngDevMode ? [{ debugName: "passengersList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  createPassengerGroup(type = "ADULT", key = "", code = "ADT", index = 0) {
    const isChild = type === "CHILD" || code === "CNN";
    const isInfant = type === "INFANT" || code === "INF";
    const defaultTitle = isChild || isInfant ? "Master" : "";
    const defaultDob = isChild ? "2016-01-01" : isInfant ? "" : "";
    return this.fb.group({
      passengerKey: [key],
      passengerCode: [code],
      type: [type, Validators.required],
      title: [defaultTitle, Validators.required],
      firstName: ["", [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(AppValidators.NAME_REGEX)
      ]],
      lastName: ["", [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(AppValidators.NAME_REGEX)
      ]],
      gender: ["", Validators.required],
      dateOfBirth: [defaultDob, Validators.required],
      email: ["", [Validators.pattern(AppValidators.EMAIL_REGEX)]],
      countryCode: ["91"],
      contactNo: ["", [Validators.pattern(AppValidators.PHONE_REGEX)]]
    });
  }
  populatePassengerFormFromKeys() {
    const navState = history.state || {};
    if (Array.isArray(navState.passengers) && navState.passengers.length > 0) {
      this.passengersArray.clear();
      navState.passengers.forEach((p, idx) => {
        const grp = this.createPassengerGroup(p.type || "ADULT", p.passengerKey || "", p.passengerCode || "ADT", idx);
        grp.patchValue({
          title: p.title || (p.type === "CHILD" || p.type === "INFANT" ? "Master" : ""),
          firstName: p.firstName || "",
          lastName: p.lastName || "",
          gender: p.gender || "",
          dateOfBirth: p.dateOfBirth || "1990-01-01",
          email: p.email || (idx === 0 ? navState.contactEmail : "") || "",
          countryCode: p.countryCode || (idx === 0 ? navState.contactCountryCode : "91") || "91",
          contactNo: p.contactNo || (idx === 0 ? navState.contactPhone : "") || ""
        });
        this.passengersArray.push(grp);
      });
      return;
    }
    const details = this.groupedPassengerKeys().all;
    const arr = this.passengersArray;
    arr.clear();
    details.forEach((p, idx) => {
      const type = p.Code === "CNN" || p.Code === "CHD" ? "CHILD" : p.Code === "INF" ? "INFANT" : "ADULT";
      arr.push(this.createPassengerGroup(type, p.Key, p.Code, idx));
    });
    if (arr.length === 0) {
      arr.push(this.createPassengerGroup("ADULT", "", "ADT", 0));
    }
  }
  fillAllTestData() {
    this.passengerForm.patchValue({ contactEmail: "test.traveller@example.com" });
    this.primaryContactPhone.set("9876543210");
    this.primaryCountryCode.set("91");
    const sampleNames = [
      { title: "Mr", firstName: "Rahul", lastName: "Sharma", gender: "Male", dob: "1992-05-15" },
      { title: "Mrs", firstName: "Priya", lastName: "Sharma", gender: "Female", dob: "1994-08-20" },
      { title: "Master", firstName: "Aarav", lastName: "Sharma", gender: "Male", dob: "2018-03-10" },
      { title: "Ms", firstName: "Ananya", lastName: "Verma", gender: "Female", dob: "1996-11-22" }
    ];
    if (this.passengersArray.length === 0) {
      this.passengersArray.push(this.createPassengerGroup("ADULT", "", "ADT", 0));
    }
    this.passengersArray.controls.forEach((ctrl, idx) => {
      const sample = sampleNames[idx % sampleNames.length];
      const type = ctrl.get("type")?.value || "ADULT";
      const title = type === "CHILD" || type === "INFANT" ? "Master" : sample.title;
      ctrl.patchValue({
        title,
        firstName: sample.firstName,
        lastName: sample.lastName,
        gender: sample.gender,
        dateOfBirth: sample.dob,
        email: idx === 0 ? "test.traveller@example.com" : "",
        countryCode: "91",
        contactNo: idx === 0 ? "9876543210" : ""
      });
      ctrl.markAsUntouched();
    });
    this.gstForm.patchValue({
      gstin: "07AAAAA0000A1Z5",
      companyName: "Acme Test Corp Pvt Ltd",
      companyAddress: "Building 4, Sector 62, Noida, UP",
      contactNumber: "9876543210"
    });
    this.gstContactPhone.set("9876543210");
    this.gstContactCountryCode.set("91");
    this.gstFormSubmitted.set(false);
    this.isGstDetailsCollapsed.set(false);
    this.tabValidationMessage.set(null);
    this.formValidityTick.update((v) => v + 1);
  }
  updateSsrPayloadWithCurrentPassengers() {
    const pDetails = this.passengersArray.controls.map((ctrl) => ({
      Code: ctrl.get("passengerCode")?.value || "ADT",
      Key: ctrl.get("passengerKey")?.value || ""
    }));
    this.flightService.setPassengerDetails(pDetails);
    const payload = this.ssrPayload();
    if (payload) {
      payload.passengerDetails = pDetails;
      this.ssrPayload.set(__spreadValues({}, payload));
      this.flightService.setSsrPayload(payload);
    }
  }
  formatKeyDisplay(key) {
    if (!key)
      return "GDS-KEY-PENDING";
    if (key.length <= 16)
      return key;
    return `${key.substring(0, 8)}...${key.substring(key.length - 6)}`;
  }
  // makePriceRequest API State
  isPriceRequestLoading = this.flightService.isMakePriceRequestLoading;
  priceRequestResponse = this.flightService.makePriceRequestResponse;
  showPriceResponseJson = signal(
    false,
    ...ngDevMode ? [{ debugName: "showPriceResponseJson" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // 5-Minute Fare Lock Countdown Timer
  priceLockRemainingSeconds = signal(
    0,
    ...ngDevMode ? [{ debugName: "priceLockRemainingSeconds" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isPriceTimerActive = computed(
    () => this.flightService.makePriceCacheExpiresAt() !== null,
    ...ngDevMode ? [{ debugName: "isPriceTimerActive" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isPriceTimerExpired = computed(
    () => this.isPriceTimerActive() && this.priceLockRemainingSeconds() <= 0,
    ...ngDevMode ? [{ debugName: "isPriceTimerExpired" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isPriceTimerUrgent = computed(
    () => this.priceLockRemainingSeconds() > 0 && this.priceLockRemainingSeconds() <= 60,
    ...ngDevMode ? [{ debugName: "isPriceTimerUrgent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formattedPriceLockTime = computed(
    () => {
      const total = Math.max(0, this.priceLockRemainingSeconds());
      const mins = Math.floor(total / 60);
      const secs = total % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    },
    ...ngDevMode ? [{ debugName: "formattedPriceLockTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  priceTimerInterval = null;
  // Fare verification failure / Session Expired Modal
  showFareFailedModal = signal(
    false,
    ...ngDevMode ? [{ debugName: "showFareFailedModal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fareFailedErrorMessage = signal(
    "",
    ...ngDevMode ? [{ debugName: "fareFailedErrorMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  redirectCountdown = signal(
    8,
    ...ngDevMode ? [{ debugName: "redirectCountdown" }] : (
      /* istanbul ignore next */
      []
    )
  );
  redirectTimer = null;
  // Main Stepper Step: Step 2 ('review' - Review Itinerary & Travellers) vs Step 3 ('addons' - Add-on Services)
  activeMainStep = signal(
    "review",
    ...ngDevMode ? [{ debugName: "activeMainStep" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // MakeMyTrip Add-ons Navigation Tab (Mandatory to review before proceeding to passenger details)
  ADDON_TABS = ["baggage", "meals", "rules"];
  activeTab = signal(
    "baggage",
    ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  visitedTabs = signal(
    {
      baggage: true,
      meals: false,
      rules: false
    },
    ...ngDevMode ? [{ debugName: "visitedTabs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tabValidationMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "tabValidationMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  visitedTabCount = computed(
    () => {
      const v = this.visitedTabs();
      return (v.baggage ? 1 : 0) + (v.meals ? 1 : 0) + (v.rules ? 1 : 0);
    },
    ...ngDevMode ? [{ debugName: "visitedTabCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  allAddonTabsVisited = computed(
    () => {
      const v = this.visitedTabs();
      return v.baggage && v.meals && v.rules;
    },
    ...ngDevMode ? [{ debugName: "allAddonTabsVisited" }] : (
      /* istanbul ignore next */
      []
    )
  );
  firstUnvisitedTab = computed(
    () => {
      const v = this.visitedTabs();
      for (const tab of this.ADDON_TABS) {
        if (!v[tab])
          return tab;
      }
      return null;
    },
    ...ngDevMode ? [{ debugName: "firstUnvisitedTab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  switchAddonTab(tab) {
    this.activeTab.set(tab);
    this.activeAddonSector.set("onward");
    this.visitedTabs.update((v) => __spreadProps(__spreadValues({}, v), { [tab]: true }));
    if (this.allAddonTabsVisited()) {
      this.tabValidationMessage.set(null);
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  goToNextAddonTab(tab) {
    this.switchAddonTab(tab);
    this.scrollToAddons();
  }
  scrollToAddons() {
    if (typeof document !== "undefined") {
      const el = document.getElementById("addons-container-card");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }
  // SSR Booking Selections (Multi-traveller support for Baggage, Meals, and Seats)
  selectedSeat = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedSeat" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeBaggagePassengerIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activeBaggagePassengerIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBaggageMap = signal(
    {},
    ...ngDevMode ? [{ debugName: "selectedBaggageMap" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMealMap = signal(
    {},
    ...ngDevMode ? [{ debugName: "selectedMealMap" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedReturnBaggageMap = signal(
    {},
    ...ngDevMode ? [{ debugName: "selectedReturnBaggageMap" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedReturnMealMap = signal(
    {},
    ...ngDevMode ? [{ debugName: "selectedReturnMealMap" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Active sector tab for Add-ons (Round-trip)
  activeAddonSector = signal(
    "onward",
    ...ngDevMode ? [{ debugName: "activeAddonSector" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeItinerarySector = signal(
    "onward",
    ...ngDevMode ? [{ debugName: "activeItinerarySector" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Supplier Detection for Onward & Return flights
  isOnwardUapi = computed(
    () => {
      const tier = this.selectedTier() || this.flightService.getSelectedFareTier() || history.state?.selectedTier;
      const tierSource = String(tier?.source || tier?.source_type || tier?._source || "").toUpperCase();
      if (tierSource.includes("TBO")) {
        return false;
      }
      if (tierSource.includes("UAPI")) {
        return true;
      }
      const f = this.flight();
      const onwardKeys = this.ssrPayload()?.onwardKeys;
      const sourceType = String(f?.source_type || f?.source || f?.supplier || f?.ProviderCode || f?.providerCode || onwardKeys?.source_type || onwardKeys?.source || "").toUpperCase();
      if (sourceType.includes("TBO")) {
        return false;
      }
      if (sourceType.includes("UAPI") || sourceType.includes("ACH") || sourceType === "1G") {
        return true;
      }
      const optionStr = String(onwardKeys?.key || onwardKeys?.ResultIndex || f?.trace_option || f?.traceOption || "").toUpperCase();
      if (optionStr.includes("[TBO]")) {
        return false;
      }
      if (optionStr.includes("[UAPI]")) {
        return true;
      }
      const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
      const hasTboResponse = Boolean(priceResp?.FlightSSR_Response || priceResp?.onward?.FlightSSR_Response || priceResp?.data?.FlightSSR_Response || priceResp?.FareQuote_Response || priceResp?.onward?.FareQuote_Response || priceResp?.data?.FareQuote_Response);
      if (hasTboResponse) {
        return false;
      }
      const hasUapiResponse = Boolean(priceResp?.priceRequestResponse?.AirPriceResult || priceResp?.AirPriceResult || priceResp?.onward?.priceRequestResponse?.AirPriceResult || priceResp?.data?.onward?.priceRequestResponse?.AirPriceResult);
      if (hasUapiResponse) {
        return true;
      }
      return Boolean(this.onwardUapiOptionalServices());
    },
    ...ngDevMode ? [{ debugName: "isOnwardUapi" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isReturnUapi = computed(
    () => {
      const rf = this.returnFlight();
      const returnKeys = this.ssrPayload()?.returnKeys;
      const sourceType = String(rf?.source_type || rf?.source || rf?.supplier || rf?.ProviderCode || rf?.providerCode || returnKeys?.source_type || returnKeys?.source || "").toUpperCase();
      if (sourceType.includes("TBO")) {
        return false;
      }
      if (sourceType.includes("UAPI") || sourceType.includes("ACH") || sourceType === "1G") {
        return true;
      }
      const optionStr = String(returnKeys?.key || returnKeys?.ResultIndex || rf?.trace_option || rf?.traceOption || "").toUpperCase();
      if (optionStr.includes("[TBO]")) {
        return false;
      }
      if (optionStr.includes("[UAPI]")) {
        return true;
      }
      const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
      const hasTboResponse = Boolean(priceResp?.return?.FlightSSR_Response || priceResp?.data?.return?.FlightSSR_Response || priceResp?.return?.FareQuote_Response || priceResp?.data?.return?.FareQuote_Response);
      if (hasTboResponse) {
        return false;
      }
      return Boolean(this.returnUapiOptionalServices());
    },
    ...ngDevMode ? [{ debugName: "isReturnUapi" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isUapiFlight = computed(
    () => {
      return this.isOnwardUapi();
    },
    ...ngDevMode ? [{ debugName: "isUapiFlight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Active baggage passenger details
  activeBaggagePassenger = computed(
    () => {
      const list = this.passengersList();
      const idx = this.activeBaggagePassengerIndex();
      if (list && list.length > idx && list[idx]) {
        return list[idx];
      }
      return list?.[0] || { index: 0, name: "Passenger 1", title: "Mr", type: "ADULT" };
    },
    ...ngDevMode ? [{ debugName: "activeBaggagePassenger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Single-item accessors for backward compatibility
  selectedBaggage = computed(
    () => {
      return this.selectedBaggageMap()[this.activeBaggagePassengerIndex()] || this.selectedBaggageMap()[0] || null;
    },
    ...ngDevMode ? [{ debugName: "selectedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMeal = computed(
    () => {
      return this.selectedMealMap()[0] || null;
    },
    ...ngDevMode ? [{ debugName: "selectedMeal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedSpecialServices = signal(
    [],
    ...ngDevMode ? [{ debugName: "selectedSpecialServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Promo Code State
  couponInput = signal(
    "",
    ...ngDevMode ? [{ debugName: "couponInput" }] : (
      /* istanbul ignore next */
      []
    )
  );
  appliedCoupon = signal(
    null,
    ...ngDevMode ? [{ debugName: "appliedCoupon" }] : (
      /* istanbul ignore next */
      []
    )
  );
  couponDiscount = signal(
    0,
    ...ngDevMode ? [{ debugName: "couponDiscount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  couponMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "couponMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Tax breakdown toggle in fare summary
  showTaxBreakup = signal(
    false,
    ...ngDevMode ? [{ debugName: "showTaxBreakup" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Computed API Extraction
  onwardData = computed(
    () => {
      const res = this.priceRequestResponse();
      return res?.onward || res?.data?.onward || null;
    },
    ...ngDevMode ? [{ debugName: "onwardData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnData = computed(
    () => {
      const res = this.priceRequestResponse();
      return res?.return || res?.data?.return || null;
    },
    ...ngDevMode ? [{ debugName: "returnData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnFlightSsr = computed(
    () => {
      return this.returnData()?.FlightSSR_Response || null;
    },
    ...ngDevMode ? [{ debugName: "returnFlightSsr" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnIncludedBaggage = computed(
    () => {
      const rf = this.returnFlight();
      const checkIn = (rf?.baggageAllowance?.checkIn || "").trim();
      const cabin = (rf?.baggageAllowance?.cabin || "").trim();
      return {
        checkIn: checkIn ? checkIn : "Not available at the moment",
        cabin: cabin ? cabin : "Not available at the moment"
      };
    },
    ...ngDevMode ? [{ debugName: "returnIncludedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onwardUapiOptionalServices = computed(
    () => {
      const onward = this.onwardData();
      const res = this.priceRequestResponse();
      return onward?.priceRequestResponse?.AirPriceResult?.OptionalServices || onward?.AirPriceResult?.OptionalServices || onward?.OptionalServices || onward?.AirPriceResult?.AirPricingSolution?.["air:OptionalServices"] || res?.data?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices || res?.onward?.priceRequestResponse?.AirPriceResult?.OptionalServices || res?.priceRequestResponse?.AirPriceResult?.OptionalServices || res?.AirPriceResult?.OptionalServices || res?.data?.OptionalServices || res?.OptionalServices || null;
    },
    ...ngDevMode ? [{ debugName: "onwardUapiOptionalServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnUapiOptionalServices = computed(
    () => {
      const ret = this.returnData();
      const res = this.priceRequestResponse();
      return ret?.priceRequestResponse?.AirPriceResult?.OptionalServices || ret?.AirPriceResult?.OptionalServices || ret?.OptionalServices || ret?.AirPriceResult?.AirPricingSolution?.["air:OptionalServices"] || res?.data?.return?.priceRequestResponse?.AirPriceResult?.OptionalServices || res?.return?.priceRequestResponse?.AirPriceResult?.OptionalServices || null;
    },
    ...ngDevMode ? [{ debugName: "returnUapiOptionalServices" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fareQuote = computed(
    () => {
      return this.onwardData()?.FareQuote_Response || null;
    },
    ...ngDevMode ? [{ debugName: "fareQuote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fareRule = computed(
    () => {
      return this.onwardData()?.FareRule_Response || null;
    },
    ...ngDevMode ? [{ debugName: "fareRule" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnFareQuote = computed(
    () => {
      return this.returnData()?.FareQuote_Response || null;
    },
    ...ngDevMode ? [{ debugName: "returnFareQuote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  returnFareRule = computed(
    () => {
      return this.returnData()?.FareRule_Response || null;
    },
    ...ngDevMode ? [{ debugName: "returnFareRule" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeRulesFlight = computed(
    () => {
      return this.activeAddonSector() === "return" && this.returnFlight() ? this.returnFlight() : this.flight();
    },
    ...ngDevMode ? [{ debugName: "activeRulesFlight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeFareQuote = computed(
    () => {
      return this.activeAddonSector() === "return" && this.returnFlight() ? this.returnFareQuote() : this.fareQuote();
    },
    ...ngDevMode ? [{ debugName: "activeFareQuote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeFareRule = computed(
    () => {
      return this.activeAddonSector() === "return" && this.returnFlight() ? this.returnFareRule() : this.fareRule();
    },
    ...ngDevMode ? [{ debugName: "activeFareRule" }] : (
      /* istanbul ignore next */
      []
    )
  );
  flightSsr = computed(
    () => {
      const res = this.priceRequestResponse();
      return this.onwardData()?.FlightSSR_Response || res?.FlightSSR_Response || res?.data?.FlightSSR_Response || null;
    },
    ...ngDevMode ? [{ debugName: "flightSsr" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmedSegment = computed(
    () => {
      return this.fareQuote()?.Results?.Segments?.[0]?.[0] || null;
    },
    ...ngDevMode ? [{ debugName: "confirmedSegment" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmedFare = computed(
    () => {
      return this.fareQuote()?.Results?.Fare || null;
    },
    ...ngDevMode ? [{ debugName: "confirmedFare" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Real Included Ticket Baggage directly from API / Flight Data
  includedBaggage = computed(
    () => {
      const f = this.flight();
      const seg = this.confirmedSegment();
      const checkIn = (seg?.Baggage || f?.baggageAllowance?.checkIn || "").trim();
      const cabin = (seg?.CabinBaggage || f?.baggageAllowance?.cabin || "").trim();
      return {
        checkIn: checkIn ? checkIn : "Not available at the moment",
        cabin: cabin ? cabin : "Not available at the moment"
      };
    },
    ...ngDevMode ? [{ debugName: "includedBaggage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Excess Baggage Options strictly from live API response (FlightSSR_Response.Baggage)
  baggageOptions = computed(
    () => {
      const rawBaggage = this.flightSsr()?.Baggage;
      if (!rawBaggage)
        return [];
      const list = Array.isArray(rawBaggage[0]) ? rawBaggage[0] : Array.isArray(rawBaggage) ? rawBaggage : [];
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
          AirlineCode: b.AirlineCode || this.flight()?.segments[0]?.airlineCode || "",
          FlightNumber: b.FlightNumber || this.flight()?.segments[0]?.flightNumber || "",
          WayType: b.WayType,
          Code: code,
          Description: b.Description,
          Weight: weight,
          Currency: b.Currency || "INR",
          Price: price,
          Origin: b.Origin || "",
          Destination: b.Destination || "",
          Text: b.Text || `+${weight} Kg Baggage`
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
  // In-flight Meal Options directly from FlightSSR_Response (MealDynamic or Meal)
  mealOptions = computed(
    () => {
      const ssr = this.flightSsr();
      if (!ssr)
        return [];
      const rawMeals = ssr.MealDynamic?.[0] || ssr.Meal?.[0] || ssr.MealDynamic || ssr.Meal;
      if (!Array.isArray(rawMeals))
        return [];
      const parsed = [];
      rawMeals.forEach((item) => {
        const m = item?.Meal || item;
        if (m && m.Code) {
          const isNoMeal = String(m.Code).trim().toUpperCase() === "NOMEAL" || String(m.Code).trim().toUpperCase() === "NO_MEAL";
          if (isNoMeal)
            return;
          const desc = `${m.AirlineDescription || ""} ${m.Description || ""} ${m.Code || ""}`.toUpperCase();
          const nonVegRegex = /\b(NON-VEG|NON\s+VEG|NONVEG|CHICKEN|MUTTON|LAMB|FISH|SEAFOOD|PRAWN|PRAWNS|SALMON|TUNA|SHRIMP|BEEF|PORK|HAM|BACON|MEAT|EGGS?|OMELETTE?|BHURJI|TURKEY|DUCK|SAUSAGE)\b/;
          const isNonVeg = ["NVML", "HNML", "OMML", "SFML"].includes(String(m.Code).toUpperCase().trim()) || String(m.Code).toUpperCase().includes("NV") || nonVegRegex.test(desc);
          const isVeg = !isNonVeg;
          parsed.push({
            AirlineCode: m.AirlineCode || this.flight()?.segments[0]?.airlineCode || "",
            FlightNumber: m.FlightNumber || this.flight()?.segments[0]?.flightNumber || "",
            WayType: m.WayType,
            Code: m.Code,
            Description: m.Description,
            AirlineDescription: m.AirlineDescription || m.Code,
            Quantity: m.Quantity || 1,
            Price: Number(m.Price) || 0,
            Currency: m.Currency || "INR",
            Origin: m.Origin,
            Destination: m.Destination,
            isVeg
          });
        }
      });
      return parsed;
    },
    ...ngDevMode ? [{ debugName: "mealOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Special Services directly from FlightSSR_Response.SpecialServices
  specialServiceOptions = computed(
    () => {
      const rawServices = this.flightSsr()?.SpecialServices?.[0]?.SegmentSpecialService?.[0]?.SSRService;
      return Array.isArray(rawServices) ? rawServices : [];
    },
    ...ngDevMode ? [{ debugName: "specialServiceOptions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Mini Fare Rules directly from FareQuote_Response or FareRule_Response for active sector (Onward/Return)
  miniFareRules = computed(
    () => {
      const activeFlight = this.activeRulesFlight();
      const rawMini = this.activeFareQuote()?.Results?.MiniFareRules?.[0];
      if (Array.isArray(rawMini) && rawMini.length > 0) {
        return rawMini;
      }
      const rulesFromFareRule = this.activeFareRule()?.FareRules?.[0]?.MiniFareRules?.Rules;
      if (Array.isArray(rulesFromFareRule) && rulesFromFareRule.length > 0) {
        return rulesFromFareRule.map((r) => ({
          JourneyPoints: `${activeFlight?.segments[0]?.departureAirport?.code}-${activeFlight?.segments[0]?.arrivalAirport?.code}`,
          Type: r.Type === 0 ? "Cancellation" : "Reissue",
          From: r.FromDuration || "3",
          To: r.ToDuration || "",
          Unit: "HOURS",
          Details: `INR ${r.PaxPenalties?.[0]?.AirlineFee || 0}`
        }));
      }
      return [];
    },
    ...ngDevMode ? [{ debugName: "miniFareRules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Raw HTML fare rule detail from FareRule_Response (table format with sector penalties)
  fareRuleDetailHtml = computed(
    () => {
      const rules = this.activeFareRule()?.FareRules;
      if (Array.isArray(rules) && rules.length > 0) {
        return rules.map((r) => r.FareRuleDetail).filter(Boolean).join("<br/><hr/><br/>");
      }
      return "";
    },
    ...ngDevMode ? [{ debugName: "fareRuleDetailHtml" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cancellationRules = computed(
    () => {
      return this.miniFareRules().filter((r) => (r.Type || "").toLowerCase().includes("cancel"));
    },
    ...ngDevMode ? [{ debugName: "cancellationRules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  reissueRules = computed(
    () => {
      return this.miniFareRules().filter((r) => (r.Type || "").toLowerCase().includes("reissue") || (r.Type || "").toLowerCase().includes("change"));
    },
    ...ngDevMode ? [{ debugName: "reissueRules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Tax Breakup directly from FareQuote_Response.Results.Fare.TaxBreakup
  taxBreakup = computed(
    () => {
      return this.confirmedFare()?.TaxBreakup || [];
    },
    ...ngDevMode ? [{ debugName: "taxBreakup" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Dynamic Pricing Calculation
  baseFare = computed(
    () => {
      const flPrice = this.flight()?.price;
      if (flPrice?.basePrice) {
        return flPrice.basePrice + (this.returnFlight()?.price?.basePrice || 0);
      }
      if (this.confirmedFare()?.BaseFare) {
        return Number(this.confirmedFare().BaseFare);
      }
      return 4191;
    },
    ...ngDevMode ? [{ debugName: "baseFare" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taxes = computed(
    () => {
      const flPrice = this.flight()?.price;
      if (flPrice?.taxes) {
        return flPrice.taxes + (this.returnFlight()?.price?.taxes || 0);
      }
      if (this.confirmedFare()?.Tax) {
        return Number(this.confirmedFare().Tax);
      }
      return 1048;
    },
    ...ngDevMode ? [{ debugName: "taxes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  baggagePrice = computed(
    () => {
      const map = this.selectedBaggageMap();
      const retMap = this.selectedReturnBaggageMap();
      const onSum = Object.values(map).reduce((sum, b) => sum + (b?.Price || 0), 0);
      const retSum = Object.values(retMap).reduce((sum, b) => sum + (b?.Price || 0), 0);
      return onSum + retSum;
    },
    ...ngDevMode ? [{ debugName: "baggagePrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  mealPrice = computed(
    () => {
      const map = this.selectedMealMap();
      const retMap = this.selectedReturnMealMap();
      const onSum = Object.values(map).reduce((sum, m) => sum + (m?.Price || 0), 0);
      const retSum = Object.values(retMap).reduce((sum, m) => sum + (m?.Price || 0), 0);
      return onSum + retSum;
    },
    ...ngDevMode ? [{ debugName: "mealPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedBaggageCount = computed(
    () => {
      return Object.values(this.selectedBaggageMap()).filter(Boolean).length + Object.values(this.selectedReturnBaggageMap()).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedBaggageCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedMealCount = computed(
    () => {
      return Object.values(this.selectedMealMap()).filter(Boolean).length + Object.values(this.selectedReturnMealMap()).filter(Boolean).length;
    },
    ...ngDevMode ? [{ debugName: "selectedMealCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  servicesPrice = computed(
    () => {
      return this.selectedSpecialServices().reduce((sum, s) => sum + (s.Price || 0), 0);
    },
    ...ngDevMode ? [{ debugName: "servicesPrice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalAddons = computed(
    () => {
      return this.baggagePrice() + this.mealPrice() + this.servicesPrice();
    },
    ...ngDevMode ? [{ debugName: "totalAddons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  addonSegmentsList = computed(
    () => {
      const segMap = /* @__PURE__ */ new Map();
      const flightSegs = this.flight()?.segments || [];
      const defaultSector = flightSegs.length > 0 ? `${flightSegs[0].departureAirport?.code || "ORIG"} \u2192 ${flightSegs[flightSegs.length - 1].arrivalAirport?.code || "DEST"}` : "Flight Sector";
      const retSegs = this.returnFlight()?.segments || [];
      const defaultReturnSector = retSegs.length > 0 ? `${retSegs[0].departureAirport?.code || "ORIG"} \u2192 ${retSegs[retSegs.length - 1].arrivalAirport?.code || "DEST"}` : "Return Sector";
      const pushItem = (sector, category, label, price) => {
        if (!segMap.has(sector)) {
          segMap.set(sector, { sector, items: [], subtotal: 0 });
        }
        const group = segMap.get(sector);
        group.items.push({ category, label, price });
        group.subtotal += price;
      };
      const resolveSector = (item, fallback) => {
        if (item?.Origin && item?.Destination) {
          return `${item.Origin} \u2192 ${item.Destination}`;
        }
        return fallback || defaultSector;
      };
      const hasReturnFlight = Boolean(this.returnFlight());
      const legPrefix = (leg, sector) => hasReturnFlight ? `${leg} \xB7 ${sector}` : sector;
      const paxList = this.passengersList();
      const paxLabel = (idx) => paxList[idx]?.name || `Passenger ${idx + 1}`;
      const resolveMealPaxIdx = (key, isUapi) => {
        if (!key.includes("_"))
          return Number(key) || 0;
        const parts = key.split("_");
        return Number(isUapi ? parts[0] : parts[1]) || 0;
      };
      const resolveMealSegIdx = (key, isUapi) => {
        if (!key.includes("_"))
          return 0;
        const parts = key.split("_");
        return Number(isUapi ? parts[1] : parts[0]) || 0;
      };
      const resolveSegmentSector = (segs, segIdx, item, fallback) => {
        if (item?.Origin && item?.Destination) {
          return `${item.Origin} \u2192 ${item.Destination}`;
        }
        const seg = segs?.[segIdx];
        if (seg?.departureAirport?.code && seg?.arrivalAirport?.code) {
          return `${seg.departureAirport.code} \u2192 ${seg.arrivalAirport.code}`;
        }
        return fallback || defaultSector;
      };
      Object.entries(this.selectedBaggageMap()).forEach(([paxIdx, b]) => {
        if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
          return;
        const weightOrDesc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
        pushItem(legPrefix("Onward", resolveSector(b)), "Baggage", `${paxLabel(Number(paxIdx))} \xB7 ${weightOrDesc}`, Number(b.Price || 0));
      });
      Object.entries(this.selectedReturnBaggageMap()).forEach(([paxIdx, b]) => {
        if (!b || String(b.Code || "").toUpperCase().includes("NOBAG"))
          return;
        const weightOrDesc = b.Weight ? `${b.Weight} Kg` : b.DisplayText || b.Description || b.Code || "Excess Baggage";
        pushItem(legPrefix("Return", resolveSector(b, defaultReturnSector)), "Baggage", `${paxLabel(Number(paxIdx))} \xB7 ${weightOrDesc}`, Number(b.Price || 0));
      });
      Object.entries(this.selectedMealMap()).forEach(([key, m]) => {
        if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
          return;
        const isUapi = this.isOnwardUapi();
        const paxIdx = resolveMealPaxIdx(key, isUapi);
        const segIdx = resolveMealSegIdx(key, isUapi);
        const mealName = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
        pushItem(legPrefix("Onward", resolveSegmentSector(flightSegs, segIdx, m)), "Meal", `${paxLabel(paxIdx)} \xB7 ${mealName}`, Number(m.Price || 0));
      });
      Object.entries(this.selectedReturnMealMap()).forEach(([key, m]) => {
        if (!m || String(m.Code || "").toUpperCase().includes("NOMEAL"))
          return;
        const isUapi = this.isReturnUapi();
        const paxIdx = resolveMealPaxIdx(key, isUapi);
        const segIdx = resolveMealSegIdx(key, isUapi);
        const mealName = m.AirlineDescription || m.DisplayText || m.ProviderDefinedType || m.Description || m.Code || "In-flight Meal";
        pushItem(legPrefix("Return", resolveSegmentSector(retSegs, segIdx, m, defaultReturnSector)), "Meal", `${paxLabel(paxIdx)} \xB7 ${mealName}`, Number(m.Price || 0));
      });
      this.selectedSpecialServices().forEach((srv) => {
        pushItem(resolveSector(srv), "Service", srv.Text || srv.Code || "Special Service", Number(srv.Price || 0));
      });
      return Array.from(segMap.values());
    },
    ...ngDevMode ? [{ debugName: "addonSegmentsList" }] : (
      /* istanbul ignore next */
      []
    )
  );
  grandTotal = computed(
    () => {
      const gross = this.baseFare() + this.taxes() + this.totalAddons();
      return Math.max(0, gross - this.couponDiscount());
    },
    ...ngDevMode ? [{ debugName: "grandTotal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "FL-101";
    this.flightId.set(id);
    this.formSub = merge(this.passengerForm.valueChanges, this.passengerForm.statusChanges, this.gstForm.valueChanges, this.gstForm.statusChanges).subscribe(() => {
      this.formValidityTick.update((v) => v + 1);
    });
    const qStep = this.route.snapshot.queryParamMap.get("step");
    const qTab = this.route.snapshot.queryParamMap.get("tab");
    if (history.state?.openAddons || qStep === "addons") {
      this.activeMainStep.set("addons");
      if (qTab && this.ADDON_TABS.includes(qTab)) {
        this.activeTab.set(qTab);
      } else {
        this.activeTab.set("rules");
      }
      this.visitedTabs.set({ baggage: true, meals: true, rules: true });
    }
    const qParams = this.route.snapshot.queryParamMap;
    const qKey = qParams.get("key");
    const qTraceId = qParams.get("traceId");
    const qIsLcc = qParams.get("isLCC");
    const qReturnKey = qParams.get("returnKey");
    const qReturnTraceId = qParams.get("returnTraceId");
    const qPassengerKey = qParams.get("passengerKey");
    const stateGeneratedKeys = history.state?.generatedKeys;
    const statePassengerDetails = history.state?.passengerDetails || stateGeneratedKeys?.passengerDetails;
    if (statePassengerDetails && statePassengerDetails.length > 0) {
      this.flightService.setPassengerDetails(statePassengerDetails);
    }
    let activePayload = history.state?.ssrPayload || null;
    if (!activePayload) {
      activePayload = this.flightService.getSsrPayload();
    }
    if (activePayload) {
      if (!activePayload.onwardKeys.key && qKey) {
        activePayload.onwardKeys.key = qKey;
      }
      if (!activePayload.onwardKeys.traceId && qTraceId) {
        activePayload.onwardKeys.traceId = qTraceId;
      }
      if (qIsLcc !== null && activePayload.onwardKeys) {
        activePayload.onwardKeys.isLCC = qIsLcc === "true";
      }
      if (qReturnKey && (!activePayload.returnKeys || !activePayload.returnKeys.key)) {
        const qRetSource = qParams.get("returnSource") || activePayload.onwardKeys.source_type || "Tbo";
        const qRetIsLcc = qParams.get("returnIsLCC");
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || activePayload.onwardKeys.traceId,
          source_type: qRetSource,
          origin: qParams.get("returnOrigin") || activePayload.onwardKeys.destination,
          destination: qParams.get("returnDest") || activePayload.onwardKeys.origin,
          isLCC: qRetIsLcc !== null ? qRetIsLcc === "true" : activePayload.onwardKeys.isLCC
        };
      }
      if (!activePayload.passengerDetails || activePayload.passengerDetails.length === 0) {
        activePayload.passengerDetails = statePassengerDetails || (qPassengerKey ? [{ Code: "ADT", Key: qPassengerKey }] : this.flightService.getPassengerDetails());
      }
      this.ssrPayload.set(activePayload);
      this.flightService.setSsrPayload(activePayload);
    } else if (qKey || qTraceId) {
      const pDetails = statePassengerDetails || (qPassengerKey ? [{ Code: "ADT", Key: qPassengerKey }] : this.flightService.getPassengerDetails());
      activePayload = {
        onwardKeys: {
          key: qKey || "",
          traceId: qTraceId || "",
          source_type: qParams.get("source") || "Tbo",
          origin: qParams.get("origin") || "DEL",
          destination: qParams.get("dest") || "BOM",
          isLCC: qIsLcc !== null ? qIsLcc === "true" : void 0
        },
        passengerDetails: pDetails
      };
      if (qReturnKey) {
        const qRetSource = qParams.get("returnSource") || qParams.get("source") || "Tbo";
        const qRetIsLcc = qParams.get("returnIsLCC");
        activePayload.returnKeys = {
          key: qReturnKey,
          traceId: qReturnTraceId || qTraceId || "",
          source_type: qRetSource,
          origin: qParams.get("returnOrigin") || qParams.get("dest") || "BOM",
          destination: qParams.get("returnDest") || qParams.get("origin") || "DEL",
          isLCC: qRetIsLcc !== null ? qRetIsLcc === "true" : qIsLcc !== null ? qIsLcc === "true" : void 0
        };
      }
      this.ssrPayload.set(activePayload);
      this.flightService.setSsrPayload(activePayload);
    }
    const carriedKeys = stateGeneratedKeys || {
      onwardKey: activePayload?.onwardKeys?.key || qKey || "",
      traceId: activePayload?.onwardKeys?.traceId || qTraceId || "",
      returnKey: activePayload?.returnKeys?.key || qReturnKey || "",
      returnTraceId: activePayload?.returnKeys?.traceId || qReturnTraceId || "",
      passengerDetails: activePayload?.passengerDetails || (qPassengerKey ? [{ Code: "ADT", Key: qPassengerKey }] : this.flightService.getPassengerDetails()),
      passengerKeys: activePayload?.passengerDetails?.map((p) => p.Key) || (qPassengerKey ? [qPassengerKey] : []),
      bookingKey: stateGeneratedKeys?.bookingKey || ""
    };
    this.generatedKeys.set(carriedKeys);
    this.populatePassengerFormFromKeys();
    if (history.state?.contactEmail) {
      this.passengerForm.patchValue({ contactEmail: history.state.contactEmail });
    }
    if (history.state?.contactPhone) {
      this.primaryContactPhone.set(history.state.contactPhone);
    }
    if (history.state?.contactCountryCode) {
      this.primaryCountryCode.set(history.state.contactCountryCode);
    }
    const carriedGst = history.state?.gstDetails || (history.state?.openAddons || qStep === "addons" ? this.flightService.getGstDetails() : null);
    if (carriedGst) {
      const gstNum = (carriedGst.contactNumber || "").trim();
      this.gstForm.patchValue({
        gstin: (carriedGst.gstin || "").toUpperCase(),
        companyName: carriedGst.companyName || "",
        companyAddress: carriedGst.companyAddress || "",
        contactNumber: gstNum
      });
      if (gstNum) {
        this.gstContactPhone.set(gstNum);
      }
      if (carriedGst.countryCode) {
        this.gstContactCountryCode.set(carriedGst.countryCode);
      }
    }
    this.formValidityTick.update((v) => v + 1);
    const returnId = this.route.snapshot.queryParamMap.get("returnFlightId");
    if (returnId) {
      const retCached = this.flightService.returnSearchResults().find((f) => f.id === returnId) || this.flightService.getSelectedReturnFlight();
      if (retCached) {
        this.returnFlight.set(retCached);
      }
    } else if (this.flightService.getSelectedReturnFlight()) {
      this.returnFlight.set(this.flightService.getSelectedReturnFlight());
    }
    this.loadDetails(id);
    const savedSelections = history.state?.selections || this.flightService.getSsrSelections();
    if (savedSelections) {
      if (savedSelections.baggages)
        this.selectedBaggageMap.set(savedSelections.baggages);
      if (savedSelections.returnBaggages)
        this.selectedReturnBaggageMap.set(savedSelections.returnBaggages);
      if (savedSelections.meals)
        this.selectedMealMap.set(savedSelections.meals);
      if (savedSelections.returnMeals)
        this.selectedReturnMealMap.set(savedSelections.returnMeals);
      if (savedSelections.specialServices)
        this.selectedSpecialServices.set(savedSelections.specialServices);
    }
    const payloadToRun = this.ssrPayload() || activePayload;
    if (payloadToRun) {
      this.executeMakePriceRequest(payloadToRun);
    }
  }
  executeMakePriceRequest(payload) {
    if (!payload?.onwardKeys) {
      return;
    }
    const cacheKey = this.getMakePriceCacheKey(payload);
    const cached = this.flightService.getValidMakePriceCache(cacheKey);
    if (cached) {
      this.applyMakePriceSuccessResponse(cached.response);
      this.startPriceLockTimer(cached.expiresAt);
      return;
    }
    const isReturningToStep = Boolean(history.state?.openAddons || history.state?.priceRequestResponse || this.route.snapshot.queryParamMap.get("step"));
    const existingResp = history.state?.priceRequestResponse || this.flightService.getMakePriceRequestResponse();
    if (isReturningToStep && existingResp && !existingResp.isFailed && existingResp.status !== false && (existingResp.onward || existingResp.data?.onward)) {
      this.flightService.makePriceRequestResponse.set(existingResp);
      this.applyMakePriceSuccessResponse(existingResp);
      const expiresAt = this.flightService.makePriceCacheExpiresAt() || Date.now() + 5 * 60 * 1e3;
      this.startPriceLockTimer(expiresAt);
      return;
    }
    const currentFlight = this.flight();
    const isUapi = this.isOnwardUapi();
    const hasTierFromSearchPrices = Boolean(this.selectedTier()?.key && this.selectedTier()?.key === payload.onwardKeys.key);
    const keyMatchesSearchResult = Boolean(currentFlight?.trace_option && payload.onwardKeys.key === currentFlight.trace_option);
    const needsFreshSearchPrices = !hasTierFromSearchPrices && (keyMatchesSearchResult || !payload.onwardKeys.key || isUapi);
    if (needsFreshSearchPrices && currentFlight) {
      this.flightService.fetchFlightPriceDetails(currentFlight).subscribe({
        next: (priceResp) => {
          if (priceResp && priceResp.status !== false && !priceResp.isSessionExpired) {
            const firstTier = priceResp.fareTiers?.[0];
            const freshKey = firstTier?.key || firstTier?.resultIndex || priceResp.key || priceResp.traceOption;
            const freshTraceId = firstTier?.traceId || firstTier?.trace_id || priceResp.traceId || priceResp.tracePrice;
            const tierSource = String(firstTier?.source || firstTier?.source_type || firstTier?._source || "").toUpperCase();
            const tierIsUapi = tierSource ? tierSource.includes("UAPI") : isUapi;
            const freshIsLCC = typeof firstTier?.isLCC === "boolean" ? firstTier.isLCC : typeof priceResp.isLCC === "boolean" ? priceResp.isLCC : tierIsUapi ? false : true;
            if (freshKey) {
              payload.onwardKeys.key = freshKey;
            }
            if (freshTraceId) {
              payload.onwardKeys.traceId = freshTraceId;
            }
            payload.onwardKeys.isLCC = freshIsLCC;
            payload.onwardKeys.source_type = tierIsUapi ? "Uapi" : "Tbo";
            if (firstTier) {
              this.selectedTier.set(firstTier);
              this.flightService.setSelectedFareTier(firstTier);
            }
            this.ssrPayload.set(__spreadValues({}, payload));
            this.flightService.setSsrPayload(payload);
            this.dispatchMakePriceRequestCall(payload);
          } else {
            const msg = priceResp?.message || "Session expired. Search again.";
            this.triggerFareFailedModal(msg);
          }
        },
        error: (err) => {
          console.warn("Error fetching price details from searchPrices:", err);
          this.triggerFareFailedModal("Session expired. Search again.");
        }
      });
      return;
    }
    this.dispatchMakePriceRequestCall(payload);
  }
  dispatchMakePriceRequestCall(payload) {
    if (!payload?.onwardKeys?.key) {
      return;
    }
    const cacheKey = this.getMakePriceCacheKey(payload);
    this.flightService.makePriceRequest(payload).subscribe({
      next: (response) => {
        const isFailed = !response || response.isFailed === true || response.status === false || response.data && "onward" in response.data && (response.data.onward === null || response.data.onward === void 0) || response && "onward" in response && (response.onward === null || response.onward === void 0 && !response.FareQuote_Response);
        if (isFailed) {
          this.flightService.clearMakePriceCache();
          this.stopPriceLockTimer();
          const rawMsg = response?.message;
          const msg = !rawMsg || rawMsg.toLowerCase().includes("data fetched") || rawMsg.toLowerCase().includes("success") ? "Session expired. Search again." : rawMsg;
          this.triggerFareFailedModal(msg);
          return;
        }
        const expiresAt = this.flightService.saveMakePriceCache(cacheKey, response);
        this.applyMakePriceSuccessResponse(response);
        this.startPriceLockTimer(expiresAt);
      },
      error: () => {
        this.flightService.clearMakePriceCache();
        this.stopPriceLockTimer();
        this.triggerFareFailedModal("Session expired. Search again.");
      }
    });
  }
  getMakePriceCacheKey(payload) {
    const qParams = this.route.snapshot.queryParamMap;
    return this.flightService.buildMakePriceCacheKey(payload, this.flightId(), qParams.get("returnFlightId") || void 0, qParams.get("fareClass") || void 0);
  }
  startPriceLockTimer(expiresAt) {
    this.stopPriceLockTimer();
    const updateRemaining = () => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1e3));
      this.priceLockRemainingSeconds.set(remaining);
      if (remaining <= 0) {
        this.flightService.clearMakePriceCache();
        this.stopPriceLockTimer();
      }
    };
    updateRemaining();
    this.priceTimerInterval = setInterval(updateRemaining, 1e3);
  }
  stopPriceLockTimer() {
    if (this.priceTimerInterval) {
      clearInterval(this.priceTimerInterval);
      this.priceTimerInterval = null;
    }
  }
  applyMakePriceSuccessResponse(response) {
    const officialKeys = this.flightService.extractMakePriceKeys(response);
    if (officialKeys?.traceId) {
      this.flightService.setMakePriceKeys(officialKeys);
      const currentGen = this.generatedKeys() || {};
      const uapiPaxKeys = officialKeys.passengerKeys || [];
      const updatedKeys = __spreadProps(__spreadValues({}, currentGen), {
        traceId: officialKeys.traceId,
        onwardKey: officialKeys.key !== void 0 ? officialKeys.key : currentGen.onwardKey,
        bookingKey: officialKeys.key || officialKeys.traceId || currentGen.bookingKey,
        isLCC: officialKeys.isLCC,
        passengerKeys: uapiPaxKeys.length > 0 ? uapiPaxKeys : currentGen.passengerKeys
      });
      this.generatedKeys.set(updatedKeys);
      if (uapiPaxKeys.length > 0) {
        this.passengersArray.controls.forEach((ctrl, idx) => {
          if (uapiPaxKeys[idx]) {
            ctrl.patchValue({ passengerKey: uapiPaxKeys[idx] });
          }
        });
        this.updateSsrPayloadWithCurrentPassengers();
      }
      const currentPayload = this.ssrPayload();
      if (currentPayload && currentPayload.onwardKeys) {
        const updatedPayload = __spreadProps(__spreadValues({}, currentPayload), {
          onwardKeys: __spreadProps(__spreadValues({}, currentPayload.onwardKeys), {
            traceId: officialKeys.traceId,
            key: officialKeys.key !== void 0 ? officialKeys.key : currentPayload.onwardKeys.key,
            isLCC: officialKeys.isLCC,
            source_type: this.isOnwardUapi() ? "Uapi" : "Tbo"
          })
        });
        this.ssrPayload.set(updatedPayload);
        this.flightService.setSsrPayload(updatedPayload);
      }
    }
    const onward = response?.onward || response?.data?.onward || response;
    const fq = onward?.FareQuote_Response || response?.FareQuote_Response;
    const segList = fq?.Results?.Segments?.[0];
    const firstSeg = Array.isArray(segList) ? segList[0] : null;
    const lastSeg = Array.isArray(segList) && segList.length > 0 ? segList[segList.length - 1] : firstSeg;
    const currentFlight = this.flight();
    if (currentFlight && firstSeg) {
      const responseOrigin = firstSeg?.Origin?.Airport?.AirportCode;
      const responseDest = lastSeg?.Destination?.Airport?.AirportCode;
      const currentOrigin = currentFlight?.segments[0]?.departureAirport?.code;
      const currentDest = currentFlight?.segments[currentFlight.segments.length - 1]?.arrivalAirport?.code;
      const isMatchingRoute = !responseOrigin || !currentOrigin || responseOrigin.toUpperCase() === currentOrigin.toUpperCase() && responseDest?.toUpperCase() === currentDest?.toUpperCase();
      if (isMatchingRoute) {
        if (firstSeg.Airline?.AirlineName)
          currentFlight.segments[0].airlineName = firstSeg.Airline.AirlineName;
        if (firstSeg.Airline?.FlightNumber) {
          const code = firstSeg.Airline.AirlineCode || "";
          currentFlight.segments[0].flightNumber = `${code} ${firstSeg.Airline.FlightNumber}`.trim();
        }
        if (firstSeg.Craft)
          currentFlight.segments[0].aircraft = `Airbus A${firstSeg.Craft}`;
        if (firstSeg.Baggage)
          currentFlight.baggageAllowance.checkIn = firstSeg.Baggage;
        if (firstSeg.CabinBaggage)
          currentFlight.baggageAllowance.cabin = firstSeg.CabinBaggage;
        this.flight.set(__spreadValues({}, currentFlight));
      }
    }
  }
  triggerFareFailedModal(message) {
    const fallbackMsg = "Session expired. Search again.";
    const finalMsg = message && !message.toLowerCase().includes("data fetched") && !message.toLowerCase().includes("success") ? message : fallbackMsg;
    this.fareFailedErrorMessage.set(finalMsg);
    this.showFareFailedModal.set(true);
    this.redirectCountdown.set(8);
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
    }
    this.redirectTimer = setInterval(() => {
      const remaining = this.redirectCountdown() - 1;
      if (remaining <= 0) {
        clearInterval(this.redirectTimer);
        this.redirectTimer = null;
        this.returnToSearch();
      } else {
        this.redirectCountdown.set(remaining);
      }
    }, 1e3);
  }
  returnToSearch() {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(["/flights/results"], {
      queryParams: this.getCurrentSearchQueryParams()
    });
  }
  goToNewSearch() {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    this.showFareFailedModal.set(false);
    this.router.navigate(["/flights/search"], {
      queryParams: this.getCurrentSearchQueryParams()
    });
  }
  getCurrentSearchQueryParams() {
    const qParams = this.route.snapshot.queryParamMap;
    const ssr = this.ssrPayload() || this.flightService.getSsrPayload();
    const fl = this.flight();
    const todayIso = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const origin = qParams.get("origin") || ssr?.onwardKeys?.origin || fl?.segments?.[0]?.departureAirport?.code || "DEL";
    const dest = qParams.get("dest") || ssr?.onwardKeys?.destination || fl?.segments?.[fl.segments.length - 1]?.arrivalAirport?.code || "BOM";
    const depDate = qParams.get("depDate") || fl?.segments?.[0]?.departureTime?.split("T")?.[0] || todayIso;
    const retDate = qParams.get("retDate") || this.returnFlight()?.segments?.[0]?.departureTime?.split("T")?.[0] || void 0;
    const trip = qParams.get("trip") || (retDate || this.returnFlight() ? "ROUND_TRIP" : "ONE_WAY");
    const paxList = this.passengersList();
    const adultsCount = qParams.get("adults") || (paxList.length > 0 ? paxList.filter((p) => p.type === "ADULT").length || 1 : 1);
    const childrenCount = qParams.get("children") || (paxList.filter((p) => p.type === "CHILD").length || void 0);
    const infantsCount = qParams.get("infants") || (paxList.filter((p) => p.type === "INFANT").length || void 0);
    return {
      origin,
      dest,
      depDate,
      retDate: trip === "ROUND_TRIP" && retDate ? retDate : void 0,
      trip,
      adults: adultsCount,
      children: childrenCount,
      infants: infantsCount,
      cabin: qParams.get("cabin") || "Economy",
      fare: (qParams.get("fare") || "regular").toLowerCase()
    };
  }
  ngOnDestroy() {
    this.stopPriceLockTimer();
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
    if (this.formSub) {
      this.formSub.unsubscribe();
    }
  }
  // Excess Baggage Handlers (Multi-passenger supported)
  setActiveBaggagePassenger(index) {
    if (index >= 0 && index < this.passengersList().length) {
      this.activeBaggagePassengerIndex.set(index);
    }
  }
  selectBaggageForPax(passengerIndex, baggage) {
    const current = this.selectedBaggageMap()[passengerIndex];
    const updated = __spreadValues({}, this.selectedBaggageMap());
    if (current?.Code === baggage.Code) {
      updated[passengerIndex] = null;
    } else {
      updated[passengerIndex] = baggage;
    }
    this.selectedBaggageMap.set(updated);
  }
  getBaggageForPax(passengerIndex) {
    return this.selectedBaggageMap()[passengerIndex] || null;
  }
  clearBaggageForPax(passengerIndex, event) {
    if (event)
      event.stopPropagation();
    const updated = __spreadValues({}, this.selectedBaggageMap());
    updated[passengerIndex] = null;
    this.selectedBaggageMap.set(updated);
  }
  applyBaggageToAllPassengers(baggage, event) {
    if (event)
      event.stopPropagation();
    const paxList = this.passengersList();
    const updated = {};
    paxList.forEach((p) => {
      updated[p.index] = baggage;
    });
    this.selectedBaggageMap.set(updated);
  }
  clearAllBaggage() {
    this.selectedBaggageMap.set({});
  }
  selectBaggage(baggage) {
    this.selectBaggageForPax(this.activeBaggagePassengerIndex(), baggage);
  }
  // TBO and UAPI Baggage Selection Handlers
  onTboBaggageChanged(event) {
    if (event?.allBaggage) {
      this.selectedBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }
  onUapiBaggageChanged(event) {
    if (event?.allBaggage) {
      this.selectedBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }
  onReturnTboBaggageChanged(event) {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }
  onReturnUapiBaggageChanged(event) {
    if (event?.allBaggage) {
      this.selectedReturnBaggageMap.set(event.allBaggage);
      this.persistSsrSelections();
    }
  }
  // TBO and UAPI Meal Selection Handlers
  onTboMealChanged(event) {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }
  onUapiMealChanged(event) {
    if (event?.allMeals) {
      this.selectedMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }
  onReturnTboMealChanged(event) {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }
  onReturnUapiMealChanged(event) {
    if (event?.allMeals) {
      this.selectedReturnMealMap.set(event.allMeals);
      this.persistSsrSelections();
    }
  }
  persistSsrSelections() {
    this.flightService.setSsrSelections({
      seat: null,
      baggage: this.selectedBaggage(),
      meal: this.selectedMeal(),
      baggages: this.selectedBaggageMap(),
      meals: this.selectedMealMap(),
      returnBaggages: this.selectedReturnBaggageMap(),
      returnMeals: this.selectedReturnMealMap(),
      specialServices: this.selectedSpecialServices()
    });
  }
  // Meal Selection Handlers (Integrated with reusable MealSelectionComponent)
  onMealSelectionChanged(event) {
    this.selectedMealMap.set(event.allMeals);
  }
  selectMeal(meal) {
    const current = this.selectedMealMap()[0];
    const updated = __spreadValues({}, this.selectedMealMap());
    if (current?.Code === meal.Code) {
      updated[0] = null;
    } else {
      updated[0] = meal;
    }
    this.selectedMealMap.set(updated);
  }
  // Special Service Handlers
  toggleSpecialService(service) {
    const current = this.selectedSpecialServices();
    const idx = current.findIndex((s) => s.Code === service.Code);
    if (idx >= 0) {
      this.selectedSpecialServices.set(current.filter((s) => s.Code !== service.Code));
    } else {
      this.selectedSpecialServices.set([...current, service]);
    }
  }
  isServiceSelected(code) {
    return this.selectedSpecialServices().some((s) => s.Code === code);
  }
  // Promo Code Handlers
  applyCoupon(codeToApply) {
    const code = (codeToApply || this.couponInput()).trim().toUpperCase();
    if (!code)
      return;
    if (code === "MMTFLY" || code === "FLIGHT400" || code === "MMTSBT") {
      this.appliedCoupon.set(code);
      this.couponDiscount.set(350);
      this.couponMessage.set(`Awesome! Promo code ${code} applied. You saved \u20B9350!`);
    } else {
      this.appliedCoupon.set(null);
      this.couponDiscount.set(0);
      this.couponMessage.set("Invalid promo code. Try MMTFLY for \u20B9350 off!");
    }
  }
  removeCoupon() {
    this.appliedCoupon.set(null);
    this.couponDiscount.set(0);
    this.couponMessage.set(null);
    this.couponInput.set("");
  }
  toggleTaxBreakup() {
    this.showTaxBreakup.update((v) => !v);
  }
  toggleSsrJson() {
    this.showSsrPayloadJson.update((v) => !v);
  }
  togglePriceResponseJson() {
    this.showPriceResponseJson.update((v) => !v);
  }
  validatePassengerAndGstForms() {
    const firstPaxCtrl = this.passengersArray.at(0);
    if (firstPaxCtrl) {
      if (!firstPaxCtrl.get("email")?.value && this.passengerForm.get("contactEmail")?.value) {
        firstPaxCtrl.patchValue({ email: this.passengerForm.get("contactEmail")?.value });
      }
      if (!firstPaxCtrl.get("contactNo")?.value && this.primaryContactPhone()) {
        firstPaxCtrl.patchValue({
          contactNo: this.primaryContactPhone(),
          countryCode: this.primaryCountryCode()
        });
      }
      if (!this.passengerForm.get("contactEmail")?.value && firstPaxCtrl.get("email")?.value) {
        this.passengerForm.patchValue({ contactEmail: firstPaxCtrl.get("email")?.value });
      }
      if (!this.primaryContactPhone() && firstPaxCtrl.get("contactNo")?.value) {
        this.primaryContactPhone.set(firstPaxCtrl.get("contactNo")?.value);
        this.primaryCountryCode.set(firstPaxCtrl.get("countryCode")?.value || "91");
      }
    }
    this.passengerFormSubmitted.set(true);
    this.isPrimaryPhoneTouched.set(true);
    this.passengerForm.markAllAsTouched();
    if (this.passengerForm.invalid || !this.primaryContactPhone()) {
      this.isTravellerInfoCollapsed.set(false);
      this.tabValidationMessage.set("Please enter all required passenger names and contact details in the Traveller Details section.");
      if (typeof document !== "undefined") {
        const el = document.getElementById("passenger-details-section");
        if (el)
          el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return false;
    }
    this.gstFormSubmitted.set(true);
    this.gstForm.markAllAsTouched();
    const contactVal = (this.gstContactPhone() || "").trim();
    const contactCtrl = this.gstForm.get("contactNumber");
    if (contactCtrl && contactCtrl.value !== contactVal) {
      contactCtrl.setValue(contactVal);
    }
    if (this.gstForm.invalid || !contactVal || !this.isPhoneValid(contactVal)) {
      this.isGstDetailsCollapsed.set(false);
      this.tabValidationMessage.set("Please enter all required GST details (GSTIN, Name, GST Address, and a valid 10-digit GST Contact) in the GST section.");
      if (typeof document !== "undefined") {
        const el = document.getElementById("gst-details-section");
        if (el)
          el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return false;
    }
    return true;
  }
  goToReviewStep() {
    this.activeMainStep.set("review");
    this.tabValidationMessage.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { step: "review" },
      queryParamsHandling: "merge",
      replaceUrl: false
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  goToAddonsStep() {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }
    if (!this.isReviewFormValid()) {
      this.validatePassengerAndGstForms();
      return;
    }
    this.tabValidationMessage.set(null);
    this.updateSsrPayloadWithCurrentPassengers();
    this.activeMainStep.set("addons");
    this.activeTab.set("baggage");
    this.visitedTabs.update((v) => __spreadProps(__spreadValues({}, v), { baggage: true }));
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { step: "addons", tab: "baggage" },
      queryParamsHandling: "merge",
      replaceUrl: false
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  proceedToPassengerDetails() {
    if (this.showFareFailedModal() || this.priceRequestResponse()?.isFailed) {
      this.returnToSearch();
      return;
    }
    if (!this.isReviewFormValid() || !this.validatePassengerAndGstForms()) {
      this.activeMainStep.set("review");
      return;
    }
    this.tabValidationMessage.set(null);
    this.updateSsrPayloadWithCurrentPassengers();
    const payload = this.ssrPayload() || this.flightService.getSsrPayload();
    const priceResp = this.priceRequestResponse() || this.flightService.getMakePriceRequestResponse();
    const onwardPrice = priceResp?.onward || priceResp?.data?.onward || priceResp?.data || priceResp;
    const isUapi = this.isOnwardUapi();
    const officialKeys = this.flightService.getMakePriceKeys() || this.flightService.extractMakePriceKeys(priceResp);
    const makePriceTraceId = officialKeys?.traceId || (isUapi ? "" : this.generatedKeys()?.traceId || payload?.onwardKeys?.traceId || "");
    const makePriceKey = officialKeys ? officialKeys.key : this.generatedKeys()?.onwardKey !== void 0 ? this.generatedKeys().onwardKey : payload?.onwardKeys?.key || "";
    const isLcc = officialKeys ? officialKeys.isLCC : this.generatedKeys()?.isLCC !== void 0 ? this.generatedKeys().isLCC : payload?.onwardKeys?.isLCC ?? true;
    let makePricePaxKeys = officialKeys?.passengerKeys || [];
    if (makePricePaxKeys.length === 0) {
      const optServices = onwardPrice?.priceRequestResponse?.AirPriceResult?.OptionalServices || onwardPrice?.AirPriceResult?.OptionalServices || priceResp?.AirPriceResult?.OptionalServices;
      if (Array.isArray(optServices) && optServices.length > 0) {
        makePricePaxKeys = optServices.map((p) => p?.Key || p?.BookingTravelerRef || p?.traveller?.[0]?.BookingTravelerRef).filter(Boolean);
      }
      if (makePricePaxKeys.length === 0) {
        const pricingInfo = onwardPrice?.priceRequestResponse?.AirPriceResult?.AirPricingInfo || onwardPrice?.AirPriceResult?.AirPricingInfo;
        const infoList = Array.isArray(pricingInfo) ? pricingInfo : pricingInfo ? [pricingInfo] : [];
        infoList.forEach((info) => {
          const pTypes = info?.["air:PassengerType"] || info?.PassengerType;
          const pList = Array.isArray(pTypes) ? pTypes : pTypes ? [pTypes] : [];
          pList.forEach((pt) => {
            const k = pt?.BookingTravelerRef || pt?.["$"]?.BookingTravelerRef || pt?.Key || pt?.["$"]?.Key;
            if (k && !makePricePaxKeys.includes(k))
              makePricePaxKeys.push(k);
          });
        });
      }
    }
    const officialReturn = this.flightService.getMakePriceReturnKeys();
    const effectivePayload = __spreadValues(__spreadProps(__spreadValues({}, payload || {
      onwardKeys: {
        key: makePriceKey,
        traceId: makePriceTraceId,
        source_type: isUapi ? "Uapi" : "Tbo",
        origin: this.flight()?.segments[0]?.departureAirport?.code || "DEL",
        destination: this.flight()?.segments[this.flight().segments.length - 1]?.arrivalAirport?.code || "BOM"
      },
      passengerDetails: []
    }), {
      onwardKeys: __spreadValues(__spreadProps(__spreadValues({}, payload?.onwardKeys || {
        key: makePriceKey,
        traceId: makePriceTraceId,
        source_type: isUapi ? "Uapi" : "Tbo",
        origin: this.flight()?.segments[0]?.departureAirport?.code || "DEL",
        destination: this.flight()?.segments[this.flight().segments.length - 1]?.arrivalAirport?.code || "BOM"
      }), {
        source_type: isUapi ? "Uapi" : "Tbo"
      }), makePriceTraceId ? { traceId: makePriceTraceId, key: makePriceKey, isLCC: isLcc } : {})
    }), payload?.returnKeys || officialReturn ? {
      returnKeys: __spreadValues(__spreadValues({}, payload?.returnKeys || {
        key: officialReturn?.key || "",
        traceId: officialReturn?.traceId || "",
        source_type: this.isReturnUapi() ? "Uapi" : "Tbo",
        origin: this.returnFlight()?.segments[0]?.departureAirport?.code || "BOM",
        destination: this.returnFlight()?.segments[this.returnFlight().segments.length - 1]?.arrivalAirport?.code || "DEL"
      }), officialReturn?.traceId ? {
        traceId: officialReturn.traceId,
        key: officialReturn.key,
        isLCC: officialReturn.isLCC
      } : {})
    } : {});
    this.ssrPayload.set(effectivePayload);
    this.flightService.setSsrPayload(effectivePayload);
    const effectiveGeneratedKeys = __spreadProps(__spreadValues({}, this.generatedKeys() || {}), {
      onwardKey: makePriceKey,
      traceId: makePriceTraceId,
      returnKey: officialReturn?.key || effectivePayload.returnKeys?.key || this.generatedKeys()?.returnKey || "",
      returnTraceId: officialReturn?.traceId || effectivePayload.returnKeys?.traceId || this.generatedKeys()?.returnTraceId || "",
      bookingKey: makePriceKey || makePriceTraceId || "",
      isLCC: isLcc,
      passengerKeys: makePricePaxKeys.length > 0 ? makePricePaxKeys : this.generatedKeys()?.passengerKeys || payload?.passengerDetails?.map((p) => p.Key)
    });
    this.generatedKeys.set(effectiveGeneratedKeys);
    const selections = {
      seat: null,
      baggage: this.selectedBaggage(),
      meal: this.selectedMeal(),
      baggages: this.selectedBaggageMap(),
      meals: this.selectedMealMap(),
      returnBaggages: this.selectedReturnBaggageMap(),
      returnMeals: this.selectedReturnMealMap(),
      specialServices: this.selectedSpecialServices()
    };
    this.flightService.setSsrSelections(selections);
    const gstData = {
      useGst: true,
      gstin: (this.gstForm.get("gstin")?.value || "").trim().toUpperCase(),
      companyName: (this.gstForm.get("companyName")?.value || "").trim(),
      companyAddress: (this.gstForm.get("companyAddress")?.value || "").trim(),
      contactNumber: (this.gstContactPhone() || "").trim(),
      countryCode: this.gstContactCountryCode() || "91"
    };
    this.flightService.setGstDetails(gstData);
    const ssrData = this.flightSsr();
    this.router.navigate(["/flights/passenger-details", this.flightId()], {
      state: {
        ssrPayload: effectivePayload,
        selectedTier: this.selectedTier() || this.flightService.getSelectedFareTier(),
        seatMapData: ssrData?.SeatDynamic ? ssrData : this.flightService.seatMapResponse() || null,
        flight: this.flight(),
        returnFlight: this.returnFlight(),
        selections,
        passengers: this.passengersArray.value,
        contactEmail: this.passengerForm.get("contactEmail")?.value,
        contactPhone: this.primaryContactPhone(),
        contactCountryCode: this.primaryCountryCode(),
        gstDetails: gstData,
        priceRequestResponse: priceResp,
        generatedKeys: effectiveGeneratedKeys,
        passengerDetails: effectivePayload.passengerDetails,
        pricing: {
          baseFare: this.baseFare(),
          taxes: this.taxes(),
          addonsTotal: this.totalAddons(),
          discount: this.couponDiscount(),
          grandTotal: this.grandTotal()
        }
      }
    });
  }
  backToResults() {
    this.returnToSearch();
  }
  onPrevStep() {
    if (this.activeMainStep() === "review") {
      this.backToResults();
      return;
    }
    switch (this.activeTab()) {
      case "baggage":
        this.goToReviewStep();
        break;
      case "meals":
        this.goToNextAddonTab("baggage");
        break;
      case "rules":
      default:
        this.goToNextAddonTab("meals");
        break;
    }
  }
  onNextStep() {
    if (this.activeMainStep() === "review") {
      if (!this.isReviewFormValid()) {
        this.validatePassengerAndGstForms();
        return;
      }
      this.goToAddonsStep();
      return;
    }
    switch (this.activeTab()) {
      case "baggage":
        this.goToNextAddonTab("meals");
        break;
      case "meals":
        this.goToNextAddonTab("rules");
        break;
      case "rules":
      default:
        this.proceedToPassengerDetails();
        break;
    }
  }
  getNextStepLabel() {
    if (this.activeMainStep() === "review") {
      return "Continue to Add-on Services";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "Continue to Meals";
      case "meals":
        return "Continue to Fare Rules";
      case "rules":
      default:
        return "Proceed to Seat Selection";
    }
  }
  getSidebarNextLabel() {
    if (this.activeMainStep() === "review") {
      return "CONTINUE TO ADD-ONS";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "NEXT: MEALS";
      case "meals":
        return "NEXT: FARE RULES";
      case "rules":
      default:
        return "SEAT SELECTION";
    }
  }
  getNextStepTitle() {
    if (this.activeMainStep() === "review") {
      return !this.isReviewFormValid() ? "Please fill all required traveller and GST details to proceed" : "Continue to Add-on Services";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "Proceed to In-flight Dining (Meals)";
      case "meals":
        return "Proceed to Airline Fare Rules";
      case "rules":
      default:
        return "Proceed to Seat Selection";
    }
  }
  getPrevStepLabel() {
    if (this.activeMainStep() === "review") {
      return "Back to Flight Selection";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "Back to Review Itinerary";
      case "meals":
        return "Back to Excess Baggage";
      case "rules":
      default:
        return "Back to In-flight Meals";
    }
  }
  getPrevStepShortLabel() {
    if (this.activeMainStep() === "review") {
      return "Results";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "Itinerary";
      case "meals":
        return "Baggage";
      case "rules":
      default:
        return "Meals";
    }
  }
  getPrevStepTitle() {
    if (this.activeMainStep() === "review") {
      return "Back to Flight Selection (Results)";
    }
    switch (this.activeTab()) {
      case "baggage":
        return "Back to Review Itinerary & Travellers";
      case "meals":
        return "Back to Excess Baggage";
      case "rules":
      default:
        return "Back to In-flight Meals";
    }
  }
  getAddonStepPillText() {
    switch (this.activeTab()) {
      case "baggage":
        return "Step 3 of 5 \u2022 Add-ons (Baggage)";
      case "meals":
        return "Step 3 of 5 \u2022 Add-ons (Meals)";
      case "rules":
      default:
        return "Step 3 of 5 \u2022 Add-ons (Fare Rules)";
    }
  }
  loadDetails(id) {
    const qParams = this.route.snapshot.queryParamMap;
    const qKey = qParams.get("key");
    const qFareClass = qParams.get("fareClass");
    const qPrice = Number(qParams.get("price"));
    const qSource = qParams.get("source");
    const qTraceId = qParams.get("traceId");
    const qOrigin = qParams.get("origin") || "DEL";
    const qDest = qParams.get("dest") || "BOM";
    const qFlightNo = qParams.get("flightNumber");
    const qAirlineCode = qParams.get("airlineCode");
    const qAirlineName = qParams.get("airlineName");
    const qDepTime = qParams.get("depTime");
    const qArrTime = qParams.get("arrTime");
    const qDuration = Number(qParams.get("duration"));
    const stateTier = history.state?.selectedTier || this.flightService.getSelectedFareTier();
    if (stateTier) {
      this.selectedTier.set(stateTier);
    }
    let flightToLoad = history.state?.flight || null;
    if (!flightToLoad) {
      flightToLoad = this.flightService.selectedFlight();
    }
    if (!flightToLoad) {
      flightToLoad = this.flightService.getSelectedFlight();
    }
    if (!flightToLoad) {
      const cleanId = id.replace(/^(ON|RET)-/, "");
      flightToLoad = this.flightService.searchResults().find((f) => f.id === id || f.unique_id === id || f.unique_id === cleanId || f.id.replace(/^(ON|RET)-/, "") === cleanId) || null;
    }
    if (!flightToLoad) {
      flightToLoad = this.flightService.findFlightInSearchCache(id);
    }
    if (flightToLoad) {
      const cloned = JSON.parse(JSON.stringify(flightToLoad));
      if (qFareClass)
        cloned.fareClass = qFareClass;
      if (qPrice && qPrice > 0) {
        cloned.price.total = qPrice;
        cloned.price.basePrice = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(qPrice * 0.8);
        cloned.price.taxes = stateTier?.taxes ? Number(stateTier.taxes) : qPrice - cloned.price.basePrice;
      }
      if (qSource)
        cloned.source_type = qSource;
      if (qKey) {
        cloned.trace_option = qKey;
        cloned.traceOption = qKey;
      }
      if (qTraceId) {
        cloned.tracePrice = qTraceId;
        cloned.traceSearch = qTraceId;
      }
      const qIsLcc = qParams.get("isLCC");
      if (qIsLcc !== null) {
        cloned.isLCC = qIsLcc === "true";
      }
      this.flight.set(cloned);
      this.flightService.setSelectedFlight(cloned);
      this.isLoading.set(false);
      if (!this.ssrPayload()) {
        const payload = this.flightService.createSsrPayload(cloned, stateTier || void 0, this.generatedKeys()?.passengerDetails || void 0, this.returnFlight() || void 0);
        this.ssrPayload.set(payload);
        this.flightService.setSsrPayload(payload);
      }
      return;
    }
    const originAirport = POPULAR_AIRPORTS_FALLBACK.find((a) => a.code === qOrigin) || { code: qOrigin, city: qOrigin === "DEL" ? "Delhi" : qOrigin, airport: `${qOrigin} Airport`, country: "India" };
    const destAirport = POPULAR_AIRPORTS_FALLBACK.find((a) => a.code === qDest) || { code: qDest, city: qDest === "BOM" ? "Mumbai" : qDest, airport: `${qDest} Airport`, country: "India" };
    const total = qPrice || 5239;
    const base = stateTier?.baseFare ? Number(stateTier.baseFare) : Math.round(total * 0.8);
    const taxes = stateTier?.taxes ? Number(stateTier.taxes) : total - base;
    const fallbackFlight = {
      id,
      unique_id: id.replace(/^(ON|RET)-/, ""),
      segments: [{
        flightNumber: qFlightNo || "6E 204",
        airlineCode: qAirlineCode || "6E",
        airlineName: qAirlineName || "IndiGo",
        departureAirport: {
          code: originAirport.code,
          name: originAirport.airport,
          city: originAirport.city,
          country: originAirport.country,
          terminal: "1D"
        },
        arrivalAirport: {
          code: destAirport.code,
          name: destAirport.airport,
          city: destAirport.city,
          country: destAirport.country,
          terminal: "2"
        },
        departureTime: qDepTime || "07:15",
        arrivalTime: qArrTime || "09:30",
        durationMinutes: qDuration || 135,
        aircraft: "Airbus A320"
      }],
      totalDurationMinutes: qDuration || 135,
      stops: 0,
      cabinClass: qParams.get("cabin") || "ECONOMY",
      fareClass: qFareClass || "Corporate Value",
      price: { basePrice: base, taxes, total, currency: "INR" },
      availableSeats: 9,
      refundable: true,
      baggageAllowance: { cabin: "", checkIn: "" },
      source_type: qSource || "TBO",
      tracePrice: qTraceId || "",
      traceSearch: qTraceId || "",
      trace_option: qKey || "",
      traceOption: qKey || ""
    };
    this.flight.set(fallbackFlight);
    this.flightService.setSelectedFlight(fallbackFlight);
    if (!this.ssrPayload()) {
      const payload = this.flightService.createSsrPayload(fallbackFlight, stateTier || void 0, this.generatedKeys()?.passengerDetails || void 0);
      this.ssrPayload.set(payload);
      this.flightService.setSsrPayload(payload);
    }
    this.isLoading.set(false);
  }
  formatRuleTimeframe(rule) {
    const unit = (rule.Unit || "HOURS").toLowerCase();
    if (rule.From && rule.To) {
      return `${rule.From} to ${rule.To} ${unit} before departure`;
    }
    if (rule.From && !rule.To) {
      return `More than ${rule.From} ${unit} before departure`;
    }
    return "Before departure";
  }
  formatTerminal(terminal) {
    if (!terminal || !terminal.trim())
      return "";
    const t = terminal.trim();
    if (t.toLowerCase().startsWith("terminal")) {
      return t;
    }
    if (t.toLowerCase().startsWith("t-") || t.toLowerCase().startsWith("t ")) {
      return `Terminal ${t.substring(2).trim()}`;
    }
    return `Terminal ${t}`;
  }
  onImageError(event) {
    const target = event.target;
    if (target) {
      target.style.display = "none";
      const fallback = target.nextElementSibling;
      if (fallback) {
        fallback.style.display = "flex";
      }
    }
  }
  static \u0275fac = function RoundTripDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoundTripDetailsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoundTripDetailsComponent, selectors: [["app-round-trip-details"]], decls: 4, vars: 2, consts: [[1, "flight-details-container"], ["message", "Loading flight itinerary & add-on services..."], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "fare-modal-title", 1, "fare-failed-modal-backdrop"], ["type", "button", "aria-label", "Auto-fill test user and GST details", 1, "floating-test-fill-btn", 3, "title"], [1, "mmt-stepper-wrapper"], ["type", "button", "title", "Back to Flight Selection (Results)", 1, "btn-stepper-nav", "prev"], [1, "mmt-stepper-bar"], ["title", "Step 1: Flight Selection", 1, "step", "completed", 2, "cursor", "pointer", 3, "click"], [1, "step-num"], [1, "step-label"], [1, "step-divider", "active"], ["title", "Step 2: Review Itinerary & Travellers", 1, "step", 2, "cursor", "pointer", 3, "click"], [1, "step-divider"], ["title", "Step 3: Add-on Services (Baggage & Meals)", 1, "step", 3, "click"], ["title", "Step 4: Seat Selection", 1, "step", "pending", 3, "click"], ["title", "Step 5: Payment", 1, "step", "pending"], ["type", "button", 1, "btn-stepper-nav", "next", 3, "click", "title"], [1, "nav-text"], [1, "nav-arrow"], [1, "details-layout"], [1, "main-column"], ["id", "addons-container-card", 1, "card", "addons-container-card"], [1, "sidebar-column"], ["title", "Fare Summary", "badgeText", "1 Adult", "baseFareLabel", "Base Fare (1 Adult)", 3, "applyCouponRequest", "removeCouponRequest", "baseFare", "taxes", "taxBreakup", "baggagePrice", "selectedBaggageCount", "mealPrice", "selectedMealCount", "specialServices", "addonSegments", "showCoupon", "appliedCoupon", "couponDiscount", "couponMessage", "grandTotal"], ["fare-actions", "", 1, "proceed-box"], [1, "sidebar-warning-note"], [1, "sidebar-main-action"], [1, "sidebar-stepper-controls"], [1, "reassurance-tag", "warning-text"], [1, "reassurance-tag"], ["type", "button", "aria-label", "Auto-fill test user and GST details", 1, "floating-test-fill-btn", 3, "click", "title"], [1, "test-bolt"], [1, "test-text"], [1, "test-env-chip"], ["type", "button", "title", "Back to Flight Selection (Results)", 1, "btn-stepper-nav", "prev", 3, "click"], [1, "card", "itinerary-card", "round-trip-itinerary-card"], [1, "rt-summary-banner"], [1, "rt-banner-left"], [1, "rt-mode-pill"], [1, "rt-legs-count"], ["role", "tablist", "aria-label", "View itinerary leg", 1, "sector-tabs-bar", "rt-itinerary-tabs"], [1, "rt-leg-section"], [1, "itinerary-header", "rt-leg-header"], [1, "route-info"], [1, "rt-leg-title-row"], [1, "rt-leg-badge"], [1, "trip-type-tag"], [1, "badge-group"], [1, "fare-type-badge"], [1, "refundable-badge"], [1, "flight-meta-strip"], [1, "airline-brand"], [1, "airline-logo-box"], ["loading", "lazy", 1, "airline-logo-img", 3, "error", "src", "alt"], [1, "airline-code-fallback", 2, "display", "none"], [1, "airline-names"], [1, "flight-no"], [1, "craft-tag"], [1, "flight-timing-row"], [1, "timing-block", "origin"], [1, "time-row"], [1, "time"], [1, "city-code-row"], [1, "city-name"], [1, "airport-code-pill"], [1, "airport-name", 3, "title"], [1, "terminal-tag"], [1, "timing-duration"], [1, "duration-badge"], ["width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "clock-icon"], ["cx", "12", "cy", "12", "r", "10"], ["points", "12 6 12 12 16 14"], [1, "flight-track-line"], ["title", "Departure", 1, "track-dot", "start"], [1, "track-bar"], ["title", "In flight", 1, "track-plane-icon"], ["viewBox", "0 0 24 24", "fill", "currentColor"], ["d", "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"], ["title", "Arrival", 1, "track-dot", "end"], [1, "stop-badge"], [1, "stop-indicator-dot"], [1, "timing-block", "destination"], [1, "multi-segment-details"], ["id", "passenger-details-section", 1, "card", "passenger-form-card"], ["role", "button", "tabindex", "0", 1, "passenger-card-header", 3, "click", "keydown.enter", "keydown.space"], [1, "title-wrap"], [1, "header-icon-box"], ["width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"], ["cx", "9", "cy", "7", "r", "4"], ["d", "M23 21v-2a4 4 0 0 0-3-3.87"], ["d", "M16 3.13a4 4 0 0 1 0 7.75"], [1, "header-text"], ["aria-label", "Toggle Traveller Information", 1, "header-collapse-trigger"], [1, "collapse-chevron"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "6 9 12 15 18 9"], [1, "collapsible-card-body", 3, "hidden"], [1, "passenger-reactive-form", 3, "formGroup"], [1, "contact-info-section"], [1, "contact-section-top"], [1, "section-subhead"], [1, "subhead-icon-box"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"], ["points", "22,6 12,13 2,6"], [1, "subhead-text"], [1, "subhead-hint"], [1, "primary-contact-pill"], [1, "contact-inputs-grid"], [1, "input-field"], ["for", "detailsContactEmail"], [1, "req"], [1, "input-icon-wrap"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "field-icon"], ["id", "detailsContactEmail", "type", "email", "formControlName", "contactEmail", "placeholder", "e.g. traveller@example.com"], [1, "field-error"], ["placeholder", "10-digit mobile number", 3, "countryCodeChange", "phoneNumberChange", "blurred", "countryCode", "phoneNumber", "hasError"], ["formArrayName", "passengers", 1, "passengers-list-wrapper"], [1, "section-subhead", "pax-subhead"], [1, "subhead-left"], [1, "subhead-icon-box", "id-box"], ["x", "3", "y", "4", "width", "18", "height", "16", "rx", "3"], ["cx", "9", "cy", "10", "r", "2"], ["x1", "15", "y1", "8", "x2", "17", "y2", "8"], ["x1", "15", "y1", "12", "x2", "17", "y2", "12"], ["x1", "7", "y1", "16", "x2", "17", "y2", "16"], [1, "strict-pax-badge"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], [1, "passenger-item-card", 3, "formGroupName"], ["id", "gst-details-section", 1, "card", "gst-form-card", "compact-gst"], [1, "gst-reactive-form", 3, "formGroup"], ["role", "button", "tabindex", "0", 1, "gst-card-header", 3, "click", "keydown.enter", "keydown.space"], [1, "header-left"], [1, "header-icon-box", "gst-icon"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x", "2", "y", "7", "width", "20", "height", "14", "rx", "2"], ["d", "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"], [1, "title-row"], [1, "business-pill"], [1, "header-sub"], ["aria-label", "Toggle GST Details", 1, "header-collapse-trigger"], [1, "gst-inputs-container"], [1, "gst-fields-grid"], [1, "input-field", "col-gstin"], ["for", "gstinInput", 1, "label-with-info"], [1, "label-text"], ["tabindex", "0", "title", "15-digit alphanumeric GST registration number", "aria-label", "15-digit alphanumeric GST registration number", 1, "info-circle-btn"], ["width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x1", "12", "y1", "16", "x2", "12", "y2", "12"], ["x1", "12", "y1", "8", "x2", "12.01", "y2", "8"], [1, "tooltip-bubble"], ["x1", "7", "y1", "8", "x2", "17", "y2", "8"], ["x1", "7", "y1", "12", "x2", "12", "y2", "12"], ["id", "gstinInput", "type", "text", "formControlName", "gstin", "placeholder", "e.g. 07AAAAA0000A1Z5", "maxlength", "15", 3, "input"], [1, "input-field", "col-company-name"], ["for", "gstCompanyName"], ["d", "M3 21h18"], ["d", "M5 21V7l8-4v18"], ["d", "M19 21V11l-6-4"], ["d", "M9 9v.01"], ["d", "M9 12v.01"], ["d", "M9 15v.01"], ["d", "M9 18v.01"], ["id", "gstCompanyName", "type", "text", "formControlName", "companyName", "placeholder", "e.g. Acme Technologies Private Limited"], [1, "input-field", "col-address"], ["for", "gstAddress"], ["d", "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"], ["cx", "12", "cy", "10", "r", "3"], ["id", "gstAddress", "type", "text", "formControlName", "companyAddress", "placeholder", "e.g. Plot 42, Cyber City, Sector 29, Gurugram, Haryana - 122002"], [1, "input-field", "col-contact"], ["placeholder", "10-digit registered contact", 3, "countryCodeChange", "phoneNumberChange", "blurred", "countryCode", "phoneNumber", "hasError"], ["type", "button", "role", "tab", 1, "btn-sector-tab", 3, "click"], [1, "sector-badge"], [1, "terminal-dot"], [1, "segment-leg-row"], [1, "leg-carrier"], [1, "leg-craft"], [1, "leg-route"], [1, "arrow"], [1, "leg-duration"], [1, "layover-banner"], [1, "pax-item-topbar"], [1, "pax-identity"], [1, "pax-avatar-badge"], [1, "pax-identity-text"], [1, "pax-index-title"], [1, "pax-type-badge"], [1, "pax-id-notice"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "pax-fields-layout"], [1, "pax-fields-row", "name-row"], [1, "input-field", "col-title"], ["appClickOutside", "", 1, "custom-select-container", 3, "clickOutside"], ["type", "button", "aria-haspopup", "listbox", 1, "custom-select-trigger", 3, "click"], [1, "selected-val"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "chevron-svg"], [1, "custom-select-menu"], [1, "input-field", "col-fname"], ["type", "text", "formControlName", "firstName", "placeholder", "e.g. Rahul"], [1, "input-field", "col-lname"], ["type", "text", "formControlName", "lastName", "placeholder", "e.g. Sharma"], [1, "pax-fields-row", "demo-row"], [1, "input-field", "col-gender"], [1, "input-field", "col-dob"], ["appClickOutside", "", 1, "custom-dob-container", 3, "clickOutside"], ["tabindex", "0", "role", "button", "aria-label", "Select Date of Birth", 1, "custom-dob-trigger", 3, "click"], [1, "cal-icon-wrapper"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "cal-icon"], ["x", "3", "y", "4", "width", "18", "height", "18", "rx", "2", "ry", "2"], ["x1", "16", "y1", "2", "x2", "16", "y2", "6"], ["x1", "8", "y1", "2", "x2", "8", "y2", "6"], ["x1", "3", "y1", "10", "x2", "21", "y2", "10"], [1, "dob-value-wrap"], [1, "dob-display-text"], [1, "dob-age-pill"], [1, "trigger-actions"], ["type", "button", "title", "Clear date", 1, "btn-clear-dob"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "dob-chevron"], [1, "dob-calendar-dropdown"], [1, "custom-select-menu", 3, "click"], [1, "custom-select-option", 3, "selected"], [1, "custom-select-option", 3, "click"], ["width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "3", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "check-svg"], ["points", "20 6 9 17 4 12"], ["type", "button", "title", "Clear date", 1, "btn-clear-dob", 3, "click"], [1, "dob-calendar-dropdown", 3, "click"], [1, "dob-footer"], [1, "dob-footer-info"], [1, "dob-footer-selected"], [1, "dob-footer-hint"], [1, "dob-footer-actions"], ["type", "button", 1, "btn-dob-clear"], ["type", "button", 1, "btn-dob-apply", 3, "click"], [1, "dob-header"], ["type", "button", "title", "Previous Month", 1, "dob-nav-btn", 3, "click"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "15 18 9 12 15 6"], [1, "dob-view-switchers"], ["type", "button", "title", "Select month", 1, "dob-pill-btn", 3, "click"], ["width", "10", "height", "10", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["type", "button", "title", "Select year", 1, "dob-pill-btn", 3, "click"], [1, "dob-pill-age"], ["type", "button", "title", "Next Month", 1, "dob-nav-btn", 3, "click", "disabled"], ["points", "9 18 15 12 9 6"], [1, "dob-decades-strip"], ["type", "button", 1, "decade-chip", 3, "active", "title"], [1, "dob-weekdays"], [1, "dob-weekday", 3, "weekend"], [1, "dob-days-grid"], ["type", "button", 1, "decade-chip", 3, "click", "title"], [1, "dec-txt"], [1, "dec-age"], [1, "dob-weekday"], [1, "dob-day-cell", "empty"], ["type", "button", 1, "dob-day-cell", 3, "selected", "today", "disabled"], ["type", "button", 1, "dob-day-cell", 3, "click", "disabled"], [1, "dob-mode-header"], ["type", "button", 1, "btn-mode-back", 3, "click"], [1, "mode-title"], [1, "dob-months-grid"], ["type", "button", 1, "month-cell-btn", 3, "active"], ["type", "button", 1, "month-cell-btn", 3, "click"], [1, "dob-years-scroll"], [1, "dob-years-grid"], ["type", "button", 1, "year-cell-btn", 3, "active", "title"], ["type", "button", 1, "year-cell-btn", 3, "click", "title"], [1, "y-num"], [1, "y-age"], [1, "dob-footer-age"], [1, "view-age"], ["type", "button", 1, "btn-dob-clear", 3, "click"], [1, "addons-nav-header"], [1, "addons-nav-title", "addons-title-row"], ["tabindex", "0", "aria-label", "Pre-book baggage, meals and check fare rules before proceeding to Seat Selection", 1, "addons-info-trigger"], [1, "info-icon-circle"], [1, "addons-info-tooltip"], [1, "tab-validation-banner"], [1, "mmt-tab-nav"], ["type", "button", 1, "tab-btn", 3, "click"], [1, "tab-icon"], [1, "tab-text"], [1, "tab-title"], [1, "tab-subtext"], [1, "tab-content", "baggage-tab-content"], [1, "tab-content", "meals-tab-content"], [1, "tab-content", "rules-tab-content"], [1, "banner-icon"], [1, "banner-text"], [1, "sector-tabs-bar"], [1, "tab-bottom-nav"], [1, "tab-progress-hint"], [1, "hint-dot"], [1, "tab-nav-actions"], ["type", "button", 1, "btn-tab-nav", "next", 3, "click"], ["type", "button", 1, "btn-sector-tab", 3, "click"], [3, "optionalServices", "passengers", "includedBaggageFallback", "assignedBaggage", "isLoading", "flightMeta"], [3, "baggageData", "passengers", "includedBaggage", "assignedBaggage", "isLoading", "flightMeta"], [3, "assignedBaggageChange", "baggageSelectionChanged", "optionalServices", "passengers", "includedBaggageFallback", "assignedBaggage", "isLoading", "flightMeta"], [3, "assignedBaggageChange", "baggageSelectionChanged", "baggageData", "passengers", "includedBaggage", "assignedBaggage", "isLoading", "flightMeta"], ["type", "button", 1, "btn-tab-nav", "prev", 3, "click"], [3, "optionalServices", "passengers", "assignedMeals", "isLoading", "flightMeta"], [3, "mealsData", "passengers", "assignedMeals", "isLoading", "flightMeta"], [3, "assignedMealsChange", "mealSelectionChanged", "optionalServices", "passengers", "assignedMeals", "isLoading", "flightMeta"], [3, "assignedMealsChange", "mealSelectionChanged", "mealsData", "passengers", "assignedMeals", "isLoading", "flightMeta"], [1, "tab-banner"], [1, "rules-table-container"], [1, "rules-card"], [1, "rule-title"], [1, "policy-table"], [1, "rules-card", 2, "margin-top", "1.5rem"], [1, "rules-card", "detailed-terms-card", 2, "margin-top", "1.5rem"], ["type", "button", 1, "btn-tab-nav", "proceed", 3, "click", "disabled", "title"], [1, "fee-text"], [1, "status-pill", "partial"], ["colspan", "3", 1, "text-muted"], [1, "detailed-fare-html", 3, "innerHTML"], ["type", "button", 1, "btn-proceed-main", 3, "click", "title"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "btn-arrow"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], ["points", "12 5 19 12 12 19"], ["type", "button", 1, "btn-sidebar-prev", 3, "title"], ["type", "button", 1, "btn-sidebar-next", 3, "click", "disabled", "title"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.4", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "btn-arrow"], ["type", "button", 1, "btn-sidebar-prev", 3, "click", "title"], ["x1", "19", "y1", "12", "x2", "5", "y2", "12"], ["points", "12 19 5 12 12 5"], [1, "fare-failed-modal-card"], ["type", "button", "aria-label", "Close and return to search", 1, "modal-close-btn", 3, "click"], [1, "modal-top-accent"], [1, "modal-icon-wrapper"], [1, "alert-icon"], [1, "modal-body"], ["id", "fare-modal-title", 1, "modal-title"], [1, "modal-desc"], [1, "modal-session-box"], [1, "session-status-badge"], [1, "dot-expired"], [1, "session-status-sub"], [1, "modal-countdown-strip"], [1, "timer-icon"], [1, "modal-actions"], ["type", "button", 1, "btn-modal-primary", 3, "click"], [1, "btn-icon"], ["type", "button", 1, "btn-modal-secondary", 3, "click"]], template: function RoundTripDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, RoundTripDetailsComponent_Conditional_1_Template, 1, 0, "app-loading-spinner", 1)(2, RoundTripDetailsComponent_Conditional_2_Template, 50, 42);
      \u0275\u0275conditionalCreate(3, RoundTripDetailsComponent_Conditional_3_Template, 35, 1, "div", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 1 : (tmp_0_0 = ctx.flight()) ? 2 : -1, tmp_0_0);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.showFareFailedModal() ? 3 : -1);
    }
  }, dependencies: [
    CommonModule,
    ReactiveFormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    MaxLengthValidator,
    FormGroupDirective,
    FormControlName,
    FormGroupName,
    FormArrayName,
    FormsModule,
    LoadingSpinnerComponent,
    PhoneInputComponent,
    FareSummarySidebarComponent,
    ClickOutsideDirective,
    TboBaggageSelectionComponent,
    UapiBaggageSelectionComponent,
    TboMealSelectionComponent,
    UapiMealSelectionComponent,
    UpperCasePipe,
    CurrencyFormatPipe,
    DurationPipe
  ], styles: ['\n.flight-details-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n  color: #1e293b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 56px;\n  z-index: 500;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 0.65rem 1rem;\n  margin-left: -1rem;\n  margin-right: -1rem;\n  margin-top: -0.65rem;\n  margin-bottom: 1.25rem;\n  background: var(--%NS%bg-main, #f2f5f8);\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.06);\n  transition: box-shadow 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.prev[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.next[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: 1px solid var(--%NS%color-primary-dark);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.next[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%primary-gradient);\n  box-shadow: var(--%NS%shadow-hover);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]:disabled, \n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav.btn-disabled[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  cursor: pointer;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%]   .nav-arrow[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  line-height: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-bottom: 0;\n}\n@media (max-width: 820px) {\n  .flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%] {\n    order: -1;\n    width: 100%;\n    overflow-x: auto;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-wrapper[_ngcontent-%COMP%]   .btn-stepper-nav[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.85rem 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  background: #f1f5f9;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #0f172a;\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.disabled[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: not-allowed !important;\n  pointer-events: auto !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.disabled[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step.disabled[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  background: #e2e8f0 !important;\n  color: #94a3b8 !important;\n  border-color: #cbd5e1 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step-divider[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 2px;\n  background: #e2e8f0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .mmt-stepper-bar[_ngcontent-%COMP%]   .step-divider.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .details-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 1.5rem;\n  align-items: stretch;\n}\n@media (max-width: 960px) {\n  .flight-details-container[_ngcontent-%COMP%]   .details-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  margin-top: 1.5rem;\n  background: #f8fafc;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 12px;\n  flex-wrap: wrap;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .footer-hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .footer-hint[_ngcontent-%COMP%]   .hint-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .footer-hint[_ngcontent-%COMP%]   .hint-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.95rem;\n  color: #0f172a;\n  margin-bottom: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .footer-hint[_ngcontent-%COMP%]   .hint-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .btn-continue-to-addons[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.92rem;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent);\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .btn-continue-to-addons[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      93deg,\n      #0077e6,\n      #004494);\n  box-shadow: var(--%NS%shadow-hover);\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .btn-continue-to-addons[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .btn-continue-to-addons[_ngcontent-%COMP%]:disabled, \n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .btn-continue-to-addons.btn-disabled[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  cursor: pointer;\n  background:\n    linear-gradient(\n      93deg,\n      #64748b,\n      #475569) !important;\n  box-shadow: none !important;\n  transform: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .step-footer-validation-msg[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0.65rem 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 8px;\n  color: #b91c1c;\n  font-size: 0.82rem;\n  font-weight: 600;\n  margin-bottom: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .review-step-footer-card[_ngcontent-%COMP%]   .step-footer-validation-msg[_ngcontent-%COMP%]   .warn-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-step-header-strip[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  padding: 0 0.25rem;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-step-header-strip[_ngcontent-%COMP%]   .btn-back-to-review-link[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--%NS%color-primary);\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  transition: color 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-step-header-strip[_ngcontent-%COMP%]   .btn-back-to-review-link[_ngcontent-%COMP%]:hover {\n  color: #0056b3;\n  text-decoration: underline;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-step-header-strip[_ngcontent-%COMP%]   .pax-count-hint[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #475569;\n  background: #eff6ff;\n  padding: 3px 10px;\n  border-radius: 12px;\n  border: 1px solid #bfdbfe;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.25rem;\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  height: 44px;\n  padding: 0 1.25rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #334155;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  white-space: nowrap !important;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n  box-sizing: border-box;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  transform: translateX(-3px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .step-indicator-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%color-primary-light);\n  padding: 0.35rem 0.85rem;\n  border-radius: 20px;\n  letter-spacing: 0.2px;\n  white-space: nowrap !important;\n  flex-shrink: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .step-indicator-pill[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--%NS%color-primary);\n  animation: _ngcontent-%COMP%_pulse-dot 2s infinite ease-in-out;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  height: 44px;\n  padding: 0 1.5rem;\n  font-size: 0.92rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--%NS%primary-gradient);\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  white-space: nowrap !important;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n  box-shadow: 0 3px 10px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent);\n  box-sizing: border-box;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled) {\n  background:\n    linear-gradient(\n      93deg,\n      #0077e6,\n      #004494);\n  box-shadow: var(--%NS%shadow-hover);\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled)   .nav-icon[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%]:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%]:disabled, \n.flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next.btn-disabled[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  cursor: pointer;\n  background:\n    linear-gradient(\n      93deg,\n      #64748b,\n      #475569) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n@media (max-width: 1180px) {\n  .flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .step-indicator-pill[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.75rem;\n    padding: 1rem;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-prev[_ngcontent-%COMP%], \n   .flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .btn-step-next[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .stepper-nav-footer[_ngcontent-%COMP%]   .step-indicator-pill[_ngcontent-%COMP%] {\n    display: inline-flex;\n    order: -1;\n    align-self: center;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%] {\n  padding: 1.25rem 1.5rem;\n  margin-bottom: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  padding-bottom: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .route-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .route-info[_ngcontent-%COMP%]   .trip-type-tag[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .badge-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .badge-group[_ngcontent-%COMP%]   .fare-type-badge[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .badge-group[_ngcontent-%COMP%]   .refundable-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.25rem 0.6rem;\n  border-radius: 6px;\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .itinerary-header[_ngcontent-%COMP%]   .badge-group[_ngcontent-%COMP%]   .refundable-badge.partially[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  min-width: 44px;\n  border-radius: 10px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  position: relative;\n  padding: 4px;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%]:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%]   .airline-logo-img[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  image-rendering: -webkit-optimize-contrast;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[_ngcontent-%COMP%]   .logo-text[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: #1e293b;\n  background: #f1f5f9;\n  border-radius: 6px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline="6E"][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #001b94,\n      #0044ff);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=AI][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #b91c1c,\n      #dc2626);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=SG][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ea580c,\n      #f97316);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=UK][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #581c87,\n      #7e22ce);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=QP][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ff6b00,\n      #ff8800);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=IX][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #c2410c,\n      #ea580c);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-logo-box[data-airline=G8][_ngcontent-%COMP%]   .airline-code-fallback[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0284c7,\n      #0ea5e9);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-names[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-names[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.98rem;\n  font-weight: 700;\n  color: #0f172a;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .airline-brand[_ngcontent-%COMP%]   .airline-names[_ngcontent-%COMP%]   .flight-no[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #64748b;\n  letter-spacing: 0.02em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-meta-strip[_ngcontent-%COMP%]   .craft-tag[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #475569;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.2rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.25rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8fafc 100%);\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 1.35rem 1.6rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.05);\n  position: relative;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.08);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-size: 1.85rem;\n  font-weight: 800;\n  color: #0f172a;\n  line-height: 1.1;\n  letter-spacing: -0.03em;\n  font-variant-numeric: tabular-nums;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .city-code-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .city-code-row[_ngcontent-%COMP%]   .city-name[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #1e293b;\n  letter-spacing: -0.01em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .city-code-row[_ngcontent-%COMP%]   .airport-code-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 800;\n  color: #0052cc;\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  padding: 1px 6px;\n  border-radius: 5px;\n  letter-spacing: 0.04em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .airport-name[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-top: 0.25rem;\n  max-width: 240px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 1.35;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .terminal-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.73rem;\n  font-weight: 600;\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%color-primary-subtle);\n  border: 1px solid var(--%NS%color-primary-border);\n  padding: 2px 8px;\n  border-radius: 6px;\n  margin-top: 0.45rem;\n  width: fit-content;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block[_ngcontent-%COMP%]   .terminal-tag[_ngcontent-%COMP%]   .terminal-dot[_ngcontent-%COMP%] {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.origin[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  text-align: left;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  text-align: right;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .city-code-row[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .airport-name[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .terminal-tag[_ngcontent-%COMP%] {\n  align-self: flex-end;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex: 1.2;\n  max-width: 260px;\n  padding: 0 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .duration-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #334155;\n  background: #f1f5f9;\n  border: 1px solid #e2e8f0;\n  padding: 3px 12px;\n  border-radius: 20px;\n  margin-bottom: 0.55rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .duration-badge[_ngcontent-%COMP%]   .clock-icon[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  position: relative;\n  margin: 0.2rem 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-dot.start[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 2px solid var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-dot.end[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      #cbd5e1 0%,\n      #e2e8f0 100%);\n  position: relative;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-plane-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  margin: 0 4px;\n  color: var(--%NS%color-primary);\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 50%;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);\n  flex-shrink: 0;\n  transition: transform 0.3s ease, color 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]   .track-plane-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  transform: rotate(90deg);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .flight-track-line[_ngcontent-%COMP%]:hover   .track-plane-icon[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n  color: #0052cc;\n  border-color: #93c5fd;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.74rem;\n  font-weight: 700;\n  padding: 2px 9px;\n  border-radius: 12px;\n  margin-top: 0.45rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge[_ngcontent-%COMP%]   .stop-indicator-dot[_ngcontent-%COMP%] {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge.direct[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #059669;\n  border: 1px solid #a7f3d0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge.direct[_ngcontent-%COMP%]   .stop-indicator-dot[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge.has-stops[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #c2410c;\n  border: 1px solid #fed7aa;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%]   .stop-badge.has-stops[_ngcontent-%COMP%]   .stop-indicator-dot[_ngcontent-%COMP%] {\n  background: #ea580c;\n}\n@media (max-width: 640px) {\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1rem;\n    padding: 1.1rem;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    text-align: left;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .city-code-row[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .airport-name[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-block.destination[_ngcontent-%COMP%]   .terminal-tag[_ngcontent-%COMP%] {\n    align-self: flex-start;\n  }\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .flight-timing-row[_ngcontent-%COMP%]   .timing-duration[_ngcontent-%COMP%] {\n    max-width: 100%;\n    width: 100%;\n    padding: 0.5rem 0;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%] {\n  margin: 1rem 0;\n  padding: 0.75rem 1rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.4rem 0;\n  font-size: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%]   .leg-carrier[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: #1e293b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%]   .leg-carrier[_ngcontent-%COMP%]   .leg-craft[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #334155;\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .segment-leg-row[_ngcontent-%COMP%]   .leg-route[_ngcontent-%COMP%]   .leg-duration[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: #64748b;\n  font-size: 0.78rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .multi-segment-details[_ngcontent-%COMP%]   .layover-banner[_ngcontent-%COMP%] {\n  margin: 0.4rem 0;\n  padding: 0.35rem 0.75rem;\n  background: #fef3c7;\n  color: #92400e;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n  background:\n    linear-gradient(\n      180deg,\n      #f8fafc 0%,\n      #f1f5f9 100%);\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-header-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-header-strip[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  color: #1e293b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-header-strip[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .shield-check-icon[_ngcontent-%COMP%] {\n  color: #059669;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-header-strip[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .bar-title[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: #1e293b;\n  letter-spacing: -0.01em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-header-strip[_ngcontent-%COMP%]   .badge-included[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #047857;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  padding: 2px 8px;\n  border-radius: 12px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.75rem 0.9rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 3px 8px rgba(15, 23, 42, 0.07);\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .icon-wrap[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .icon-wrap.cabin[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  border: 1px solid #dbeafe;\n  color: #2563eb;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .icon-wrap.checkin[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  border: 1px solid #d1fae5;\n  color: #059669;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .icon-wrap.meal[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border: 1px solid #fef3c7;\n  color: #d97706;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%]   .item-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%]   .item-value[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 1.3;\n  margin-top: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%]   .item-value.not-avail[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-weight: 500;\n  font-size: 0.8rem;\n  font-style: italic;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%]   .baggage-card[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #94a3b8;\n  margin-top: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .sep-dot[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n@media (max-width: 768px) {\n  .flight-details-container[_ngcontent-%COMP%]   .itinerary-card[_ngcontent-%COMP%]   .included-baggage-bar[_ngcontent-%COMP%]   .baggage-items-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .itinerary-card.return-card[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.15rem 1.35rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 12px -2px rgba(15, 23, 42, 0.04);\n  transition: box-shadow 0.2s ease, border-color 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.07);\n  border-color: #cbd5e1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-bottom: 0.85rem;\n  margin-bottom: 0.9rem;\n  border-bottom: 1px solid #f1f5f9;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  transition: padding 0.2s ease, margin 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header.header-collapsed[_ngcontent-%COMP%] {\n  border-bottom: none;\n  margin-bottom: 0;\n  padding-bottom: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]:hover   .collapse-chevron[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-left: auto;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  color: #64748b;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n  transform: rotate(0deg);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron.is-open[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle);\n  border-color: var(--%NS%color-primary-border);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron.is-open[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .title-wrap[_ngcontent-%COMP%]   .header-icon-box[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  min-width: 36px;\n  background:\n    linear-gradient(\n      135deg,\n      #eff6ff 0%,\n      #dbeafe 100%);\n  border: 1px solid #bfdbfe;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--%NS%color-primary);\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .title-wrap[_ngcontent-%COMP%]   .header-icon-box[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .title-wrap[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 2px 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n  letter-spacing: -0.015em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .title-wrap[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.76rem;\n  color: #64748b;\n  line-height: 1.35;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.28rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  transition: all 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.total[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.total[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #10b981;\n  display: inline-block;\n  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.total[_ngcontent-%COMP%]   .pill-sub[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #047857;\n  font-weight: 500;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.keys[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #334155;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.keys[_ngcontent-%COMP%]   .key-svg[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-card-header[_ngcontent-%COMP%]   .grouped-keys-strip[_ngcontent-%COMP%]   .summary-pill.keys[_ngcontent-%COMP%]   .badge-synced[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 1.5px 6px;\n  border-radius: 4px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .collapsible-card-body[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .collapsible-card-body.is-collapsed[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.85rem 1rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.65rem;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .section-subhead[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .section-subhead[_ngcontent-%COMP%]   .subhead-icon-box[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: #dbeafe;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .section-subhead[_ngcontent-%COMP%]   .subhead-icon-box[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .section-subhead[_ngcontent-%COMP%]   .subhead-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .section-subhead[_ngcontent-%COMP%]   .subhead-text[_ngcontent-%COMP%]   .subhead-hint[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-section-top[_ngcontent-%COMP%]   .primary-contact-pill[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-light);\n  border: 1px solid var(--%NS%color-primary-border);\n  padding: 2px 7px;\n  border-radius: 9999px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-inputs-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.85rem;\n  align-items: start;\n}\n@media (max-width: 680px) {\n  .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .contact-info-section[_ngcontent-%COMP%]   .contact-inputs-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  text-transform: none;\n  letter-spacing: -0.01em;\n  margin-bottom: 1px;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: #ef4444;\n  margin-left: 2px;\n  font-weight: 800;\n  display: inline;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .opt-tag[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 0.7rem;\n  font-weight: 500;\n  color: #64748b;\n  background: #f1f5f9;\n  padding: 1px 6px;\n  border-radius: 4px;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  outline: none;\n  box-sizing: border-box;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]:hover, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]:hover, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]:hover, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  background: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text].is-invalid[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email].is-invalid[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date].is-invalid[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select.is-invalid[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text].is-invalid[_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email].is-invalid[_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date].is-invalid[_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select.is-invalid[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]::placeholder, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]::placeholder, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::placeholder, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n  font-weight: 400;\n  font-size: 0.84rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[type=date][_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  font-family: inherit;\n  cursor: pointer;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.65;\n  padding: 4px;\n  filter: invert(0.2);\n  transition: opacity 0.2s;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator:hover, \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator:hover {\n  opacity: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .select-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .select-wrap[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  padding-right: 2.2rem;\n  cursor: pointer;\n  font-weight: 600;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .select-wrap[_ngcontent-%COMP%]   .select-chevron[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .select-wrap[_ngcontent-%COMP%]:hover   .select-chevron[_ngcontent-%COMP%] {\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  box-sizing: border-box;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger.is-open[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger.is-open[_ngcontent-%COMP%]   .chevron-svg[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger.is-invalid[_ngcontent-%COMP%] {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12) !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%]   .selected-val[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%]   .chevron-svg[_ngcontent-%COMP%] {\n  color: #64748b;\n  transition: transform 0.2s ease, color 0.15s ease;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  width: 100%;\n  min-width: 105px;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  box-shadow: 0 10px 25px -4px rgba(15, 23, 42, 0.14), 0 4px 6px -2px rgba(15, 23, 42, 0.05);\n  z-index: 120;\n  padding: 4px;\n  animation: _ngcontent-%COMP%_customSelectFadeIn 0.15s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%]   .custom-select-option[_ngcontent-%COMP%] {\n  padding: 7px 10px;\n  border-radius: 6px;\n  font-size: 0.86rem;\n  font-weight: 500;\n  color: #334155;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  transition: all 0.12s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%]   .custom-select-option[_ngcontent-%COMP%]:hover {\n  background: #f0f7ff;\n  color: var(--%NS%color-primary);\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%]   .custom-select-option.selected[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-select-container[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%]   .custom-select-option.selected[_ngcontent-%COMP%]   .check-svg[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  box-sizing: border-box;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger.is-open[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger.has-value[_ngcontent-%COMP%] {\n  border-color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger.is-invalid[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .cal-icon-wrapper[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: var(--%NS%color-primary-light);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .cal-icon-wrapper[_ngcontent-%COMP%]   .cal-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .dob-value-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .dob-value-wrap[_ngcontent-%COMP%]   .dob-display-text[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #0f172a;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .dob-value-wrap[_ngcontent-%COMP%]   .dob-display-text.placeholder[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-weight: 500;\n  font-size: 0.82rem;\n  letter-spacing: 0.04em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .dob-value-wrap[_ngcontent-%COMP%]   .dob-age-pill[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary-dark);\n  background: var(--%NS%color-primary-light);\n  padding: 1px 7px;\n  border-radius: 999px;\n  white-space: nowrap;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .trigger-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .trigger-actions[_ngcontent-%COMP%]   .btn-clear-dob[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: none;\n  background: #f1f5f9;\n  color: #64748b;\n  font-size: 13px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.12s;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .trigger-actions[_ngcontent-%COMP%]   .btn-clear-dob[_ngcontent-%COMP%]:hover {\n  background: #fee2e2;\n  color: #ef4444;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .trigger-actions[_ngcontent-%COMP%]   .dob-chevron[_ngcontent-%COMP%] {\n  color: #64748b;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .custom-dob-trigger[_ngcontent-%COMP%]   .trigger-actions[_ngcontent-%COMP%]   .dob-chevron.chevron-open[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  width: 310px;\n  max-width: calc(100vw - 32px);\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  box-shadow:\n    0 16px 36px -4px rgba(15, 23, 42, 0.16),\n    0 4px 12px -2px rgba(15, 23, 42, 0.08),\n    0 0 0 1px rgba(15, 23, 42, 0.04);\n  z-index: 250;\n  padding: 12px 14px;\n  animation: _ngcontent-%COMP%_customSelectFadeIn 0.15s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 8px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-nav-btn[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-nav-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-nav-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-view-switchers[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-view-switchers[_ngcontent-%COMP%]   .dob-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #0f172a;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-view-switchers[_ngcontent-%COMP%]   .dob-pill-btn[_ngcontent-%COMP%]   .dob-pill-age[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-view-switchers[_ngcontent-%COMP%]   .dob-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%color-primary);\n  color: var(--%NS%color-primary);\n  background: var(--%NS%color-primary-subtle);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-header[_ngcontent-%COMP%]   .dob-view-switchers[_ngcontent-%COMP%]   .dob-pill-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-bottom: 8px;\n  padding-bottom: 6px;\n  border-bottom: 1px solid #f1f5f9;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%] {\n  padding: 3px 7px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 999px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: all 0.12s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%]   .dec-txt[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #475569;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%]   .dec-age[_ngcontent-%COMP%] {\n  font-size: 0.62rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%]:hover   .dec-txt[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip[_ngcontent-%COMP%]:hover   .dec-age[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary-border);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip.active[_ngcontent-%COMP%]   .dec-txt[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 800;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-decades-strip[_ngcontent-%COMP%]   .decade-chip.active[_ngcontent-%COMP%]   .dec-age[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-weekdays[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  text-align: center;\n  margin-bottom: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-weekdays[_ngcontent-%COMP%]   .dob-weekday[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-weekdays[_ngcontent-%COMP%]   .dob-weekday.weekend[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  height: 32px;\n  width: 32px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: #1e293b;\n  border-radius: 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  transition: all 0.12s ease;\n  position: relative;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell.empty[_ngcontent-%COMP%] {\n  cursor: default;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell[_ngcontent-%COMP%]:not(.empty):hover:not(.disabled) {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell.today[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%color-primary);\n  box-shadow: inset 0 0 0 1.5px var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell.selected[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient) !important;\n  color: #ffffff !important;\n  font-weight: 800 !important;\n  box-shadow: 0 4px 10px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent) !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-days-grid[_ngcontent-%COMP%]   .dob-day-cell.disabled[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  cursor: not-allowed;\n  opacity: 0.35;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-mode-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid #f1f5f9;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-mode-header[_ngcontent-%COMP%]   .btn-mode-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.12s;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-mode-header[_ngcontent-%COMP%]   .btn-mode-back[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-mode-header[_ngcontent-%COMP%]   .mode-title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-months-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n  padding: 4px 0 10px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-months-grid[_ngcontent-%COMP%]   .month-cell-btn[_ngcontent-%COMP%] {\n  padding: 8px 0;\n  text-align: center;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #f8fafc;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #1e293b;\n  cursor: pointer;\n  transition: all 0.12s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-months-grid[_ngcontent-%COMP%]   .month-cell-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary-border);\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-months-grid[_ngcontent-%COMP%]   .month-cell-btn.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  border-color: var(--%NS%color-primary);\n  font-weight: 700;\n  box-shadow: 0 2px 6px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-scroll[_ngcontent-%COMP%] {\n  max-height: 190px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f5f9;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 5px;\n  padding: 2px 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%] {\n  padding: 5px 2px;\n  text-align: center;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #f8fafc;\n  cursor: pointer;\n  transition: all 0.12s ease;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%]   .y-num[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #1e293b;\n  line-height: 1.1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%]   .y-age[_ngcontent-%COMP%] {\n  font-size: 0.64rem;\n  font-weight: 600;\n  color: #64748b;\n  line-height: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light);\n  border-color: var(--%NS%color-primary-border);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%]:hover   .y-num[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn[_ngcontent-%COMP%]:hover   .y-age[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn.active[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 2px 6px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn.active[_ngcontent-%COMP%]   .y-num[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-years-grid[_ngcontent-%COMP%]   .year-cell-btn.active[_ngcontent-%COMP%]   .y-age[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid #f1f5f9;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-selected[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #0f172a;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-selected[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-selected[_ngcontent-%COMP%]   .dob-footer-age[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-hint[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-hint[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-info[_ngcontent-%COMP%]   .dob-footer-hint[_ngcontent-%COMP%]   .view-age[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-actions[_ngcontent-%COMP%]   .btn-dob-clear[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #cbd5e1;\n  color: #64748b;\n  border-radius: 6px;\n  padding: 3px 8px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-actions[_ngcontent-%COMP%]   .btn-dob-clear[_ngcontent-%COMP%]:hover {\n  background: #fee2e2;\n  border-color: #fca5a5;\n  color: #ef4444;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-actions[_ngcontent-%COMP%]   .btn-dob-apply[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 3px 10px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 2px 4px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .custom-dob-container[_ngcontent-%COMP%]   .dob-calendar-dropdown[_ngcontent-%COMP%]   .dob-footer[_ngcontent-%COMP%]   .dob-footer-actions[_ngcontent-%COMP%]   .btn-dob-apply[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 8px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n  opacity: 0.95;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   .field-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  width: 15px;\n  height: 15px;\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n  z-index: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-left: 36px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    ~ .field-icon[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    + .field-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper {\n  height: 42px !important;\n  border-radius: 8px !important;\n  border: 1.5px solid #cbd5e1 !important;\n  background: #ffffff !important;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04) !important;\n  transition: all 0.15s ease !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper:hover {\n  border-color: #94a3b8 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper:focus-within {\n  border-color: var(--%NS%color-primary) !important;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent) !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper.has-error {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper .country-picker {\n  border-radius: 7px 0 0 7px !important;\n  background: #f8fafc !important;\n  border-right: 1.5px solid #cbd5e1 !important;\n  padding: 0 10px !important;\n  font-size: 0.84rem !important;\n  font-weight: 600 !important;\n  color: #0f172a !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper .phone-field {\n  font-size: 0.88rem !important;\n  font-weight: 500 !important;\n  color: #0f172a !important;\n  padding-left: 10px !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #ef4444;\n  font-weight: 600;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%]   .subhead-icon-box[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: #f1f5f9;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%]   .subhead-icon-box.id-box[_ngcontent-%COMP%] {\n  background: #ede9fe;\n  color: #6d28d9;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%]   .subhead-icon-box[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%]   .subhead-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .subhead-left[_ngcontent-%COMP%]   .subhead-text[_ngcontent-%COMP%]   .subhead-hint[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .strict-pax-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #475569;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 2px 7px;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .pax-subhead[_ngcontent-%COMP%]   .strict-pax-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.95rem 1.1rem;\n  margin-bottom: 0.85rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.03);\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding-bottom: 0.65rem;\n  margin-bottom: 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-avatar-badge[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 800;\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-index-title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-type-badge[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-type-badge.child[_ngcontent-%COMP%] {\n  background: #fefce8;\n  color: #a16207;\n  border-color: #fef08a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-identity[_ngcontent-%COMP%]   .pax-identity-text[_ngcontent-%COMP%]   .pax-type-badge.infant[_ngcontent-%COMP%] {\n  background: #fdf2f8;\n  color: #be185d;\n  border-color: #fbcfe8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-key-mapping[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  padding: 2px 7px;\n  font-size: 0.7rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-key-mapping[_ngcontent-%COMP%]   .key-svg[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-key-mapping[_ngcontent-%COMP%]   .key-label[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.68rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-key-mapping[_ngcontent-%COMP%]   .key-code[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #0f172a;\n  background: var(--%NS%color-primary-light);\n  padding: 1px 5px;\n  border-radius: 3px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-item-topbar[_ngcontent-%COMP%]   .pax-key-mapping[_ngcontent-%COMP%]   .key-status-indicator[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #15803d;\n  background: #dcfce7;\n  padding: 1.5px 6px;\n  border-radius: 3px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-id-notice[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-left: 3px solid var(--%NS%color-primary);\n  border-radius: 6px;\n  padding: 0.45rem 0.75rem;\n  margin-bottom: 0.85rem;\n  font-size: 0.74rem;\n  color: #334155;\n  line-height: 1.4;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-id-notice[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  color: var(--%NS%color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-id-notice[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.name-row[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.primary-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 100px 1fr 1fr;\n  gap: 0.75rem;\n  align-items: start;\n}\n@media (max-width: 768px) {\n  .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.name-row[_ngcontent-%COMP%], \n   .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.primary-row[_ngcontent-%COMP%] {\n    grid-template-columns: 90px 1fr 1fr;\n    gap: 0.65rem;\n  }\n}\n@media (max-width: 580px) {\n  .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.name-row[_ngcontent-%COMP%], \n   .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.primary-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.demo-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 130px minmax(260px, 1fr);\n  gap: 0.75rem;\n  align-items: start;\n}\n@media (max-width: 580px) {\n  .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.demo-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 440px) {\n  .flight-details-container[_ngcontent-%COMP%]   .passenger-form-card[_ngcontent-%COMP%]   .passenger-reactive-form[_ngcontent-%COMP%]   .passengers-list-wrapper[_ngcontent-%COMP%]   .passenger-item-card[_ngcontent-%COMP%]   .pax-fields-layout[_ngcontent-%COMP%]   .pax-fields-row.demo-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.95rem 1.15rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 10px -2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 14px -2px rgba(15, 23, 42, 0.07);\n  border-color: #cbd5e1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid #f1f5f9;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  transition: padding 0.2s ease, margin 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header.header-collapsed[_ngcontent-%COMP%] {\n  border-bottom: none;\n  margin-bottom: 0;\n  padding-bottom: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]:hover   .collapse-chevron[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-icon-box.gst-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  min-width: 32px;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #059669;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-icon-box.gst-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 700;\n  color: #0f172a;\n  letter-spacing: -0.01em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .business-pill[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #059669;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  padding: 1px 7px;\n  border-radius: 9999px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .header-sub[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-left: auto;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  color: #64748b;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n  transform: rotate(0deg);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron.is-open[_ngcontent-%COMP%] {\n  color: #059669;\n  background: #ecfdf5;\n  border-color: #a7f3d0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-card-header[_ngcontent-%COMP%]   .header-collapse-trigger[_ngcontent-%COMP%]   .collapse-chevron.is-open[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .collapsible-card-body[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .collapsible-card-body.is-collapsed[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .gst-fields-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.75rem 1rem;\n}\n@media (max-width: 768px) {\n  .flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .gst-fields-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: #334155;\n  margin-bottom: 1px;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-weight: 800;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label.label-with-info[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  color: #94a3b8;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: color 0.15s ease, background 0.15s ease;\n  outline: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]:hover, \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]:focus-visible {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]:hover   .tooltip-bubble[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]:focus-visible   .tooltip-bubble[_ngcontent-%COMP%] {\n  visibility: visible;\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  display: block;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]   .tooltip-bubble[_ngcontent-%COMP%] {\n  visibility: hidden;\n  opacity: 0;\n  position: absolute;\n  bottom: calc(100% + 7px);\n  left: 50%;\n  transform: translateX(-50%) translateY(4px);\n  background: #0f172a;\n  color: #f8fafc;\n  font-size: 0.7rem;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  line-height: 1.3;\n  padding: 5px 9px;\n  border-radius: 6px;\n  white-space: nowrap;\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.25);\n  z-index: 60;\n  pointer-events: none;\n  transition:\n    opacity 0.15s ease,\n    transform 0.15s ease,\n    visibility 0.15s;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .info-circle-btn[_ngcontent-%COMP%]   .tooltip-bubble[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  border-width: 4px;\n  border-style: solid;\n  border-color: #0f172a transparent transparent transparent;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%] {\n  width: 100%;\n  height: 38px;\n  padding: 0 0.75rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 7px;\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: #ffffff;\n  box-sizing: border-box;\n  transition: all 0.15s ease;\n  outline: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]:hover, \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]:focus, \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%color-primary);\n  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text].is-invalid[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email].is-invalid[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%]::placeholder, \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[type=email][_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n  font-size: 0.82rem;\n  font-weight: 400;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   .field-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n  z-index: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-left: 34px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    ~ .field-icon[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .input-icon-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    + .field-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper {\n  height: 38px !important;\n  border-radius: 7px !important;\n  border: 1.5px solid #cbd5e1 !important;\n  background: #ffffff !important;\n  transition: all 0.15s ease !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper:hover {\n  border-color: #94a3b8 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper:focus-within {\n  border-color: var(--%NS%color-primary) !important;\n  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent) !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper.has-error {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper .country-picker {\n  border-radius: 6px 0 0 6px !important;\n  background: #f8fafc !important;\n  border-right: 1.5px solid #cbd5e1 !important;\n  padding: 0 8px !important;\n  font-size: 0.82rem !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   app-phone-input[_ngcontent-%COMP%]     .phone-input-wrapper .phone-field {\n  font-size: 0.85rem !important;\n  padding-left: 10px !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-size: 0.7rem;\n  font-weight: 600;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container[_ngcontent-%COMP%]   .gst-form-card[_ngcontent-%COMP%]   .gst-inputs-container[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .field-hint[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #64748b;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow-x: clip;\n  margin-bottom: 1.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%] {\n  padding: 1.25rem 1.5rem 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #fafbfc 100%);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-nav-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: #0f172a;\n  letter-spacing: -0.2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-nav-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-progress-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 5px 12px;\n  border-radius: 9999px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  background: #fffbeb;\n  color: #b45309;\n  border: 1px solid #fde68a;\n  box-shadow: 0 1px 3px rgba(245, 158, 11, 0.08);\n  transition: all 0.25s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-progress-badge[_ngcontent-%COMP%]   .progress-label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  letter-spacing: 0.2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-progress-badge.all-done[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n  box-shadow: 0 1px 3px rgba(16, 185, 129, 0.12);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-validation-banner[_ngcontent-%COMP%] {\n  margin: 1rem 1.5rem 0;\n  padding: 0.85rem 1.15rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-left: 4px solid #ef4444;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.86rem;\n  color: #991b1b;\n  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.08);\n  animation: _ngcontent-%COMP%_modalFadeIn 0.25s ease-out;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-validation-banner[_ngcontent-%COMP%]   .banner-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-validation-banner[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%] {\n  line-height: 1.45;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-validation-banner[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  background: #f8fafc;\n  border-bottom: 2px solid #e2e8f0;\n}\n@media (max-width: 900px) {\n  .flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%] {\n    display: flex;\n    overflow-x: auto;\n    scroll-snap-type: x mandatory;\n    -webkit-overflow-scrolling: touch;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.85rem;\n  background: transparent;\n  border: none;\n  border-right: 1px solid #e2e8f0;\n  border-bottom: 2px solid transparent;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n@media (max-width: 900px) {\n  .flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n    flex: 0 0 200px;\n    scroll-snap-align: start;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  line-height: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  gap: 1px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #1e293b;\n  line-height: 1.25;\n  display: block;\n  transition: color 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-subtext[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: #64748b;\n  line-height: 1.25;\n  display: block;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--%NS%color-primary-subtle);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover:not(.active)   .tab-text[_ngcontent-%COMP%]   .tab-title[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-bottom-color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-title[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-weight: 800;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-subtext[_ngcontent-%COMP%] {\n  color: #334155;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .tab-banner[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .tab-banner[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .tab-banner[_ngcontent-%COMP%]   .banner-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .tab-banner[_ngcontent-%COMP%]   .included-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 0.5rem;\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .no-addons-placeholder[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 12px;\n  margin: 1rem 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .no-addons-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: block;\n  margin-bottom: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .no-addons-placeholder[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .no-addons-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  font-size: 0.88rem;\n  color: #64748b;\n  max-width: 480px;\n  line-height: 1.5;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .addons-loading-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 12px;\n  margin: 1rem 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .addons-loading-box[_ngcontent-%COMP%]   .mini-spinner[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border: 3px solid #cbd5e1;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .addons-loading-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.88rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n  background: #f1f5f9;\n  padding: 0.35rem;\n  border-radius: 10px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.6rem;\n  padding: 0.65rem 1rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #64748b;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  background: #e2e8f0;\n  color: #475569;\n  text-transform: uppercase;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #1e293b;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  color: #334155;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .baggage-tab-content[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .meals-tab-content[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%] {\n  border: 1.5px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.25rem;\n  background: #ffffff;\n  cursor: pointer;\n  display: flex;\n  align-items: flex-start;\n  gap: 1.25rem;\n  transition: all 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-icon-box[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  background: #fef3c7;\n  color: #d97706;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.4rem;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-details[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.35rem 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-details[_ngcontent-%COMP%]   .service-perks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-details[_ngcontent-%COMP%]   .service-perks[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #0f766e;\n  background: #ccfbf1;\n  padding: 0.2rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-pricing[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-pricing[_ngcontent-%COMP%]   .service-amount[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-pricing[_ngcontent-%COMP%]   .btn-service-add[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: var(--%NS%color-primary);\n  font-weight: 700;\n  border: none;\n  padding: 0.4rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  cursor: pointer;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]   .service-pricing[_ngcontent-%COMP%]   .btn-service-add.added[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card[_ngcontent-%COMP%]:hover {\n  border-color: #93c5fd;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .services-tab-content[_ngcontent-%COMP%]   .services-list[_ngcontent-%COMP%]   .service-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary);\n  background: #eff6ff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .rule-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  color: #334155;\n  text-align: left;\n  padding: 0.6rem 0.75rem;\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.65rem 0.75rem;\n  border-bottom: 1px solid #e2e8f0;\n  color: #475569;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   td.fee-text[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #dc2626;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .status-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .status-pill.no-refund[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card[_ngcontent-%COMP%]   .policy-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .status-pill.partial[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #334155;\n  line-height: 1.6;\n  max-height: 350px;\n  overflow-y: auto;\n  background: #ffffff;\n  padding: 1rem;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  margin: 0.75rem 0;\n  font-size: 0.8rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 0.65rem;\n  text-align: left;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  font-weight: 700;\n  color: #1e293b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   fieldset[_ngcontent-%COMP%] {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  margin: 0.75rem 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   fieldset[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] {\n  font-weight: 700;\n  padding: 0 0.4rem;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .rules-tab-content[_ngcontent-%COMP%]   .rules-card.detailed-terms-card[_ngcontent-%COMP%]   .detailed-fare-html[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0.4rem 1.25rem;\n  padding: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  padding-top: 1.25rem;\n  border-top: 1px dashed #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .tab-progress-hint[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #64748b;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .tab-progress-hint[_ngcontent-%COMP%]   .hint-dot[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-size: 0.85rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .tab-progress-hint[_ngcontent-%COMP%]   .hint-dot.complete[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-weight: 800;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .tab-nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin-left: auto;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav[_ngcontent-%COMP%] {\n  padding: 0.65rem 1.25rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    filter 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.prev[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  color: var(--%NS%color-primary, #0084ff);\n  border: 1.5px solid var(--%NS%color-primary, #0084ff);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.prev[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, #eaf5ff);\n  border-color: var(--%NS%color-primary-dark, #0066cc);\n  color: var(--%NS%color-primary-dark, #0066cc);\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.next[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.proceed[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, var(--%NS%primary-gradient));\n  color: #ffffff;\n  border: none;\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent));\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.next[_ngcontent-%COMP%]:hover:not(:disabled), \n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav.proceed[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.95);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-bottom-nav[_ngcontent-%COMP%]   .btn-tab-nav[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed !important;\n  pointer-events: auto !important;\n  background: var(--%NS%text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  margin-bottom: 1.5rem;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-left: 4px solid #10b981;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .live-dot-pulse[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  animation: _ngcontent-%COMP%_pulse-green 2s infinite;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .mini-spinner[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border: 2px solid #93c5fd;\n  border-top-color: var(--%NS%color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #065f46;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .status-badge.loading[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .status-badge.verified[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .status-badge.failed[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .status-badge.expired[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-left[_ngcontent-%COMP%]   .drawer-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #047857;\n  font-family: monospace;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-actions[_ngcontent-%COMP%]   .btn-drawer[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #86efac;\n  color: #065f46;\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   .drawer-actions[_ngcontent-%COMP%]   .btn-drawer[_ngcontent-%COMP%]:hover {\n  background: #dcfce7;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .code-preview[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  background: #0f172a;\n  color: #38bdf8;\n  padding: 0.75rem;\n  border-radius: 6px;\n  font-size: 0.72rem;\n  max-height: 250px;\n  overflow-y: auto;\n}\n.flight-details-container[_ngcontent-%COMP%]   .api-drawer-card[_ngcontent-%COMP%]   .code-preview[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .sidebar-sticky-stack[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 135px;\n  z-index: 400;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 960px) {\n  .flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .sidebar-sticky-stack[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  border-radius: 10px;\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border: 1px solid color-mix(in srgb, var(--%NS%color-primary) 25%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  min-width: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--%NS%color-primary) 12%, transparent);\n  color: var(--%NS%color-primary, #0084ff);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%]   .timer-title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--%NS%text-title, #0f172a);\n  line-height: 1.2;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-text[_ngcontent-%COMP%]   .timer-sub[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  font-size: 0.92rem;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  color: var(--%NS%color-primary-dark, #0066cc);\n  background: #ffffff;\n  border: 1px solid color-mix(in srgb, var(--%NS%color-primary) 28%, transparent);\n  padding: 0.28rem 0.6rem;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-urgent[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-urgent[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-urgent[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  color: #b45309;\n  border-color: #fcd34d;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-expired[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-expired[_ngcontent-%COMP%]   .timer-icon-box[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .price-lock-timer-card.is-expired[_ngcontent-%COMP%]   .timer-badge[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #f1f5f9;\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-header[_ngcontent-%COMP%]   .pax-tag[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #475569;\n  background: #f1f5f9;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.88rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .line-label[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .line-value[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .line-value.discount[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .tax-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  cursor: pointer;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line[_ngcontent-%COMP%]   .tax-toggle[_ngcontent-%COMP%]   .tax-arrow[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  padding: 0.4rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%]   .discount-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #15803d;\n  font-weight: 700;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .fare-line.discount-line[_ngcontent-%COMP%]   .discount-label[_ngcontent-%COMP%]   .btn-remove-coupon[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: #ef4444;\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .tax-breakdown-box[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-radius: 6px;\n  padding: 0.6rem 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .tax-breakdown-box[_ngcontent-%COMP%]   .tax-sub-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  border-radius: 8px;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-top: 0.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%]   .block-title[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 800;\n  color: var(--%NS%color-primary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 0.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-rows-group[_ngcontent-%COMP%]   .addons-summary-block[_ngcontent-%COMP%]   .addon-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.8rem;\n  color: #1e3a8a;\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .fare-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 1rem 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%]   .total-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-label-box[_ngcontent-%COMP%]   .total-sub[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .grand-total-row[_ngcontent-%COMP%]   .total-amount[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 900;\n  color: #d97706;\n  line-height: 1;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%] {\n  display: flex;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  padding: 0.55rem 0.75rem;\n  font-size: 0.85rem;\n  outline: none;\n  text-transform: uppercase;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  text-transform: none;\n  color: #94a3b8;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   .btn-apply-coupon[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  border: none;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0 1rem;\n  cursor: pointer;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-input-group[_ngcontent-%COMP%]   .btn-apply-coupon[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-dark);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  margin-top: 0.35rem;\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg.success[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .coupon-msg.error[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #fffbeb;\n  border: 1px dashed #f59e0b;\n  border-radius: 6px;\n  padding: 0.4rem 0.6rem;\n  margin-top: 0.5rem;\n  cursor: pointer;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%]   .promo-badge[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 800;\n  background: #f59e0b;\n  color: #ffffff;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%]   .promo-desc[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #92400e;\n  font-weight: 600;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .mmt-fare-summary-card[_ngcontent-%COMP%]   .coupon-section[_ngcontent-%COMP%]   .promo-suggestion[_ngcontent-%COMP%]:hover {\n  background: #fef3c7;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-top: 0.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.9rem 1.1rem;\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--%NS%primary-gradient, var(--%NS%primary-gradient));\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    filter 0.2s ease;\n  letter-spacing: 0.4px;\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent));\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]   .btn-arrow[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease;\n  flex-shrink: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled) {\n  filter: brightness(0.95);\n  box-shadow: var(--%NS%shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled)   .btn-arrow[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main[_ngcontent-%COMP%]:disabled, \n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-main-action[_ngcontent-%COMP%]   .btn-proceed-main.btn-disabled[_ngcontent-%COMP%] {\n  opacity: 0.55;\n  cursor: not-allowed;\n  background: var(--%NS%text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  gap: 0.65rem;\n  width: 100%;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  padding: 0.8rem 0.9rem;\n  border-radius: 10px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    filter 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%]   .btn-arrow[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]   .btn-arrow[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  transition: transform 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%]:focus-visible, \n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  min-width: 96px;\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--%NS%color-primary, #0084ff);\n  background: var(--%NS%color-primary-subtle, #f0f7ff);\n  border: 1.5px solid var(--%NS%color-primary, #0084ff);\n  box-shadow: var(--%NS%shadow-sm, 0 1px 7px rgba(0, 0, 0, 0.08));\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-primary-light, #eaf5ff);\n  border-color: var(--%NS%color-primary-dark, #0066cc);\n  color: var(--%NS%color-primary-dark, #0066cc);\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent));\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%]:hover   .btn-arrow[_ngcontent-%COMP%] {\n  transform: translateX(-2px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-prev[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--%NS%primary-gradient, var(--%NS%primary-gradient));\n  border: none;\n  letter-spacing: 0.35px;\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent));\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled) {\n  filter: brightness(0.95);\n  box-shadow: var(--%NS%shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n  transform: translateY(-1px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]:hover:not(:disabled):not(.btn-disabled)   .btn-arrow[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next[_ngcontent-%COMP%]:disabled, \n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next.btn-disabled[_ngcontent-%COMP%] {\n  opacity: 0.55;\n  cursor: not-allowed;\n  background: var(--%NS%text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next.unlocked[_ngcontent-%COMP%]:not(:disabled) {\n  background: var(--%NS%primary-gradient, var(--%NS%primary-gradient));\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 25%, transparent));\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-stepper-controls[_ngcontent-%COMP%]   .btn-sidebar-next.unlocked[_ngcontent-%COMP%]:not(:disabled):hover {\n  filter: brightness(0.95);\n  box-shadow: var(--%NS%shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .sidebar-warning-note[_ngcontent-%COMP%] {\n  padding: 8px 10px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-left: 3px solid #ef4444;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  color: #991b1b;\n  font-weight: 600;\n  margin-bottom: 10px;\n  line-height: 1.4;\n  animation: _ngcontent-%COMP%_modalFadeIn 0.2s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .btn-proceed-theme[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: none;\n  padding: 0.95rem 1rem;\n  border-radius: 10px;\n  font-size: 0.92rem;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n  box-shadow: var(--%NS%shadow-hover);\n  transition: all 0.2s ease;\n  text-align: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .btn-proceed-theme[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--%NS%shadow-hover);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .btn-proceed-theme[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .reassurance-tag[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  text-align: center;\n}\n.flight-details-container[_ngcontent-%COMP%]   .sidebar-column[_ngcontent-%COMP%]   .proceed-box[_ngcontent-%COMP%]   .reassurance-tag.warning-text[_ngcontent-%COMP%] {\n  color: #d97706;\n  font-weight: 700;\n}\n@keyframes _ngcontent-%COMP%_pulse-green {\n  0% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  }\n  70% {\n    transform: scale(1);\n    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);\n  }\n  100% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse-dot {\n  0% {\n    transform: scale(0.9);\n    opacity: 0.7;\n  }\n  50% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: scale(0.9);\n    opacity: 0.7;\n  }\n}\n.fare-failed-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.75);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 999999;\n  padding: 1.25rem;\n  animation: _ngcontent-%COMP%_modalFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.fare-failed-modal-card[_ngcontent-%COMP%] {\n  position: relative;\n  background: #ffffff;\n  border-radius: 1.25rem;\n  width: 100%;\n  max-width: 480px;\n  box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.45), 0 0 0 1px rgba(239, 68, 68, 0.18);\n  overflow: hidden;\n  text-align: center;\n  animation: _ngcontent-%COMP%_modalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.85);\n  color: #475569;\n  font-size: 1rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n  z-index: 2;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-close-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n  transform: scale(1.05);\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-top-accent[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #fef2f2 0%,\n      #fee2e2 100%);\n  padding: 2rem 1.5rem 1.25rem;\n  display: flex;\n  justify-content: center;\n  border-bottom: 1px solid #fecaca;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-top-accent[_ngcontent-%COMP%]   .modal-icon-wrapper[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 10px 25px -5px rgba(239, 68, 68, 0.25);\n  border: 3px solid #fca5a5;\n  animation: _ngcontent-%COMP%_alertPulse 2s infinite ease-in-out;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-top-accent[_ngcontent-%COMP%]   .modal-icon-wrapper[_ngcontent-%COMP%]   .alert-icon[_ngcontent-%COMP%] {\n  font-size: 2.25rem;\n  line-height: 1;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 1.5rem 2rem 2rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 0.5rem;\n  letter-spacing: -0.02em;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-desc[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #334155;\n  margin: 0 0 1rem;\n  line-height: 1.5;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-session-box[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border: 1px solid #fee2e2;\n  border-left: 4px solid #ef4444;\n  border-radius: 8px;\n  padding: 0.85rem 1.25rem;\n  text-align: center;\n  margin: 0 auto 1.25rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-session-box[_ngcontent-%COMP%]   .session-status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #b91c1c;\n  margin-bottom: 4px;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-session-box[_ngcontent-%COMP%]   .session-status-badge[_ngcontent-%COMP%]   .dot-expired[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-size: 0.85rem;\n  animation: _ngcontent-%COMP%_pulse-dot 1.5s infinite ease-in-out;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-session-box[_ngcontent-%COMP%]   .session-status-sub[_ngcontent-%COMP%] {\n  font-size: 0.84rem;\n  color: #7f1d1d;\n  margin: 0;\n  line-height: 1.45;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-countdown-strip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: #f1f5f9;\n  border-radius: 9999px;\n  padding: 5px 14px;\n  font-size: 0.8rem;\n  color: #475569;\n  margin-bottom: 1.5rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-countdown-strip[_ngcontent-%COMP%]   .timer-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-countdown-strip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0f172a;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient);\n  color: #ffffff;\n  border: none;\n  border-radius: 0.75rem;\n  padding: 0.85rem 1.5rem;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n  transition: all 0.2s ease;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary-gradient);\n  box-shadow: 0 6px 16px color-mix(in srgb, var(--%NS%color-primary) 35%, transparent);\n  transform: translateY(-1px);\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-secondary[_ngcontent-%COMP%] {\n  background: transparent;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n  padding: 0.7rem 1.5rem;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.fare-failed-modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]   .btn-modal-secondary[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #1e293b;\n  border-color: #94a3b8;\n}\n@keyframes _ngcontent-%COMP%_modalFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_modalSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_alertPulse {\n  0% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.06);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_gstFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_customSelectFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.floating-test-fill-btn[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 28px;\n  right: 28px;\n  z-index: 9999;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a 0%,\n      #15803d 100%);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: 50px;\n  padding: 11px 20px;\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 8px 24px rgba(22, 163, 74, 0.4), 0 2px 8px rgba(0, 0, 0, 0.15);\n  backdrop-filter: blur(6px);\n  -webkit-backdrop-filter: blur(6px);\n  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.floating-test-fill-btn[_ngcontent-%COMP%]   .test-bolt[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1;\n  display: inline-block;\n  animation: _ngcontent-%COMP%_boltPulse 1.8s infinite ease-in-out;\n}\n.floating-test-fill-btn[_ngcontent-%COMP%]   .test-text[_ngcontent-%COMP%] {\n  letter-spacing: 0.2px;\n  white-space: nowrap;\n}\n.floating-test-fill-btn[_ngcontent-%COMP%]   .test-env-chip[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  color: #bbf7d0;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  padding: 2px 7px;\n  border-radius: 12px;\n  text-transform: uppercase;\n}\n.floating-test-fill-btn[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #15803d 0%,\n      #166534 100%);\n  transform: translateY(-3px) scale(1.02);\n  box-shadow: 0 12px 28px rgba(22, 163, 74, 0.5), 0 4px 10px rgba(0, 0, 0, 0.2);\n}\n.floating-test-fill-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0) scale(0.98);\n}\n@keyframes _ngcontent-%COMP%_boltPulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(1.25);\n    opacity: 0.85;\n  }\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%] {\n  padding: 0 !important;\n  overflow: hidden;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-summary-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding: 0.95rem 1.4rem;\n  background: var(--%NS%primary-soft-gradient);\n  border-bottom: 1px solid var(--%NS%border-light);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-summary-banner[_ngcontent-%COMP%]   .rt-banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-summary-banner[_ngcontent-%COMP%]   .rt-banner-left[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.12rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-summary-banner[_ngcontent-%COMP%]   .rt-banner-left[_ngcontent-%COMP%]   .rt-mode-pill[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  font-size: 0.72rem;\n  font-weight: 800;\n  letter-spacing: 0.3px;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-summary-banner[_ngcontent-%COMP%]   .rt-legs-count[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%] {\n  margin: 0.95rem 1.4rem 0;\n  display: flex;\n  gap: 0.65rem;\n  background: var(--%NS%bg-tabs);\n  padding: 0.35rem;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%border-light);\n}\n@media (max-width: 640px) {\n  .round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%] {\n    flex-direction: column;\n    margin: 0.85rem 1rem 0;\n  }\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.55rem;\n  padding: 0.62rem 0.9rem;\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 8px;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--%NS%text-muted);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  color: var(--%NS%text-main);\n  background: rgba(255, 255, 255, 0.55);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.16rem 0.48rem;\n  border-radius: 5px;\n  background: var(--%NS%border-light);\n  color: var(--%NS%text-sub);\n  letter-spacing: 0.25px;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  color: var(--%NS%color-primary-dark);\n  border-color: var(--%NS%color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 12%, transparent);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-itinerary-tabs[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%] {\n  padding: 1.2rem 1.4rem;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section.has-top-divider[_ngcontent-%COMP%] {\n  border-top: 2px dashed var(--%NS%border-light);\n  background: var(--%NS%bg-subtle);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%]   .rt-leg-header[_ngcontent-%COMP%] {\n  margin-bottom: 0.85rem;\n  padding-bottom: 0.75rem;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%]   .rt-leg-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  margin-bottom: 0.2rem;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%]   .rt-leg-title-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--%NS%text-title);\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%]   .rt-leg-badge[_ngcontent-%COMP%] {\n  padding: 0.18rem 0.55rem;\n  border-radius: 6px;\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  font-size: 0.68rem;\n  font-weight: 800;\n  letter-spacing: 0.4px;\n}\n.round-trip-itinerary-card[_ngcontent-%COMP%]   .rt-leg-section[_ngcontent-%COMP%]   .rt-leg-badge.return[_ngcontent-%COMP%] {\n  background: var(--%NS%color-return);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  overflow-x: clip;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%] {\n  padding: 0.95rem 1.25rem;\n  border-radius: 12px 12px 0 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-title-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n  outline: none;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]   .info-icon-circle[_ngcontent-%COMP%] {\n  width: 19px;\n  height: 19px;\n  border-radius: 999px;\n  border: 1.5px solid var(--%NS%color-primary-border);\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n  font-size: 0.72rem;\n  font-weight: 800;\n  font-style: italic;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.15s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]   .addons-info-tooltip[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 8px);\n  left: 50%;\n  transform: translateX(-50%) translateY(-4px);\n  width: max-content;\n  max-width: 280px;\n  padding: 0.5rem 0.75rem;\n  border-radius: 8px;\n  background: var(--%NS%bg-tooltip);\n  color: var(--%NS%text-tooltip);\n  font-size: 0.74rem;\n  font-weight: 500;\n  line-height: 1.4;\n  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  z-index: 600;\n  transition:\n    opacity 0.18s ease,\n    transform 0.18s ease,\n    visibility 0.18s ease;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]:hover   .info-icon-circle[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]:focus-within   .info-icon-circle[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  border-color: var(--%NS%color-primary);\n  color: #ffffff;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]:hover   .addons-info-tooltip[_ngcontent-%COMP%], \n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .addons-nav-header[_ngcontent-%COMP%]   .addons-info-trigger[_ngcontent-%COMP%]:focus-within   .addons-info-tooltip[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  transform: translateX(-50%) translateY(0);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  border-bottom: 3px solid var(--%NS%color-primary);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-title[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-dark);\n  font-weight: 800;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .mmt-tab-nav[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%]   .tab-text[_ngcontent-%COMP%]   .tab-subtext[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary-active-sub);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%] {\n  padding: 0.9rem 1.25rem 1.25rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%] {\n  margin-bottom: 0.8rem;\n  padding: 0.28rem;\n  gap: 0.5rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab[_ngcontent-%COMP%] {\n  padding: 0.48rem 0.85rem;\n  font-size: 0.84rem;\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-soft-gradient);\n  color: var(--%NS%color-primary-dark);\n  border: 1px solid var(--%NS%color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 12%, transparent);\n}\n.flight-details-container[_ngcontent-%COMP%]   .addons-container-card[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]   .sector-tabs-bar[_ngcontent-%COMP%]   .btn-sector-tab.active[_ngcontent-%COMP%]   .sector-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%color-primary);\n}\n/*# sourceMappingURL=round-trip-details.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoundTripDetailsComponent, [{
    type: Component,
    args: [{ selector: "app-round-trip-details", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      FormsModule,
      CurrencyFormatPipe,
      DurationPipe,
      LoadingSpinnerComponent,
      PhoneInputComponent,
      FareSummarySidebarComponent,
      ClickOutsideDirective,
      TboBaggageSelectionComponent,
      UapiBaggageSelectionComponent,
      TboMealSelectionComponent,
      UapiMealSelectionComponent
    ], template: `<div class="flight-details-container">\r
  @if (isLoading()) {\r
    <app-loading-spinner message="Loading flight itinerary & add-on services..." />\r
  } @else if (flight(); as f) {\r
    <!-- Floating Test Auto-Fill Button (Only visible in test, demo & development environments) -->\r
    @if (isTestMode()) {\r
      <button\r
        type="button"\r
        class="floating-test-fill-btn"\r
        (click)="fillAllTestData()"\r
        [title]="'[' + (currentEnv() | uppercase) + '] One-click auto-fill traveller & GST details'"\r
        aria-label="Auto-fill test user and GST details"\r
      >\r
        <span class="test-bolt">\u26A1</span>\r
        <span class="test-text">Fill User &amp; GST</span>\r
        <span class="test-env-chip">{{ currentEnv() | uppercase }}</span>\r
      </button>\r
    }\r
\r
    <!-- Breadcrumb & Step Navigation with Prev & Next Buttons -->\r
    <div class="mmt-stepper-wrapper">\r
      @if (activeMainStep() !== 'review') {\r
        <button\r
          type="button"\r
          class="btn-stepper-nav prev"\r
          (click)="onPrevStep()"\r
          title="Back to Flight Selection (Results)"\r
        >\r
          <span class="nav-arrow">&larr;</span>\r
          <span class="nav-text">Prev</span>\r
        </button>\r
      }\r
\r
      <div class="mmt-stepper-bar">\r
        <!-- Step 1: Flight Selection -->\r
        <div class="step completed" (click)="backToResults()" title="Step 1: Flight Selection" style="cursor: pointer;">\r
          <span class="step-num">\u2713</span>\r
          <span class="step-label">Flight Selection</span>\r
        </div>\r
        <div class="step-divider active"></div>\r
\r
        <!-- Step 2: Review Itinerary -->\r
        <div\r
          class="step"\r
          [class.active]="activeMainStep() === 'review'"\r
          [class.completed]="activeMainStep() === 'addons'"\r
          (click)="goToReviewStep()"\r
          title="Step 2: Review Itinerary & Travellers"\r
          style="cursor: pointer;"\r
        >\r
          <span class="step-num">{{ activeMainStep() === 'addons' ? '\u2713' : '2' }}</span>\r
          <span class="step-label">Review Itinerary</span>\r
        </div>\r
        <div class="step-divider" [class.active]="activeMainStep() === 'addons'"></div>\r
\r
        <!-- Step 3: Add-on Services -->\r
        <div\r
          class="step"\r
          [class.active]="activeMainStep() === 'addons'"\r
          [class.pending]="activeMainStep() === 'review'"\r
          [class.disabled]="activeMainStep() === 'review' && !isReviewFormValid()"\r
          (click)="activeMainStep() === 'review' ? onNextStep() : null"\r
          title="Step 3: Add-on Services (Baggage & Meals)"\r
          [style.cursor]="(activeMainStep() === 'review' && !isReviewFormValid()) ? 'not-allowed' : (activeMainStep() === 'review' ? 'pointer' : 'default')"\r
        >\r
          <span class="step-num">3</span>\r
          <span class="step-label">Add-on Services</span>\r
        </div>\r
        <div class="step-divider"></div>\r
\r
        <!-- Step 4: Seat Selection -->\r
        <div\r
          class="step pending"\r
          [class.disabled]="activeMainStep() === 'review' || (activeMainStep() === 'addons' && activeTab() !== 'rules' && !allAddonTabsVisited())"\r
          (click)="(activeMainStep() === 'addons' && (activeTab() === 'rules' || allAddonTabsVisited())) ? proceedToPassengerDetails() : null"\r
          title="Step 4: Seat Selection"\r
          [style.cursor]="(activeMainStep() === 'addons' && (activeTab() === 'rules' || allAddonTabsVisited())) ? 'pointer' : 'not-allowed'"\r
        >\r
          <span class="step-num">4</span>\r
          <span class="step-label">Seat Selection</span>\r
        </div>\r
        <div class="step-divider"></div>\r
\r
        <!-- Step 5: Payment -->\r
        <div class="step pending" title="Step 5: Payment">\r
          <span class="step-num">5</span>\r
          <span class="step-label">Payment</span>\r
        </div>\r
      </div>\r
\r
      <button\r
        type="button"\r
        class="btn-stepper-nav next"\r
        (click)="onNextStep()"\r
        [class.btn-disabled]="activeMainStep() === 'review' && !isReviewFormValid()"\r
        [title]="getNextStepTitle()"\r
      >\r
        <span class="nav-text">Next</span>\r
        <span class="nav-arrow">&rarr;</span>\r
      </button>\r
    </div>\r
\r
    <div class="details-layout">\r
      <!-- Main Content Column -->\r
      <div class="main-column">\r
\r
        <!-- STEP 2: REVIEW ITINERARY & PASSENGER DETAILS -->\r
        @if (activeMainStep() === 'review') {\r
          <!-- Unified Round-Trip Itinerary Card (Onward + Return) -->\r
          <div class="card itinerary-card round-trip-itinerary-card">\r
            <div class="rt-summary-banner">\r
              <div class="rt-banner-left">\r
                <h2>{{ f.segments[0].departureAirport.city }} &#8644; {{ f.segments[f.segments.length - 1].arrivalAirport.city }}</h2>\r
                <span class="rt-mode-pill">Round Trip</span>\r
              </div>\r
              <span class="rt-legs-count">{{ returnFlight() ? '2 Flights (Onward & Return)' : '1 Flight' }}</span>\r
            </div>\r
\r
            @if (returnFlight(); as rf) {\r
              <div class="sector-tabs-bar rt-itinerary-tabs" role="tablist" aria-label="View itinerary leg">\r
                <button\r
                  type="button"\r
                  role="tab"\r
                  class="btn-sector-tab"\r
                  [class.active]="activeItinerarySector() === 'onward'"\r
                  [attr.aria-selected]="activeItinerarySector() === 'onward'"\r
                  (click)="activeItinerarySector.set('onward')"\r
                >\r
                  <span>\u{1F6EB} Onward: {{ f.segments[0].departureAirport.code }} &rarr; {{ f.segments[f.segments.length - 1].arrivalAirport.code }}</span>\r
                  <span class="sector-badge">{{ f.segments[0].airlineCode }} {{ f.segments[0].flightNumber }}</span>\r
                </button>\r
                <button\r
                  type="button"\r
                  role="tab"\r
                  class="btn-sector-tab"\r
                  [class.active]="activeItinerarySector() === 'return'"\r
                  [attr.aria-selected]="activeItinerarySector() === 'return'"\r
                  (click)="activeItinerarySector.set('return')"\r
                >\r
                  <span>\u{1F6EC} Return: {{ rf.segments[0].departureAirport.code }} &rarr; {{ rf.segments[rf.segments.length - 1].arrivalAirport.code }}</span>\r
                  <span class="sector-badge">{{ rf.segments[0].airlineCode }} {{ rf.segments[0].flightNumber }}</span>\r
                </button>\r
              </div>\r
            }\r
\r
            @let leg = (activeItinerarySector() === 'return' && returnFlight())\r
              ? { label: 'RETURN', kind: 'return', offer: returnFlight()! }\r
              : { label: 'ONWARD', kind: 'onward', offer: f };\r
              <div class="rt-leg-section">\r
                <div class="itinerary-header rt-leg-header">\r
                  <div class="route-info">\r
                    <div class="rt-leg-title-row">\r
                      <span class="rt-leg-badge" [class.return]="leg.kind === 'return'">{{ leg.label }}</span>\r
                      <h3>{{ leg.offer.segments[0].departureAirport.city }} &rarr; {{ leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.city }}</h3>\r
                    </div>\r
                    <span class="trip-type-tag">\r
                      {{ leg.offer.segments[0].aircraft }} &bull;\r
                      {{ leg.offer.stops === 0 ? 'Non Stop' : (leg.offer.stops + ' Stop' + (leg.offer.stops > 1 ? 's' : '')) }}\r
                    </span>\r
                  </div>\r
                  <div class="badge-group">\r
                    <span class="fare-type-badge">{{ leg.offer.fareClass || 'Corporate Value' }}</span>\r
                    <span class="refundable-badge" [class.partially]="leg.offer.refundable">\r
                      \u2713 {{ leg.offer.refundable ? 'Partially Refundable' : 'Non-Refundable' }}\r
                    </span>\r
                  </div>\r
                </div>\r
\r
                <div class="flight-meta-strip">\r
                  <div class="airline-brand">\r
                    <div class="airline-logo-box" [attr.data-airline]="leg.offer.segments[0].airlineCode">\r
                      <img\r
                        [src]="'https://devapi.taxivaxi.com/airline_logo_images/' + leg.offer.segments[0].airlineCode + '.png'"\r
                        [alt]="leg.offer.segments[0].airlineName || leg.offer.segments[0].airlineCode"\r
                        class="airline-logo-img"\r
                        loading="lazy"\r
                        (error)="onImageError($event)"\r
                      />\r
                      <span class="airline-code-fallback" style="display: none;">\r
                        {{ leg.offer.segments[0].airlineCode }}\r
                      </span>\r
                    </div>\r
                    <div class="airline-names">\r
                      <strong>{{ leg.offer.segments[0].airlineName }}</strong>\r
                      <span class="flight-no">{{ leg.offer.segments[0].flightNumber }}</span>\r
                    </div>\r
                  </div>\r
                  <div class="craft-tag">\r
                    <span>Aircraft: {{ leg.offer.segments[0].aircraft }}</span>\r
                  </div>\r
                </div>\r
\r
                <div class="flight-timing-row">\r
                  <!-- Origin / Departure Block -->\r
                  <div class="timing-block origin">\r
                    <div class="time-row">\r
                      <span class="time">{{ leg.offer.segments[0].departureTime }}</span>\r
                    </div>\r
                    <div class="city-code-row">\r
                      <span class="city-name">{{ leg.offer.segments[0].departureAirport.city }}</span>\r
                      <span class="airport-code-pill">{{ leg.offer.segments[0].departureAirport.code }}</span>\r
                    </div>\r
                    <span class="airport-name" [title]="leg.offer.segments[0].departureAirport.name">\r
                      {{ leg.offer.segments[0].departureAirport.name }}\r
                    </span>\r
                    @if (leg.offer.segments[0].departureAirport.terminal) {\r
                      <span class="terminal-tag">\r
                        <span class="terminal-dot"></span>\r
                        {{ formatTerminal(leg.offer.segments[0].departureAirport.terminal) }}\r
                      </span>\r
                    }\r
                  </div>\r
\r
                  <!-- Flight Duration & Route Graphic -->\r
                  <div class="timing-duration">\r
                    <div class="duration-badge">\r
                      <svg class="clock-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <circle cx="12" cy="12" r="10"></circle>\r
                        <polyline points="12 6 12 12 16 14"></polyline>\r
                      </svg>\r
                      <span>{{ leg.offer.totalDurationMinutes | duration }}</span>\r
                    </div>\r
\r
                    <div class="flight-track-line">\r
                      <span class="track-dot start" title="Departure"></span>\r
                      <div class="track-bar"></div>\r
                      <div class="track-plane-icon" title="In flight">\r
                        <svg viewBox="0 0 24 24" fill="currentColor">\r
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>\r
                        </svg>\r
                      </div>\r
                      <div class="track-bar"></div>\r
                      <span class="track-dot end" title="Arrival"></span>\r
                    </div>\r
\r
                    <div class="stop-badge" [class.direct]="leg.offer.stops === 0" [class.has-stops]="leg.offer.stops > 0">\r
                      <span class="stop-indicator-dot"></span>\r
                      <span>{{ leg.offer.stops === 0 ? 'Direct Flight' : (leg.offer.stops === 1 ? '1 Stop Flight' : leg.offer.stops + ' Stops') }}</span>\r
                    </div>\r
                  </div>\r
\r
                  <!-- Destination / Arrival Block -->\r
                  <div class="timing-block destination">\r
                    <div class="time-row">\r
                      <span class="time">{{ leg.offer.segments[leg.offer.segments.length - 1].arrivalTime }}</span>\r
                    </div>\r
                    <div class="city-code-row">\r
                      <span class="airport-code-pill">{{ leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.code }}</span>\r
                      <span class="city-name">{{ leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.city }}</span>\r
                    </div>\r
                    <span class="airport-name" [title]="leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.name">\r
                      {{ leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.name }}\r
                    </span>\r
                    @if (leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.terminal) {\r
                      <span class="terminal-tag">\r
                        <span class="terminal-dot"></span>\r
                        {{ formatTerminal(leg.offer.segments[leg.offer.segments.length - 1].arrivalAirport.terminal) }}\r
                      </span>\r
                    }\r
                  </div>\r
                </div>\r
\r
                @if (leg.offer.segments.length > 1) {\r
                  <div class="multi-segment-details">\r
                    @for (seg of leg.offer.segments; track seg.flightNumber + $index; let idx = $index; let isLast = $last) {\r
                      <div class="segment-leg-row">\r
                        <div class="leg-carrier">\r
                          <strong>Leg {{ idx + 1 }}: {{ seg.airlineName }} ({{ seg.flightNumber }})</strong>\r
                          <span class="leg-craft">{{ seg.aircraft }}</span>\r
                        </div>\r
                        <div class="leg-route">\r
                          <span>{{ seg.departureAirport.code }} ({{ seg.departureTime }})</span>\r
                          <span class="arrow">&rarr;</span>\r
                          <span>{{ seg.arrivalAirport.code }} ({{ seg.arrivalTime }})</span>\r
                          <span class="leg-duration">({{ seg.durationMinutes }}m)</span>\r
                        </div>\r
                      </div>\r
                      @if (!isLast) {\r
                        <div class="layover-banner">\r
                          <span>\u23F1 Layover in {{ seg.arrivalAirport.city }} ({{ seg.arrivalAirport.code }}): Change of planes</span>\r
                        </div>\r
                      }\r
                    }\r
                  </div>\r
                }\r
              </div>\r
          </div>\r
\r
        <!-- Passenger Details Form Card (Mapped to Carried Keys) -->\r
        <div class="card passenger-form-card" id="passenger-details-section">\r
          <!-- Card Header (Collapsible) -->\r
          <div\r
            class="passenger-card-header"\r
            [class.header-collapsed]="isTravellerInfoCollapsed()"\r
            (click)="toggleTravellerInfoCollapse()"\r
            (keydown.enter)="toggleTravellerInfoCollapse()"\r
            (keydown.space)="toggleTravellerInfoCollapse(); $event.preventDefault()"\r
            role="button"\r
            tabindex="0"\r
            [attr.aria-expanded]="!isTravellerInfoCollapsed()"\r
          >\r
            <div class="title-wrap">\r
              <div class="header-icon-box">\r
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">\r
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>\r
                  <circle cx="9" cy="7" r="4"></circle>\r
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>\r
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>\r
                </svg>\r
              </div>\r
              <div class="header-text">\r
                <h3>Traveller Information</h3>\r
                <p>Names must match government-issued photo ID (Passport / Aadhaar / Voter ID) for flight check-in</p>\r
              </div>\r
            </div>\r
            <div class="header-collapse-trigger" aria-label="Toggle Traveller Information">\r
              <span class="collapse-chevron" [class.is-open]="!isTravellerInfoCollapsed()">\r
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                  <polyline points="6 9 12 15 18 9"></polyline>\r
                </svg>\r
              </span>\r
            </div>\r
          </div>\r
\r
          <div class="collapsible-card-body" [class.is-collapsed]="isTravellerInfoCollapsed()" [hidden]="isTravellerInfoCollapsed()">\r
            <form [formGroup]="passengerForm" class="passenger-reactive-form">\r
            <!-- 1. Primary Booking Contact Information -->\r
            <div class="contact-info-section">\r
              <div class="contact-section-top">\r
                <div class="section-subhead">\r
                  <div class="subhead-icon-box">\r
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>\r
                      <polyline points="22,6 12,13 2,6"></polyline>\r
                    </svg>\r
                  </div>\r
                  <div class="subhead-text">\r
                    <h4>Booking Contact Details</h4>\r
                    <span class="subhead-hint">E-ticket, invoice &amp; real-time flight updates will be delivered here</span>\r
                  </div>\r
                </div>\r
                <span class="primary-contact-pill">Primary Contact</span>\r
              </div>\r
\r
              <div class="contact-inputs-grid">\r
                <div class="input-field">\r
                  <label for="detailsContactEmail">Email Address <span class="req">*</span></label>\r
                  <div class="input-icon-wrap">\r
                    <svg class="field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>\r
                      <polyline points="22,6 12,13 2,6"></polyline>\r
                    </svg>\r
                    <input\r
                      id="detailsContactEmail"\r
                      type="email"\r
                      formControlName="contactEmail"\r
                      placeholder="e.g. traveller@example.com"\r
                      [class.is-invalid]="(passengerFormSubmitted() || passengerForm.get('contactEmail')?.touched || passengerForm.get('contactEmail')?.dirty) && passengerForm.get('contactEmail')?.invalid"\r
                    />\r
                  </div>\r
                  @if ((passengerFormSubmitted() || passengerForm.get('contactEmail')?.touched || passengerForm.get('contactEmail')?.dirty) && passengerForm.get('contactEmail')?.invalid) {\r
                    <span class="field-error">\r
                      @if (passengerForm.get('contactEmail')?.hasError('required')) {\r
                        Email address is required\r
                      } @else {\r
                        Enter a valid email address (e.g. traveller@example.com)\r
                      }\r
                    </span>\r
                  }\r
                </div>\r
\r
                <div class="input-field">\r
                  <label>Mobile Number <span class="req">*</span></label>\r
                  <app-phone-input\r
                    placeholder="10-digit mobile number"\r
                    [(countryCode)]="primaryCountryCode"\r
                    [(phoneNumber)]="primaryContactPhone"\r
                    (phoneNumberChange)="onPrimaryPhoneChange($event)"\r
                    (blurred)="onPrimaryPhoneBlur()"\r
                    [hasError]="(passengerFormSubmitted() || isPrimaryPhoneTouched()) && (!primaryContactPhone() || !isPhoneValid(primaryContactPhone()))"\r
                  />\r
                  @if ((passengerFormSubmitted() || isPrimaryPhoneTouched()) && (!primaryContactPhone() || !isPhoneValid(primaryContactPhone()))) {\r
                    <span class="field-error">\r
                      @if (!primaryContactPhone()) {\r
                        Mobile number is required for flight SMS updates\r
                      } @else {\r
                        Enter a valid 10-digit mobile number (starts with 6-9)\r
                      }\r
                    </span>\r
                  }\r
                </div>\r
              </div>\r
            </div>\r
\r
            <!-- 2. Passenger Form Items mapped to Carried Keys -->\r
            <div class="passengers-list-wrapper" formArrayName="passengers">\r
              <div class="section-subhead pax-subhead">\r
                <div class="subhead-left">\r
                  <div class="subhead-icon-box id-box">\r
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <rect x="3" y="4" width="18" height="16" rx="3"></rect>\r
                      <circle cx="9" cy="10" r="2"></circle>\r
                      <line x1="15" y1="8" x2="17" y2="8"></line>\r
                      <line x1="15" y1="12" x2="17" y2="12"></line>\r
                      <line x1="7" y1="16" x2="17" y2="16"></line>\r
                    </svg>\r
                  </div>\r
                  <div class="subhead-text">\r
                    <h4>Traveller Identification</h4>\r
                    <span class="subhead-hint">Please enter names exactly as on government ID</span>\r
                  </div>\r
                </div>\r
                <div class="strict-pax-badge">\r
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">\r
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>\r
                    <circle cx="9" cy="7" r="4"></circle>\r
                  </svg>\r
                  <span>{{ groupedPassengerKeys().totalCount }} Traveller{{ groupedPassengerKeys().totalCount > 1 ? 's' : '' }}</span>\r
                </div>\r
              </div>\r
\r
              @for (passenger of passengersArray.controls; track $index; let i = $index) {\r
                <div [formGroupName]="i" class="passenger-item-card">\r
                  <!-- Passenger Item Header -->\r
                  <div class="pax-item-topbar">\r
                    <div class="pax-identity">\r
                      <span class="pax-avatar-badge">{{ i + 1 }}</span>\r
                      <div class="pax-identity-text">\r
                        <strong class="pax-index-title">Passenger {{ i + 1 }}</strong>\r
                        <span class="pax-type-badge" [class.child]="passenger.get('type')?.value === 'CHILD'" [class.infant]="passenger.get('type')?.value === 'INFANT'">\r
                          {{ passenger.get('type')?.value === 'CHILD' ? 'Child (2-12 yrs)' : (passenger.get('type')?.value === 'INFANT' ? 'Infant (<2 yrs)' : 'Adult (12+ yrs)') }}\r
                        </span>\r
                      </div>\r
                    </div>\r
                  </div>\r
\r
                  <!-- Passenger Form Grid Structured in Two Balanced Rows -->\r
                  <div class="pax-id-notice">\r
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <circle cx="12" cy="12" r="10"></circle>\r
                      <line x1="12" y1="16" x2="12" y2="12"></line>\r
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>\r
                    </svg>\r
                    <span>Name must match government-issued photo ID (Passport / Aadhaar / Voter ID). Title &amp; Gender cannot be altered after ticket issuance.</span>\r
                  </div>\r
\r
                  <div class="pax-fields-layout">\r
                    <!-- Row 1: Traveller Name (Spacious 3-column layout) -->\r
                    <div class="pax-fields-row name-row">\r
                      <!-- Title / Salutation -->\r
                      <div class="input-field col-title">\r
                        <label>Title <span class="req">*</span></label>\r
                        <div class="custom-select-container" appClickOutside (clickOutside)="closeSelectIfOpen('title-' + i)">\r
                          <button\r
                            type="button"\r
                            class="custom-select-trigger"\r
                            [class.is-open]="openSelectKey() === 'title-' + i"\r
                            [class.is-invalid]="(passengerFormSubmitted() || passenger.get('title')?.touched || passenger.get('title')?.dirty) && passenger.get('title')?.invalid"\r
                            (click)="toggleSelect('title-' + i, $event)"\r
                            aria-haspopup="listbox"\r
                          >\r
                            <span class="selected-val">{{ passenger.get('title')?.value || 'Select' }}</span>\r
                            <svg class="chevron-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                              <polyline points="6 9 12 15 18 9"></polyline>\r
                            </svg>\r
                          </button>\r
\r
                          @if (openSelectKey() === 'title-' + i) {\r
                            <div class="custom-select-menu" (click)="$event.stopPropagation()">\r
                              @for (opt of getTitleOptions(passenger.get('type')?.value); track opt) {\r
                                <div\r
                                  class="custom-select-option"\r
                                  [class.selected]="passenger.get('title')?.value === opt"\r
                                  (click)="selectTitle(i, opt)"\r
                                >\r
                                  <span>{{ opt }}</span>\r
                                  @if (passenger.get('title')?.value === opt) {\r
                                    <svg class="check-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">\r
                                      <polyline points="20 6 9 17 4 12"></polyline>\r
                                    </svg>\r
                                  }\r
                                </div>\r
                              }\r
                            </div>\r
                          }\r
                        </div>\r
                        @if ((passengerFormSubmitted() || passenger.get('title')?.touched || passenger.get('title')?.dirty) && passenger.get('title')?.invalid) {\r
                          <span class="field-error">Title is required</span>\r
                        }\r
                      </div>\r
\r
                      <!-- First & Middle Name -->\r
                      <div class="input-field col-fname">\r
                        <label>First &amp; Middle Name <span class="req">*</span></label>\r
                        <input\r
                          type="text"\r
                          formControlName="firstName"\r
                          placeholder="e.g. Rahul"\r
                          [class.is-invalid]="(passengerFormSubmitted() || passenger.get('firstName')?.touched || passenger.get('firstName')?.dirty) && passenger.get('firstName')?.invalid"\r
                        />\r
                        @if ((passengerFormSubmitted() || passenger.get('firstName')?.touched || passenger.get('firstName')?.dirty) && passenger.get('firstName')?.invalid) {\r
                          <span class="field-error">\r
                            @if (passenger.get('firstName')?.hasError('required')) {\r
                              First name is required\r
                            } @else if (passenger.get('firstName')?.hasError('minlength')) {\r
                              First name must be at least 2 characters\r
                            } @else {\r
                              Only English letters and spaces allowed\r
                            }\r
                          </span>\r
                        }\r
                      </div>\r
\r
                      <!-- Last Name / Surname -->\r
                      <div class="input-field col-lname">\r
                        <label>Last Name / Surname <span class="req">*</span></label>\r
                        <input\r
                          type="text"\r
                          formControlName="lastName"\r
                          placeholder="e.g. Sharma"\r
                          [class.is-invalid]="(passengerFormSubmitted() || passenger.get('lastName')?.touched || passenger.get('lastName')?.dirty) && passenger.get('lastName')?.invalid"\r
                        />\r
                        @if ((passengerFormSubmitted() || passenger.get('lastName')?.touched || passenger.get('lastName')?.dirty) && passenger.get('lastName')?.invalid) {\r
                          <span class="field-error">\r
                            @if (passenger.get('lastName')?.hasError('required')) {\r
                              Last name is required\r
                            } @else if (passenger.get('lastName')?.hasError('minlength')) {\r
                              Last name must be at least 2 characters\r
                            } @else {\r
                              Only English letters and spaces allowed\r
                            }\r
                          </span>\r
                        }\r
                      </div>\r
                    </div>\r
\r
                    <!-- Row 2: Demographics (Gender & Date of Birth) -->\r
                    <div class="pax-fields-row demo-row">\r
                      <!-- Gender -->\r
                      <div class="input-field col-gender">\r
                        <label>Gender <span class="req">*</span></label>\r
                        <div class="custom-select-container" appClickOutside (clickOutside)="closeSelectIfOpen('gender-' + i)">\r
                          <button\r
                            type="button"\r
                            class="custom-select-trigger"\r
                            [class.is-open]="openSelectKey() === 'gender-' + i"\r
                            [class.is-invalid]="(passengerFormSubmitted() || passenger.get('gender')?.touched || passenger.get('gender')?.dirty) && passenger.get('gender')?.invalid"\r
                            (click)="toggleSelect('gender-' + i, $event)"\r
                            aria-haspopup="listbox"\r
                          >\r
                            <span class="selected-val">{{ passenger.get('gender')?.value || 'Select' }}</span>\r
                            <svg class="chevron-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                              <polyline points="6 9 12 15 18 9"></polyline>\r
                            </svg>\r
                          </button>\r
\r
                          @if (openSelectKey() === 'gender-' + i) {\r
                            <div class="custom-select-menu" (click)="$event.stopPropagation()">\r
                              @for (opt of genderOptions; track opt) {\r
                                <div\r
                                  class="custom-select-option"\r
                                  [class.selected]="passenger.get('gender')?.value === opt"\r
                                  (click)="selectGender(i, opt)"\r
                                >\r
                                  <span>{{ opt }}</span>\r
                                  @if (passenger.get('gender')?.value === opt) {\r
                                    <svg class="check-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">\r
                                      <polyline points="20 6 9 17 4 12"></polyline>\r
                                    </svg>\r
                                  }\r
                                </div>\r
                              }\r
                            </div>\r
                          }\r
                        </div>\r
                        @if ((passengerFormSubmitted() || passenger.get('gender')?.touched || passenger.get('gender')?.dirty) && passenger.get('gender')?.invalid) {\r
                          <span class="field-error">Gender is required</span>\r
                        }\r
                      </div>\r
\r
                      <!-- Date of Birth -->\r
                      <div class="input-field col-dob">\r
                        <label>Date of Birth <span class="req">*</span></label>\r
                        <div class="custom-dob-container" appClickOutside (clickOutside)="closeSelectIfOpen('dob-' + i)">\r
                          <div\r
                            class="custom-dob-trigger"\r
                            [class.is-open]="openSelectKey() === 'dob-' + i"\r
                            [class.has-value]="!!passenger.get('dateOfBirth')?.value"\r
                            [class.is-invalid]="passengerFormSubmitted() && passenger.get('dateOfBirth')?.invalid"\r
                            (click)="openDobCalendar(i, passenger.get('dateOfBirth')?.value, $event)"\r
                            tabindex="0"\r
                            role="button"\r
                            aria-label="Select Date of Birth"\r
                          >\r
                            <div class="cal-icon-wrapper">\r
                              <svg class="cal-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>\r
                                <line x1="16" y1="2" x2="16" y2="6"></line>\r
                                <line x1="8" y1="2" x2="8" y2="6"></line>\r
                                <line x1="3" y1="10" x2="21" y2="10"></line>\r
                              </svg>\r
                            </div>\r
                            <div class="dob-value-wrap">\r
                              <span class="dob-display-text" [class.placeholder]="!passenger.get('dateOfBirth')?.value">\r
                                {{ formatDobDisplay(passenger.get('dateOfBirth')?.value) }}\r
                              </span>\r
                              @if (getDobAge(passenger.get('dateOfBirth')?.value); as age) {\r
                                <span class="dob-age-pill">{{ age }}</span>\r
                              }\r
                            </div>\r
                            <div class="trigger-actions">\r
                              @if (passenger.get('dateOfBirth')?.value) {\r
                                <button type="button" class="btn-clear-dob" (click)="clearDob(i, $event)" title="Clear date">\xD7</button>\r
                              }\r
                              <svg class="dob-chevron" [class.chevron-open]="openSelectKey() === 'dob-' + i" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                                <polyline points="6 9 12 15 18 9"></polyline>\r
                              </svg>\r
                            </div>\r
                          </div>\r
\r
                          @if (openSelectKey() === 'dob-' + i) {\r
                            <div class="dob-calendar-dropdown" (click)="$event.stopPropagation()">\r
                              <!-- View 1: DAYS VIEW -->\r
                              @if (dobViewMode() === 'days') {\r
                                <!-- DOB Calendar Header with View Switchers -->\r
                                <div class="dob-header">\r
                                  <button type="button" class="dob-nav-btn" (click)="prevDobMonth($event)" title="Previous Month">\r
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                                      <polyline points="15 18 9 12 15 6"></polyline>\r
                                    </svg>\r
                                  </button>\r
\r
                                  <div class="dob-view-switchers">\r
                                    <button type="button" class="dob-pill-btn" (click)="setDobViewMode('months', $event)" title="Select month">\r
                                      <span>{{ dobMonths[dobViewMonth()] }}</span>\r
                                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">\r
                                        <polyline points="6 9 12 15 18 9"></polyline>\r
                                      </svg>\r
                                    </button>\r
                                    <button type="button" class="dob-pill-btn" (click)="setDobViewMode('years', $event)" title="Select year">\r
                                      <span>{{ dobViewYear() }}</span>\r
                                      <span class="dob-pill-age">({{ getYearAge(dobViewYear()) }})</span>\r
                                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">\r
                                        <polyline points="6 9 12 15 18 9"></polyline>\r
                                      </svg>\r
                                    </button>\r
                                  </div>\r
\r
                                  <button type="button" class="dob-nav-btn" [disabled]="!canDobGoNext()" (click)="nextDobMonth($event)" title="Next Month">\r
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                                      <polyline points="9 18 15 12 9 6"></polyline>\r
                                    </svg>\r
                                  </button>\r
                                </div>\r
\r
                                <!-- Quick Decade Jump Chips -->\r
                                <div class="dob-decades-strip">\r
                                  @for (dec of dobDecades; track dec) {\r
                                    <button\r
                                      type="button"\r
                                      class="decade-chip"\r
                                      [class.active]="dobViewYear() >= dec && dobViewYear() < dec + 10"\r
                                      (click)="jumpDobDecade(dec, $event)"\r
                                      [title]="dec + 's: ' + getDecadeAgeRange(dec)"\r
                                    >\r
                                      <span class="dec-txt">{{ dec }}s</span>\r
                                      <span class="dec-age">({{ getDecadeAgeRange(dec) }})</span>\r
                                    </button>\r
                                  }\r
                                </div>\r
\r
                                <!-- Weekdays Header -->\r
                                <div class="dob-weekdays">\r
                                  @for (dayName of ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']; track dayName; let dIdx = $index) {\r
                                    <span class="dob-weekday" [class.weekend]="dIdx === 0 || dIdx === 6">{{ dayName }}</span>\r
                                  }\r
                                </div>\r
\r
                                <!-- Days Grid -->\r
                                <div class="dob-days-grid">\r
                                  @for (cell of dobDaysCells(); track $index) {\r
                                    @if (cell.dayNumber === null) {\r
                                      <span class="dob-day-cell empty"></span>\r
                                    } @else {\r
                                      <button\r
                                        type="button"\r
                                        class="dob-day-cell"\r
                                        [class.selected]="isDobSelected(i, cell.fullDateString)"\r
                                        [class.today]="cell.isToday"\r
                                        [class.disabled]="cell.isDisabled"\r
                                        [disabled]="cell.isDisabled"\r
                                        (click)="selectDobDate(i, cell.fullDateString)"\r
                                      >\r
                                        {{ cell.dayNumber }}\r
                                      </button>\r
                                    }\r
                                  }\r
                                </div>\r
                              }\r
\r
                              <!-- View 2: MONTHS GRID VIEW -->\r
                              @if (dobViewMode() === 'months') {\r
                                <div class="dob-mode-header">\r
                                  <button type="button" class="btn-mode-back" (click)="setDobViewMode('days', $event)">\r
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">\r
                                      <polyline points="15 18 9 12 15 6"></polyline>\r
                                    </svg>\r
                                    <span>Days</span>\r
                                  </button>\r
                                  <span class="mode-title">Select Month &bull; {{ dobViewYear() }}</span>\r
                                </div>\r
                                <div class="dob-months-grid">\r
                                  @for (m of dobMonths; track $index; let mIdx = $index) {\r
                                    <button\r
                                      type="button"\r
                                      class="month-cell-btn"\r
                                      [class.active]="dobViewMonth() === mIdx"\r
                                      (click)="pickDobMonth(mIdx, $event)"\r
                                    >\r
                                      {{ m.slice(0, 3) }}\r
                                    </button>\r
                                  }\r
                                </div>\r
                              }\r
\r
                              <!-- View 3: YEARS GRID VIEW -->\r
                              @if (dobViewMode() === 'years') {\r
                                <div class="dob-mode-header">\r
                                  <button type="button" class="btn-mode-back" (click)="setDobViewMode('days', $event)">\r
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">\r
                                      <polyline points="15 18 9 12 15 6"></polyline>\r
                                    </svg>\r
                                    <span>Days</span>\r
                                  </button>\r
                                  <span class="mode-title">Select Birth Year</span>\r
                                </div>\r
                                <div class="dob-years-scroll">\r
                                  <div class="dob-years-grid">\r
                                    @for (y of dobYears; track y) {\r
                                      <button\r
                                        type="button"\r
                                        class="year-cell-btn"\r
                                        [class.active]="dobViewYear() === y"\r
                                        (click)="pickDobYear(y, $event)"\r
                                        [title]="y + ' (' + getYearAge(y) + ')'"\r
                                      >\r
                                        <span class="y-num">{{ y }}</span>\r
                                        <span class="y-age">{{ getYearAge(y) }}</span>\r
                                      </button>\r
                                    }\r
                                  </div>\r
                                </div>\r
                              }\r
\r
                              <!-- DOB Calendar Footer -->\r
                              <div class="dob-footer">\r
                                <div class="dob-footer-info">\r
                                  @if (passenger.get('dateOfBirth')?.value; as dobVal) {\r
                                    <span class="dob-footer-selected">\r
                                      <strong>{{ formatDobDisplay(dobVal) }}</strong>\r
                                      @if (getDobAge(dobVal); as age) {\r
                                        <span class="dob-footer-age">({{ age }})</span>\r
                                      }\r
                                    </span>\r
                                  } @else {\r
                                    <span class="dob-footer-hint">Viewing: <strong>{{ dobMonths[dobViewMonth()].slice(0, 3) }} {{ dobViewYear() }}</strong> <span class="view-age">({{ getYearAge(dobViewYear()) }})</span></span>\r
                                  }\r
                                </div>\r
                                <div class="dob-footer-actions">\r
                                  @if (passenger.get('dateOfBirth')?.value) {\r
                                    <button type="button" class="btn-dob-clear" (click)="clearDob(i, $event)">Clear</button>\r
                                  }\r
                                  <button type="button" class="btn-dob-apply" (click)="closeSelects()">Done</button>\r
                                </div>\r
                              </div>\r
                            </div>\r
                          }\r
                        </div>\r
                        @if ((passengerFormSubmitted() || passenger.get('dateOfBirth')?.touched) && passenger.get('dateOfBirth')?.invalid) {\r
                          <span class="field-error">DOB required</span>\r
                        }\r
                      </div>\r
                    </div>\r
                  </div>\r
                </div>\r
              }\r
            </div>\r
          </form>\r
          </div>\r
        </div>\r
\r
        <!-- GST Details Form Card (Corporate & Business Invoicing) - Compact UI -->\r
        <div class="card gst-form-card compact-gst" id="gst-details-section">\r
          <form [formGroup]="gstForm" class="gst-reactive-form">\r
            <!-- Compact Header Bar (Collapsible) -->\r
            <div\r
              class="gst-card-header"\r
              [class.header-collapsed]="isGstDetailsCollapsed()"\r
              (click)="toggleGstDetailsCollapse()"\r
              (keydown.enter)="toggleGstDetailsCollapse()"\r
              (keydown.space)="toggleGstDetailsCollapse(); $event.preventDefault()"\r
              role="button"\r
              tabindex="0"\r
              [attr.aria-expanded]="!isGstDetailsCollapsed()"\r
            >\r
              <div class="header-left">\r
                <div class="header-icon-box gst-icon">\r
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">\r
                    <rect x="2" y="7" width="20" height="14" rx="2"></rect>\r
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>\r
                  </svg>\r
                </div>\r
                <div class="header-text">\r
                  <div class="title-row">\r
                    <h3>GST Details</h3>\r
                    <span class="business-pill">Corporate / ITC</span>\r
                  </div>\r
                  <span class="header-sub">Claim up to 18% Input Tax Credit on business bookings</span>\r
                </div>\r
              </div>\r
              <div class="header-collapse-trigger" aria-label="Toggle GST Details">\r
                <span class="collapse-chevron" [class.is-open]="!isGstDetailsCollapsed()">\r
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">\r
                    <polyline points="6 9 12 15 18 9"></polyline>\r
                  </svg>\r
                </span>\r
              </div>\r
            </div>\r
\r
            <!-- GST Inputs Section (Collapsible) -->\r
            <div class="collapsible-card-body" [class.is-collapsed]="isGstDetailsCollapsed()" [hidden]="isGstDetailsCollapsed()">\r
              <div class="gst-inputs-container">\r
              <div class="gst-fields-grid">\r
                <!-- 1. GSTIN* -->\r
                <div class="input-field col-gstin">\r
                  <label for="gstinInput" class="label-with-info">\r
                    <span class="label-text">GSTIN <span class="req">*</span></span>\r
                    <span class="info-circle-btn" tabindex="0" title="15-digit alphanumeric GST registration number" aria-label="15-digit alphanumeric GST registration number">\r
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">\r
                        <circle cx="12" cy="12" r="10"></circle>\r
                        <line x1="12" y1="16" x2="12" y2="12"></line>\r
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>\r
                      </svg>\r
                      <span class="tooltip-bubble">15-digit alphanumeric GST registration number</span>\r
                    </span>\r
                  </label>\r
                  <div class="input-icon-wrap">\r
                    <svg class="field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <rect x="3" y="4" width="18" height="16" rx="3"></rect>\r
                      <line x1="7" y1="8" x2="17" y2="8"></line>\r
                      <line x1="7" y1="12" x2="12" y2="12"></line>\r
                    </svg>\r
                    <input\r
                      id="gstinInput"\r
                      type="text"\r
                      formControlName="gstin"\r
                      placeholder="e.g. 07AAAAA0000A1Z5"\r
                      maxlength="15"\r
                      (input)="onGstinInput($event)"\r
                      [class.is-invalid]="(gstFormSubmitted() || gstForm.get('gstin')?.touched || gstForm.get('gstin')?.dirty) && gstForm.get('gstin')?.invalid"\r
                    />\r
                  </div>\r
                  @if ((gstFormSubmitted() || gstForm.get('gstin')?.touched || gstForm.get('gstin')?.dirty) && gstForm.get('gstin')?.invalid) {\r
                    <span class="field-error">Enter a valid 15-character GSTIN (e.g. 07AAAAA0000A1Z5)</span>\r
                  }\r
                </div>\r
\r
                <!-- 2. Name* -->\r
                <div class="input-field col-company-name">\r
                  <label for="gstCompanyName">Name <span class="req">*</span></label>\r
                  <div class="input-icon-wrap">\r
                    <svg class="field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <path d="M3 21h18"></path>\r
                      <path d="M5 21V7l8-4v18"></path>\r
                      <path d="M19 21V11l-6-4"></path>\r
                      <path d="M9 9v.01"></path>\r
                      <path d="M9 12v.01"></path>\r
                      <path d="M9 15v.01"></path>\r
                      <path d="M9 18v.01"></path>\r
                    </svg>\r
                    <input\r
                      id="gstCompanyName"\r
                      type="text"\r
                      formControlName="companyName"\r
                      placeholder="e.g. Acme Technologies Private Limited"\r
                      [class.is-invalid]="(gstFormSubmitted() || gstForm.get('companyName')?.touched || gstForm.get('companyName')?.dirty) && gstForm.get('companyName')?.invalid"\r
                    />\r
                  </div>\r
                  @if ((gstFormSubmitted() || gstForm.get('companyName')?.touched || gstForm.get('companyName')?.dirty) && gstForm.get('companyName')?.invalid) {\r
                    <span class="field-error">\r
                      @if (gstForm.get('companyName')?.hasError('required')) {\r
                        Registered company name is required\r
                      } @else if (gstForm.get('companyName')?.hasError('minlength')) {\r
                        Company name must be at least 2 characters\r
                      } @else {\r
                        Enter a valid company name\r
                      }\r
                    </span>\r
                  }\r
                </div>\r
\r
                <!-- 3. GST Address* -->\r
                <div class="input-field col-address">\r
                  <label for="gstAddress">GST Address <span class="req">*</span></label>\r
                  <div class="input-icon-wrap">\r
                    <svg class="field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>\r
                      <circle cx="12" cy="10" r="3"></circle>\r
                    </svg>\r
                    <input\r
                      id="gstAddress"\r
                      type="text"\r
                      formControlName="companyAddress"\r
                      placeholder="e.g. Plot 42, Cyber City, Sector 29, Gurugram, Haryana - 122002"\r
                      [class.is-invalid]="(gstFormSubmitted() || gstForm.get('companyAddress')?.touched || gstForm.get('companyAddress')?.dirty) && gstForm.get('companyAddress')?.invalid"\r
                    />\r
                  </div>\r
                  @if ((gstFormSubmitted() || gstForm.get('companyAddress')?.touched || gstForm.get('companyAddress')?.dirty) && gstForm.get('companyAddress')?.invalid) {\r
                    <span class="field-error">\r
                      @if (gstForm.get('companyAddress')?.hasError('required')) {\r
                        Registered GST office address is required\r
                      } @else if (gstForm.get('companyAddress')?.hasError('minlength')) {\r
                        Address must be at least 5 characters\r
                      } @else {\r
                        Enter a valid registered address\r
                      }\r
                    </span>\r
                  }\r
                </div>\r
\r
                <!-- 4. GST Contact* -->\r
                <div class="input-field col-contact">\r
                  <label>GST Contact <span class="req">*</span></label>\r
                  <app-phone-input\r
                    placeholder="10-digit registered contact"\r
                    [(countryCode)]="gstContactCountryCode"\r
                    [(phoneNumber)]="gstContactPhone"\r
                    (phoneNumberChange)="onGstPhoneChange($event)"\r
                    (blurred)="onGstPhoneBlur()"\r
                    [hasError]="(gstFormSubmitted() || !!gstForm.get('contactNumber')?.touched || !!gstForm.get('contactNumber')?.dirty) && (!gstContactPhone() || !isPhoneValid(gstContactPhone()))"\r
                  />\r
                  @if ((gstFormSubmitted() || gstForm.get('contactNumber')?.touched || gstForm.get('contactNumber')?.dirty) && (!gstContactPhone() || !isPhoneValid(gstContactPhone()))) {\r
                    <span class="field-error">\r
                      @if (!gstContactPhone()) {\r
                        Registered business contact number is required\r
                      } @else {\r
                        Enter a valid 10-digit contact number starting with 6-9\r
                      }\r
                    </span>\r
                  }\r
                </div>\r
              </div>\r
            </div>\r
            </div>\r
          </form>\r
        </div>\r
      } @else if (activeMainStep() === 'addons') {\r
        <!-- STEP 3: CUSTOMIZE YOUR FLIGHT (ADD-ON SERVICES) -->\r
        <div class="card addons-container-card" id="addons-container-card">\r
          <div class="addons-nav-header">\r
            <div class="addons-nav-title addons-title-row">\r
              <h3>Customize Your Flight (Add-on Services)</h3>\r
              <span\r
                class="addons-info-trigger"\r
                tabindex="0"\r
                aria-label="Pre-book baggage, meals and check fare rules before proceeding to Seat Selection"\r
              >\r
                <span class="info-icon-circle">i</span>\r
                <span class="addons-info-tooltip">\r
                  Pre-book baggage, meals &amp; check fare rules before proceeding to Seat Selection\r
                </span>\r
              </span>\r
            </div>\r
          </div>\r
\r
          @if (tabValidationMessage(); as msg) {\r
            <div class="tab-validation-banner">\r
              <span class="banner-icon">\u26A0\uFE0F</span>\r
              <div class="banner-text">\r
                <strong>Review Required:</strong> {{ msg }}\r
              </div>\r
            </div>\r
          }\r
\r
          <!-- Tab Navigation Strip -->\r
          <div class="mmt-tab-nav">\r
            <!-- TAB 1: Excess Baggage -->\r
            <button\r
              type="button"\r
              class="tab-btn"\r
              [class.active]="activeTab() === 'baggage'"\r
              (click)="switchAddonTab('baggage')"\r
            >\r
              <span class="tab-icon">\u{1F9F3}</span>\r
              <div class="tab-text">\r
                <strong class="tab-title">Excess Baggage</strong>\r
                <span class="tab-subtext">\r
                  @if (selectedBaggageCount() > 0) {\r
                    {{ selectedBaggageCount() }} pax (+{{ baggagePrice() | currencyFormat }})\r
                  } @else if (isPriceRequestLoading()) {\r
                    Checking live rates...\r
                  } @else if (baggageOptions().length > 0) {\r
                    {{ baggageOptions().length }} options available\r
                  } @else {\r
                    {{ includedBaggage().checkIn }} included\r
                  }\r
                </span>\r
              </div>\r
            </button>\r
\r
            <!-- TAB 2: In-flight Meals -->\r
            <button\r
              type="button"\r
              class="tab-btn"\r
              [class.active]="activeTab() === 'meals'"\r
              (click)="switchAddonTab('meals')"\r
            >\r
              <span class="tab-icon">\u{1F371}</span>\r
              <div class="tab-text">\r
                <strong class="tab-title">In-flight Meals</strong>\r
                <span class="tab-subtext">\r
                  @if (selectedMealCount() > 0) {\r
                    {{ selectedMealCount() }} meal{{ selectedMealCount() > 1 ? 's' : '' }} (+{{ mealPrice() | currencyFormat }})\r
                  } @else {\r
                    Pre-book fresh snacks\r
                  }\r
                </span>\r
              </div>\r
            </button>\r
\r
            <!-- TAB 3: Fare Rules & Policy -->\r
            <button\r
              type="button"\r
              class="tab-btn"\r
              [class.active]="activeTab() === 'rules'"\r
              (click)="switchAddonTab('rules')"\r
            >\r
              <span class="tab-icon">\u{1F4CB}</span>\r
              <div class="tab-text">\r
                <strong class="tab-title">Fare Rules &amp; Policy</strong>\r
                <span class="tab-subtext">Cancellation &amp; Change</span>\r
              </div>\r
            </button>\r
          </div>\r
\r
          <!-- Tab 1: Excess Baggage (Separate Reusable UI for TBO & UAPI) -->\r
          @if (activeTab() === 'baggage') {\r
            <div class="tab-content baggage-tab-content">\r
              <!-- Round Trip Sector Selector Tabs (when return flight exists) -->\r
              @if (returnFlight(); as ret) {\r
                <div class="sector-tabs-bar">\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'onward'"\r
                    (click)="activeAddonSector.set('onward')"\r
                  >\r
                    <span>\u{1F6EB} Onward: {{ f.segments[0].departureAirport.code }} &rarr; {{ f.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isOnwardUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'return'"\r
                    (click)="activeAddonSector.set('return')"\r
                  >\r
                    <span>\u{1F6EC} Return: {{ ret.segments[0].departureAirport.code }} &rarr; {{ ret.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isReturnUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                </div>\r
              }\r
\r
              <!-- Onward Flight Baggage (TBO vs UAPI separate reusable component) -->\r
              @if (activeAddonSector() === 'onward') {\r
                @if (isOnwardUapi()) {\r
                  <app-uapi-baggage-selection\r
                    [optionalServices]="onwardUapiOptionalServices()"\r
                    [passengers]="passengersList()"\r
                    [includedBaggageFallback]="includedBaggage()"\r
                    [(assignedBaggage)]="selectedBaggageMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: f.segments[0].flightNumber,\r
                      airlineCode: f.segments[0].airlineCode,\r
                      airlineName: f.segments[0].airlineName,\r
                      origin: f.segments[0].departureAirport.code,\r
                      destination: f.segments[0].arrivalAirport.code\r
                    }"\r
                    (baggageSelectionChanged)="onUapiBaggageChanged($event)"\r
                  />\r
                } @else {\r
                  <app-tbo-baggage-selection\r
                    [baggageData]="flightSsr()?.Baggage"\r
                    [passengers]="passengersList()"\r
                    [includedBaggage]="includedBaggage()"\r
                    [(assignedBaggage)]="selectedBaggageMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: f.segments[0].flightNumber,\r
                      airlineCode: f.segments[0].airlineCode,\r
                      airlineName: f.segments[0].airlineName,\r
                      origin: f.segments[0].departureAirport.code,\r
                      destination: f.segments[0].arrivalAirport.code\r
                    }"\r
                    (baggageSelectionChanged)="onTboBaggageChanged($event)"\r
                  />\r
                }\r
              }\r
\r
              <!-- Return Flight Baggage (TBO vs UAPI separate reusable component) -->\r
              @if (activeAddonSector() === 'return' && returnFlight(); as ret) {\r
                @if (isReturnUapi()) {\r
                  <app-uapi-baggage-selection\r
                    [optionalServices]="returnUapiOptionalServices()"\r
                    [passengers]="passengersList()"\r
                    [includedBaggageFallback]="returnIncludedBaggage()"\r
                    [(assignedBaggage)]="selectedReturnBaggageMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: ret.segments[0].flightNumber,\r
                      airlineCode: ret.segments[0].airlineCode,\r
                      airlineName: ret.segments[0].airlineName,\r
                      origin: ret.segments[0].departureAirport.code,\r
                      destination: ret.segments[0].arrivalAirport.code\r
                    }"\r
                    (baggageSelectionChanged)="onReturnUapiBaggageChanged($event)"\r
                  />\r
                } @else {\r
                  <app-tbo-baggage-selection\r
                    [baggageData]="returnFlightSsr()?.Baggage"\r
                    [passengers]="passengersList()"\r
                    [includedBaggage]="returnIncludedBaggage()"\r
                    [(assignedBaggage)]="selectedReturnBaggageMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: ret.segments[0].flightNumber,\r
                      airlineCode: ret.segments[0].airlineCode,\r
                      airlineName: ret.segments[0].airlineName,\r
                      origin: ret.segments[0].departureAirport.code,\r
                      destination: ret.segments[0].arrivalAirport.code\r
                    }"\r
                    (baggageSelectionChanged)="onReturnTboBaggageChanged($event)"\r
                  />\r
                }\r
              }\r
\r
              <!-- Tab Bottom Navigation -->\r
              <div class="tab-bottom-nav">\r
                <div class="tab-progress-hint">\r
                  <span class="hint-dot">\u25CF</span> Step 1 of 3: Excess Baggage Reviewed\r
                </div>\r
                <div class="tab-nav-actions">\r
                  <button type="button" class="btn-tab-nav next" (click)="goToNextAddonTab('meals')">\r
                    Continue to In-flight Meals &rarr;\r
                  </button>\r
                </div>\r
              </div>\r
            </div>\r
          }\r
\r
          <!-- Tab 2: In-flight Meals (Separate Reusable UI for TBO & UAPI) -->\r
          @if (activeTab() === 'meals') {\r
            <div class="tab-content meals-tab-content">\r
              <!-- Round Trip Sector Selector Tabs (when return flight exists) -->\r
              @if (returnFlight(); as ret) {\r
                <div class="sector-tabs-bar">\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'onward'"\r
                    (click)="activeAddonSector.set('onward')"\r
                  >\r
                    <span>\u{1F6EB} Onward: {{ f.segments[0].departureAirport.code }} &rarr; {{ f.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isOnwardUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'return'"\r
                    (click)="activeAddonSector.set('return')"\r
                  >\r
                    <span>\u{1F6EC} Return: {{ ret.segments[0].departureAirport.code }} &rarr; {{ ret.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isReturnUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                </div>\r
              }\r
\r
              <!-- Onward Flight Meals (TBO vs UAPI separate reusable component) -->\r
              @if (activeAddonSector() === 'onward') {\r
                @if (isOnwardUapi()) {\r
                  <app-uapi-meal-selection\r
                    [optionalServices]="onwardUapiOptionalServices()"\r
                    [passengers]="passengersList()"\r
                    [(assignedMeals)]="selectedMealMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: f.segments[0].flightNumber,\r
                      airlineCode: f.segments[0].airlineCode,\r
                      airlineName: f.segments[0].airlineName,\r
                      origin: f.segments[0].departureAirport.code,\r
                      destination: f.segments[0].arrivalAirport.code\r
                    }"\r
                    (mealSelectionChanged)="onUapiMealChanged($event)"\r
                  />\r
                } @else {\r
                  <app-tbo-meal-selection\r
                    [mealsData]="flightSsr()?.MealDynamic || flightSsr()?.Meal"\r
                    [passengers]="passengersList()"\r
                    [(assignedMeals)]="selectedMealMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: f.segments[0].flightNumber,\r
                      airlineCode: f.segments[0].airlineCode,\r
                      airlineName: f.segments[0].airlineName,\r
                      origin: f.segments[0].departureAirport.code,\r
                      destination: f.segments[0].arrivalAirport.code\r
                    }"\r
                    (mealSelectionChanged)="onTboMealChanged($event)"\r
                  />\r
                }\r
              }\r
\r
              <!-- Return Flight Meals (TBO vs UAPI separate reusable component) -->\r
              @if (activeAddonSector() === 'return' && returnFlight(); as ret) {\r
                @if (isReturnUapi()) {\r
                  <app-uapi-meal-selection\r
                    [optionalServices]="returnUapiOptionalServices()"\r
                    [passengers]="passengersList()"\r
                    [(assignedMeals)]="selectedReturnMealMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: ret.segments[0].flightNumber,\r
                      airlineCode: ret.segments[0].airlineCode,\r
                      airlineName: ret.segments[0].airlineName,\r
                      origin: ret.segments[0].departureAirport.code,\r
                      destination: ret.segments[0].arrivalAirport.code\r
                    }"\r
                    (mealSelectionChanged)="onReturnUapiMealChanged($event)"\r
                  />\r
                } @else {\r
                  <app-tbo-meal-selection\r
                    [mealsData]="returnFlightSsr()?.MealDynamic || returnFlightSsr()?.Meal"\r
                    [passengers]="passengersList()"\r
                    [(assignedMeals)]="selectedReturnMealMap"\r
                    [isLoading]="isPriceRequestLoading()"\r
                    [flightMeta]="{\r
                      flightNumber: ret.segments[0].flightNumber,\r
                      airlineCode: ret.segments[0].airlineCode,\r
                      airlineName: ret.segments[0].airlineName,\r
                      origin: ret.segments[0].departureAirport.code,\r
                      destination: ret.segments[0].arrivalAirport.code\r
                    }"\r
                    (mealSelectionChanged)="onReturnTboMealChanged($event)"\r
                  />\r
                }\r
              }\r
\r
              <!-- Tab Bottom Navigation -->\r
              <div class="tab-bottom-nav">\r
                <button type="button" class="btn-tab-nav prev" (click)="goToNextAddonTab('baggage')">\r
                  &larr; Back to Baggage\r
                </button>\r
                <div class="tab-progress-hint">\r
                  <span class="hint-dot">\u25CF</span> Step 2 of 3: In-flight Meals Reviewed\r
                </div>\r
                <div class="tab-nav-actions">\r
                  <button type="button" class="btn-tab-nav next" (click)="goToNextAddonTab('rules')">\r
                    Continue to Fare Rules &rarr;\r
                  </button>\r
                </div>\r
              </div>\r
            </div>\r
          }\r
\r
          <!-- Tab 3: Fare Rules & Policies -->\r
          @if (activeTab() === 'rules') {\r
            <div class="tab-content rules-tab-content">\r
              <!-- Sector Switcher for Round Trip (Onward vs Return) -->\r
              @if (returnFlight(); as ret) {\r
                <div class="sector-tabs-bar">\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'onward'"\r
                    (click)="activeAddonSector.set('onward')"\r
                  >\r
                    <span>\u{1F6EB} Onward: {{ f.segments[0].departureAirport.code }} &rarr; {{ f.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isOnwardUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                  <button\r
                    type="button"\r
                    class="btn-sector-tab"\r
                    [class.active]="activeAddonSector() === 'return'"\r
                    (click)="activeAddonSector.set('return')"\r
                  >\r
                    <span>\u{1F6EC} Return: {{ ret.segments[0].departureAirport.code }} &rarr; {{ ret.segments[0].arrivalAirport.code }}</span>\r
                    <span class="sector-badge">{{ isReturnUapi() ? 'UAPI' : 'TBO' }}</span>\r
                  </button>\r
                </div>\r
              }\r
\r
              @if (activeRulesFlight(); as rf) {\r
                <div class="tab-banner">\r
                  <div class="banner-text">\r
                    <h4>\r
                      {{ activeAddonSector() === 'return' ? 'Return' : 'Onward' }} Cancellation &amp; Date Change Policy\r
                    </h4>\r
                    <p>\r
                      Live airline fare rules for {{ rf.segments[0].airlineName }} {{ rf.segments[0].flightNumber }}\r
                      ({{ rf.segments[0].departureAirport.code }} &rarr; {{ rf.segments[0].arrivalAirport.code }} \u2022\r
                      Fare Basis: {{ activeFareRule()?.FareRules?.[0]?.FareBasisCode || rf.fareClass || 'Standard' }})\r
                    </p>\r
                  </div>\r
                </div>\r
              }\r
\r
              <div class="rules-table-container">\r
                <div class="rules-card">\r
                  <h4 class="rule-title">Cancellation Charges (Per Passenger)</h4>\r
                  <table class="policy-table">\r
                    <thead>\r
                      <tr>\r
                        <th>Timeframe Before Departure</th>\r
                        <th>Airline Cancellation Fee</th>\r
                        <th>Refund Eligibility</th>\r
                      </tr>\r
                    </thead>\r
                    <tbody>\r
                      @for (rule of cancellationRules(); track $index) {\r
                        <tr>\r
                          <td>{{ formatRuleTimeframe(rule) }}</td>\r
                          <td class="fee-text">{{ rule.Details }}</td>\r
                          <td>\r
                            <span class="status-pill partial">Partial Refund</span>\r
                          </td>\r
                        </tr>\r
                      }\r
                      @empty {\r
                        <tr>\r
                          <td colspan="3" class="text-muted">Cancellation rules are not available at the moment. Standard airline rules apply.</td>\r
                        </tr>\r
                      }\r
                    </tbody>\r
                  </table>\r
                </div>\r
\r
                <div class="rules-card" style="margin-top: 1.5rem;">\r
                  <h4 class="rule-title">Date Change / Rescheduling Charges (Per Passenger)</h4>\r
                  <table class="policy-table">\r
                    <thead>\r
                      <tr>\r
                        <th>Timeframe Before Departure</th>\r
                        <th>Airline Reschedule Fee</th>\r
                        <th>Fare Difference</th>\r
                      </tr>\r
                    </thead>\r
                    <tbody>\r
                      @for (rule of reissueRules(); track $index) {\r
                        <tr>\r
                          <td>{{ formatRuleTimeframe(rule) }}</td>\r
                          <td class="fee-text">{{ rule.Details }}</td>\r
                          <td>Applicable if new flight fare is higher</td>\r
                        </tr>\r
                      }\r
                      @empty {\r
                        <tr>\r
                          <td colspan="3" class="text-muted">Reschedule rules are not available at the moment. Standard airline rules apply.</td>\r
                        </tr>\r
                      }\r
                    </tbody>\r
                  </table>\r
                </div>\r
\r
                @if (fareRuleDetailHtml()) {\r
                  <div class="rules-card detailed-terms-card" style="margin-top: 1.5rem;">\r
                    <h4 class="rule-title">Official Airline Fare Rules &amp; Sector Penalties</h4>\r
                    <div class="detailed-fare-html" [innerHTML]="fareRuleDetailHtml()"></div>\r
                  </div>\r
                }\r
              </div>\r
\r
              <!-- Tab Bottom Navigation -->\r
              <div class="tab-bottom-nav">\r
                <button type="button" class="btn-tab-nav prev" (click)="goToNextAddonTab('meals')">\r
                  &larr; Back to Meals\r
                </button>\r
                <div class="tab-progress-hint">\r
                  <span class="hint-dot">\u25CF</span> Step 3 of 3: Fare Policies Reviewed\r
                </div>\r
                <div class="tab-nav-actions">\r
                  <button\r
                    type="button"\r
                    class="btn-tab-nav proceed"\r
                    (click)="proceedToPassengerDetails()"\r
                    [disabled]="!isReviewFormValid()"\r
                    [title]="!isReviewFormValid() ? 'Please fill all required traveller and GST details to proceed' : 'Proceed to Seat Selection'"\r
                  >\r
                    Proceed to Seat Selection &rarr;\r
                  </button>\r
                </div>\r
              </div>\r
            </div>\r
          }\r
        </div>\r
      }\r
      </div>\r
\r
      <!-- Right Column: Shared Fare Summary & Timer Sidebar -->\r
      <div class="sidebar-column">\r
        <app-fare-summary-sidebar\r
          title="Fare Summary"\r
          badgeText="1 Adult"\r
          baseFareLabel="Base Fare (1 Adult)"\r
          [baseFare]="baseFare()"\r
          [taxes]="taxes()"\r
          [taxBreakup]="taxBreakup()"\r
          [baggagePrice]="baggagePrice()"\r
          [selectedBaggageCount]="selectedBaggageCount()"\r
          [mealPrice]="mealPrice()"\r
          [selectedMealCount]="selectedMealCount()"\r
          [specialServices]="selectedSpecialServices()"\r
          [addonSegments]="addonSegmentsList()"\r
          [showCoupon]="true"\r
          [appliedCoupon]="appliedCoupon()"\r
          [couponDiscount]="couponDiscount()"\r
          [couponMessage]="couponMessage()"\r
          [grandTotal]="grandTotal()"\r
          (applyCouponRequest)="applyCoupon($event)"\r
          (removeCouponRequest)="removeCoupon()"\r
        >\r
          <!-- Proceed Box with Stepper Controls -->\r
          <div class="proceed-box" fare-actions>\r
            @if (tabValidationMessage(); as msg) {\r
              <div class="sidebar-warning-note">\r
                <span>\u26A0\uFE0F {{ msg }}</span>\r
              </div>\r
            }\r
            @if (activeMainStep() === 'review') {\r
              <div class="sidebar-main-action">\r
                <button\r
                  type="button"\r
                  class="btn-proceed-main"\r
                  (click)="onNextStep()"\r
                  [class.btn-disabled]="!isReviewFormValid()"\r
                  [title]="!isReviewFormValid() ? 'Please fill all required traveller and GST details to proceed' : 'Continue to Add-on Services'"\r
                >\r
                  <span>CONTINUE TO ADD-ONS</span>\r
                  <svg class="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\r
                    <line x1="5" y1="12" x2="19" y2="12"></line>\r
                    <polyline points="12 5 19 12 12 19"></polyline>\r
                  </svg>\r
                </button>\r
              </div>\r
            } @else {\r
              <div class="sidebar-stepper-controls">\r
                @if (activeMainStep() !== 'review') {\r
                  <button\r
                    type="button"\r
                    class="btn-sidebar-prev"\r
                    (click)="onPrevStep()"\r
                    [title]="getPrevStepTitle()"\r
                  >\r
                    <svg class="btn-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\r
                      <line x1="19" y1="12" x2="5" y2="12"></line>\r
                      <polyline points="12 19 5 12 12 5"></polyline>\r
                    </svg>\r
                    <span>{{ getPrevStepShortLabel() }}</span>\r
                  </button>\r
                }\r
                <button\r
                  type="button"\r
                  class="btn-sidebar-next"\r
                  (click)="onNextStep()"\r
                  [disabled]="!isReviewFormValid()"\r
                  [class.unlocked]="activeTab() === 'rules' && allAddonTabsVisited()"\r
                  [title]="getNextStepTitle()"\r
                >\r
                  <span>{{ getSidebarNextLabel() }}</span>\r
                  <svg class="btn-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\r
                    <line x1="5" y1="12" x2="19" y2="12"></line>\r
                    <polyline points="12 5 19 12 12 19"></polyline>\r
                  </svg>\r
                </button>\r
              </div>\r
            }\r
            @if (!allAddonTabsVisited()) {\r
              <span class="reassurance-tag warning-text">\u26A1 Mandatory: Visit all 3 add-on tabs ({{ visitedTabCount() }}/3 visited)</span>\r
            } @else {\r
              <span class="reassurance-tag">\u{1F512} 100% Safe &amp; Secure 256-bit SSL Checkout</span>\r
            }\r
          </div>\r
        </app-fare-summary-sidebar>\r
      </div>\r
    </div>\r
  }\r
\r
  <!-- Fare Unavailable / Session Expired Modal (Triggered when makePriceRequest returns onward: null or failure) -->\r
  @if (showFareFailedModal()) {\r
    <div class="fare-failed-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="fare-modal-title">\r
      <div class="fare-failed-modal-card">\r
        <!-- Close Button -->\r
        <button\r
          type="button"\r
          class="modal-close-btn"\r
          (click)="returnToSearch()"\r
          aria-label="Close and return to search"\r
        >\r
          \u2715\r
        </button>\r
\r
        <!-- Top Alert Banner -->\r
        <div class="modal-top-accent">\r
          <div class="modal-icon-wrapper">\r
            <span class="alert-icon">\u26A0\uFE0F</span>\r
          </div>\r
        </div>\r
\r
        <div class="modal-body">\r
          <h3 id="fare-modal-title" class="modal-title">Session Expired</h3>\r
          \r
          <p class="modal-desc">\r
            Your flight booking session has expired. Fares and seat availability are refreshed in real time by the airline.\r
          </p>\r
\r
          <div class="modal-session-box">\r
            <div class="session-status-badge">\r
              <span class="dot-expired">\u25CF</span>\r
              <strong>Session Expired</strong>\r
            </div>\r
            <p class="session-status-sub">Please search again to fetch the latest live fares and available seats.</p>\r
          </div>\r
\r
          <!-- Auto Redirect Countdown Pill -->\r
          <div class="modal-countdown-strip">\r
            <span class="timer-icon">\u23F1\uFE0F</span>\r
            <span>Returning to search in <strong>{{ redirectCountdown() }}s</strong></span>\r
          </div>\r
\r
          <!-- Actions -->\r
          <div class="modal-actions">\r
            <button\r
              type="button"\r
              class="btn-modal-primary"\r
              (click)="returnToSearch()"\r
            >\r
              <span class="btn-icon">\u2190</span> Search Again\r
            </button>\r
            <button\r
              type="button"\r
              class="btn-modal-secondary"\r
              (click)="goToNewSearch()"\r
            >\r
              Modify Search\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  }\r
</div>\r
`, styles: ['/* src/app/features/flights/round-trip-details/round-trip-details.component.scss */\n.flight-details-container {\n  max-width: 1200px;\n  margin: 1.5rem auto 3rem;\n  padding: 0 1rem;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n  color: #1e293b;\n}\n.flight-details-container .mmt-stepper-wrapper {\n  position: sticky;\n  top: 56px;\n  z-index: 500;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 0.65rem 1rem;\n  margin-left: -1rem;\n  margin-right: -1rem;\n  margin-top: -0.65rem;\n  margin-bottom: 1.25rem;\n  background: var(--bg-main, #f2f5f8);\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.06);\n  transition: box-shadow 0.2s ease;\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.7rem 1.15rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav:hover:not(:disabled) {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav:active:not(:disabled) {\n  transform: translateY(0);\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav.prev {\n  color: #475569;\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav.prev:hover:not(:disabled) {\n  border-color: #64748b;\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav.next {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: 1px solid var(--color-primary-dark);\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav.next:hover:not(:disabled) {\n  background: var(--primary-gradient);\n  box-shadow: var(--shadow-hover);\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav:disabled,\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav.btn-disabled {\n  opacity: 0.75;\n  cursor: pointer;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.flight-details-container .mmt-stepper-wrapper .btn-stepper-nav .nav-arrow {\n  font-size: 1.05rem;\n  line-height: 1;\n}\n.flight-details-container .mmt-stepper-wrapper .mmt-stepper-bar {\n  flex: 1;\n  margin-bottom: 0;\n}\n@media (max-width: 820px) {\n  .flight-details-container .mmt-stepper-wrapper {\n    flex-wrap: wrap;\n  }\n  .flight-details-container .mmt-stepper-wrapper .mmt-stepper-bar {\n    order: -1;\n    width: 100%;\n    overflow-x: auto;\n  }\n  .flight-details-container .mmt-stepper-wrapper .btn-stepper-nav {\n    flex: 1;\n    justify-content: center;\n  }\n}\n.flight-details-container .mmt-stepper-bar {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.85rem 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container .mmt-stepper-bar .step {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .mmt-stepper-bar .step .step-num {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  background: #f1f5f9;\n  color: #64748b;\n}\n.flight-details-container .mmt-stepper-bar .step .step-label {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.flight-details-container .mmt-stepper-bar .step.completed .step-num {\n  background: #10b981;\n  color: #ffffff;\n}\n.flight-details-container .mmt-stepper-bar .step.completed .step-label {\n  color: #10b981;\n}\n.flight-details-container .mmt-stepper-bar .step.active .step-num {\n  background: var(--color-primary);\n  color: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent);\n}\n.flight-details-container .mmt-stepper-bar .step.active .step-label {\n  color: #0f172a;\n  font-weight: 700;\n}\n.flight-details-container .mmt-stepper-bar .step.disabled {\n  opacity: 0.5;\n  cursor: not-allowed !important;\n  pointer-events: auto !important;\n}\n.flight-details-container .mmt-stepper-bar .step.disabled .step-label {\n  color: #94a3b8 !important;\n}\n.flight-details-container .mmt-stepper-bar .step.disabled .step-num {\n  background: #e2e8f0 !important;\n  color: #94a3b8 !important;\n  border-color: #cbd5e1 !important;\n}\n.flight-details-container .mmt-stepper-bar .step-divider {\n  width: 40px;\n  height: 2px;\n  background: #e2e8f0;\n}\n.flight-details-container .mmt-stepper-bar .step-divider.active {\n  background: var(--color-primary);\n}\n.flight-details-container .details-layout {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 1.5rem;\n  align-items: stretch;\n}\n@media (max-width: 960px) {\n  .flight-details-container .details-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .review-step-footer-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem 1.5rem;\n  margin-top: 1.5rem;\n  background: #f8fafc;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 12px;\n  flex-wrap: wrap;\n}\n.flight-details-container .review-step-footer-card .footer-hint {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n}\n.flight-details-container .review-step-footer-card .footer-hint .hint-icon {\n  font-size: 1.6rem;\n  flex-shrink: 0;\n}\n.flight-details-container .review-step-footer-card .footer-hint .hint-text strong {\n  display: block;\n  font-size: 0.95rem;\n  color: #0f172a;\n  margin-bottom: 2px;\n}\n.flight-details-container .review-step-footer-card .footer-hint .hint-text p {\n  margin: 0;\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.flight-details-container .review-step-footer-card .btn-continue-to-addons {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: none;\n  padding: 0.85rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.92rem;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent);\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.flight-details-container .review-step-footer-card .btn-continue-to-addons:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      93deg,\n      #0077e6,\n      #004494);\n  box-shadow: var(--shadow-hover);\n  transform: translateY(-1px);\n}\n.flight-details-container .review-step-footer-card .btn-continue-to-addons:active:not(:disabled) {\n  transform: translateY(0);\n}\n.flight-details-container .review-step-footer-card .btn-continue-to-addons:disabled,\n.flight-details-container .review-step-footer-card .btn-continue-to-addons.btn-disabled {\n  opacity: 0.75;\n  cursor: pointer;\n  background:\n    linear-gradient(\n      93deg,\n      #64748b,\n      #475569) !important;\n  box-shadow: none !important;\n  transform: none !important;\n}\n.flight-details-container .review-step-footer-card .step-footer-validation-msg {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0.65rem 1rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 8px;\n  color: #b91c1c;\n  font-size: 0.82rem;\n  font-weight: 600;\n  margin-bottom: 0.75rem;\n}\n.flight-details-container .review-step-footer-card .step-footer-validation-msg .warn-icon {\n  font-size: 1.1rem;\n  flex-shrink: 0;\n}\n.flight-details-container .addons-step-header-strip {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  padding: 0 0.25rem;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container .addons-step-header-strip .btn-back-to-review-link {\n  background: none;\n  border: none;\n  color: var(--color-primary);\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  transition: color 0.15s ease;\n}\n.flight-details-container .addons-step-header-strip .btn-back-to-review-link:hover {\n  color: #0056b3;\n  text-decoration: underline;\n}\n.flight-details-container .addons-step-header-strip .pax-count-hint {\n  font-size: 0.82rem;\n  color: #475569;\n  background: #eff6ff;\n  padding: 3px 10px;\n  border-radius: 12px;\n  border: 1px solid #bfdbfe;\n}\n.flight-details-container .stepper-nav-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.25rem;\n  margin-top: 1.5rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container .stepper-nav-footer .btn-step-prev {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  height: 44px;\n  padding: 0 1.25rem;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #334155;\n  background: #ffffff;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  cursor: pointer;\n  white-space: nowrap !important;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n  box-sizing: border-box;\n}\n.flight-details-container .stepper-nav-footer .btn-step-prev .nav-icon {\n  font-size: 1.05rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.flight-details-container .stepper-nav-footer .btn-step-prev:hover {\n  background: #f8fafc;\n  border-color: #94a3b8;\n  color: #0f172a;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);\n}\n.flight-details-container .stepper-nav-footer .btn-step-prev:hover .nav-icon {\n  transform: translateX(-3px);\n}\n.flight-details-container .stepper-nav-footer .btn-step-prev:active {\n  transform: translateY(0);\n}\n.flight-details-container .stepper-nav-footer .step-indicator-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n  background: var(--color-primary-light);\n  padding: 0.35rem 0.85rem;\n  border-radius: 20px;\n  letter-spacing: 0.2px;\n  white-space: nowrap !important;\n  flex-shrink: 1;\n}\n.flight-details-container .stepper-nav-footer .step-indicator-pill .pill-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  animation: pulse-dot 2s infinite ease-in-out;\n}\n.flight-details-container .stepper-nav-footer .btn-step-next {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  height: 44px;\n  padding: 0 1.5rem;\n  font-size: 0.92rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--primary-gradient);\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  white-space: nowrap !important;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n  box-shadow: 0 3px 10px color-mix(in srgb, var(--color-primary) 25%, transparent);\n  box-sizing: border-box;\n}\n.flight-details-container .stepper-nav-footer .btn-step-next .nav-icon {\n  font-size: 1.05rem;\n  line-height: 1;\n  transition: transform 0.2s ease;\n}\n.flight-details-container .stepper-nav-footer .btn-step-next:hover:not(:disabled):not(.btn-disabled) {\n  background:\n    linear-gradient(\n      93deg,\n      #0077e6,\n      #004494);\n  box-shadow: var(--shadow-hover);\n  transform: translateY(-1px);\n}\n.flight-details-container .stepper-nav-footer .btn-step-next:hover:not(:disabled):not(.btn-disabled) .nav-icon {\n  transform: translateX(3px);\n}\n.flight-details-container .stepper-nav-footer .btn-step-next:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container .stepper-nav-footer .btn-step-next:disabled,\n.flight-details-container .stepper-nav-footer .btn-step-next.btn-disabled {\n  opacity: 0.75;\n  cursor: pointer;\n  background:\n    linear-gradient(\n      93deg,\n      #64748b,\n      #475569) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n@media (max-width: 1180px) {\n  .flight-details-container .stepper-nav-footer .step-indicator-pill {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .flight-details-container .stepper-nav-footer {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.75rem;\n    padding: 1rem;\n  }\n  .flight-details-container .stepper-nav-footer .btn-step-prev,\n  .flight-details-container .stepper-nav-footer .btn-step-next {\n    width: 100%;\n    justify-content: center;\n  }\n  .flight-details-container .stepper-nav-footer .step-indicator-pill {\n    display: inline-flex;\n    order: -1;\n    align-self: center;\n  }\n}\n.flight-details-container .card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);\n}\n.flight-details-container .itinerary-card {\n  padding: 1.25rem 1.5rem;\n  margin-bottom: 1.25rem;\n}\n.flight-details-container .itinerary-card .itinerary-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  padding-bottom: 0.75rem;\n}\n.flight-details-container .itinerary-card .itinerary-header .route-info h2 {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .itinerary-card .itinerary-header .route-info .trip-type-tag {\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.flight-details-container .itinerary-card .itinerary-header .badge-group {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n.flight-details-container .itinerary-card .itinerary-header .badge-group .fare-type-badge {\n  background: #fef3c7;\n  color: #92400e;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.25rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container .itinerary-card .itinerary-header .badge-group .refundable-badge {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.25rem 0.6rem;\n  border-radius: 6px;\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container .itinerary-card .itinerary-header .badge-group .refundable-badge.partially {\n  background: #dcfce7;\n  color: #15803d;\n}\n.flight-details-container .itinerary-card .flight-meta-strip {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box {\n  width: 44px;\n  height: 44px;\n  min-width: 44px;\n  border-radius: 10px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  position: relative;\n  padding: 4px;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box .airline-logo-img,\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  image-rendering: -webkit-optimize-contrast;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box .airline-code-fallback,\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box .logo-text {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: #1e293b;\n  background: #f1f5f9;\n  border-radius: 6px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline="6E"] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #001b94,\n      #0044ff);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=AI] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #b91c1c,\n      #dc2626);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=SG] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #ea580c,\n      #f97316);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=UK] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #581c87,\n      #7e22ce);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=QP] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #ff6b00,\n      #ff8800);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=IX] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #c2410c,\n      #ea580c);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-logo-box[data-airline=G8] .airline-code-fallback {\n  background:\n    linear-gradient(\n      135deg,\n      #0284c7,\n      #0ea5e9);\n  color: #ffffff;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-names {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-names strong {\n  font-size: 0.98rem;\n  font-weight: 700;\n  color: #0f172a;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .airline-brand .airline-names .flight-no {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #64748b;\n  letter-spacing: 0.02em;\n}\n.flight-details-container .itinerary-card .flight-meta-strip .craft-tag {\n  font-size: 0.8rem;\n  color: #475569;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 0.2rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container .itinerary-card .flight-timing-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.25rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8fafc 100%);\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 1.35rem 1.6rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.05);\n  position: relative;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.flight-details-container .itinerary-card .flight-timing-row:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.08);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .time-row {\n  display: flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .time-row .time {\n  font-size: 1.85rem;\n  font-weight: 800;\n  color: #0f172a;\n  line-height: 1.1;\n  letter-spacing: -0.03em;\n  font-variant-numeric: tabular-nums;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .city-code-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .city-code-row .city-name {\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #1e293b;\n  letter-spacing: -0.01em;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .city-code-row .airport-code-pill {\n  font-size: 0.72rem;\n  font-weight: 800;\n  color: #0052cc;\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  padding: 1px 6px;\n  border-radius: 5px;\n  letter-spacing: 0.04em;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .airport-name {\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-top: 0.25rem;\n  max-width: 240px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 1.35;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .terminal-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.73rem;\n  font-weight: 600;\n  color: var(--color-primary-dark);\n  background: var(--color-primary-subtle);\n  border: 1px solid var(--color-primary-border);\n  padding: 2px 8px;\n  border-radius: 6px;\n  margin-top: 0.45rem;\n  width: fit-content;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block .terminal-tag .terminal-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--color-primary);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block.origin {\n  align-items: flex-start;\n  text-align: left;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block.destination {\n  align-items: flex-end;\n  text-align: right;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .city-code-row {\n  justify-content: flex-end;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .airport-name {\n  text-align: right;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .terminal-tag {\n  align-self: flex-end;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex: 1.2;\n  max-width: 260px;\n  padding: 0 0.5rem;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .duration-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #334155;\n  background: #f1f5f9;\n  border: 1px solid #e2e8f0;\n  padding: 3px 12px;\n  border-radius: 20px;\n  margin-bottom: 0.55rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .duration-badge .clock-icon {\n  color: #64748b;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  position: relative;\n  margin: 0.2rem 0;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-dot.start {\n  background: #ffffff;\n  border: 2px solid var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-dot.end {\n  background: var(--color-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-bar {\n  flex: 1;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      #cbd5e1 0%,\n      #e2e8f0 100%);\n  position: relative;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-plane-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  margin: 0 4px;\n  color: var(--color-primary);\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 50%;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);\n  flex-shrink: 0;\n  transition: transform 0.3s ease, color 0.2s ease;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line .track-plane-icon svg {\n  width: 13px;\n  height: 13px;\n  transform: rotate(90deg);\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .flight-track-line:hover .track-plane-icon {\n  transform: scale(1.1);\n  color: #0052cc;\n  border-color: #93c5fd;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.74rem;\n  font-weight: 700;\n  padding: 2px 9px;\n  border-radius: 12px;\n  margin-top: 0.45rem;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge .stop-indicator-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge.direct {\n  background: #ecfdf5;\n  color: #059669;\n  border: 1px solid #a7f3d0;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge.direct .stop-indicator-dot {\n  background: #10b981;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge.has-stops {\n  background: #fff7ed;\n  color: #c2410c;\n  border: 1px solid #fed7aa;\n}\n.flight-details-container .itinerary-card .flight-timing-row .timing-duration .stop-badge.has-stops .stop-indicator-dot {\n  background: #ea580c;\n}\n@media (max-width: 640px) {\n  .flight-details-container .itinerary-card .flight-timing-row {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1rem;\n    padding: 1.1rem;\n  }\n  .flight-details-container .itinerary-card .flight-timing-row .timing-block.destination {\n    align-items: flex-start;\n    text-align: left;\n  }\n  .flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .city-code-row {\n    justify-content: flex-start;\n  }\n  .flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .airport-name {\n    text-align: left;\n  }\n  .flight-details-container .itinerary-card .flight-timing-row .timing-block.destination .terminal-tag {\n    align-self: flex-start;\n  }\n  .flight-details-container .itinerary-card .flight-timing-row .timing-duration {\n    max-width: 100%;\n    width: 100%;\n    padding: 0.5rem 0;\n  }\n}\n.flight-details-container .itinerary-card .multi-segment-details {\n  margin: 1rem 0;\n  padding: 0.75rem 1rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.4rem 0;\n  font-size: 0.85rem;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row .leg-carrier {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: #1e293b;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row .leg-carrier .leg-craft {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row .leg-route {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #334155;\n  font-weight: 600;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row .leg-route .arrow {\n  color: #94a3b8;\n}\n.flight-details-container .itinerary-card .multi-segment-details .segment-leg-row .leg-route .leg-duration {\n  font-weight: 400;\n  color: #64748b;\n  font-size: 0.78rem;\n}\n.flight-details-container .itinerary-card .multi-segment-details .layover-banner {\n  margin: 0.4rem 0;\n  padding: 0.35rem 0.75rem;\n  background: #fef3c7;\n  color: #92400e;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.flight-details-container .itinerary-card .included-baggage-bar {\n  margin-top: 1.25rem;\n  background:\n    linear-gradient(\n      180deg,\n      #f8fafc 0%,\n      #f1f5f9 100%);\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-header-strip {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-header-strip .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  color: #1e293b;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-header-strip .header-left .shield-check-icon {\n  color: #059669;\n  flex-shrink: 0;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-header-strip .header-left .bar-title {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: #1e293b;\n  letter-spacing: -0.01em;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-header-strip .badge-included {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #047857;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  padding: 2px 8px;\n  border-radius: 12px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.75rem;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.75rem 0.9rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 3px 8px rgba(15, 23, 42, 0.07);\n  transform: translateY(-1px);\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .icon-wrap {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .icon-wrap.cabin {\n  background: #eff6ff;\n  border: 1px solid #dbeafe;\n  color: #2563eb;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .icon-wrap.checkin {\n  background: #ecfdf5;\n  border: 1px solid #d1fae5;\n  color: #059669;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .icon-wrap.meal {\n  background: #fffbeb;\n  border: 1px solid #fef3c7;\n  color: #d97706;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .item-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .item-text .item-label {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .item-text .item-value {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 1.3;\n  margin-top: 1px;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .item-text .item-value.not-avail {\n  color: #64748b;\n  font-weight: 500;\n  font-size: 0.8rem;\n  font-style: italic;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid .baggage-card .item-text .item-sub {\n  font-size: 0.7rem;\n  color: #94a3b8;\n  margin-top: 1px;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .baggage-item {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.flight-details-container .itinerary-card .included-baggage-bar .sep-dot {\n  color: #94a3b8;\n}\n@media (max-width: 768px) {\n  .flight-details-container .itinerary-card .included-baggage-bar .baggage-items-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .itinerary-card.return-card {\n  border-left: 4px solid var(--color-primary);\n}\n.flight-details-container .passenger-form-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.15rem 1.35rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 12px -2px rgba(15, 23, 42, 0.04);\n  transition: box-shadow 0.2s ease, border-color 0.2s ease;\n}\n.flight-details-container .passenger-form-card:hover {\n  box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.07);\n  border-color: #cbd5e1;\n}\n.flight-details-container .passenger-form-card .passenger-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-bottom: 0.85rem;\n  margin-bottom: 0.9rem;\n  border-bottom: 1px solid #f1f5f9;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  transition: padding 0.2s ease, margin 0.2s ease;\n}\n.flight-details-container .passenger-form-card .passenger-card-header.header-collapsed {\n  border-bottom: none;\n  margin-bottom: 0;\n  padding-bottom: 0;\n}\n.flight-details-container .passenger-form-card .passenger-card-header:hover .collapse-chevron {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .header-collapse-trigger {\n  display: flex;\n  align-items: center;\n  margin-left: auto;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .header-collapse-trigger .collapse-chevron {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  color: #64748b;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .header-collapse-trigger .collapse-chevron svg {\n  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n  transform: rotate(0deg);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .header-collapse-trigger .collapse-chevron.is-open {\n  color: var(--color-primary);\n  background: var(--color-primary-subtle);\n  border-color: var(--color-primary-border);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .header-collapse-trigger .collapse-chevron.is-open svg {\n  transform: rotate(180deg);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .title-wrap {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .title-wrap .header-icon-box {\n  width: 36px;\n  height: 36px;\n  min-width: 36px;\n  background:\n    linear-gradient(\n      135deg,\n      #eff6ff 0%,\n      #dbeafe 100%);\n  border: 1px solid #bfdbfe;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--color-primary);\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .title-wrap .header-icon-box svg {\n  width: 18px;\n  height: 18px;\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .title-wrap .header-text h3 {\n  margin: 0 0 2px 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n  letter-spacing: -0.015em;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .title-wrap .header-text p {\n  margin: 0;\n  font-size: 0.76rem;\n  color: #64748b;\n  line-height: 1.35;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.28rem 0.65rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  transition: all 0.2s ease;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.total {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.total .pill-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #10b981;\n  display: inline-block;\n  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.total .pill-sub {\n  font-size: 0.72rem;\n  color: #047857;\n  font-weight: 500;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.keys {\n  background: #f8fafc;\n  color: #334155;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.keys .key-svg {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-card-header .grouped-keys-strip .summary-pill.keys .badge-synced {\n  background: #dbeafe;\n  color: var(--color-primary-dark);\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 1.5px 6px;\n  border-radius: 4px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container .passenger-form-card .collapsible-card-body {\n  transition: opacity 0.2s ease;\n}\n.flight-details-container .passenger-form-card .collapsible-card-body.is-collapsed {\n  display: none !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.85rem 1rem;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.65rem;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .section-subhead {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .section-subhead .subhead-icon-box {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: #dbeafe;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .section-subhead .subhead-icon-box svg {\n  width: 14px;\n  height: 14px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .section-subhead .subhead-text h4 {\n  margin: 0;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .section-subhead .subhead-text .subhead-hint {\n  font-size: 0.72rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-section-top .primary-contact-pill {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--color-primary);\n  background: var(--color-primary-light);\n  border: 1px solid var(--color-primary-border);\n  padding: 2px 7px;\n  border-radius: 9999px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-inputs-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.85rem;\n  align-items: start;\n}\n@media (max-width: 680px) {\n  .flight-details-container .passenger-form-card .passenger-reactive-form .contact-info-section .contact-inputs-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field label {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  text-transform: none;\n  letter-spacing: -0.01em;\n  margin-bottom: 1px;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field label .req {\n  color: #ef4444;\n  margin-left: 2px;\n  font-weight: 800;\n  display: inline;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field label .opt-tag {\n  margin-left: auto;\n  font-size: 0.7rem;\n  font-weight: 500;\n  color: #64748b;\n  background: #f1f5f9;\n  padding: 1px 6px;\n  border-radius: 4px;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text],\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email],\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date],\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  outline: none;\n  box-sizing: border-box;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text]:hover,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email]:hover,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date]:hover,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text]:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email]:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date]:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select:focus {\n  border-color: var(--color-primary);\n  background: #ffffff;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text].is-invalid,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email].is-invalid,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date].is-invalid,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select.is-invalid {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text].is-invalid:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email].is-invalid:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date].is-invalid:focus,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select.is-invalid:focus {\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=text]::placeholder,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=email]::placeholder,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date]::placeholder,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field select::placeholder {\n  color: #94a3b8;\n  font-weight: 400;\n  font-size: 0.84rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field[type=date],\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date] {\n  font-family: inherit;\n  cursor: pointer;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field[type=date]::-webkit-calendar-picker-indicator,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.65;\n  padding: 4px;\n  filter: invert(0.2);\n  transition: opacity 0.2s;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field[type=date]::-webkit-calendar-picker-indicator:hover,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field input[type=date]::-webkit-calendar-picker-indicator:hover {\n  opacity: 1;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .select-wrap {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .select-wrap select {\n  appearance: none;\n  -webkit-appearance: none;\n  padding-right: 2.2rem;\n  cursor: pointer;\n  font-weight: 600;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .select-wrap .select-chevron {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .select-wrap:hover .select-chevron {\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  box-sizing: border-box;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger.is-open {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger.is-open .chevron-svg {\n  transform: rotate(180deg);\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger.is-invalid {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12) !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger .selected-val {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-trigger .chevron-svg {\n  color: #64748b;\n  transition: transform 0.2s ease, color 0.15s ease;\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-menu {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  width: 100%;\n  min-width: 105px;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  box-shadow: 0 10px 25px -4px rgba(15, 23, 42, 0.14), 0 4px 6px -2px rgba(15, 23, 42, 0.05);\n  z-index: 120;\n  padding: 4px;\n  animation: customSelectFadeIn 0.15s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-menu .custom-select-option {\n  padding: 7px 10px;\n  border-radius: 6px;\n  font-size: 0.86rem;\n  font-weight: 500;\n  color: #334155;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  transition: all 0.12s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-menu .custom-select-option:hover {\n  background: #f0f7ff;\n  color: var(--color-primary);\n  font-weight: 600;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-menu .custom-select-option.selected {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  font-weight: 700;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-select-container .custom-select-menu .custom-select-option.selected .check-svg {\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container {\n  position: relative;\n  width: 100%;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger {\n  width: 100%;\n  height: 42px;\n  padding: 0 0.85rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n  box-sizing: border-box;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger.is-open {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger.has-value {\n  border-color: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger.is-invalid {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .cal-icon-wrapper {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: var(--color-primary-light);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .cal-icon-wrapper .cal-icon {\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .dob-value-wrap {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .dob-value-wrap .dob-display-text {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #0f172a;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .dob-value-wrap .dob-display-text.placeholder {\n  color: #94a3b8;\n  font-weight: 500;\n  font-size: 0.82rem;\n  letter-spacing: 0.04em;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .dob-value-wrap .dob-age-pill {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: var(--color-primary-dark);\n  background: var(--color-primary-light);\n  padding: 1px 7px;\n  border-radius: 999px;\n  white-space: nowrap;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .trigger-actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .trigger-actions .btn-clear-dob {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: none;\n  background: #f1f5f9;\n  color: #64748b;\n  font-size: 13px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.12s;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .trigger-actions .btn-clear-dob:hover {\n  background: #fee2e2;\n  color: #ef4444;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .trigger-actions .dob-chevron {\n  color: #64748b;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .custom-dob-trigger .trigger-actions .dob-chevron.chevron-open {\n  transform: rotate(180deg);\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown {\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  width: 310px;\n  max-width: calc(100vw - 32px);\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  box-shadow:\n    0 16px 36px -4px rgba(15, 23, 42, 0.16),\n    0 4px 12px -2px rgba(15, 23, 42, 0.08),\n    0 0 0 1px rgba(15, 23, 42, 0.04);\n  z-index: 250;\n  padding: 12px 14px;\n  animation: customSelectFadeIn 0.15s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 8px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-nav-btn {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-nav-btn:hover:not(:disabled) {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: #ffffff;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-nav-btn:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-view-switchers {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-view-switchers .dob-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #0f172a;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-view-switchers .dob-pill-btn .dob-pill-age {\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-view-switchers .dob-pill-btn:hover {\n  border-color: var(--color-primary);\n  color: var(--color-primary);\n  background: var(--color-primary-subtle);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-header .dob-view-switchers .dob-pill-btn svg {\n  color: #64748b;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-bottom: 8px;\n  padding-bottom: 6px;\n  border-bottom: 1px solid #f1f5f9;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip::-webkit-scrollbar {\n  display: none;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip {\n  padding: 3px 7px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 999px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: all 0.12s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip .dec-txt {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #475569;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip .dec-age {\n  font-size: 0.62rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip:hover {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip:hover .dec-txt,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip:hover .dec-age {\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip.active {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary-border);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip.active .dec-txt {\n  color: var(--color-primary-dark);\n  font-weight: 800;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-decades-strip .decade-chip.active .dec-age {\n  color: var(--color-primary);\n  font-weight: 600;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-weekdays {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  text-align: center;\n  margin-bottom: 6px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-weekdays .dob-weekday {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-weekdays .dob-weekday.weekend {\n  color: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 2px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell {\n  aspect-ratio: 1;\n  height: 32px;\n  width: 32px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: #1e293b;\n  border-radius: 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  transition: all 0.12s ease;\n  position: relative;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell.empty {\n  cursor: default;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell:not(.empty):hover:not(.disabled) {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  font-weight: 700;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell.today {\n  font-weight: 700;\n  color: var(--color-primary);\n  box-shadow: inset 0 0 0 1.5px var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell.selected {\n  background: var(--primary-gradient) !important;\n  color: #ffffff !important;\n  font-weight: 800 !important;\n  box-shadow: 0 4px 10px color-mix(in srgb, var(--color-primary) 35%, transparent) !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-days-grid .dob-day-cell.disabled {\n  color: #cbd5e1;\n  cursor: not-allowed;\n  opacity: 0.35;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-mode-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid #f1f5f9;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-mode-header .btn-mode-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: all 0.12s;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-mode-header .btn-mode-back:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-mode-header .mode-title {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-months-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n  padding: 4px 0 10px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-months-grid .month-cell-btn {\n  padding: 8px 0;\n  text-align: center;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #f8fafc;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #1e293b;\n  cursor: pointer;\n  transition: all 0.12s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-months-grid .month-cell-btn:hover {\n  background: var(--color-primary-light);\n  color: var(--color-primary);\n  border-color: var(--color-primary-border);\n  font-weight: 700;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-months-grid .month-cell-btn.active {\n  background: var(--color-primary);\n  color: #ffffff;\n  border-color: var(--color-primary);\n  font-weight: 700;\n  box-shadow: 0 2px 6px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-scroll {\n  max-height: 190px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-scroll::-webkit-scrollbar {\n  width: 4px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-scroll::-webkit-scrollbar-track {\n  background: #f1f5f9;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-scroll::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 4px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-scroll::-webkit-scrollbar-thumb:hover {\n  background: #94a3b8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 5px;\n  padding: 2px 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn {\n  padding: 5px 2px;\n  text-align: center;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #f8fafc;\n  cursor: pointer;\n  transition: all 0.12s ease;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn .y-num {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #1e293b;\n  line-height: 1.1;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn .y-age {\n  font-size: 0.64rem;\n  font-weight: 600;\n  color: #64748b;\n  line-height: 1;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn:hover {\n  background: var(--color-primary-light);\n  border-color: var(--color-primary-border);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn:hover .y-num {\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn:hover .y-age {\n  color: var(--color-primary-dark);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn.active {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  box-shadow: 0 2px 6px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn.active .y-num,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-years-grid .year-cell-btn.active .y-age {\n  color: #ffffff !important;\n  font-weight: 700;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid #f1f5f9;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-selected {\n  font-size: 0.75rem;\n  color: #0f172a;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-selected strong {\n  color: var(--color-primary);\n  font-weight: 700;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-selected .dob-footer-age {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-hint {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-hint strong {\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-info .dob-footer-hint .view-age {\n  color: var(--color-primary);\n  font-weight: 600;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-actions .btn-dob-clear {\n  background: transparent;\n  border: 1px solid #cbd5e1;\n  color: #64748b;\n  border-radius: 6px;\n  padding: 3px 8px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-actions .btn-dob-clear:hover {\n  background: #fee2e2;\n  border-color: #fca5a5;\n  color: #ef4444;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-actions .btn-dob-apply {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: none;\n  border-radius: 6px;\n  padding: 3px 10px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 2px 4px color-mix(in srgb, var(--color-primary) 35%, transparent);\n  transition: all 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .custom-dob-container .dob-calendar-dropdown .dob-footer .dob-footer-actions .btn-dob-apply:hover {\n  box-shadow: 0 4px 8px color-mix(in srgb, var(--color-primary) 35%, transparent);\n  opacity: 0.95;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .input-icon-wrap {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .input-icon-wrap .field-icon {\n  position: absolute;\n  left: 12px;\n  width: 15px;\n  height: 15px;\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n  z-index: 1;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .input-icon-wrap input {\n  padding-left: 36px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .input-icon-wrap input:focus ~ .field-icon,\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .input-icon-wrap input:focus + .field-icon {\n  color: var(--color-primary);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input {\n  display: block;\n  width: 100%;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper {\n  height: 42px !important;\n  border-radius: 8px !important;\n  border: 1.5px solid #cbd5e1 !important;\n  background: #ffffff !important;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04) !important;\n  transition: all 0.15s ease !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper:hover {\n  border-color: #94a3b8 !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper:focus-within {\n  border-color: var(--color-primary) !important;\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 35%, transparent) !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper.has-error {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper .country-picker {\n  border-radius: 7px 0 0 7px !important;\n  background: #f8fafc !important;\n  border-right: 1.5px solid #cbd5e1 !important;\n  padding: 0 10px !important;\n  font-size: 0.84rem !important;\n  font-weight: 600 !important;\n  color: #0f172a !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field app-phone-input ::ng-deep .phone-input-wrapper .phone-field {\n  font-size: 0.88rem !important;\n  font-weight: 500 !important;\n  color: #0f172a !important;\n  padding-left: 10px !important;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .input-field .field-error {\n  font-size: 0.72rem;\n  color: #ef4444;\n  font-weight: 600;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left .subhead-icon-box {\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  background: #f1f5f9;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left .subhead-icon-box.id-box {\n  background: #ede9fe;\n  color: #6d28d9;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left .subhead-icon-box svg {\n  width: 14px;\n  height: 14px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left .subhead-text h4 {\n  margin: 0;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .subhead-left .subhead-text .subhead-hint {\n  font-size: 0.72rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .strict-pax-badge {\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: #475569;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  padding: 2px 7px;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .pax-subhead .strict-pax-badge svg {\n  color: #64748b;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 0.95rem 1.1rem;\n  margin-bottom: 0.85rem;\n  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.03);\n  transition: all 0.15s ease;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card:hover {\n  border-color: #cbd5e1;\n  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding-bottom: 0.65rem;\n  margin-bottom: 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-avatar-badge {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 800;\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--color-primary) 35%, transparent);\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-identity-text {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-identity-text .pax-index-title {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-identity-text .pax-type-badge {\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-identity-text .pax-type-badge.child {\n  background: #fefce8;\n  color: #a16207;\n  border-color: #fef08a;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-identity .pax-identity-text .pax-type-badge.infant {\n  background: #fdf2f8;\n  color: #be185d;\n  border-color: #fbcfe8;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-key-mapping {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  padding: 2px 7px;\n  font-size: 0.7rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-key-mapping .key-svg {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-key-mapping .key-label {\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.68rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-key-mapping .key-code {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: #0f172a;\n  background: var(--color-primary-light);\n  padding: 1px 5px;\n  border-radius: 3px;\n  letter-spacing: 0.02em;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-item-topbar .pax-key-mapping .key-status-indicator {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #15803d;\n  background: #dcfce7;\n  padding: 1.5px 6px;\n  border-radius: 3px;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-id-notice {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-left: 3px solid var(--color-primary);\n  border-radius: 6px;\n  padding: 0.45rem 0.75rem;\n  margin-bottom: 0.85rem;\n  font-size: 0.74rem;\n  color: #334155;\n  line-height: 1.4;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-id-notice svg {\n  width: 14px;\n  height: 14px;\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-id-notice span {\n  font-weight: 500;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.name-row,\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.primary-row {\n  display: grid;\n  grid-template-columns: 100px 1fr 1fr;\n  gap: 0.75rem;\n  align-items: start;\n}\n@media (max-width: 768px) {\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.name-row,\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.primary-row {\n    grid-template-columns: 90px 1fr 1fr;\n    gap: 0.65rem;\n  }\n}\n@media (max-width: 580px) {\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.name-row,\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.primary-row {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.demo-row {\n  display: grid;\n  grid-template-columns: 130px minmax(260px, 1fr);\n  gap: 0.75rem;\n  align-items: start;\n}\n@media (max-width: 580px) {\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.demo-row {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 440px) {\n  .flight-details-container .passenger-form-card .passenger-reactive-form .passengers-list-wrapper .passenger-item-card .pax-fields-layout .pax-fields-row.demo-row {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .gst-form-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.95rem 1.15rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 2px 10px -2px rgba(15, 23, 42, 0.04);\n  transition: all 0.15s ease;\n}\n.flight-details-container .gst-form-card:hover {\n  box-shadow: 0 4px 14px -2px rgba(15, 23, 42, 0.07);\n  border-color: #cbd5e1;\n}\n.flight-details-container .gst-form-card .gst-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding-bottom: 0.75rem;\n  margin-bottom: 0.85rem;\n  border-bottom: 1px solid #f1f5f9;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  transition: padding 0.2s ease, margin 0.2s ease;\n}\n.flight-details-container .gst-form-card .gst-card-header.header-collapsed {\n  border-bottom: none;\n  margin-bottom: 0;\n  padding-bottom: 0;\n}\n.flight-details-container .gst-form-card .gst-card-header:hover .collapse-chevron {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n  color: #0f172a;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-icon-box.gst-icon {\n  width: 32px;\n  height: 32px;\n  min-width: 32px;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #059669;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-icon-box.gst-icon svg {\n  color: #059669;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-text .title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-text .title-row h3 {\n  margin: 0;\n  font-size: 1.02rem;\n  font-weight: 700;\n  color: #0f172a;\n  letter-spacing: -0.01em;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-text .title-row .business-pill {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: #059669;\n  background: #ecfdf5;\n  border: 1px solid #a7f3d0;\n  padding: 1px 7px;\n  border-radius: 9999px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-left .header-text .header-sub {\n  font-size: 0.76rem;\n  color: #64748b;\n  display: block;\n  margin-top: 1px;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-collapse-trigger {\n  display: flex;\n  align-items: center;\n  margin-left: auto;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-collapse-trigger .collapse-chevron {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  color: #64748b;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.flight-details-container .gst-form-card .gst-card-header .header-collapse-trigger .collapse-chevron svg {\n  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n  transform: rotate(0deg);\n}\n.flight-details-container .gst-form-card .gst-card-header .header-collapse-trigger .collapse-chevron.is-open {\n  color: #059669;\n  background: #ecfdf5;\n  border-color: #a7f3d0;\n}\n.flight-details-container .gst-form-card .gst-card-header .header-collapse-trigger .collapse-chevron.is-open svg {\n  transform: rotate(180deg);\n}\n.flight-details-container .gst-form-card .collapsible-card-body {\n  transition: opacity 0.2s ease;\n}\n.flight-details-container .gst-form-card .collapsible-card-body.is-collapsed {\n  display: none !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .gst-fields-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.75rem 1rem;\n}\n@media (max-width: 768px) {\n  .flight-details-container .gst-form-card .gst-inputs-container .gst-fields-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label {\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: #334155;\n  margin-bottom: 1px;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .req {\n  color: #ef4444;\n  font-weight: 800;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label.label-with-info {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  color: #94a3b8;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: color 0.15s ease, background 0.15s ease;\n  outline: none;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn:hover,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn:focus-visible {\n  color: var(--color-primary);\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn:hover .tooltip-bubble,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn:focus-visible .tooltip-bubble {\n  visibility: visible;\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn svg {\n  display: block;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn .tooltip-bubble {\n  visibility: hidden;\n  opacity: 0;\n  position: absolute;\n  bottom: calc(100% + 7px);\n  left: 50%;\n  transform: translateX(-50%) translateY(4px);\n  background: #0f172a;\n  color: #f8fafc;\n  font-size: 0.7rem;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  line-height: 1.3;\n  padding: 5px 9px;\n  border-radius: 6px;\n  white-space: nowrap;\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.25);\n  z-index: 60;\n  pointer-events: none;\n  transition:\n    opacity 0.15s ease,\n    transform 0.15s ease,\n    visibility 0.15s;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field label .info-circle-btn .tooltip-bubble::after {\n  content: "";\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  border-width: 4px;\n  border-style: solid;\n  border-color: #0f172a transparent transparent transparent;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=text],\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=email] {\n  width: 100%;\n  height: 38px;\n  padding: 0 0.75rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 7px;\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: #0f172a;\n  background: #ffffff;\n  box-sizing: border-box;\n  transition: all 0.15s ease;\n  outline: none;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=text]:hover,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=email]:hover {\n  border-color: #94a3b8;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=text]:focus,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=email]:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--color-primary) 35%, transparent);\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=text].is-invalid,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=email].is-invalid {\n  border-color: #ef4444;\n  background-color: #fffaf0;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=text]::placeholder,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field input[type=email]::placeholder {\n  color: #94a3b8;\n  font-size: 0.82rem;\n  font-weight: 400;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .input-icon-wrap {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .input-icon-wrap .field-icon {\n  position: absolute;\n  left: 10px;\n  color: #64748b;\n  pointer-events: none;\n  transition: color 0.15s ease;\n  z-index: 1;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .input-icon-wrap input {\n  padding-left: 34px;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .input-icon-wrap input:focus ~ .field-icon,\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .input-icon-wrap input:focus + .field-icon {\n  color: var(--color-primary);\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input {\n  display: block;\n  width: 100%;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper {\n  height: 38px !important;\n  border-radius: 7px !important;\n  border: 1.5px solid #cbd5e1 !important;\n  background: #ffffff !important;\n  transition: all 0.15s ease !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper:hover {\n  border-color: #94a3b8 !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper:focus-within {\n  border-color: var(--color-primary) !important;\n  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--color-primary) 35%, transparent) !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper.has-error {\n  border-color: #ef4444 !important;\n  background-color: #fffaf0 !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper .country-picker {\n  border-radius: 6px 0 0 6px !important;\n  background: #f8fafc !important;\n  border-right: 1.5px solid #cbd5e1 !important;\n  padding: 0 8px !important;\n  font-size: 0.82rem !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field app-phone-input ::ng-deep .phone-input-wrapper .phone-field {\n  font-size: 0.85rem !important;\n  padding-left: 10px !important;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .field-error {\n  color: #ef4444;\n  font-size: 0.7rem;\n  font-weight: 600;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container .gst-form-card .gst-inputs-container .input-field .field-hint {\n  font-size: 0.7rem;\n  color: #64748b;\n  margin-top: 2px;\n  display: block;\n}\n.flight-details-container .addons-container-card {\n  padding: 0;\n  overflow-x: clip;\n  margin-bottom: 1.5rem;\n}\n.flight-details-container .addons-container-card .addons-nav-header {\n  padding: 1.25rem 1.5rem 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #fafbfc 100%);\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-nav-title h3 {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: #0f172a;\n  letter-spacing: -0.2px;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-nav-title p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-progress-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 5px 12px;\n  border-radius: 9999px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  background: #fffbeb;\n  color: #b45309;\n  border: 1px solid #fde68a;\n  box-shadow: 0 1px 3px rgba(245, 158, 11, 0.08);\n  transition: all 0.25s ease;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-progress-badge .progress-label {\n  font-size: 0.78rem;\n  letter-spacing: 0.2px;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-progress-badge.all-done {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n  box-shadow: 0 1px 3px rgba(16, 185, 129, 0.12);\n}\n.flight-details-container .addons-container-card .tab-validation-banner {\n  margin: 1rem 1.5rem 0;\n  padding: 0.85rem 1.15rem;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-left: 4px solid #ef4444;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.86rem;\n  color: #991b1b;\n  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.08);\n  animation: modalFadeIn 0.25s ease-out;\n}\n.flight-details-container .addons-container-card .tab-validation-banner .banner-icon {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n}\n.flight-details-container .addons-container-card .tab-validation-banner .banner-text {\n  line-height: 1.45;\n}\n.flight-details-container .addons-container-card .tab-validation-banner .banner-text strong {\n  color: #b91c1c;\n  font-weight: 700;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  background: #f8fafc;\n  border-bottom: 2px solid #e2e8f0;\n}\n@media (max-width: 900px) {\n  .flight-details-container .addons-container-card .mmt-tab-nav {\n    display: flex;\n    overflow-x: auto;\n    scroll-snap-type: x mandatory;\n    -webkit-overflow-scrolling: touch;\n  }\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.85rem;\n  background: transparent;\n  border: none;\n  border-right: 1px solid #e2e8f0;\n  border-bottom: 2px solid transparent;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s ease;\n  min-width: 0;\n}\n@media (max-width: 900px) {\n  .flight-details-container .addons-container-card .mmt-tab-nav .tab-btn {\n    flex: 0 0 200px;\n    scroll-snap-align: start;\n  }\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn:last-child {\n  border-right: none;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn .tab-icon {\n  font-size: 1.25rem;\n  line-height: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn .tab-text {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  gap: 1px;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn .tab-text .tab-title {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #1e293b;\n  line-height: 1.25;\n  display: block;\n  transition: color 0.15s ease;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn .tab-text .tab-subtext {\n  font-size: 0.74rem;\n  color: #64748b;\n  line-height: 1.25;\n  display: block;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn:hover:not(.active) {\n  background: var(--color-primary-subtle);\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn:hover:not(.active) .tab-text .tab-title {\n  color: var(--color-primary);\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active {\n  background: #ffffff;\n  border-bottom-color: var(--color-primary);\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active .tab-text .tab-title {\n  color: var(--color-primary);\n  font-weight: 800;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active .tab-text .tab-subtext {\n  color: #334155;\n}\n.flight-details-container .addons-container-card .tab-content {\n  padding: 1.5rem;\n}\n.flight-details-container .addons-container-card .tab-content .tab-banner {\n  margin-bottom: 1.25rem;\n}\n.flight-details-container .addons-container-card .tab-content .tab-banner .banner-text h4 {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .tab-content .tab-banner .banner-text p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.flight-details-container .addons-container-card .tab-content .tab-banner .included-tag {\n  display: inline-block;\n  margin-top: 0.5rem;\n  background: #dcfce7;\n  color: #15803d;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n}\n.flight-details-container .addons-container-card .tab-content .no-addons-placeholder {\n  text-align: center;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 12px;\n  margin: 1rem 0;\n}\n.flight-details-container .addons-container-card .tab-content .no-addons-placeholder .placeholder-icon {\n  font-size: 2.5rem;\n  display: block;\n  margin-bottom: 0.75rem;\n}\n.flight-details-container .addons-container-card .tab-content .no-addons-placeholder h4 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .tab-content .no-addons-placeholder p {\n  margin: 0 auto;\n  font-size: 0.88rem;\n  color: #64748b;\n  max-width: 480px;\n  line-height: 1.5;\n}\n.flight-details-container .addons-container-card .tab-content .addons-loading-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  padding: 3rem 1.5rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 12px;\n  margin: 1rem 0;\n}\n.flight-details-container .addons-container-card .tab-content .addons-loading-box .mini-spinner {\n  width: 24px;\n  height: 24px;\n  border: 3px solid #cbd5e1;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.flight-details-container .addons-container-card .tab-content .addons-loading-box p {\n  margin: 0;\n  font-size: 0.88rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.flight-details-container .addons-container-card .sector-tabs-bar {\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n  background: #f1f5f9;\n  padding: 0.35rem;\n  border-radius: 10px;\n}\n.flight-details-container .addons-container-card .sector-tabs-bar .btn-sector-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.6rem;\n  padding: 0.65rem 1rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #64748b;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.flight-details-container .addons-container-card .sector-tabs-bar .btn-sector-tab .sector-badge {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  background: #e2e8f0;\n  color: #475569;\n  text-transform: uppercase;\n}\n.flight-details-container .addons-container-card .sector-tabs-bar .btn-sector-tab.active {\n  background: #ffffff;\n  color: #1e293b;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.flight-details-container .addons-container-card .sector-tabs-bar .btn-sector-tab.active .sector-badge {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.flight-details-container .addons-container-card .sector-tabs-bar .btn-sector-tab:hover:not(.active) {\n  color: #334155;\n}\n.flight-details-container .addons-container-card .baggage-tab-content {\n  width: 100%;\n}\n.flight-details-container .addons-container-card .meals-tab-content {\n  width: 100%;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card {\n  border: 1.5px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.25rem;\n  background: #ffffff;\n  cursor: pointer;\n  display: flex;\n  align-items: flex-start;\n  gap: 1.25rem;\n  transition: all 0.2s ease;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-icon-box {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  background: #fef3c7;\n  color: #d97706;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.4rem;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-details {\n  flex: 1;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-details h4 {\n  margin: 0 0 0.35rem 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-details p {\n  margin: 0 0 0.75rem 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-details .service-perks {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-details .service-perks span {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #0f766e;\n  background: #ccfbf1;\n  padding: 0.2rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-pricing {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-pricing .service-amount {\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-pricing .btn-service-add {\n  background: #f1f5f9;\n  color: var(--color-primary);\n  font-weight: 700;\n  border: none;\n  padding: 0.4rem 1rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  cursor: pointer;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card .service-pricing .btn-service-add.added {\n  background: #10b981;\n  color: #ffffff;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card:hover {\n  border-color: #93c5fd;\n}\n.flight-details-container .addons-container-card .services-tab-content .services-list .service-card.selected {\n  border-color: var(--color-primary);\n  background: #eff6ff;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1.25rem;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .rule-title {\n  margin: 0 0 0.75rem 0;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table th {\n  background: #e2e8f0;\n  color: #334155;\n  text-align: left;\n  padding: 0.6rem 0.75rem;\n  font-weight: 700;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table td {\n  padding: 0.65rem 0.75rem;\n  border-bottom: 1px solid #e2e8f0;\n  color: #475569;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table td.fee-text {\n  font-weight: 700;\n  color: #dc2626;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table td .status-pill {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table td .status-pill.no-refund {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card .policy-table td .status-pill.partial {\n  background: #fef3c7;\n  color: #92400e;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html {\n  font-size: 0.82rem;\n  color: #334155;\n  line-height: 1.6;\n  max-height: 350px;\n  overflow-y: auto;\n  background: #ffffff;\n  padding: 1rem;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html table {\n  width: 100%;\n  border-collapse: collapse;\n  margin: 0.75rem 0;\n  font-size: 0.8rem;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html table th,\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html table td {\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 0.65rem;\n  text-align: left;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html table th {\n  background: #f1f5f9;\n  font-weight: 700;\n  color: #1e293b;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html fieldset {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 0.75rem 1rem;\n  margin: 0.75rem 0;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html fieldset legend {\n  font-weight: 700;\n  padding: 0 0.4rem;\n  color: #0f172a;\n}\n.flight-details-container .addons-container-card .rules-tab-content .rules-card.detailed-terms-card .detailed-fare-html ul {\n  margin: 0.4rem 0 0.4rem 1.25rem;\n  padding: 0;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav {\n  margin-top: 2rem;\n  padding-top: 1.25rem;\n  border-top: 1px dashed #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .tab-progress-hint {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #64748b;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .tab-progress-hint .hint-dot {\n  color: var(--color-primary);\n  font-size: 0.85rem;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .tab-progress-hint .hint-dot.complete {\n  color: #10b981;\n  font-weight: 800;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .tab-nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin-left: auto;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav {\n  padding: 0.65rem 1.25rem;\n  border-radius: 8px;\n  font-size: 0.88rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    filter 0.2s ease;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.prev {\n  background: var(--color-primary-subtle, #f0f7ff);\n  color: var(--color-primary, #0084ff);\n  border: 1.5px solid var(--color-primary, #0084ff);\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.prev:hover {\n  background: var(--color-primary-light, #eaf5ff);\n  border-color: var(--color-primary-dark, #0066cc);\n  color: var(--color-primary-dark, #0066cc);\n  transform: translateY(-1px);\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.next,\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.proceed {\n  background: var(--primary-gradient, var(--primary-gradient));\n  color: #ffffff;\n  border: none;\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent));\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.next:hover:not(:disabled),\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav.proceed:hover:not(:disabled) {\n  filter: brightness(0.95);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav:focus-visible {\n  outline: 2px solid var(--color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container .addons-container-card .tab-bottom-nav .btn-tab-nav:disabled {\n  opacity: 0.55;\n  cursor: not-allowed !important;\n  pointer-events: auto !important;\n  background: var(--text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container .api-drawer-card {\n  padding: 1rem 1.25rem;\n  margin-bottom: 1.5rem;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-left: 4px solid #10b981;\n}\n.flight-details-container .api-drawer-card .drawer-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .live-dot-pulse {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  animation: pulse-green 2s infinite;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .mini-spinner {\n  width: 14px;\n  height: 14px;\n  border: 2px solid #93c5fd;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row strong {\n  font-size: 0.88rem;\n  color: #065f46;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row .status-badge {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row .status-badge.loading {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row .status-badge.verified {\n  background: #dcfce7;\n  color: #15803d;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row .status-badge.failed,\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text .title-row .status-badge.expired {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-left .drawer-text small {\n  font-size: 0.75rem;\n  color: #047857;\n  font-family: monospace;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-actions {\n  display: flex;\n  gap: 8px;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-actions .btn-drawer {\n  background: #ffffff;\n  border: 1px solid #86efac;\n  color: #065f46;\n  padding: 0.35rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.flight-details-container .api-drawer-card .drawer-header .drawer-actions .btn-drawer:hover {\n  background: #dcfce7;\n}\n.flight-details-container .api-drawer-card .code-preview {\n  margin-top: 1rem;\n  background: #0f172a;\n  color: #38bdf8;\n  padding: 0.75rem;\n  border-radius: 6px;\n  font-size: 0.72rem;\n  max-height: 250px;\n  overflow-y: auto;\n}\n.flight-details-container .api-drawer-card .code-preview pre {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.flight-details-container .sidebar-column {\n  position: relative;\n  height: 100%;\n}\n.flight-details-container .sidebar-column .sidebar-sticky-stack {\n  position: sticky;\n  top: 135px;\n  z-index: 400;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 960px) {\n  .flight-details-container .sidebar-column .sidebar-sticky-stack {\n    position: static;\n  }\n}\n.flight-details-container .sidebar-column .price-lock-timer-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.7rem 1rem;\n  border-radius: 10px;\n  background: var(--color-primary-subtle, #f0f7ff);\n  border: 1px solid color-mix(in srgb, var(--color-primary) 25%, transparent);\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-left {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  min-width: 0;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-icon-box {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--color-primary) 12%, transparent);\n  color: var(--color-primary, #0084ff);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-text .timer-title {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--text-title, #0f172a);\n  line-height: 1.2;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-text .timer-sub {\n  font-size: 0.7rem;\n  color: var(--text-muted, #64748b);\n}\n.flight-details-container .sidebar-column .price-lock-timer-card .timer-badge {\n  font-size: 0.92rem;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-primary-dark, #0066cc);\n  background: #ffffff;\n  border: 1px solid color-mix(in srgb, var(--color-primary) 28%, transparent);\n  padding: 0.28rem 0.6rem;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-urgent {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-urgent .timer-icon-box {\n  background: #fef3c7;\n  color: #d97706;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-urgent .timer-badge {\n  color: #b45309;\n  border-color: #fcd34d;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-expired {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-expired .timer-icon-box {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.flight-details-container .sidebar-column .price-lock-timer-card.is-expired .timer-badge {\n  color: #b91c1c;\n  border-color: #fca5a5;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card {\n  padding: 1.25rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #f1f5f9;\n  padding-bottom: 0.75rem;\n  margin-bottom: 1rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-header h3 {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-header .pax-tag {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #475569;\n  background: #f1f5f9;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.88rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line .line-label {\n  color: #475569;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line .line-value {\n  font-weight: 700;\n  color: #0f172a;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line .line-value.discount {\n  color: #10b981;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line .tax-toggle {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  cursor: pointer;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line .tax-toggle .tax-arrow {\n  font-size: 0.65rem;\n  color: var(--color-primary);\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line.discount-line {\n  background: #f0fdf4;\n  padding: 0.4rem 0.6rem;\n  border-radius: 6px;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line.discount-line .discount-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #15803d;\n  font-weight: 700;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .fare-line.discount-line .discount-label .btn-remove-coupon {\n  background: transparent;\n  border: none;\n  color: #ef4444;\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .tax-breakdown-box {\n  background: #f8fafc;\n  border-radius: 6px;\n  padding: 0.6rem 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .tax-breakdown-box .tax-sub-line {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .addons-summary-block {\n  background: #eff6ff;\n  border: 1px solid #bfdbfe;\n  border-radius: 8px;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-top: 0.25rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .addons-summary-block .block-title {\n  font-size: 0.75rem;\n  font-weight: 800;\n  color: var(--color-primary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 0.25rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-rows-group .addons-summary-block .addon-line {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.8rem;\n  color: #1e3a8a;\n  font-weight: 600;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .fare-divider {\n  height: 1px;\n  background: #e2e8f0;\n  margin: 1rem 0;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .grand-total-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 1.25rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .grand-total-row .total-label-box {\n  display: flex;\n  flex-direction: column;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .grand-total-row .total-label-box .total-title {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .grand-total-row .total-label-box .total-sub {\n  font-size: 0.72rem;\n  color: #64748b;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .grand-total-row .total-amount {\n  font-size: 1.6rem;\n  font-weight: 900;\n  color: #d97706;\n  line-height: 1;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section {\n  margin-bottom: 1.25rem;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-input-group {\n  display: flex;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-input-group input {\n  flex: 1;\n  border: none;\n  padding: 0.55rem 0.75rem;\n  font-size: 0.85rem;\n  outline: none;\n  text-transform: uppercase;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-input-group input::placeholder {\n  text-transform: none;\n  color: #94a3b8;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-input-group .btn-apply-coupon {\n  background: var(--color-primary);\n  color: #ffffff;\n  border: none;\n  font-size: 0.78rem;\n  font-weight: 800;\n  padding: 0 1rem;\n  cursor: pointer;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-input-group .btn-apply-coupon:hover {\n  background: var(--color-primary-dark);\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-msg {\n  font-size: 0.75rem;\n  margin-top: 0.35rem;\n  font-weight: 600;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-msg.success {\n  color: #15803d;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .coupon-msg.error {\n  color: #dc2626;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .promo-suggestion {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #fffbeb;\n  border: 1px dashed #f59e0b;\n  border-radius: 6px;\n  padding: 0.4rem 0.6rem;\n  margin-top: 0.5rem;\n  cursor: pointer;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .promo-suggestion .promo-badge {\n  font-size: 0.72rem;\n  font-weight: 800;\n  background: #f59e0b;\n  color: #ffffff;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .promo-suggestion .promo-desc {\n  font-size: 0.72rem;\n  color: #92400e;\n  font-weight: 600;\n}\n.flight-details-container .sidebar-column .mmt-fare-summary-card .coupon-section .promo-suggestion:hover {\n  background: #fef3c7;\n}\n.flight-details-container .sidebar-column .proceed-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-top: 0.25rem;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action {\n  width: 100%;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main {\n  width: 100%;\n  padding: 0.9rem 1.1rem;\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--primary-gradient, var(--primary-gradient));\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    filter 0.2s ease;\n  letter-spacing: 0.4px;\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent));\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main .btn-arrow {\n  transition: transform 0.2s ease;\n  flex-shrink: 0;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main:hover:not(:disabled):not(.btn-disabled) {\n  filter: brightness(0.95);\n  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n  transform: translateY(-1px);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main:hover:not(:disabled):not(.btn-disabled) .btn-arrow {\n  transform: translateX(3px);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main:focus-visible {\n  outline: 2px solid var(--color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main:disabled,\n.flight-details-container .sidebar-column .proceed-box .sidebar-main-action .btn-proceed-main.btn-disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n  background: var(--text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls {\n  display: flex;\n  align-items: stretch;\n  gap: 0.65rem;\n  width: 100%;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev,\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  padding: 0.8rem 0.9rem;\n  border-radius: 10px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease,\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    filter 0.2s ease;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev .btn-arrow,\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next .btn-arrow {\n  flex-shrink: 0;\n  transition: transform 0.2s ease;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev:focus-visible,\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next:focus-visible {\n  outline: 2px solid var(--color-primary, #0084ff);\n  outline-offset: 2px;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev {\n  flex: 0 0 auto;\n  min-width: 96px;\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--color-primary, #0084ff);\n  background: var(--color-primary-subtle, #f0f7ff);\n  border: 1.5px solid var(--color-primary, #0084ff);\n  box-shadow: var(--shadow-sm, 0 1px 7px rgba(0, 0, 0, 0.08));\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev:hover {\n  background: var(--color-primary-light, #eaf5ff);\n  border-color: var(--color-primary-dark, #0066cc);\n  color: var(--color-primary-dark, #0066cc);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent));\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev:hover .btn-arrow {\n  transform: translateX(-2px);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-prev:active {\n  transform: translateY(0);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next {\n  flex: 1;\n  min-width: 0;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: #ffffff;\n  background: var(--primary-gradient, var(--primary-gradient));\n  border: none;\n  letter-spacing: 0.35px;\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent));\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next:hover:not(:disabled):not(.btn-disabled) {\n  filter: brightness(0.95);\n  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n  transform: translateY(-1px);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next:hover:not(:disabled):not(.btn-disabled) .btn-arrow {\n  transform: translateX(3px);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next:active:not(:disabled):not(.btn-disabled) {\n  transform: translateY(0);\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next:disabled,\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next.btn-disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n  background: var(--text-light, #94a3b8) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  filter: none !important;\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next.unlocked:not(:disabled) {\n  background: var(--primary-gradient, var(--primary-gradient));\n  box-shadow: var(--shadow-hover, 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent));\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-stepper-controls .btn-sidebar-next.unlocked:not(:disabled):hover {\n  filter: brightness(0.95);\n  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n.flight-details-container .sidebar-column .proceed-box .sidebar-warning-note {\n  padding: 8px 10px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-left: 3px solid #ef4444;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  color: #991b1b;\n  font-weight: 600;\n  margin-bottom: 10px;\n  line-height: 1.4;\n  animation: modalFadeIn 0.2s ease;\n}\n.flight-details-container .sidebar-column .proceed-box .btn-proceed-theme {\n  width: 100%;\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: none;\n  padding: 0.95rem 1rem;\n  border-radius: 10px;\n  font-size: 0.92rem;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n  box-shadow: var(--shadow-hover);\n  transition: all 0.2s ease;\n  text-align: center;\n}\n.flight-details-container .sidebar-column .proceed-box .btn-proceed-theme:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-hover);\n}\n.flight-details-container .sidebar-column .proceed-box .btn-proceed-theme:active {\n  transform: translateY(0);\n}\n.flight-details-container .sidebar-column .proceed-box .reassurance-tag {\n  font-size: 0.72rem;\n  color: #64748b;\n  text-align: center;\n}\n.flight-details-container .sidebar-column .proceed-box .reassurance-tag.warning-text {\n  color: #d97706;\n  font-weight: 700;\n}\n@keyframes pulse-green {\n  0% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);\n  }\n  70% {\n    transform: scale(1);\n    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);\n  }\n  100% {\n    transform: scale(0.95);\n    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes pulse-dot {\n  0% {\n    transform: scale(0.9);\n    opacity: 0.7;\n  }\n  50% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: scale(0.9);\n    opacity: 0.7;\n  }\n}\n.fare-failed-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.75);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 999999;\n  padding: 1.25rem;\n  animation: modalFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.fare-failed-modal-card {\n  position: relative;\n  background: #ffffff;\n  border-radius: 1.25rem;\n  width: 100%;\n  max-width: 480px;\n  box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.45), 0 0 0 1px rgba(239, 68, 68, 0.18);\n  overflow: hidden;\n  text-align: center;\n  animation: modalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.fare-failed-modal-card .modal-close-btn {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.85);\n  color: #475569;\n  font-size: 1rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n  z-index: 2;\n}\n.fare-failed-modal-card .modal-close-btn:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n  transform: scale(1.05);\n}\n.fare-failed-modal-card .modal-top-accent {\n  background:\n    linear-gradient(\n      135deg,\n      #fef2f2 0%,\n      #fee2e2 100%);\n  padding: 2rem 1.5rem 1.25rem;\n  display: flex;\n  justify-content: center;\n  border-bottom: 1px solid #fecaca;\n}\n.fare-failed-modal-card .modal-top-accent .modal-icon-wrapper {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 10px 25px -5px rgba(239, 68, 68, 0.25);\n  border: 3px solid #fca5a5;\n  animation: alertPulse 2s infinite ease-in-out;\n}\n.fare-failed-modal-card .modal-top-accent .modal-icon-wrapper .alert-icon {\n  font-size: 2.25rem;\n  line-height: 1;\n}\n.fare-failed-modal-card .modal-body {\n  padding: 1.5rem 2rem 2rem;\n}\n.fare-failed-modal-card .modal-body .modal-title {\n  font-size: 1.35rem;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 0.5rem;\n  letter-spacing: -0.02em;\n}\n.fare-failed-modal-card .modal-body .modal-desc {\n  font-size: 0.95rem;\n  color: #334155;\n  margin: 0 0 1rem;\n  line-height: 1.5;\n}\n.fare-failed-modal-card .modal-body .modal-session-box {\n  background: #fef2f2;\n  border: 1px solid #fee2e2;\n  border-left: 4px solid #ef4444;\n  border-radius: 8px;\n  padding: 0.85rem 1.25rem;\n  text-align: center;\n  margin: 0 auto 1.25rem;\n}\n.fare-failed-modal-card .modal-body .modal-session-box .session-status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #b91c1c;\n  margin-bottom: 4px;\n}\n.fare-failed-modal-card .modal-body .modal-session-box .session-status-badge .dot-expired {\n  color: #ef4444;\n  font-size: 0.85rem;\n  animation: pulse-dot 1.5s infinite ease-in-out;\n}\n.fare-failed-modal-card .modal-body .modal-session-box .session-status-sub {\n  font-size: 0.84rem;\n  color: #7f1d1d;\n  margin: 0;\n  line-height: 1.45;\n}\n.fare-failed-modal-card .modal-body .modal-countdown-strip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: #f1f5f9;\n  border-radius: 9999px;\n  padding: 5px 14px;\n  font-size: 0.8rem;\n  color: #475569;\n  margin-bottom: 1.5rem;\n}\n.fare-failed-modal-card .modal-body .modal-countdown-strip .timer-icon {\n  font-size: 0.9rem;\n}\n.fare-failed-modal-card .modal-body .modal-countdown-strip strong {\n  color: #0f172a;\n}\n.fare-failed-modal-card .modal-body .modal-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-primary {\n  background: var(--primary-gradient);\n  color: #ffffff;\n  border: none;\n  border-radius: 0.75rem;\n  padding: 0.85rem 1.5rem;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--color-primary) 35%, transparent);\n  transition: all 0.2s ease;\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-primary:hover {\n  background: var(--primary-gradient);\n  box-shadow: 0 6px 16px color-mix(in srgb, var(--color-primary) 35%, transparent);\n  transform: translateY(-1px);\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-primary:active {\n  transform: translateY(0);\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-primary .btn-icon {\n  font-size: 1.1rem;\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-secondary {\n  background: transparent;\n  color: #64748b;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n  padding: 0.7rem 1.5rem;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.fare-failed-modal-card .modal-body .modal-actions .btn-modal-secondary:hover {\n  background: #f8fafc;\n  color: #1e293b;\n  border-color: #94a3b8;\n}\n@keyframes modalFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes modalSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes alertPulse {\n  0% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.06);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n@keyframes gstFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes customSelectFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.floating-test-fill-btn {\n  position: fixed;\n  bottom: 28px;\n  right: 28px;\n  z-index: 9999;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a 0%,\n      #15803d 100%);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: 50px;\n  padding: 11px 20px;\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 8px 24px rgba(22, 163, 74, 0.4), 0 2px 8px rgba(0, 0, 0, 0.15);\n  backdrop-filter: blur(6px);\n  -webkit-backdrop-filter: blur(6px);\n  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.floating-test-fill-btn .test-bolt {\n  font-size: 15px;\n  line-height: 1;\n  display: inline-block;\n  animation: boltPulse 1.8s infinite ease-in-out;\n}\n.floating-test-fill-btn .test-text {\n  letter-spacing: 0.2px;\n  white-space: nowrap;\n}\n.floating-test-fill-btn .test-env-chip {\n  background: rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  color: #bbf7d0;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  padding: 2px 7px;\n  border-radius: 12px;\n  text-transform: uppercase;\n}\n.floating-test-fill-btn:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #15803d 0%,\n      #166534 100%);\n  transform: translateY(-3px) scale(1.02);\n  box-shadow: 0 12px 28px rgba(22, 163, 74, 0.5), 0 4px 10px rgba(0, 0, 0, 0.2);\n}\n.floating-test-fill-btn:active {\n  transform: translateY(0) scale(0.98);\n}\n@keyframes boltPulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(1.25);\n    opacity: 0.85;\n  }\n}\n.round-trip-itinerary-card {\n  padding: 0 !important;\n  overflow: hidden;\n}\n.round-trip-itinerary-card .rt-summary-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding: 0.95rem 1.4rem;\n  background: var(--primary-soft-gradient);\n  border-bottom: 1px solid var(--border-light);\n}\n.round-trip-itinerary-card .rt-summary-banner .rt-banner-left {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.round-trip-itinerary-card .rt-summary-banner .rt-banner-left h2 {\n  margin: 0;\n  font-size: 1.12rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.round-trip-itinerary-card .rt-summary-banner .rt-banner-left .rt-mode-pill {\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: #ffffff;\n  font-size: 0.72rem;\n  font-weight: 800;\n  letter-spacing: 0.3px;\n}\n.round-trip-itinerary-card .rt-summary-banner .rt-legs-count {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.round-trip-itinerary-card .rt-itinerary-tabs {\n  margin: 0.95rem 1.4rem 0;\n  display: flex;\n  gap: 0.65rem;\n  background: var(--bg-tabs);\n  padding: 0.35rem;\n  border-radius: 10px;\n  border: 1px solid var(--border-light);\n}\n@media (max-width: 640px) {\n  .round-trip-itinerary-card .rt-itinerary-tabs {\n    flex-direction: column;\n    margin: 0.85rem 1rem 0;\n  }\n}\n.round-trip-itinerary-card .rt-itinerary-tabs .btn-sector-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.55rem;\n  padding: 0.62rem 0.9rem;\n  border: 1px solid transparent;\n  background: transparent;\n  border-radius: 8px;\n  font-size: 0.86rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.round-trip-itinerary-card .rt-itinerary-tabs .btn-sector-tab:hover:not(.active) {\n  color: var(--text-main);\n  background: rgba(255, 255, 255, 0.55);\n}\n.round-trip-itinerary-card .rt-itinerary-tabs .btn-sector-tab .sector-badge {\n  font-size: 0.7rem;\n  font-weight: 800;\n  padding: 0.16rem 0.48rem;\n  border-radius: 5px;\n  background: var(--border-light);\n  color: var(--text-sub);\n  letter-spacing: 0.25px;\n}\n.round-trip-itinerary-card .rt-itinerary-tabs .btn-sector-tab.active {\n  background: var(--primary-soft-gradient);\n  color: var(--color-primary-dark);\n  border-color: var(--color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 12%, transparent);\n}\n.round-trip-itinerary-card .rt-itinerary-tabs .btn-sector-tab.active .sector-badge {\n  background: var(--bg-card);\n  color: var(--color-primary);\n}\n.round-trip-itinerary-card .rt-leg-section {\n  padding: 1.2rem 1.4rem;\n}\n.round-trip-itinerary-card .rt-leg-section.has-top-divider {\n  border-top: 2px dashed var(--border-light);\n  background: var(--bg-subtle);\n}\n.round-trip-itinerary-card .rt-leg-section .rt-leg-header {\n  margin-bottom: 0.85rem;\n  padding-bottom: 0.75rem;\n}\n.round-trip-itinerary-card .rt-leg-section .rt-leg-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.55rem;\n  margin-bottom: 0.2rem;\n}\n.round-trip-itinerary-card .rt-leg-section .rt-leg-title-row h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-title);\n}\n.round-trip-itinerary-card .rt-leg-section .rt-leg-badge {\n  padding: 0.18rem 0.55rem;\n  border-radius: 6px;\n  background: var(--color-primary);\n  color: #ffffff;\n  font-size: 0.68rem;\n  font-weight: 800;\n  letter-spacing: 0.4px;\n}\n.round-trip-itinerary-card .rt-leg-section .rt-leg-badge.return {\n  background: var(--color-return);\n}\n.flight-details-container .addons-container-card {\n  border-radius: 12px;\n  overflow-x: clip;\n}\n.flight-details-container .addons-container-card .addons-nav-header {\n  padding: 0.95rem 1.25rem;\n  border-radius: 12px 12px 0 0;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-title-row h3 {\n  margin: 0;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n  outline: none;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger .info-icon-circle {\n  width: 19px;\n  height: 19px;\n  border-radius: 999px;\n  border: 1.5px solid var(--color-primary-border);\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n  font-size: 0.72rem;\n  font-weight: 800;\n  font-style: italic;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.15s ease;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger .addons-info-tooltip {\n  position: absolute;\n  top: calc(100% + 8px);\n  left: 50%;\n  transform: translateX(-50%) translateY(-4px);\n  width: max-content;\n  max-width: 280px;\n  padding: 0.5rem 0.75rem;\n  border-radius: 8px;\n  background: var(--bg-tooltip);\n  color: var(--text-tooltip);\n  font-size: 0.74rem;\n  font-weight: 500;\n  line-height: 1.4;\n  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  z-index: 600;\n  transition:\n    opacity 0.18s ease,\n    transform 0.18s ease,\n    visibility 0.18s ease;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger:hover .info-icon-circle,\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger:focus-within .info-icon-circle {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: #ffffff;\n}\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger:hover .addons-info-tooltip,\n.flight-details-container .addons-container-card .addons-nav-header .addons-info-trigger:focus-within .addons-info-tooltip {\n  opacity: 1;\n  visibility: visible;\n  transform: translateX(-50%) translateY(0);\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active {\n  background: var(--primary-soft-gradient);\n  border-bottom: 3px solid var(--color-primary);\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active .tab-text .tab-title {\n  color: var(--color-primary-dark);\n  font-weight: 800;\n}\n.flight-details-container .addons-container-card .mmt-tab-nav .tab-btn.active .tab-text .tab-subtext {\n  color: var(--color-primary-active-sub);\n}\n.flight-details-container .addons-container-card .tab-content {\n  padding: 0.9rem 1.25rem 1.25rem;\n}\n.flight-details-container .addons-container-card .tab-content .sector-tabs-bar {\n  margin-bottom: 0.8rem;\n  padding: 0.28rem;\n  gap: 0.5rem;\n}\n.flight-details-container .addons-container-card .tab-content .sector-tabs-bar .btn-sector-tab {\n  padding: 0.48rem 0.85rem;\n  font-size: 0.84rem;\n}\n.flight-details-container .addons-container-card .tab-content .sector-tabs-bar .btn-sector-tab.active {\n  background: var(--primary-soft-gradient);\n  color: var(--color-primary-dark);\n  border: 1px solid var(--color-primary-border);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 12%, transparent);\n}\n.flight-details-container .addons-container-card .tab-content .sector-tabs-bar .btn-sector-tab.active .sector-badge {\n  background: var(--bg-card);\n  color: var(--color-primary);\n}\n/*# sourceMappingURL=round-trip-details.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoundTripDetailsComponent, { className: "RoundTripDetailsComponent", filePath: "src/app/features/flights/round-trip-details/round-trip-details.component.ts", lineNumber: 64 });
})();
export {
  RoundTripDetailsComponent
};
//# debugId=5a5c80f7-98c4-5294-9b46-63c14ce721da
//# sourceMappingURL=chunk-P3XJDDQP.js.map
