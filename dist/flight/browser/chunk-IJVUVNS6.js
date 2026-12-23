import {
  RouterLink
} from "./chunk-UCX4IO37.js";
import {
  CommonModule
} from "./chunk-IQY4SCLO.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChildren,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-UAXFDH4S.js";

// src/app/shared/components/services-bar/services-bar.component.ts
var _c0 = ["tabLink"];
var _forTrack0 = ($index, $item) => $item.id;
function ServicesBarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 5);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", ctx_r0.sliderLeft(), "px")("right", ctx_r0.sliderRight(), "px");
    \u0275\u0275classProp("slide-forward", ctx_r0.slideDirection() === "forward")("slide-backward", ctx_r0.slideDirection() === "backward");
  }
}
function ServicesBarComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 6, 0);
    \u0275\u0275listener("click", function ServicesBarComponent_For_4_Template_a_click_0_listener($event) {
      const service_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onTabClick($event, service_r3));
    });
    \u0275\u0275elementStart(2, "span", 7);
    \u0275\u0275element(3, "span", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const service_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", service_r3.id === ctx_r0.activeService);
    \u0275\u0275property("routerLink", ctx_r0.isInlineTab(service_r3.id) ? null : service_r3.route);
    \u0275\u0275attribute("aria-current", service_r3.id === ctx_r0.activeService ? "page" : null);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("--%NS%icon-url", "url(" + service_r3.icon + ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r3.name);
  }
}
var ServicesBarComponent = class _ServicesBarComponent {
  activeService = "flights";
  inlineTabs = [];
  serviceSelected = new EventEmitter();
  tabLinks;
  sliderLeft = signal(
    5,
    ...ngDevMode ? [{ debugName: "sliderLeft" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sliderRight = signal(
    0,
    ...ngDevMode ? [{ debugName: "sliderRight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sliderReady = signal(
    false,
    ...ngDevMode ? [{ debugName: "sliderReady" }] : (
      /* istanbul ignore next */
      []
    )
  );
  slideDirection = signal(
    "forward",
    ...ngDevMode ? [{ debugName: "slideDirection" }] : (
      /* istanbul ignore next */
      []
    )
  );
  prevIndex = 0;
  services = [
    { id: "flights", name: "Flights", route: "/", icon: "assets/icons/flights.svg" },
    { id: "hotels", name: "Hotels", route: "/hotels", icon: "assets/icons/hotels.svg" },
    { id: "cabs", name: "Cabs", route: "/offers", icon: "assets/icons/cabs.svg" },
    { id: "buses", name: "Buses", route: "/offers", icon: "assets/icons/buses.svg" }
  ];
  ngAfterViewInit() {
    setTimeout(() => this.updateSlider(), 0);
  }
  ngOnChanges(changes) {
    if (changes["activeService"] && !changes["activeService"].firstChange) {
      setTimeout(() => this.updateSlider(), 0);
    }
  }
  isInlineTab(serviceId) {
    return this.inlineTabs.includes(serviceId);
  }
  onTabClick(event, service) {
    if (this.isInlineTab(service.id)) {
      event.preventDefault();
      this.serviceSelected.emit(service.id);
    }
  }
  updateSlider() {
    if (!this.tabLinks)
      return;
    const idx = Math.max(0, this.services.findIndex((s) => s.id === this.activeService));
    this.slideDirection.set(idx >= this.prevIndex ? "forward" : "backward");
    this.prevIndex = idx;
    const el = this.tabLinks.toArray()[idx]?.nativeElement;
    const nav = el?.parentElement;
    if (!el || !nav)
      return;
    this.sliderLeft.set(el.offsetLeft);
    this.sliderRight.set(Math.max(0, nav.clientWidth - (el.offsetLeft + el.offsetWidth)));
    this.sliderReady.set(true);
  }
  static \u0275fac = function ServicesBarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServicesBarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServicesBarComponent, selectors: [["app-services-bar"]], viewQuery: function ServicesBarComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.tabLinks = _t);
    }
  }, inputs: { activeService: "activeService", inlineTabs: "inlineTabs" }, outputs: { serviceSelected: "serviceSelected" }, features: [\u0275\u0275NgOnChangesFeature], decls: 5, vars: 1, consts: [["tabLink", ""], [1, "services-bar-container"], ["aria-label", "Services Navigation", 1, "services-card-tabs"], ["aria-hidden", "true", 1, "active-pill-slider", 3, "slide-forward", "slide-backward", "left", "right"], [1, "service-tab-item", 3, "routerLink", "active"], ["aria-hidden", "true", 1, "active-pill-slider"], [1, "service-tab-item", 3, "click", "routerLink"], [1, "tab-icon"], ["aria-hidden", "true", 1, "mmt-tab-icon"], [1, "tab-label"]], template: function ServicesBarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "nav", 2);
      \u0275\u0275conditionalCreate(2, ServicesBarComponent_Conditional_2_Template, 1, 8, "span", 3);
      \u0275\u0275repeaterCreate(3, ServicesBarComponent_For_4_Template, 6, 7, "a", 4, _forTrack0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.sliderReady() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.services);
    }
  }, dependencies: [CommonModule, RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.services-bar-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-family-base);\n  background: rgba(15, 23, 30, 0.72);\n  backdrop-filter: blur(18px);\n  -webkit-backdrop-filter: blur(18px);\n  border-radius: 999px;\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);\n  display: inline-flex;\n  align-items: center;\n  padding: 5px;\n  gap: 4px;\n  border: 1px solid rgba(255, 255, 255, 0.24);\n  overflow: hidden;\n  position: relative;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .active-pill-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 5px;\n  bottom: 5px;\n  border-radius: 999px;\n  background: var(--%NS%highlight-gradient);\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--%NS%color-highlight) 48%, transparent);\n  z-index: 0;\n  pointer-events: none;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .active-pill-slider.slide-forward[_ngcontent-%COMP%] {\n  transition: right 0.2s cubic-bezier(0.22, 1, 0.36, 1), left 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .active-pill-slider.slide-backward[_ngcontent-%COMP%] {\n  transition: left 0.2s cubic-bezier(0.22, 1, 0.36, 1), right 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 8px 18px;\n  border-radius: 999px;\n  color: rgba(255, 255, 255, 0.88);\n  text-decoration: none;\n  cursor: pointer;\n  position: relative;\n  z-index: 1;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  white-space: nowrap;\n  -webkit-user-select: none;\n  user-select: none;\n  background: transparent;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  color: currentColor;\n  transition: color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%]   .mmt-tab-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--%NS%icon-url);\n  mask-image: var(--%NS%icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.15px;\n  line-height: 1.2;\n  color: currentColor;\n  transition: color 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n  color: #ffffff;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item.active[_ngcontent-%COMP%] {\n  background: transparent;\n  color: #ffffff;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item.active[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n@media (max-width: 768px) {\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%] {\n    border-radius: 999px;\n    width: 100%;\n    display: flex;\n    padding: 4px;\n    overflow-x: auto;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%] {\n    flex: 1;\n    padding: 7px 10px;\n    gap: 5px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n    width: 16px;\n    height: 16px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%]   .mmt-tab-icon[_ngcontent-%COMP%] {\n    width: 15px;\n    height: 15px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n}\n/*# sourceMappingURL=services-bar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServicesBarComponent, [{
    type: Component,
    args: [{ selector: "app-services-bar", standalone: true, imports: [CommonModule, RouterLink], template: `<div class="services-bar-container">
  <nav class="services-card-tabs" aria-label="Services Navigation">
    @if (sliderReady()) {
      <span
        class="active-pill-slider"
        [class.slide-forward]="slideDirection() === 'forward'"
        [class.slide-backward]="slideDirection() === 'backward'"
        [style.left.px]="sliderLeft()"
        [style.right.px]="sliderRight()"
        aria-hidden="true"
      ></span>
    }
    @for (service of services; track service.id) {
      <a
        #tabLink
        [routerLink]="isInlineTab(service.id) ? null : service.route"
        class="service-tab-item"
        [class.active]="service.id === activeService"
        [attr.aria-current]="service.id === activeService ? 'page' : null"
        (click)="onTabClick($event, service)"
      >
        <span class="tab-icon">
          <span
            class="mmt-tab-icon"
            [style.--icon-url]="'url(' + service.icon + ')'"
            aria-hidden="true"
          ></span>
        </span>
        <span class="tab-label">{{ service.name }}</span>
      </a>
    }
  </nav>
</div>
`, styles: ["/* src/app/shared/components/services-bar/services-bar.component.scss */\n:host {\n  display: block;\n}\n.services-bar-container {\n  display: flex;\n  justify-content: center;\n}\n.services-bar-container .services-card-tabs {\n  font-family: var(--font-family-base);\n  background: rgba(15, 23, 30, 0.72);\n  backdrop-filter: blur(18px);\n  -webkit-backdrop-filter: blur(18px);\n  border-radius: 999px;\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);\n  display: inline-flex;\n  align-items: center;\n  padding: 5px;\n  gap: 4px;\n  border: 1px solid rgba(255, 255, 255, 0.24);\n  overflow: hidden;\n  position: relative;\n}\n.services-bar-container .services-card-tabs .active-pill-slider {\n  position: absolute;\n  top: 5px;\n  bottom: 5px;\n  border-radius: 999px;\n  background: var(--highlight-gradient);\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--color-highlight) 48%, transparent);\n  z-index: 0;\n  pointer-events: none;\n}\n.services-bar-container .services-card-tabs .active-pill-slider.slide-forward {\n  transition: right 0.2s cubic-bezier(0.22, 1, 0.36, 1), left 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;\n}\n.services-bar-container .services-card-tabs .active-pill-slider.slide-backward {\n  transition: left 0.2s cubic-bezier(0.22, 1, 0.36, 1), right 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;\n}\n.services-bar-container .services-card-tabs .service-tab-item {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 8px 18px;\n  border-radius: 999px;\n  color: rgba(255, 255, 255, 0.88);\n  text-decoration: none;\n  cursor: pointer;\n  position: relative;\n  z-index: 1;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  white-space: nowrap;\n  -webkit-user-select: none;\n  user-select: none;\n  background: transparent;\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-icon {\n  width: 20px;\n  height: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  color: currentColor;\n  transition: color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-icon .mmt-tab-icon {\n  width: 18px;\n  height: 18px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--icon-url);\n  mask-image: var(--icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-label {\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.15px;\n  line-height: 1.2;\n  color: currentColor;\n  transition: color 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item:hover {\n  background: rgba(255, 255, 255, 0.12);\n  color: #ffffff;\n}\n.services-bar-container .services-card-tabs .service-tab-item.active {\n  background: transparent;\n  color: #ffffff;\n}\n.services-bar-container .services-card-tabs .service-tab-item.active .tab-label {\n  font-weight: 700;\n}\n@media (max-width: 768px) {\n  .services-bar-container .services-card-tabs {\n    border-radius: 999px;\n    width: 100%;\n    display: flex;\n    padding: 4px;\n    overflow-x: auto;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item {\n    flex: 1;\n    padding: 7px 10px;\n    gap: 5px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-icon {\n    width: 16px;\n    height: 16px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-icon .mmt-tab-icon {\n    width: 15px;\n    height: 15px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-label {\n    font-size: 11px;\n  }\n}\n/*# sourceMappingURL=services-bar.component.css.map */\n"] }]
  }], null, { activeService: [{
    type: Input
  }], inlineTabs: [{
    type: Input
  }], serviceSelected: [{
    type: Output
  }], tabLinks: [{
    type: ViewChildren,
    args: ["tabLink"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServicesBarComponent, { className: "ServicesBarComponent", filePath: "src/app/shared/components/services-bar/services-bar.component.ts", lineNumber: 33 });
})();

export {
  ServicesBarComponent
};
//# debugId=675c3b22-3efe-5f85-9852-07dcb8d29d58
//# sourceMappingURL=chunk-IJVUVNS6.js.map
