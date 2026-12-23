import {
  ServicesBarComponent
} from "./chunk-IJVUVNS6.js";
import {
  LoadingSpinnerComponent
} from "./chunk-FZ4O2KLK.js";
import {
  AppValidators
} from "./chunk-WJ5Y7GOL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-D5CA6EKK.js";
import {
  CurrencyFormatPipe
} from "./chunk-P277PWK6.js";
import {
  API_ENDPOINTS,
  ActivatedRoute,
  ApiService,
  Router,
  RouterLink
} from "./chunk-UCX4IO37.js";
import "./chunk-IQY4SCLO.js";
import {
  Component,
  Injectable,
  Input,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-UAXFDH4S.js";

// src/app/shared/utils/date.utils.ts
var DateUtils = class {
  static formatDate(date, separator = "-") {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}${separator}${month}${separator}${day}`;
  }
  static addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
  static getDifferenceInDays(startDate, endDate) {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const diff = end - start;
    return Math.ceil(diff / (1e3 * 60 * 60 * 24));
  }
  static isPastDate(date) {
    const target = new Date(date);
    target.setHours(0, 0, 0, 0);
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    return target < today;
  }
};

// src/app/features/hotels/featured-hotels/featured-hotels.component.ts
var _c0 = (a0) => ["/hotels/details", a0];
var _forTrack0 = ($index, $item) => $item.id;
function FeaturedHotelsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function FeaturedHotelsComponent_For_9_Template_button_click_0_listener() {
      const city_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectCity(city_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const city_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.selectedCity() === city_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", city_r2, " ");
  }
}
function FeaturedHotelsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("No featured hotels available for ", ctx_r2.selectedCity(), " right now.");
  }
}
function FeaturedHotelsComponent_Conditional_11_For_2_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const amenity_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(amenity_r4);
  }
}
function FeaturedHotelsComponent_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 8)(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 12);
    \u0275\u0275text(7, "\u{1F3E8}");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 13)(9, "div", 14)(10, "span", 15);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 16);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "h3", 17);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 18);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 19);
    \u0275\u0275repeaterCreate(19, FeaturedHotelsComponent_Conditional_11_For_2_For_20_Template, 2, 1, "span", 20, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 21)(22, "div", 22)(23, "span", 23);
    \u0275\u0275text(24, "Starting at");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 24);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "currencyFormat");
    \u0275\u0275elementStart(28, "span", 25);
    \u0275\u0275text(29, "/ night");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "a", 26);
    \u0275\u0275text(31, " View Rooms ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const hotel_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(hotel_r5.city);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", hotel_r5.userRating, " / 5");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.getStarDisplay(hotel_r5.starRating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", hotel_r5.reviewsCount, " reviews)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(hotel_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(hotel_r5.address);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(hotel_r5.amenities.slice(0, 3));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 8, hotel_r5.startingPricePerNight), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c0, hotel_r5.id));
  }
}
function FeaturedHotelsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, FeaturedHotelsComponent_Conditional_11_For_2_Template, 32, 12, "article", 8, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredHotels());
  }
}
var DEFAULT_FEATURED_HOTELS = [
  {
    id: "HTL-201",
    name: "Taj Exotica Resort & Spa",
    starRating: 5,
    city: "Goa",
    address: "Benaulim Beach, South Goa",
    location: { latitude: 15.253, longitude: 73.921 },
    thumbnailUrl: "",
    images: [],
    startingPricePerNight: 16500,
    userRating: 4.8,
    reviewsCount: 1420,
    amenities: ["Free WiFi", "Swimming Pool", "Spa", "Beachfront"]
  },
  {
    id: "HTL-202",
    name: "The Taj Mahal Palace",
    starRating: 5,
    city: "Mumbai",
    address: "Apollo Bunder, Colaba, Mumbai",
    location: { latitude: 18.9217, longitude: 72.8332 },
    thumbnailUrl: "",
    images: [],
    startingPricePerNight: 22e3,
    userRating: 4.9,
    reviewsCount: 3150,
    amenities: ["Free WiFi", "Sea View", "Spa", "Fine Dining"]
  },
  {
    id: "HTL-203",
    name: "Rambagh Palace",
    starRating: 5,
    city: "Jaipur",
    address: "Bhawani Singh Road, Jaipur",
    location: { latitude: 26.8982, longitude: 75.8081 },
    thumbnailUrl: "",
    images: [],
    startingPricePerNight: 28500,
    userRating: 4.9,
    reviewsCount: 1890,
    amenities: ["Heritage", "Royal Spa", "Pool", "Garden"]
  },
  {
    id: "HTL-204",
    name: "The Leela Palace",
    starRating: 5,
    city: "Bengaluru",
    address: "Old Airport Road, Bengaluru",
    location: { latitude: 12.9606, longitude: 77.6484 },
    thumbnailUrl: "",
    images: [],
    startingPricePerNight: 14500,
    userRating: 4.7,
    reviewsCount: 1240,
    amenities: ["Free WiFi", "Infinity Pool", "Gym", "Business Center"]
  }
];
var FeaturedHotelsComponent = class _FeaturedHotelsComponent {
  title = input(
    "Featured Hotels & Stays",
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subtitle = input(
    "Handpicked top-rated properties for your next getaway",
    ...ngDevMode ? [{ debugName: "subtitle" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hotels = input(
    DEFAULT_FEATURED_HOTELS,
    ...ngDevMode ? [{ debugName: "hotels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedCity = signal(
    "All",
    ...ngDevMode ? [{ debugName: "selectedCity" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cities = computed(
    () => {
      const uniqueCities = Array.from(new Set(this.hotels().map((h) => h.city)));
      return ["All", ...uniqueCities];
    },
    ...ngDevMode ? [{ debugName: "cities" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filteredHotels = computed(
    () => {
      const city = this.selectedCity();
      if (city === "All") {
        return this.hotels();
      }
      return this.hotels().filter((hotel) => hotel.city === city);
    },
    ...ngDevMode ? [{ debugName: "filteredHotels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectCity(city) {
    this.selectedCity.set(city);
  }
  getStarDisplay(rating) {
    return "\u2605".repeat(Math.max(0, Math.min(5, Math.round(rating))));
  }
  static \u0275fac = function FeaturedHotelsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturedHotelsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeaturedHotelsComponent, selectors: [["app-featured-hotels"]], inputs: { title: [1, "title"], subtitle: [1, "subtitle"], hotels: [1, "hotels"] }, decls: 12, vars: 3, consts: [[1, "featured-hotels-section"], [1, "section-header"], [1, "title-group"], ["role", "tablist", "aria-label", "Filter featured hotels by city", 1, "city-filters"], ["type", "button", 1, "filter-pill", 3, "active"], [1, "empty-state"], [1, "featured-grid"], ["type", "button", 1, "filter-pill", 3, "click"], [1, "featured-card"], [1, "card-media"], [1, "city-badge"], [1, "rating-badge"], ["aria-hidden", "true", 1, "media-placeholder"], [1, "card-body"], [1, "stars-row"], [1, "stars"], [1, "reviews"], [1, "hotel-name"], [1, "hotel-address"], [1, "amenities-list"], [1, "amenity-chip"], [1, "card-footer"], [1, "price-block"], [1, "price-label"], [1, "price-value"], [1, "per-night"], [1, "btn-view-hotel", 3, "routerLink"]], template: function FeaturedHotelsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 3);
      \u0275\u0275repeaterCreate(8, FeaturedHotelsComponent_For_9_Template, 2, 3, "button", 4, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(10, FeaturedHotelsComponent_Conditional_10_Template, 3, 1, "div", 5)(11, FeaturedHotelsComponent_Conditional_11_Template, 3, 0, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.title());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.subtitle());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.cities());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.filteredHotels().length === 0 ? 10 : 11);
    }
  }, dependencies: [RouterLink, CurrencyFormatPipe], styles: ["\n.featured-hotels-section[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 2.5rem auto;\n  padding: 0 1rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .city-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .city-filters[_ngcontent-%COMP%]   .filter-pill[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #475569;\n  padding: 0.4rem 0.95rem;\n  border-radius: 999px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .city-filters[_ngcontent-%COMP%]   .filter-pill[_ngcontent-%COMP%]:hover {\n  border-color: #0084ff;\n  color: #0084ff;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .city-filters[_ngcontent-%COMP%]   .filter-pill.active[_ngcontent-%COMP%] {\n  background: var(--%NS%highlight-gradient, var(--%NS%primary-gradient));\n  border-color: transparent;\n  color: #ffffff;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.25);\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));\n  gap: 1.25rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-media[_ngcontent-%COMP%] {\n  position: relative;\n  height: 140px;\n  background:\n    linear-gradient(\n      135deg,\n      #e0f2fe,\n      #f1f5f9);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-media[_ngcontent-%COMP%]   .media-placeholder[_ngcontent-%COMP%] {\n  font-size: 3rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-media[_ngcontent-%COMP%]   .city-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  background: rgba(15, 23, 42, 0.78);\n  color: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-media[_ngcontent-%COMP%]   .rating-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  right: 0.75rem;\n  background: #0084ff;\n  color: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 6px;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 1rem;\n  flex: 1;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .stars-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.35rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .stars-row[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 0.85rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .stars-row[_ngcontent-%COMP%]   .reviews[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .hotel-name[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .hotel-address[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem;\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .amenities-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]   .amenities-list[_ngcontent-%COMP%]   .amenity-chip[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  color: #475569;\n  font-size: 0.72rem;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%] {\n  padding: 0.85rem 1rem;\n  border-top: 1px solid #f1f5f9;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .price-block[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.7rem;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .price-block[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .price-block[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%]   .per-night[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-view-hotel[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.45rem 0.9rem;\n  border-radius: 6px;\n  text-decoration: none;\n  font-size: 0.8rem;\n  font-weight: 700;\n  white-space: nowrap;\n  transition: background 0.2s ease;\n}\n.featured-hotels-section[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-view-hotel[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%color-highlight-dark, var(--%NS%color-primary-dark));\n}\n/*# sourceMappingURL=featured-hotels.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FeaturedHotelsComponent, [{
    type: Component,
    args: [{ selector: "app-featured-hotels", standalone: true, imports: [RouterLink, CurrencyFormatPipe], template: `<section class="featured-hotels-section">\r
  <div class="section-header">\r
    <div class="title-group">\r
      <h2>{{ title() }}</h2>\r
      <p>{{ subtitle() }}</p>\r
    </div>\r
\r
    <div class="city-filters" role="tablist" aria-label="Filter featured hotels by city">\r
      @for (city of cities(); track city) {\r
        <button\r
          type="button"\r
          class="filter-pill"\r
          [class.active]="selectedCity() === city"\r
          (click)="selectCity(city)"\r
        >\r
          {{ city }}\r
        </button>\r
      }\r
    </div>\r
  </div>\r
\r
  @if (filteredHotels().length === 0) {\r
    <div class="empty-state">\r
      <p>No featured hotels available for {{ selectedCity() }} right now.</p>\r
    </div>\r
  } @else {\r
    <div class="featured-grid">\r
      @for (hotel of filteredHotels(); track hotel.id) {\r
        <article class="featured-card">\r
          <div class="card-media">\r
            <span class="city-badge">{{ hotel.city }}</span>\r
            <span class="rating-badge">{{ hotel.userRating }} / 5</span>\r
            <span class="media-placeholder" aria-hidden="true">\u{1F3E8}</span>\r
          </div>\r
\r
          <div class="card-body">\r
            <div class="stars-row">\r
              <span class="stars">{{ getStarDisplay(hotel.starRating) }}</span>\r
              <span class="reviews">({{ hotel.reviewsCount }} reviews)</span>\r
            </div>\r
\r
            <h3 class="hotel-name">{{ hotel.name }}</h3>\r
            <p class="hotel-address">{{ hotel.address }}</p>\r
\r
            <div class="amenities-list">\r
              @for (amenity of hotel.amenities.slice(0, 3); track amenity) {\r
                <span class="amenity-chip">{{ amenity }}</span>\r
              }\r
            </div>\r
          </div>\r
\r
          <div class="card-footer">\r
            <div class="price-block">\r
              <span class="price-label">Starting at</span>\r
              <div class="price-value">\r
                {{ hotel.startingPricePerNight | currencyFormat }}\r
                <span class="per-night">/ night</span>\r
              </div>\r
            </div>\r
\r
            <a [routerLink]="['/hotels/details', hotel.id]" class="btn-view-hotel">\r
              View Rooms\r
            </a>\r
          </div>\r
        </article>\r
      }\r
    </div>\r
  }\r
</section>\r
`, styles: ["/* src/app/features/hotels/featured-hotels/featured-hotels.component.scss */\n.featured-hotels-section {\n  max-width: 1100px;\n  margin: 2.5rem auto;\n  padding: 0 1rem;\n}\n.featured-hotels-section .section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.featured-hotels-section .section-header .title-group h2 {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #0f172a;\n}\n.featured-hotels-section .section-header .title-group p {\n  margin: 0.25rem 0 0;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.featured-hotels-section .section-header .city-filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.featured-hotels-section .section-header .city-filters .filter-pill {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #475569;\n  padding: 0.4rem 0.95rem;\n  border-radius: 999px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.featured-hotels-section .section-header .city-filters .filter-pill:hover {\n  border-color: #0084ff;\n  color: #0084ff;\n}\n.featured-hotels-section .section-header .city-filters .filter-pill.active {\n  background: var(--highlight-gradient, var(--primary-gradient));\n  border-color: transparent;\n  color: #ffffff;\n  box-shadow: 0 2px 8px rgba(6, 90, 243, 0.25);\n}\n.featured-hotels-section .empty-state {\n  background: #ffffff;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n}\n.featured-hotels-section .featured-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));\n  gap: 1.25rem;\n}\n.featured-hotels-section .featured-grid .featured-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.featured-hotels-section .featured-grid .featured-card:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);\n}\n.featured-hotels-section .featured-grid .featured-card .card-media {\n  position: relative;\n  height: 140px;\n  background:\n    linear-gradient(\n      135deg,\n      #e0f2fe,\n      #f1f5f9);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.featured-hotels-section .featured-grid .featured-card .card-media .media-placeholder {\n  font-size: 3rem;\n}\n.featured-hotels-section .featured-grid .featured-card .card-media .city-badge {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  background: rgba(15, 23, 42, 0.78);\n  color: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n}\n.featured-hotels-section .featured-grid .featured-card .card-media .rating-badge {\n  position: absolute;\n  top: 0.75rem;\n  right: 0.75rem;\n  background: #0084ff;\n  color: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0.2rem 0.5rem;\n  border-radius: 6px;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body {\n  padding: 1rem;\n  flex: 1;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .stars-row {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  margin-bottom: 0.35rem;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .stars-row .stars {\n  color: #f59e0b;\n  font-size: 0.85rem;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .stars-row .reviews {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .hotel-name {\n  margin: 0 0 0.25rem;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .hotel-address {\n  margin: 0 0 0.75rem;\n  font-size: 0.82rem;\n  color: #64748b;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .amenities-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.featured-hotels-section .featured-grid .featured-card .card-body .amenities-list .amenity-chip {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  color: #475569;\n  font-size: 0.72rem;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer {\n  padding: 0.85rem 1rem;\n  border-top: 1px solid #f1f5f9;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer .price-block .price-label {\n  display: block;\n  font-size: 0.7rem;\n  color: #64748b;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer .price-block .price-value {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer .price-block .price-value .per-night {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer .btn-view-hotel {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.45rem 0.9rem;\n  border-radius: 6px;\n  text-decoration: none;\n  font-size: 0.8rem;\n  font-weight: 700;\n  white-space: nowrap;\n  transition: background 0.2s ease;\n}\n.featured-hotels-section .featured-grid .featured-card .card-footer .btn-view-hotel:hover {\n  background: var(--color-highlight-dark, var(--color-primary-dark));\n}\n/*# sourceMappingURL=featured-hotels.component.css.map */\n"] }]
  }], null, { title: [{ type: Input, args: [{ isSignal: true, alias: "title", required: false }] }], subtitle: [{ type: Input, args: [{ isSignal: true, alias: "subtitle", required: false }] }], hotels: [{ type: Input, args: [{ isSignal: true, alias: "hotels", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeaturedHotelsComponent, { className: "FeaturedHotelsComponent", filePath: "src/app/features/hotels/featured-hotels/featured-hotels.component.ts", lineNumber: 72 });
})();

// src/app/features/hotels/hotel-search/hotel-search.component.ts
var HotelSearchComponent = class _HotelSearchComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  searchForm = this.fb.group({
    city: ["Goa", Validators.required],
    checkInDate: [DateUtils.formatDate(/* @__PURE__ */ new Date()), Validators.required],
    checkOutDate: [DateUtils.formatDate(DateUtils.addDays(/* @__PURE__ */ new Date(), 2)), Validators.required],
    rooms: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
    guests: [2, [Validators.required, Validators.min(1), Validators.max(10)]]
  }, {
    validators: AppValidators.returnDateAfterDepartureDate("checkInDate", "checkOutDate")
  });
  onSearch() {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }
    const { city, checkInDate, checkOutDate, rooms, guests } = this.searchForm.value;
    this.router.navigate(["/hotels/results"], {
      queryParams: { city, checkIn: checkInDate, checkOut: checkOutDate, rooms, guests }
    });
  }
  static \u0275fac = function HotelSearchComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelSearchComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelSearchComponent, selectors: [["app-hotel-search"]], decls: 31, vars: 2, consts: [[1, "hotel-search-container"], [1, "search-form-card", 3, "ngSubmit", "formGroup"], [1, "card-services-bar", 3, "activeService"], [1, "header"], [1, "form-grid"], [1, "form-group"], ["for", "city"], ["id", "city", "type", "text", "formControlName", "city", "placeholder", "e.g. Goa, Mumbai, Dubai"], ["for", "checkIn"], ["id", "checkIn", "type", "date", "formControlName", "checkInDate"], ["for", "checkOut"], ["id", "checkOut", "type", "date", "formControlName", "checkOutDate"], ["for", "rooms"], [1, "guest-inputs"], ["id", "rooms", "type", "number", "formControlName", "rooms", "min", "1", "max", "5", "title", "Rooms"], ["type", "number", "formControlName", "guests", "min", "1", "max", "10", "title", "Guests"], [1, "search-action"], ["type", "submit", 1, "btn-submit-search"]], template: function HotelSearchComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "form", 1);
      \u0275\u0275listener("ngSubmit", function HotelSearchComponent_Template_form_ngSubmit_1_listener() {
        return ctx.onSearch();
      });
      \u0275\u0275element(2, "app-services-bar", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "h2");
      \u0275\u0275text(5, "Book Hotels and Homestays");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, "Guaranteed best prices across 500,000+ properties");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "label", 6);
      \u0275\u0275text(11, "City / Destination");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 5)(14, "label", 8);
      \u0275\u0275text(15, "Check-In");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 5)(18, "label", 10);
      \u0275\u0275text(19, "Check-Out");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 11);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 5)(22, "label", 12);
      \u0275\u0275text(23, "Rooms & Guests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 13)(25, "input", 14);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(27, "div", 16)(28, "button", 17);
      \u0275\u0275text(29, "SEARCH HOTELS");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(30, "app-featured-hotels");
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.searchForm);
      \u0275\u0275advance();
      \u0275\u0275property("activeService", "hotels");
      \u0275\u0275advance(10);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275control();
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, MaxValidator, FormGroupDirective, FormControlName, ServicesBarComponent, FeaturedHotelsComponent], styles: ["\n.hotel-search-container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  margin-top: 32px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);\n  padding: 3.5rem 2rem 2rem;\n  position: relative;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .card-services-bar[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -36px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 30;\n  max-width: 95%;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #0f172a;\n  font-size: 1.4rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1.25rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: #64748b;\n  margin-bottom: 0.4rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .guest-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .search-action[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  text-align: center;\n}\n.hotel-search-container[_ngcontent-%COMP%]   .search-form-card[_ngcontent-%COMP%]   .search-action[_ngcontent-%COMP%]   .btn-submit-search[_ngcontent-%COMP%] {\n  background: var(--%NS%highlight-gradient, var(--%NS%primary-gradient));\n  color: #ffffff;\n  font-size: 1.1rem;\n  font-weight: 700;\n  border: none;\n  padding: 0.85rem 3rem;\n  border-radius: 28px;\n  cursor: pointer;\n  box-shadow: 0 4px 15px rgba(6, 90, 243, 0.4);\n}\n/*# sourceMappingURL=hotel-search.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HotelSearchComponent, [{
    type: Component,
    args: [{ selector: "app-hotel-search", standalone: true, imports: [ReactiveFormsModule, ServicesBarComponent, FeaturedHotelsComponent], template: `<div class="hotel-search-container">\r
  <form [formGroup]="searchForm" (ngSubmit)="onSearch()" class="search-form-card">\r
    <app-services-bar [activeService]="'hotels'" class="card-services-bar" />\r
    <div class="header">\r
      <h2>Book Hotels and Homestays</h2>\r
      <p>Guaranteed best prices across 500,000+ properties</p>\r
    </div>\r
\r
    <div class="form-grid">\r
      <div class="form-group">\r
        <label for="city">City / Destination</label>\r
        <input id="city" type="text" formControlName="city" placeholder="e.g. Goa, Mumbai, Dubai" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label for="checkIn">Check-In</label>\r
        <input id="checkIn" type="date" formControlName="checkInDate" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label for="checkOut">Check-Out</label>\r
        <input id="checkOut" type="date" formControlName="checkOutDate" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label for="rooms">Rooms & Guests</label>\r
        <div class="guest-inputs">\r
          <input id="rooms" type="number" formControlName="rooms" min="1" max="5" title="Rooms" />\r
          <input type="number" formControlName="guests" min="1" max="10" title="Guests" />\r
        </div>\r
      </div>\r
    </div>\r
\r
    <div class="search-action">\r
      <button type="submit" class="btn-submit-search">SEARCH HOTELS</button>\r
    </div>\r
  </form>\r
</div>\r
\r
<app-featured-hotels />\r
\r
`, styles: ["/* src/app/features/hotels/hotel-search/hotel-search.component.scss */\n.hotel-search-container {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.hotel-search-container .search-form-card {\n  background: #ffffff;\n  border-radius: 12px;\n  margin-top: 32px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);\n  padding: 3.5rem 2rem 2rem;\n  position: relative;\n}\n.hotel-search-container .search-form-card .card-services-bar {\n  position: absolute;\n  top: -36px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 30;\n  max-width: 95%;\n}\n.hotel-search-container .search-form-card .header {\n  margin-bottom: 1.5rem;\n}\n.hotel-search-container .search-form-card .header h2 {\n  margin: 0;\n  color: #0f172a;\n  font-size: 1.4rem;\n}\n.hotel-search-container .search-form-card .header p {\n  margin: 0.25rem 0 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.hotel-search-container .search-form-card .form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1.25rem;\n}\n.hotel-search-container .search-form-card .form-grid .form-group {\n  display: flex;\n  flex-direction: column;\n}\n.hotel-search-container .search-form-card .form-grid .form-group label {\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: #64748b;\n  margin-bottom: 0.4rem;\n}\n.hotel-search-container .search-form-card .form-grid .form-group input {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.hotel-search-container .search-form-card .form-grid .form-group input:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.hotel-search-container .search-form-card .form-grid .form-group .guest-inputs {\n  display: flex;\n  gap: 0.5rem;\n}\n.hotel-search-container .search-form-card .search-action {\n  margin-top: 2rem;\n  text-align: center;\n}\n.hotel-search-container .search-form-card .search-action .btn-submit-search {\n  background: var(--highlight-gradient, var(--primary-gradient));\n  color: #ffffff;\n  font-size: 1.1rem;\n  font-weight: 700;\n  border: none;\n  padding: 0.85rem 3rem;\n  border-radius: 28px;\n  cursor: pointer;\n  box-shadow: 0 4px 15px rgba(6, 90, 243, 0.4);\n}\n/*# sourceMappingURL=hotel-search.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelSearchComponent, { className: "HotelSearchComponent", filePath: "src/app/features/hotels/hotel-search/hotel-search.component.ts", lineNumber: 16 });
})();

// src/app/features/hotels/services/hotel.service.ts
var HotelService = class _HotelService {
  apiService = inject(ApiService);
  currentSearch = signal(
    null,
    ...ngDevMode ? [{ debugName: "currentSearch" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedHotel = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedHotel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchResults = signal(
    [],
    ...ngDevMode ? [{ debugName: "searchResults" }] : (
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
  searchHotels(params) {
    this.currentSearch.set(params);
    this.isLoading.set(true);
    return this.apiService.post(API_ENDPOINTS.HOTELS.SEARCH, params);
  }
  getHotelDetails(id) {
    return this.apiService.get(API_ENDPOINTS.HOTELS.DETAILS(id));
  }
  getPopularCities() {
    return this.apiService.get(API_ENDPOINTS.HOTELS.CITIES);
  }
  static \u0275fac = function HotelService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HotelService, factory: _HotelService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HotelService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/features/hotels/hotel-results/hotel-results.component.ts
var _c02 = (a0) => ["/hotels/details", a0];
var _forTrack02 = ($index, $item) => $item.id;
function HotelResultsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 2);
  }
}
function HotelResultsComponent_Conditional_7_For_2_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const amenity_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(amenity_r1);
  }
}
function HotelResultsComponent_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "span", 6);
    \u0275\u0275text(3, "\u{1F3E8}");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 7)(5, "div", 8)(6, "span", 9);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 10);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "h3", 11);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 12);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 13);
    \u0275\u0275repeaterCreate(15, HotelResultsComponent_Conditional_7_For_2_For_16_Template, 2, 1, "span", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 15)(18, "span", 16);
    \u0275\u0275text(19, "Starts at / night");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 17);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 18);
    \u0275\u0275text(24, "+ taxes & fees");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "a", 19);
    \u0275\u0275text(26, "VIEW ROOMS");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const hotel_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.getStarDisplay(hotel_r2.starRating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", hotel_r2.userRating, " / 5 (", hotel_r2.reviewsCount, " reviews)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(hotel_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(hotel_r2.address);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(hotel_r2.amenities);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 7, hotel_r2.startingPricePerNight));
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c02, hotel_r2.id));
  }
}
function HotelResultsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275repeaterCreate(1, HotelResultsComponent_Conditional_7_For_2_Template, 27, 11, "div", 4, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.hotels());
  }
}
var HotelResultsComponent = class _HotelResultsComponent {
  route = inject(ActivatedRoute);
  hotelService = inject(HotelService);
  destination = signal(
    "Goa",
    ...ngDevMode ? [{ debugName: "destination" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hotels = signal(
    [],
    ...ngDevMode ? [{ debugName: "hotels" }] : (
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
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.destination.set(params["city"] || "Goa");
      this.loadHotels();
    });
  }
  getStarDisplay(rating) {
    return "\u2605".repeat(rating);
  }
  loadHotels() {
    this.isLoading.set(true);
    setTimeout(() => {
      this.hotels.set([
        {
          id: "HTL-201",
          name: "Taj Exotica Resort & Spa",
          starRating: 5,
          city: this.destination(),
          address: "Benaulim Beach, South Goa",
          location: { latitude: 15.253, longitude: 73.921 },
          thumbnailUrl: "assets/images/hotels/taj.jpg",
          images: [],
          startingPricePerNight: 16500,
          userRating: 4.8,
          reviewsCount: 1420,
          amenities: ["Free WiFi", "Swimming Pool", "Spa", "Beachfront", "Restaurant"]
        },
        {
          id: "HTL-202",
          name: "Grand Hyatt Resort",
          starRating: 5,
          city: this.destination(),
          address: "Bambolim, North Goa",
          location: { latitude: 15.441, longitude: 73.856 },
          thumbnailUrl: "assets/images/hotels/hyatt.jpg",
          images: [],
          startingPricePerNight: 12e3,
          userRating: 4.6,
          reviewsCount: 980,
          amenities: ["Free WiFi", "Infinity Pool", "Gym", "Bar", "Spa"]
        }
      ]);
      this.isLoading.set(false);
    }, 400);
  }
  static \u0275fac = function HotelResultsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelResultsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelResultsComponent, selectors: [["app-hotel-results"]], decls: 8, vars: 3, consts: [[1, "hotel-results-container"], [1, "results-header"], ["message", "Finding available rooms and best deals..."], [1, "hotel-list"], [1, "hotel-card"], [1, "image-box"], [1, "hotel-img-placeholder"], [1, "hotel-info"], [1, "ratings-row"], [1, "stars"], [1, "badge-rating"], [1, "hotel-name"], [1, "hotel-address"], [1, "amenities-tags"], [1, "amenity-tag"], [1, "price-action"], [1, "price-label"], [1, "price"], [1, "taxes-note"], [1, "btn-book", 3, "routerLink"]], template: function HotelResultsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(6, HotelResultsComponent_Conditional_6_Template, 1, 0, "app-loading-spinner", 2)(7, HotelResultsComponent_Conditional_7_Template, 3, 0, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Hotels in ", ctx.destination());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.hotels().length, " properties verified and available");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 6 : 7);
    }
  }, dependencies: [RouterLink, LoadingSpinnerComponent, CurrencyFormatPipe], styles: ["\n.hotel-results-container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 1.5rem auto;\n  padding: 0 1rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .results-header[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .results-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #0f172a;\n  font-size: 1.4rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .results-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.25rem;\n  display: grid;\n  grid-template-columns: 200px 1fr 200px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .image-box[_ngcontent-%COMP%] {\n  height: 140px;\n  background: #f1f5f9;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 3rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .ratings-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.4rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .ratings-row[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 0.9rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .ratings-row[_ngcontent-%COMP%]   .badge-rating[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  font-size: 0.75rem;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n  font-weight: 600;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .hotel-name[_ngcontent-%COMP%] {\n  margin: 0 0 0.3rem;\n  font-size: 1.2rem;\n  color: #1e293b;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .hotel-address[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .amenities-tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .hotel-info[_ngcontent-%COMP%]   .amenities-tags[_ngcontent-%COMP%]   .amenity-tag[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  font-size: 0.75rem;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  color: #475569;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .price-action[_ngcontent-%COMP%] {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .price-action[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .price-action[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .price-action[_ngcontent-%COMP%]   .taxes-note[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.hotel-results-container[_ngcontent-%COMP%]   .hotel-list[_ngcontent-%COMP%]   .hotel-card[_ngcontent-%COMP%]   .price-action[_ngcontent-%COMP%]   .btn-book[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1.25rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=hotel-results.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HotelResultsComponent, [{
    type: Component,
    args: [{ selector: "app-hotel-results", standalone: true, imports: [RouterLink, CurrencyFormatPipe, LoadingSpinnerComponent], template: `<div class="hotel-results-container">
  <div class="results-header">
    <h2>Hotels in {{ destination() }}</h2>
    <p>{{ hotels().length }} properties verified and available</p>
  </div>

  @if (isLoading()) {
    <app-loading-spinner message="Finding available rooms and best deals..." />
  } @else {
    <div class="hotel-list">
      @for (hotel of hotels(); track hotel.id) {
        <div class="hotel-card">
          <div class="image-box">
            <span class="hotel-img-placeholder">\u{1F3E8}</span>
          </div>

          <div class="hotel-info">
            <div class="ratings-row">
              <span class="stars">{{ getStarDisplay(hotel.starRating) }}</span>
              <span class="badge-rating">{{ hotel.userRating }} / 5 ({{ hotel.reviewsCount }} reviews)</span>
            </div>
            <h3 class="hotel-name">{{ hotel.name }}</h3>
            <p class="hotel-address">{{ hotel.address }}</p>

            <div class="amenities-tags">
              @for (amenity of hotel.amenities; track amenity) {
                <span class="amenity-tag">{{ amenity }}</span>
              }
            </div>
          </div>

          <div class="price-action">
            <span class="price-label">Starts at / night</span>
            <div class="price">{{ hotel.startingPricePerNight | currencyFormat }}</div>
            <span class="taxes-note">+ taxes & fees</span>
            <a [routerLink]="['/hotels/details', hotel.id]" class="btn-book">VIEW ROOMS</a>
          </div>
        </div>
      }
    </div>
  }
</div>
`, styles: ["/* src/app/features/hotels/hotel-results/hotel-results.component.scss */\n.hotel-results-container {\n  max-width: 1100px;\n  margin: 1.5rem auto;\n  padding: 0 1rem;\n}\n.hotel-results-container .results-header {\n  margin-bottom: 1.5rem;\n}\n.hotel-results-container .results-header h2 {\n  margin: 0;\n  color: #0f172a;\n  font-size: 1.4rem;\n}\n.hotel-results-container .results-header p {\n  margin: 0.25rem 0 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.hotel-results-container .hotel-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.hotel-results-container .hotel-list .hotel-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.25rem;\n  display: grid;\n  grid-template-columns: 200px 1fr 200px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.hotel-results-container .hotel-list .hotel-card .image-box {\n  height: 140px;\n  background: #f1f5f9;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 3rem;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .ratings-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.4rem;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .ratings-row .stars {\n  color: #f59e0b;\n  font-size: 0.9rem;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .ratings-row .badge-rating {\n  background: #0084ff;\n  color: #ffffff;\n  font-size: 0.75rem;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n  font-weight: 600;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .hotel-name {\n  margin: 0 0 0.3rem;\n  font-size: 1.2rem;\n  color: #1e293b;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .hotel-address {\n  margin: 0 0 0.75rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .amenities-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.hotel-results-container .hotel-list .hotel-card .hotel-info .amenities-tags .amenity-tag {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  font-size: 0.75rem;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  color: #475569;\n}\n.hotel-results-container .hotel-list .hotel-card .price-action {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.hotel-results-container .hotel-list .hotel-card .price-action .price-label {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.hotel-results-container .hotel-list .hotel-card .price-action .price {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.hotel-results-container .hotel-list .hotel-card .price-action .taxes-note {\n  font-size: 0.75rem;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.hotel-results-container .hotel-list .hotel-card .price-action .btn-book {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1.25rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=hotel-results.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelResultsComponent, { className: "HotelResultsComponent", filePath: "src/app/features/hotels/hotel-results/hotel-results.component.ts", lineNumber: 15 });
})();

// src/app/features/hotels/hotel-details/hotel-details.component.ts
var _c03 = () => ["/booking"];
var _c1 = (a0, a1) => ({ hotelId: a0, roomId: a1 });
var _forTrack03 = ($index, $item) => $item.id;
function HotelDetailsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 1);
  }
}
function HotelDetailsComponent_Conditional_2_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2713 ", item_r1);
  }
}
function HotelDetailsComponent_Conditional_2_For_24_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1, "\u2615 Free Breakfast");
    \u0275\u0275elementEnd();
  }
}
function HotelDetailsComponent_Conditional_2_For_24_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1, "\u{1F6E1}\uFE0F Free Cancellation");
    \u0275\u0275elementEnd();
  }
}
function HotelDetailsComponent_Conditional_2_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 16);
    \u0275\u0275conditionalCreate(7, HotelDetailsComponent_Conditional_2_For_24_Conditional_7_Template, 2, 0, "li");
    \u0275\u0275conditionalCreate(8, HotelDetailsComponent_Conditional_2_For_24_Conditional_8_Template, 2, 0, "li");
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 17)(12, "span", 18);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currencyFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 19);
    \u0275\u0275text(16, "per night + taxes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 20);
    \u0275\u0275text(18, " RESERVE ROOM ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const room_r2 = ctx.$implicit;
    const h_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(room_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(room_r2.description);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(room_r2.breakfastIncluded ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(room_r2.freeCancellation ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F464} Max ", room_r2.maxGuests, " Guests");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 8, room_r2.pricePerNight));
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(10, _c03))("queryParams", \u0275\u0275pureFunction2(11, _c1, h_r3.id, room_r2.id));
  }
}
function HotelDetailsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 5)(7, "span", 6);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 8)(12, "h3");
    \u0275\u0275text(13, "About the Property");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 9);
    \u0275\u0275repeaterCreate(17, HotelDetailsComponent_Conditional_2_For_18_Template, 2, 1, "span", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 11)(20, "h3");
    \u0275\u0275text(21, "Available Room Types");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 12);
    \u0275\u0275repeaterCreate(23, HotelDetailsComponent_Conditional_2_For_24_Template, 19, 14, "div", 13, _forTrack03);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r3 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(h_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(h_r3.address);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", h_r3.userRating, " / 5");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", h_r3.reviewsCount, " reviews");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(h_r3.description);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(h_r3.amenities);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(h_r3.roomOptions);
  }
}
var HotelDetailsComponent = class _HotelDetailsComponent {
  route = inject(ActivatedRoute);
  hotelService = inject(HotelService);
  hotel = signal(
    null,
    ...ngDevMode ? [{ debugName: "hotel" }] : (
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
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "HTL-201";
    this.loadHotelDetails(id);
  }
  loadHotelDetails(id) {
    this.isLoading.set(true);
    setTimeout(() => {
      this.hotel.set({
        id,
        name: "Taj Exotica Resort & Spa, Goa",
        starRating: 5,
        city: "Goa",
        address: "Calwaddo, Benaulim, Salcete, Goa 403716",
        location: { latitude: 15.253, longitude: 73.921 },
        thumbnailUrl: "",
        images: [],
        startingPricePerNight: 16500,
        userRating: 4.8,
        reviewsCount: 1420,
        description: "Mediterranean-style resort sprawling across 56 acres of lush gardens along the pristine Benaulim beach.",
        amenities: ["Free WiFi", "Private Beach Access", "Jiva Spa", "Outdoor Swimming Pool", "5 Fine Dining Restaurants"],
        roomOptions: [
          {
            id: "RM-1",
            name: "Deluxe Sea View Room",
            description: "King bed, private balcony with Arabian sea view",
            maxGuests: 3,
            pricePerNight: 16500,
            freeCancellation: true,
            breakfastIncluded: true,
            availableRooms: 4
          },
          {
            id: "RM-2",
            name: "Luxury Villa with Plunge Pool",
            description: "Exclusive villa with personal plunge pool and butler service",
            maxGuests: 4,
            pricePerNight: 28e3,
            freeCancellation: true,
            breakfastIncluded: true,
            availableRooms: 2
          }
        ],
        policies: {
          checkInTime: "14:00",
          checkOutTime: "12:00",
          cancellationPolicy: "Free cancellation up to 48 hours before check-in."
        }
      });
      this.isLoading.set(false);
    }, 300);
  }
  static \u0275fac = function HotelDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelDetailsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelDetailsComponent, selectors: [["app-hotel-details"]], decls: 3, vars: 1, consts: [[1, "hotel-details-container"], ["message", "Loading hotel details and room configurations..."], [1, "hotel-header-section"], [1, "title-meta"], [1, "address"], [1, "rating-badge"], [1, "score"], [1, "count"], [1, "hotel-overview", "card"], [1, "amenities-list"], [1, "pill"], [1, "rooms-section"], [1, "rooms-grid"], [1, "room-card"], [1, "room-details"], [1, "desc"], [1, "inclusions"], [1, "room-pricing"], [1, "price-val"], [1, "per-night"], [1, "btn-select-room", 3, "routerLink", "queryParams"]], template: function HotelDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, HotelDetailsComponent_Conditional_1_Template, 1, 0, "app-loading-spinner", 1)(2, HotelDetailsComponent_Conditional_2_Template, 25, 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 1 : (tmp_0_0 = ctx.hotel()) ? 2 : -1, tmp_0_0);
    }
  }, dependencies: [RouterLink, LoadingSpinnerComponent, CurrencyFormatPipe], styles: ["\n.hotel-details-container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 1.5rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.6rem;\n  color: #0f172a;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%]   .address[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%]   .rating-badge[_ngcontent-%COMP%] {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  text-align: center;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%]   .rating-badge[_ngcontent-%COMP%]   .score[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .hotel-header-section[_ngcontent-%COMP%]   .rating-badge[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  opacity: 0.9;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-top: 0;\n  font-size: 1.2rem;\n  color: #1e293b;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #475569;\n  line-height: 1.6;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .amenities-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .amenities-list[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #334155;\n  padding: 0.35rem 0.75rem;\n  border-radius: 16px;\n  font-size: 0.85rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #0f172a;\n  margin-bottom: 1rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: grid;\n  grid-template-columns: 1fr 220px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-details[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-details[_ngcontent-%COMP%]   .desc[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-details[_ngcontent-%COMP%]   .inclusions[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  gap: 1rem;\n  font-size: 0.85rem;\n  color: #15803d;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-pricing[_ngcontent-%COMP%] {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-pricing[_ngcontent-%COMP%]   .price-val[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-pricing[_ngcontent-%COMP%]   .per-night[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.hotel-details-container[_ngcontent-%COMP%]   .rooms-section[_ngcontent-%COMP%]   .rooms-grid[_ngcontent-%COMP%]   .room-card[_ngcontent-%COMP%]   .room-pricing[_ngcontent-%COMP%]   .btn-select-room[_ngcontent-%COMP%] {\n  background: var(--%NS%highlight-gradient, var(--%NS%primary-gradient));\n  color: #ffffff;\n  padding: 0.6rem 1.5rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=hotel-details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HotelDetailsComponent, [{
    type: Component,
    args: [{ selector: "app-hotel-details", standalone: true, imports: [RouterLink, CurrencyFormatPipe, LoadingSpinnerComponent], template: `<div class="hotel-details-container">
  @if (isLoading()) {
    <app-loading-spinner message="Loading hotel details and room configurations..." />
  } @else if (hotel(); as h) {
    <div class="hotel-header-section">
      <div class="title-meta">
        <h2>{{ h.name }}</h2>
        <p class="address">{{ h.address }}</p>
      </div>
      <div class="rating-badge">
        <span class="score">{{ h.userRating }} / 5</span>
        <span class="count">{{ h.reviewsCount }} reviews</span>
      </div>
    </div>

    <div class="hotel-overview card">
      <h3>About the Property</h3>
      <p>{{ h.description }}</p>
      <div class="amenities-list">
        @for (item of h.amenities; track item) {
          <span class="pill">\u2713 {{ item }}</span>
        }
      </div>
    </div>

    <div class="rooms-section">
      <h3>Available Room Types</h3>
      <div class="rooms-grid">
        @for (room of h.roomOptions; track room.id) {
          <div class="room-card">
            <div class="room-details">
              <h4>{{ room.name }}</h4>
              <p class="desc">{{ room.description }}</p>
              <ul class="inclusions">
                @if (room.breakfastIncluded) { <li>\u2615 Free Breakfast</li> }
                @if (room.freeCancellation) { <li>\u{1F6E1}\uFE0F Free Cancellation</li> }
                <li>\u{1F464} Max {{ room.maxGuests }} Guests</li>
              </ul>
            </div>
            <div class="room-pricing">
              <span class="price-val">{{ room.pricePerNight | currencyFormat }}</span>
              <span class="per-night">per night + taxes</span>
              <a [routerLink]="['/booking']" [queryParams]="{ hotelId: h.id, roomId: room.id }" class="btn-select-room">
                RESERVE ROOM
              </a>
            </div>
          </div>
        }
      </div>
    </div>
  }
</div>

`, styles: ["/* src/app/features/hotels/hotel-details/hotel-details.component.scss */\n.hotel-details-container {\n  max-width: 1100px;\n  margin: 2rem auto;\n  padding: 0 1rem;\n}\n.hotel-details-container .hotel-header-section {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 1.5rem;\n}\n.hotel-details-container .hotel-header-section h2 {\n  margin: 0 0 0.25rem;\n  font-size: 1.6rem;\n  color: #0f172a;\n}\n.hotel-details-container .hotel-header-section .address {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.hotel-details-container .hotel-header-section .rating-badge {\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1rem;\n  border-radius: 6px;\n  text-align: center;\n}\n.hotel-details-container .hotel-header-section .rating-badge .score {\n  display: block;\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.hotel-details-container .hotel-header-section .rating-badge .count {\n  font-size: 0.75rem;\n  opacity: 0.9;\n}\n.hotel-details-container .card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n}\n.hotel-details-container .card h3 {\n  margin-top: 0;\n  font-size: 1.2rem;\n  color: #1e293b;\n}\n.hotel-details-container .card p {\n  color: #475569;\n  line-height: 1.6;\n}\n.hotel-details-container .card .amenities-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\n.hotel-details-container .card .amenities-list .pill {\n  background: #f1f5f9;\n  color: #334155;\n  padding: 0.35rem 0.75rem;\n  border-radius: 16px;\n  font-size: 0.85rem;\n}\n.hotel-details-container .rooms-section h3 {\n  font-size: 1.3rem;\n  color: #0f172a;\n  margin-bottom: 1rem;\n}\n.hotel-details-container .rooms-section .rooms-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n  display: grid;\n  grid-template-columns: 1fr 220px;\n  gap: 1.5rem;\n  align-items: center;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-details h4 {\n  margin: 0 0 0.5rem;\n  font-size: 1.15rem;\n  color: #1e293b;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-details .desc {\n  margin: 0 0 0.75rem;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-details .inclusions {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  gap: 1rem;\n  font-size: 0.85rem;\n  color: #15803d;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-pricing {\n  text-align: right;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-pricing .price-val {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #0f172a;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-pricing .per-night {\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.hotel-details-container .rooms-section .rooms-grid .room-card .room-pricing .btn-select-room {\n  background: var(--highlight-gradient, var(--primary-gradient));\n  color: #ffffff;\n  padding: 0.6rem 1.5rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=hotel-details.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelDetailsComponent, { className: "HotelDetailsComponent", filePath: "src/app/features/hotels/hotel-details/hotel-details.component.ts", lineNumber: 15 });
})();

// src/app/features/hotels/hotels.routes.ts
var HOTELS_ROUTES = [
  {
    path: "",
    component: HotelSearchComponent
  },
  {
    path: "search",
    component: HotelSearchComponent
  },
  {
    path: "results",
    component: HotelResultsComponent
  },
  {
    path: "details/:id",
    component: HotelDetailsComponent
  }
];
export {
  HOTELS_ROUTES
};
//# debugId=4e78e37f-36d7-5441-a06a-51eb11322e23
//# sourceMappingURL=chunk-45KD3NDF.js.map
