import {
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7SIHSNF.js";

// src/app/features/offers/offers.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function OffersComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "div", 5)(8, "span", 6);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "button", 7);
    \u0275\u0275text(11, "COPY CODE");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "span", 8);
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const offer_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(offer_r1.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(offer_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(offer_r1.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(offer_r1.code);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Valid till: ", offer_r1.validTill);
  }
}
var OffersComponent = class _OffersComponent {
  offers = signal(
    [
      {
        id: "OFF-1",
        code: "FLYMMT",
        category: "FLIGHT",
        title: "Flat 12% OFF on Domestic Flights",
        description: "Valid on bookings via ICICI and HDFC Credit Cards. Max discount up to \u20B91,500.",
        validTill: "31 Dec 2026"
      },
      {
        id: "OFF-2",
        code: "STAYLUXE",
        category: "HOTEL",
        title: "Up to 25% OFF on 5-Star Resorts",
        description: "Book premium properties and enjoy free breakfast, spa vouchers and flexible cancellations.",
        validTill: "15 Jan 2027"
      },
      {
        id: "OFF-3",
        code: "INTLSAVER",
        category: "FLIGHT",
        title: "Save \u20B95,000 on International Flights",
        description: "Applicable on round trips to Dubai, Singapore, London, and Bangkok.",
        validTill: "28 Feb 2027"
      }
    ],
    ...ngDevMode ? [{ debugName: "offers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function OffersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OffersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OffersComponent, selectors: [["app-offers"]], decls: 6, vars: 0, consts: [[1, "offers-page-container"], [1, "offers-grid"], [1, "offer-card"], [1, "offer-badge"], [1, "desc"], [1, "coupon-box"], [1, "code"], ["type", "button", 1, "btn-copy"], [1, "validity"]], template: function OffersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "h2");
      \u0275\u0275text(2, "Exclusive Travel Offers & Deals");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "div", 1);
      \u0275\u0275repeaterCreate(4, OffersComponent_For_5_Template, 14, 5, "div", 2, _forTrack0);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.offers());
    }
  }, styles: ["\n.offers-page-container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 1.5rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .offer-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  align-self: flex-start;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  margin-bottom: 0.75rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .desc[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.9rem;\n  flex: 1;\n  margin-bottom: 1rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .coupon-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  padding: 0.5rem 0.75rem;\n  border-radius: 6px;\n  margin-bottom: 0.75rem;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .coupon-box[_ngcontent-%COMP%]   .code[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--%NS%color-primary);\n  font-size: 1rem;\n  letter-spacing: 1px;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .coupon-box[_ngcontent-%COMP%]   .btn-copy[_ngcontent-%COMP%] {\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.35rem 0.75rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.offers-page-container[_ngcontent-%COMP%]   .offers-grid[_ngcontent-%COMP%]   .offer-card[_ngcontent-%COMP%]   .validity[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n/*# sourceMappingURL=offers.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OffersComponent, [{
    type: Component,
    args: [{ selector: "app-offers", standalone: true, template: '<div class="offers-page-container">\n  <h2>Exclusive Travel Offers & Deals</h2>\n  <div class="offers-grid">\n    @for (offer of offers(); track offer.id) {\n      <div class="offer-card">\n        <div class="offer-badge">{{ offer.category }}</div>\n        <h3>{{ offer.title }}</h3>\n        <p class="desc">{{ offer.description }}</p>\n        <div class="coupon-box">\n          <span class="code">{{ offer.code }}</span>\n          <button type="button" class="btn-copy">COPY CODE</button>\n        </div>\n        <span class="validity">Valid till: {{ offer.validTill }}</span>\n      </div>\n    }\n  </div>\n</div>\n\n', styles: ["/* src/app/features/offers/offers.component.scss */\n.offers-page-container {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.offers-page-container h2 {\n  font-size: 1.4rem;\n  color: #0f172a;\n  margin-bottom: 1.5rem;\n}\n.offers-page-container .offers-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 1.5rem;\n}\n.offers-page-container .offers-grid .offer-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.offers-page-container .offers-grid .offer-card .offer-badge {\n  display: inline-block;\n  align-self: flex-start;\n  background: #fee2e2;\n  color: #ef4444;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  margin-bottom: 0.75rem;\n}\n.offers-page-container .offers-grid .offer-card h3 {\n  margin: 0 0 0.5rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.offers-page-container .offers-grid .offer-card .desc {\n  color: #64748b;\n  font-size: 0.9rem;\n  flex: 1;\n  margin-bottom: 1rem;\n}\n.offers-page-container .offers-grid .offer-card .coupon-box {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  padding: 0.5rem 0.75rem;\n  border-radius: 6px;\n  margin-bottom: 0.75rem;\n}\n.offers-page-container .offers-grid .offer-card .coupon-box .code {\n  font-weight: 800;\n  color: var(--color-primary);\n  font-size: 1rem;\n  letter-spacing: 1px;\n}\n.offers-page-container .offers-grid .offer-card .coupon-box .btn-copy {\n  background: var(--color-primary);\n  color: #ffffff;\n  border: none;\n  padding: 0.35rem 0.75rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.offers-page-container .offers-grid .offer-card .validity {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n/*# sourceMappingURL=offers.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OffersComponent, { className: "OffersComponent", filePath: "src/app/features/offers/offers.component.ts", lineNumber: 18 });
})();

// src/app/features/offers/offers.routes.ts
var OFFERS_ROUTES = [
  {
    path: "",
    component: OffersComponent
  }
];
export {
  OFFERS_ROUTES
};
//# debugId=b65e8c51-2659-5860-818f-402f67276257
//# sourceMappingURL=chunk-U2UWBEKI.js.map
