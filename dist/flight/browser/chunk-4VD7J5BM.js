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
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-R7SIHSNF.js";

// src/app/admin/dashboard/dashboard.component.ts
function DashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3)(2, "span", 4);
    \u0275\u0275text(3, "Gross Revenue");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 5);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currencyFormat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "span", 6);
    \u0275\u0275text(8, "\u2191 14.8% vs last month");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "div", 3)(10, "span", 4);
    \u0275\u0275text(11, "Total Bookings");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "div", 7);
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "span", 8);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(16, "div", 3)(17, "span", 4);
    \u0275\u0275text(18, "Registered Travelers");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "div", 7);
    \u0275\u0275text(20);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "span", 6);
    \u0275\u0275text(22, "\u2191 8.2% new users");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(23, "div", 3)(24, "span", 4);
    \u0275\u0275text(25, "Cancellation Rate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(26, "div", 7);
    \u0275\u0275text(27);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(28, "span", 9);
    \u0275\u0275text(29, "Platform benchmark: < 3%");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const s_r1 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, s_r1.totalRevenue));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(s_r1.totalBookings);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Flights: ", s_r1.flightBookingsCount, " | Hotels: ", s_r1.hotelBookingsCount);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(s_r1.activeUsers);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", s_r1.cancellationRate, "%");
  }
}
var DashboardComponent = class _DashboardComponent {
  stats = signal(
    {
      totalRevenue: 2845e4,
      totalBookings: 4320,
      activeUsers: 18940,
      flightBookingsCount: 3120,
      hotelBookingsCount: 1200,
      cancellationRate: 2.4
    },
    ...ngDevMode ? [{ debugName: "stats" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-admin-dashboard"]], decls: 7, vars: 1, consts: [[1, "dashboard-page"], [1, "page-title"], [1, "stats-cards-grid"], [1, "stat-card"], [1, "label"], [1, "value", "highlight"], [1, "trend", "positive"], [1, "value"], [1, "sub"], [1, "trend", "negative"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Operations & Analytics Overview");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "p");
      \u0275\u0275text(5, "Real-time booking and revenue metrics across flight and hotel partners");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(6, DashboardComponent_Conditional_6_Template, 30, 8, "div", 2);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(6);
      \u0275\u0275conditional((tmp_0_0 = ctx.stats()) ? 6 : -1, tmp_0_0);
    }
  }, dependencies: [CurrencyFormatPipe], styles: ["\n.dashboard-page[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.dashboard-page[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.3rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.dashboard-page[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1.5rem;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 800;\n  color: #1e293b;\n  margin: 0.5rem 0 0.25rem;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .value.highlight[_ngcontent-%COMP%] {\n  color: #0284c7;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .trend[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .trend.positive[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .trend.negative[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.dashboard-page[_ngcontent-%COMP%]   .stats-cards-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sub[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n/*# sourceMappingURL=dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admin-dashboard", standalone: true, imports: [CurrencyFormatPipe], template: '<div class="dashboard-page">\n  <div class="page-title">\n    <h2>Operations & Analytics Overview</h2>\n    <p>Real-time booking and revenue metrics across flight and hotel partners</p>\n  </div>\n\n  @if (stats(); as s) {\n    <div class="stats-cards-grid">\n      <div class="stat-card">\n        <span class="label">Gross Revenue</span>\n        <div class="value highlight">{{ s.totalRevenue | currencyFormat }}</div>\n        <span class="trend positive">\u2191 14.8% vs last month</span>\n      </div>\n\n      <div class="stat-card">\n        <span class="label">Total Bookings</span>\n        <div class="value">{{ s.totalBookings }}</div>\n        <span class="sub">Flights: {{ s.flightBookingsCount }} | Hotels: {{ s.hotelBookingsCount }}</span>\n      </div>\n\n      <div class="stat-card">\n        <span class="label">Registered Travelers</span>\n        <div class="value">{{ s.activeUsers }}</div>\n        <span class="trend positive">\u2191 8.2% new users</span>\n      </div>\n\n      <div class="stat-card">\n        <span class="label">Cancellation Rate</span>\n        <div class="value">{{ s.cancellationRate }}%</div>\n        <span class="trend negative">Platform benchmark: &lt; 3%</span>\n      </div>\n    </div>\n  }\n</div>\n\n', styles: ["/* src/app/admin/dashboard/dashboard.component.scss */\n.dashboard-page .page-title {\n  margin-bottom: 2rem;\n}\n.dashboard-page .page-title h2 {\n  margin: 0 0 0.3rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.dashboard-page .page-title p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.dashboard-page .stats-cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1.5rem;\n}\n.dashboard-page .stats-cards-grid .stat-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.dashboard-page .stats-cards-grid .stat-card .label {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n}\n.dashboard-page .stats-cards-grid .stat-card .value {\n  font-size: 1.8rem;\n  font-weight: 800;\n  color: #1e293b;\n  margin: 0.5rem 0 0.25rem;\n}\n.dashboard-page .stats-cards-grid .stat-card .value.highlight {\n  color: #0284c7;\n}\n.dashboard-page .stats-cards-grid .stat-card .trend {\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.dashboard-page .stats-cards-grid .stat-card .trend.positive {\n  color: #16a34a;\n}\n.dashboard-page .stats-cards-grid .stat-card .trend.negative {\n  color: #64748b;\n}\n.dashboard-page .stats-cards-grid .stat-card .sub {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n/*# sourceMappingURL=dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/admin/dashboard/dashboard.component.ts", lineNumber: 12 });
})();

// src/app/admin/bookings/admin-bookings.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminBookingsComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(4, "td")(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "small", 5);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "td")(10, "span", 6);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "td")(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "currencyFormat");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(18, "td")(19, "span", 7);
    \u0275\u0275text(20);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.customerName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.customerEmail);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(item_r1.bookingType.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1.bookingType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.bookingDate);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 11, item_r1.amount));
    \u0275\u0275advance(3);
    \u0275\u0275classMap(item_r1.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1.status);
  }
}
var AdminBookingsComponent = class _AdminBookingsComponent {
  bookings = signal(
    [
      {
        id: "BK-901",
        customerName: "Rahul Sharma",
        customerEmail: "rahul.s@example.com",
        bookingType: "FLIGHT",
        bookingDate: "2026-11-01",
        amount: 5050,
        status: "CONFIRMED"
      },
      {
        id: "BK-902",
        customerName: "Priya Patel",
        customerEmail: "priya.p@example.com",
        bookingType: "HOTEL",
        bookingDate: "2026-11-02",
        amount: 33e3,
        status: "CONFIRMED"
      },
      {
        id: "BK-903",
        customerName: "Amit Verma",
        customerEmail: "amit.v@example.com",
        bookingType: "FLIGHT",
        bookingDate: "2026-10-31",
        amount: 8900,
        status: "CANCELLED"
      }
    ],
    ...ngDevMode ? [{ debugName: "bookings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function AdminBookingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBookingsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBookingsComponent, selectors: [["app-admin-bookings"]], decls: 25, vars: 1, consts: [[1, "admin-bookings-page"], [1, "page-header"], [1, "count-badge"], [1, "table-container"], [1, "data-table"], [1, "text-muted"], [1, "type-pill"], [1, "badge"]], template: function AdminBookingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Bookings Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "span", 2);
      \u0275\u0275text(5);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 3)(7, "table", 4)(8, "thead")(9, "tr")(10, "th");
      \u0275\u0275text(11, "Booking ID");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "th");
      \u0275\u0275text(13, "Customer");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "th");
      \u0275\u0275text(15, "Type");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "th");
      \u0275\u0275text(17, "Date");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "th");
      \u0275\u0275text(19, "Amount");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "th");
      \u0275\u0275text(21, "Status");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(22, "tbody");
      \u0275\u0275repeaterCreate(23, AdminBookingsComponent_For_24_Template, 21, 13, "tr", null, _forTrack0);
      \u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.bookings().length, " Total Transactions");
      \u0275\u0275advance(18);
      \u0275\u0275repeater(ctx.bookings());
    }
  }, dependencies: [CurrencyFormatPipe], styles: ["\n.admin-bookings-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  padding: 0.3rem 0.75rem;\n  border-radius: 4px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.8rem;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .type-pill[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .type-pill.flight[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .type-pill.hotel[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #b45309;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .badge.confirmed[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .badge.cancelled[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.admin-bookings-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .badge.pending[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #854d0e;\n}\n/*# sourceMappingURL=admin-bookings.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBookingsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-bookings", standalone: true, imports: [CurrencyFormatPipe], template: '<div class="admin-bookings-page">\n  <div class="page-header">\n    <h2>Bookings Management</h2>\n    <span class="count-badge">{{ bookings().length }} Total Transactions</span>\n  </div>\n\n  <div class="table-container">\n    <table class="data-table">\n      <thead>\n        <tr>\n          <th>Booking ID</th>\n          <th>Customer</th>\n          <th>Type</th>\n          <th>Date</th>\n          <th>Amount</th>\n          <th>Status</th>\n        </tr>\n      </thead>\n      <tbody>\n        @for (item of bookings(); track item.id) {\n          <tr>\n            <td><strong>{{ item.id }}</strong></td>\n            <td>\n              <div>{{ item.customerName }}</div>\n              <small class="text-muted">{{ item.customerEmail }}</small>\n            </td>\n            <td>\n              <span class="type-pill" [class]="item.bookingType.toLowerCase()">{{ item.bookingType }}</span>\n            </td>\n            <td>{{ item.bookingDate }}</td>\n            <td><strong>{{ item.amount | currencyFormat }}</strong></td>\n            <td>\n              <span class="badge" [class]="item.status.toLowerCase()">{{ item.status }}</span>\n            </td>\n          </tr>\n        }\n      </tbody>\n    </table>\n  </div>\n</div>\n\n', styles: ["/* src/app/admin/bookings/admin-bookings.component.scss */\n.admin-bookings-page .page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-bookings-page .page-header h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-bookings-page .page-header .count-badge {\n  background: #e2e8f0;\n  padding: 0.3rem 0.75rem;\n  border-radius: 4px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.admin-bookings-page .table-container {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-bookings-page .table-container .data-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-bookings-page .table-container .data-table th,\n.admin-bookings-page .table-container .data-table td {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-bookings-page .table-container .data-table th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-bookings-page .table-container .data-table .text-muted {\n  color: #64748b;\n  font-size: 0.8rem;\n}\n.admin-bookings-page .table-container .data-table .type-pill {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-bookings-page .table-container .data-table .type-pill.flight {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.admin-bookings-page .table-container .data-table .type-pill.hotel {\n  background: #fef3c7;\n  color: #b45309;\n}\n.admin-bookings-page .table-container .data-table .badge {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-bookings-page .table-container .data-table .badge.confirmed {\n  background: #dcfce7;\n  color: #15803d;\n}\n.admin-bookings-page .table-container .data-table .badge.cancelled {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.admin-bookings-page .table-container .data-table .badge.pending {\n  background: #fef9c3;\n  color: #854d0e;\n}\n/*# sourceMappingURL=admin-bookings.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBookingsComponent, { className: "AdminBookingsComponent", filePath: "src/app/admin/bookings/admin-bookings.component.ts", lineNumber: 12 });
})();

// src/app/admin/users/admin-users.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function AdminUsersComponent_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "td")(11, "span", 5);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "td")(14, "span", 6);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(16, "td");
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const user_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r1.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", user_r1.firstName, " ", user_r1.lastName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r1.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r1.phone || "N/A");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(user_r1.role.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(user_r1.role);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r1.isEmailVerified ? "Verified" : "Pending");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r1.createdAt);
  }
}
var AdminUsersComponent = class _AdminUsersComponent {
  users = signal(
    [
      {
        id: "USR-01",
        email: "rahul.s@example.com",
        firstName: "Rahul",
        lastName: "Sharma",
        phone: "9876543210",
        role: "CUSTOMER",
        isEmailVerified: true,
        createdAt: "2026-08-10"
      },
      {
        id: "USR-02",
        email: "admin.madan@example.com",
        firstName: "Madan",
        lastName: "Ghodechor",
        phone: "9822001122",
        role: "ADMIN",
        isEmailVerified: true,
        createdAt: "2026-01-01"
      }
    ],
    ...ngDevMode ? [{ debugName: "users" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function AdminUsersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminUsersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminUsersComponent, selectors: [["app-admin-users"]], decls: 27, vars: 1, consts: [[1, "admin-users-page"], [1, "page-header"], [1, "count-badge"], [1, "table-container"], [1, "data-table"], [1, "role-badge"], [1, "status-verified"]], template: function AdminUsersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "User Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "span", 2);
      \u0275\u0275text(5);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 3)(7, "table", 4)(8, "thead")(9, "tr")(10, "th");
      \u0275\u0275text(11, "User ID");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "th");
      \u0275\u0275text(13, "Name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "th");
      \u0275\u0275text(15, "Email");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "th");
      \u0275\u0275text(17, "Phone");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "th");
      \u0275\u0275text(19, "Role");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "th");
      \u0275\u0275text(21, "Status");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(22, "th");
      \u0275\u0275text(23, "Joined");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(24, "tbody");
      \u0275\u0275repeaterCreate(25, AdminUsersComponent_For_26_Template, 18, 10, "tr", null, _forTrack02);
      \u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.users().length, " Registered Accounts");
      \u0275\u0275advance(20);
      \u0275\u0275repeater(ctx.users());
    }
  }, styles: ["\n.admin-users-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-users-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-users-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .count-badge[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  padding: 0.3rem 0.75rem;\n  border-radius: 4px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .role-badge[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .role-badge.admin[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #b45309;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .role-badge.customer[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.admin-users-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .status-verified[_ngcontent-%COMP%] {\n  color: #16a34a;\n  font-weight: 600;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=admin-users.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminUsersComponent, [{
    type: Component,
    args: [{ selector: "app-admin-users", standalone: true, template: `<div class="admin-users-page">
  <div class="page-header">
    <h2>User Management</h2>
    <span class="count-badge">{{ users().length }} Registered Accounts</span>
  </div>

  <div class="table-container">
    <table class="data-table">
      <thead>
        <tr>
          <th>User ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Role</th>
          <th>Status</th>
          <th>Joined</th>
        </tr>
      </thead>
      <tbody>
        @for (user of users(); track user.id) {
          <tr>
            <td>{{ user.id }}</td>
            <td><strong>{{ user.firstName }} {{ user.lastName }}</strong></td>
            <td>{{ user.email }}</td>
            <td>{{ user.phone || 'N/A' }}</td>
            <td>
              <span class="role-badge" [class]="user.role.toLowerCase()">{{ user.role }}</span>
            </td>
            <td>
              <span class="status-verified">{{ user.isEmailVerified ? 'Verified' : 'Pending' }}</span>
            </td>
            <td>{{ user.createdAt }}</td>
          </tr>
        }
      </tbody>
    </table>
  </div>
</div>

`, styles: ["/* src/app/admin/users/admin-users.component.scss */\n.admin-users-page .page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-users-page .page-header h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-users-page .page-header .count-badge {\n  background: #e2e8f0;\n  padding: 0.3rem 0.75rem;\n  border-radius: 4px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.admin-users-page .table-container {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-users-page .table-container .data-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-users-page .table-container .data-table th,\n.admin-users-page .table-container .data-table td {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-users-page .table-container .data-table th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-users-page .table-container .data-table .role-badge {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-users-page .table-container .data-table .role-badge.admin {\n  background: #fef3c7;\n  color: #b45309;\n}\n.admin-users-page .table-container .data-table .role-badge.customer {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.admin-users-page .table-container .data-table .status-verified {\n  color: #16a34a;\n  font-weight: 600;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=admin-users.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminUsersComponent, { className: "AdminUsersComponent", filePath: "src/app/admin/users/admin-users.component.ts", lineNumber: 10 });
})();

// src/app/admin/hotels/admin-hotels.component.ts
var _forTrack03 = ($index, $item) => $item.id;
function AdminHotelsComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currencyFormat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "td")(14, "span", 5);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.hotelName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.city);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r1.roomsCount, " Rooms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 6, item_r1.averageRate));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r1.status);
  }
}
var AdminHotelsComponent = class _AdminHotelsComponent {
  hotelListings = signal(
    [
      {
        id: "HL-01",
        hotelName: "Taj Exotica Resort & Spa",
        city: "Goa",
        roomsCount: 140,
        averageRate: 16500,
        status: "ACTIVE"
      },
      {
        id: "HL-02",
        hotelName: "The Oberoi Amarvilas",
        city: "Agra",
        roomsCount: 102,
        averageRate: 28e3,
        status: "ACTIVE"
      },
      {
        id: "HL-03",
        hotelName: "ITC Grand Chola",
        city: "Chennai",
        roomsCount: 600,
        averageRate: 11e3,
        status: "ACTIVE"
      }
    ],
    ...ngDevMode ? [{ debugName: "hotelListings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function AdminHotelsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminHotelsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminHotelsComponent, selectors: [["app-admin-hotels"]], decls: 25, vars: 0, consts: [[1, "admin-hotels-page"], [1, "page-header"], ["type", "button", 1, "btn-primary"], [1, "table-container"], [1, "data-table"], [1, "status-badge", "active"]], template: function AdminHotelsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Hotels Inventory Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "button", 2);
      \u0275\u0275text(5, "+ Onboard New Hotel");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 3)(7, "table", 4)(8, "thead")(9, "tr")(10, "th");
      \u0275\u0275text(11, "ID");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "th");
      \u0275\u0275text(13, "Property Name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "th");
      \u0275\u0275text(15, "City");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "th");
      \u0275\u0275text(17, "Room Inventory");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "th");
      \u0275\u0275text(19, "Avg Rate / Night");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "th");
      \u0275\u0275text(21, "Status");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(22, "tbody");
      \u0275\u0275repeaterCreate(23, AdminHotelsComponent_For_24_Template, 16, 8, "tr", null, _forTrack03);
      \u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(23);
      \u0275\u0275repeater(ctx.hotelListings());
    }
  }, dependencies: [CurrencyFormatPipe], styles: ["\n.admin-hotels-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-hotels-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n/*# sourceMappingURL=admin-hotels.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminHotelsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-hotels", standalone: true, imports: [CurrencyFormatPipe], template: '<div class="admin-hotels-page">\n  <div class="page-header">\n    <h2>Hotels Inventory Management</h2>\n    <button class="btn-primary" type="button">+ Onboard New Hotel</button>\n  </div>\n\n  <div class="table-container">\n    <table class="data-table">\n      <thead>\n        <tr>\n          <th>ID</th>\n          <th>Property Name</th>\n          <th>City</th>\n          <th>Room Inventory</th>\n          <th>Avg Rate / Night</th>\n          <th>Status</th>\n        </tr>\n      </thead>\n      <tbody>\n        @for (item of hotelListings(); track item.id) {\n          <tr>\n            <td>{{ item.id }}</td>\n            <td><strong>{{ item.hotelName }}</strong></td>\n            <td>{{ item.city }}</td>\n            <td>{{ item.roomsCount }} Rooms</td>\n            <td>{{ item.averageRate | currencyFormat }}</td>\n            <td>\n              <span class="status-badge active">{{ item.status }}</span>\n            </td>\n          </tr>\n        }\n      </tbody>\n    </table>\n  </div>\n</div>\n\n', styles: ["/* src/app/admin/hotels/admin-hotels.component.scss */\n.admin-hotels-page .page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-hotels-page .page-header h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-hotels-page .page-header .btn-primary {\n  background: #0084ff;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-hotels-page .table-container {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-hotels-page .table-container .data-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-hotels-page .table-container .data-table th,\n.admin-hotels-page .table-container .data-table td {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-hotels-page .table-container .data-table th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-hotels-page .table-container .data-table .status-badge {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-hotels-page .table-container .data-table .status-badge.active {\n  background: #dcfce7;\n  color: #15803d;\n}\n/*# sourceMappingURL=admin-hotels.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminHotelsComponent, { className: "AdminHotelsComponent", filePath: "src/app/admin/hotels/admin-hotels.component.ts", lineNumber: 12 });
})();

// src/app/admin/flights/admin-flights.component.ts
var _forTrack04 = ($index, $item) => $item.id;
function AdminFlightsComponent_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "td")(15, "span", 5);
    \u0275\u0275text(16);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.airline);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.flightNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.origin);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.destination);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r1.dailyFrequency, " Flights / Day");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", item_r1.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.active ? "Operational" : "Suspended", " ");
  }
}
var AdminFlightsComponent = class _AdminFlightsComponent {
  flightRoutes = signal(
    [
      {
        id: "RT-01",
        airline: "IndiGo",
        flightNumber: "6E-204",
        origin: "DEL (Delhi)",
        destination: "BOM (Mumbai)",
        dailyFrequency: 6,
        active: true
      },
      {
        id: "RT-02",
        airline: "Air India",
        flightNumber: "AI-805",
        origin: "DEL (Delhi)",
        destination: "BOM (Mumbai)",
        dailyFrequency: 4,
        active: true
      },
      {
        id: "RT-03",
        airline: "Akasa Air",
        flightNumber: "QP-1301",
        origin: "BLR (Bangalore)",
        destination: "GOI (Goa)",
        dailyFrequency: 2,
        active: true
      }
    ],
    ...ngDevMode ? [{ debugName: "flightRoutes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function AdminFlightsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminFlightsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminFlightsComponent, selectors: [["app-admin-flights"]], decls: 27, vars: 0, consts: [[1, "admin-flights-page"], [1, "page-header"], ["type", "button", 1, "btn-primary"], [1, "table-container"], [1, "data-table"], [1, "status-badge"]], template: function AdminFlightsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Flight Schedules & Routes Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "button", 2);
      \u0275\u0275text(5, "+ Add Airline Route");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 3)(7, "table", 4)(8, "thead")(9, "tr")(10, "th");
      \u0275\u0275text(11, "Route ID");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "th");
      \u0275\u0275text(13, "Airline");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "th");
      \u0275\u0275text(15, "Flight No");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "th");
      \u0275\u0275text(17, "Origin");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "th");
      \u0275\u0275text(19, "Destination");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "th");
      \u0275\u0275text(21, "Daily Frequency");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(22, "th");
      \u0275\u0275text(23, "Status");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(24, "tbody");
      \u0275\u0275repeaterCreate(25, AdminFlightsComponent_For_26_Template, 17, 9, "tr", null, _forTrack04);
      \u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(25);
      \u0275\u0275repeater(ctx.flightRoutes());
    }
  }, styles: ["\n.admin-flights-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-flights-page[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n/*# sourceMappingURL=admin-flights.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminFlightsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-flights", standalone: true, template: `<div class="admin-flights-page">
  <div class="page-header">
    <h2>Flight Schedules & Routes Management</h2>
    <button class="btn-primary" type="button">+ Add Airline Route</button>
  </div>

  <div class="table-container">
    <table class="data-table">
      <thead>
        <tr>
          <th>Route ID</th>
          <th>Airline</th>
          <th>Flight No</th>
          <th>Origin</th>
          <th>Destination</th>
          <th>Daily Frequency</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        @for (item of flightRoutes(); track item.id) {
          <tr>
            <td>{{ item.id }}</td>
            <td><strong>{{ item.airline }}</strong></td>
            <td>{{ item.flightNumber }}</td>
            <td>{{ item.origin }}</td>
            <td>{{ item.destination }}</td>
            <td>{{ item.dailyFrequency }} Flights / Day</td>
            <td>
              <span class="status-badge" [class.active]="item.active">
                {{ item.active ? 'Operational' : 'Suspended' }}
              </span>
            </td>
          </tr>
        }
      </tbody>
    </table>
  </div>
</div>

`, styles: ["/* src/app/admin/flights/admin-flights.component.scss */\n.admin-flights-page .page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.admin-flights-page .page-header h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-flights-page .page-header .btn-primary {\n  background: #0084ff;\n  color: #ffffff;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-flights-page .table-container {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.admin-flights-page .table-container .data-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.9rem;\n}\n.admin-flights-page .table-container .data-table th,\n.admin-flights-page .table-container .data-table td {\n  padding: 1rem 1.25rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.admin-flights-page .table-container .data-table th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n.admin-flights-page .table-container .data-table .status-badge {\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.admin-flights-page .table-container .data-table .status-badge.active {\n  background: #dcfce7;\n  color: #15803d;\n}\n/*# sourceMappingURL=admin-flights.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminFlightsComponent, { className: "AdminFlightsComponent", filePath: "src/app/admin/flights/admin-flights.component.ts", lineNumber: 10 });
})();

// src/app/admin/reports/admin-reports.component.ts
var AdminReportsComponent = class _AdminReportsComponent {
  static \u0275fac = function AdminReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminReportsComponent, selectors: [["app-admin-reports"]], decls: 31, vars: 0, consts: [[1, "admin-reports-page"], [1, "page-header"], [1, "export-actions"], ["type", "button", 1, "btn-outline"], [1, "reports-grid"], [1, "report-card"], ["type", "button", 1, "btn-generate"]], template: function AdminReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Financial & Operational Reports");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "div", 2)(5, "button", 3);
      \u0275\u0275text(6, "Export CSV");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "button", 3);
      \u0275\u0275text(8, "Export PDF");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(9, "div", 4)(10, "div", 5)(11, "h3");
      \u0275\u0275text(12, "Monthly Revenue & Tax Audit");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(13, "p");
      \u0275\u0275text(14, "Summary of GST collections, merchant commission revenues, and partner payouts.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "button", 6);
      \u0275\u0275text(16, "Generate Audit Report");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(17, "div", 5)(18, "h3");
      \u0275\u0275text(19, "Airline Route Profitability");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "p");
      \u0275\u0275text(21, "Performance analytics per domestic and international corridor with average seat yields.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(22, "button", 6);
      \u0275\u0275text(23, "Generate Route Report");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(24, "div", 5)(25, "h3");
      \u0275\u0275text(26, "Hotel Partner Settlement Report");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(27, "p");
      \u0275\u0275text(28, "Escrow balances, customer refunds, and direct hotel property settlements.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(29, "button", 6);
      \u0275\u0275text(30, "Generate Settlement Report");
      \u0275\u0275domElementEnd()()()();
    }
  }, styles: ["\n.admin-reports-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 2rem;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .export-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .export-actions[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .reports-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .reports-grid[_ngcontent-%COMP%]   .report-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .reports-grid[_ngcontent-%COMP%]   .report-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-top: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  margin-bottom: 0.5rem;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .reports-grid[_ngcontent-%COMP%]   .report-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.9rem;\n  flex: 1;\n  margin-bottom: 1.5rem;\n  line-height: 1.5;\n}\n.admin-reports-page[_ngcontent-%COMP%]   .reports-grid[_ngcontent-%COMP%]   .report-card[_ngcontent-%COMP%]   .btn-generate[_ngcontent-%COMP%] {\n  background: #0f172a;\n  color: #ffffff;\n  border: none;\n  padding: 0.65rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=admin-reports.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReportsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-reports", standalone: true, template: '<div class="admin-reports-page">\n  <div class="page-header">\n    <h2>Financial & Operational Reports</h2>\n    <div class="export-actions">\n      <button class="btn-outline" type="button">Export CSV</button>\n      <button class="btn-outline" type="button">Export PDF</button>\n    </div>\n  </div>\n\n  <div class="reports-grid">\n    <div class="report-card">\n      <h3>Monthly Revenue & Tax Audit</h3>\n      <p>Summary of GST collections, merchant commission revenues, and partner payouts.</p>\n      <button class="btn-generate" type="button">Generate Audit Report</button>\n    </div>\n\n    <div class="report-card">\n      <h3>Airline Route Profitability</h3>\n      <p>Performance analytics per domestic and international corridor with average seat yields.</p>\n      <button class="btn-generate" type="button">Generate Route Report</button>\n    </div>\n\n    <div class="report-card">\n      <h3>Hotel Partner Settlement Report</h3>\n      <p>Escrow balances, customer refunds, and direct hotel property settlements.</p>\n      <button class="btn-generate" type="button">Generate Settlement Report</button>\n    </div>\n  </div>\n</div>\n\n', styles: ["/* src/app/admin/reports/admin-reports.component.scss */\n.admin-reports-page .page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 2rem;\n}\n.admin-reports-page .page-header h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.admin-reports-page .page-header .export-actions {\n  display: flex;\n  gap: 0.75rem;\n}\n.admin-reports-page .page-header .export-actions .btn-outline {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.45rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-reports-page .reports-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.admin-reports-page .reports-grid .report-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.admin-reports-page .reports-grid .report-card h3 {\n  margin-top: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  margin-bottom: 0.5rem;\n}\n.admin-reports-page .reports-grid .report-card p {\n  color: #64748b;\n  font-size: 0.9rem;\n  flex: 1;\n  margin-bottom: 1.5rem;\n  line-height: 1.5;\n}\n.admin-reports-page .reports-grid .report-card .btn-generate {\n  background: #0f172a;\n  color: #ffffff;\n  border: none;\n  padding: 0.65rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=admin-reports.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminReportsComponent, { className: "AdminReportsComponent", filePath: "src/app/admin/reports/admin-reports.component.ts", lineNumber: 9 });
})();

// src/app/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    component: DashboardComponent
  },
  {
    path: "bookings",
    component: AdminBookingsComponent
  },
  {
    path: "users",
    component: AdminUsersComponent
  },
  {
    path: "hotels",
    component: AdminHotelsComponent
  },
  {
    path: "flights",
    component: AdminFlightsComponent
  },
  {
    path: "reports",
    component: AdminReportsComponent
  }
];
export {
  ADMIN_ROUTES
};
//# debugId=bb822ef6-fd8a-5ef1-875d-21841e639984
//# sourceMappingURL=chunk-4VD7J5BM.js.map
