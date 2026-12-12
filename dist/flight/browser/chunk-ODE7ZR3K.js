import {
  CurrencyFormatPipe
} from "./chunk-TK2NVON2.js";
import {
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7SIHSNF.js";

// src/app/features/my-trips/my-trips.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function MyTripsComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 4)(4, "div", 5)(5, "span", 6);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "span", 7);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "h3", 8);
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "p", 9);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "span", 10);
    \u0275\u0275text(14);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(15, "div", 11)(16, "div", 12);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "currencyFormat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "button", 13);
    \u0275\u0275text(20, "Download E-Ticket");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const trip_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", trip_r1.type === "FLIGHT" ? "\u2708\uFE0F" : "\u{1F3E8}", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("PNR / Ref: ", trip_r1.bookingRef);
    \u0275\u0275advance();
    \u0275\u0275classMap(trip_r1.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(trip_r1.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(trip_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(trip_r1.subtitle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Date: ", trip_r1.travelDate);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 9, trip_r1.amount));
  }
}
var MyTripsComponent = class _MyTripsComponent {
  trips = signal(
    [
      {
        id: "TRIP-1",
        bookingRef: "MMT84920482",
        type: "FLIGHT",
        title: "Delhi to Mumbai",
        subtitle: "IndiGo 6E-204 (1 Adult)",
        travelDate: "15 Nov 2026",
        status: "CONFIRMED",
        amount: 5050
      },
      {
        id: "TRIP-2",
        bookingRef: "MMT50392019",
        type: "HOTEL",
        title: "Taj Exotica Resort & Spa, Goa",
        subtitle: "Deluxe Sea View Room (2 Nights)",
        travelDate: "28 Oct 2026",
        status: "COMPLETED",
        amount: 33e3
      }
    ],
    ...ngDevMode ? [{ debugName: "trips" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function MyTripsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MyTripsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MyTripsComponent, selectors: [["app-my-trips"]], decls: 6, vars: 0, consts: [[1, "my-trips-container"], [1, "trips-list"], [1, "trip-card"], [1, "type-icon"], [1, "trip-info"], [1, "status-row"], [1, "booking-ref"], [1, "status-badge"], [1, "trip-title"], [1, "trip-sub"], [1, "trip-date"], [1, "trip-actions"], [1, "amount"], ["type", "button", 1, "btn-ticket"]], template: function MyTripsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "h2");
      \u0275\u0275text(2, "My Bookings & Trips");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "div", 1);
      \u0275\u0275repeaterCreate(4, MyTripsComponent_For_5_Template, 21, 11, "div", 2, _forTrack0);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.trips());
    }
  }, dependencies: [CurrencyFormatPipe], styles: ["\n.my-trips-container[_ngcontent-%COMP%] {\n  max-width: 960px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: grid;\n  grid-template-columns: 60px 1fr 180px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 0.35rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .booking-ref[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-badge.confirmed[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-badge.completed[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary-light);\n  color: var(--%NS%color-primary-dark);\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-badge.cancelled[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .trip-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .trip-sub[_ngcontent-%COMP%] {\n  margin: 0 0 0.4rem;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-info[_ngcontent-%COMP%]   .trip-date[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #0f172a;\n  font-weight: 600;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-actions[_ngcontent-%COMP%] {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-actions[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: #0f172a;\n  margin-bottom: 0.5rem;\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-actions[_ngcontent-%COMP%]   .btn-ticket[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 0.85rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--%NS%color-primary);\n}\n.my-trips-container[_ngcontent-%COMP%]   .trips-list[_ngcontent-%COMP%]   .trip-card[_ngcontent-%COMP%]   .trip-actions[_ngcontent-%COMP%]   .btn-ticket[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n}\n/*# sourceMappingURL=my-trips.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MyTripsComponent, [{
    type: Component,
    args: [{ selector: "app-my-trips", standalone: true, imports: [CurrencyFormatPipe], template: `<div class="my-trips-container">
  <h2>My Bookings & Trips</h2>
  <div class="trips-list">
    @for (trip of trips(); track trip.id) {
      <div class="trip-card">
        <div class="type-icon">
          {{ trip.type === 'FLIGHT' ? '\u2708\uFE0F' : '\u{1F3E8}' }}
        </div>
        <div class="trip-info">
          <div class="status-row">
            <span class="booking-ref">PNR / Ref: {{ trip.bookingRef }}</span>
            <span class="status-badge" [class]="trip.status.toLowerCase()">{{ trip.status }}</span>
          </div>
          <h3 class="trip-title">{{ trip.title }}</h3>
          <p class="trip-sub">{{ trip.subtitle }}</p>
          <span class="trip-date">Date: {{ trip.travelDate }}</span>
        </div>
        <div class="trip-actions">
          <div class="amount">{{ trip.amount | currencyFormat }}</div>
          <button class="btn-ticket" type="button">Download E-Ticket</button>
        </div>
      </div>
    }
  </div>
</div>

`, styles: ["/* src/app/features/my-trips/my-trips.component.scss */\n.my-trips-container {\n  max-width: 960px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.my-trips-container h2 {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.my-trips-container .trips-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.my-trips-container .trips-list .trip-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: grid;\n  grid-template-columns: 60px 1fr 180px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.my-trips-container .trips-list .trip-card .type-icon {\n  font-size: 2.2rem;\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 0.35rem;\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row .booking-ref {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row .status-badge {\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row .status-badge.confirmed {\n  background: #dcfce7;\n  color: #15803d;\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row .status-badge.completed {\n  background: var(--color-primary-light);\n  color: var(--color-primary-dark);\n}\n.my-trips-container .trips-list .trip-card .trip-info .status-row .status-badge.cancelled {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.my-trips-container .trips-list .trip-card .trip-info .trip-title {\n  margin: 0 0 0.25rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.my-trips-container .trips-list .trip-card .trip-info .trip-sub {\n  margin: 0 0 0.4rem;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.my-trips-container .trips-list .trip-card .trip-info .trip-date {\n  font-size: 0.85rem;\n  color: #0f172a;\n  font-weight: 600;\n}\n.my-trips-container .trips-list .trip-card .trip-actions {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.my-trips-container .trips-list .trip-card .trip-actions .amount {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: #0f172a;\n  margin-bottom: 0.5rem;\n}\n.my-trips-container .trips-list .trip-card .trip-actions .btn-ticket {\n  background: #f1f5f9;\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 0.85rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--color-primary);\n}\n.my-trips-container .trips-list .trip-card .trip-actions .btn-ticket:hover {\n  background: #e2e8f0;\n}\n/*# sourceMappingURL=my-trips.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MyTripsComponent, { className: "MyTripsComponent", filePath: "src/app/features/my-trips/my-trips.component.ts", lineNumber: 22 });
})();

// src/app/features/my-trips/my-trips.routes.ts
var MY_TRIPS_ROUTES = [
  {
    path: "",
    component: MyTripsComponent
  }
];
export {
  MY_TRIPS_ROUTES
};
//# debugId=4c8b0459-bc4b-5bd7-9b15-ce3dbe6b4215
//# sourceMappingURL=chunk-ODE7ZR3K.js.map
