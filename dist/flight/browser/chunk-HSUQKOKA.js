import {
  RouterLink
} from "./chunk-4G7NO3WO.js";
import {
  CommonModule
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-R7SIHSNF.js";

// src/app/shared/components/services-bar/services-bar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ServicesBarComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 3)(1, "span", 4);
    \u0275\u0275element(2, "span", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const service_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", service_r1.id === ctx_r1.activeService);
    \u0275\u0275property("routerLink", service_r1.route);
    \u0275\u0275attribute("aria-current", service_r1.id === ctx_r1.activeService ? "page" : null);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("--%NS%icon-url", "url(" + service_r1.icon + ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r1.name);
  }
}
var ServicesBarComponent = class _ServicesBarComponent {
  activeService = "flights";
  services = [
    { id: "flights", name: "Flights", route: "/", icon: "assets/icons/flights.svg" },
    { id: "hotels", name: "Hotels", route: "/hotels", icon: "assets/icons/hotels.svg" },
    { id: "cabs", name: "Cabs", route: "/offers", icon: "assets/icons/cabs.svg" },
    { id: "buses", name: "Buses", route: "/offers", icon: "assets/icons/buses.svg" }
  ];
  static \u0275fac = function ServicesBarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServicesBarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServicesBarComponent, selectors: [["app-services-bar"]], inputs: { activeService: "activeService" }, decls: 4, vars: 0, consts: [[1, "services-bar-container"], ["aria-label", "Services Navigation", 1, "services-card-tabs"], [1, "service-tab-item", 3, "routerLink", "active"], [1, "service-tab-item", 3, "routerLink"], [1, "tab-icon"], ["aria-hidden", "true", 1, "mmt-tab-icon"], [1, "tab-label"]], template: function ServicesBarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1);
      \u0275\u0275repeaterCreate(2, ServicesBarComponent_For_3_Template, 5, 7, "a", 2, _forTrack0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.services);
    }
  }, dependencies: [CommonModule, RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.services-bar-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-family-base);\n  background: var(--%NS%bg-card);\n  border-radius: 10px;\n  box-shadow: var(--%NS%shadow-md);\n  display: inline-flex;\n  align-items: stretch;\n  border: 1px solid var(--%NS%border-light);\n  overflow: hidden;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-width: 112px;\n  padding: 9px 26px 8px;\n  color: var(--%NS%text-sub);\n  text-decoration: none;\n  cursor: pointer;\n  position: relative;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  white-space: nowrap;\n  border-bottom: 3px solid transparent;\n  -webkit-user-select: none;\n  user-select: none;\n  background: var(--%NS%bg-card);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]:not(:last-child) {\n  border-right: 1px solid var(--%NS%border-subtle);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  margin-bottom: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  color: var(--%NS%text-sub);\n  transition: color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%]   .mmt-tab-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--%NS%icon-url);\n  mask-image: var(--%NS%icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.15px;\n  line-height: 1.2;\n  color: var(--%NS%text-sub);\n  transition: color 0.15s ease;\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-card-hover);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]:hover   .tab-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  transform: translateY(-2px);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]:hover   .tab-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item.active[_ngcontent-%COMP%] {\n  border-bottom: 3px solid var(--%NS%color-primary);\n  background: var(--%NS%bg-card);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item.active[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  transform: translateY(-1px);\n}\n.services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item.active[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%] {\n    border-radius: 8px;\n    width: 100%;\n    display: flex;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 65px;\n    padding: 7px 8px 6px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n    width: 26px;\n    height: 26px;\n    margin-bottom: 2px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%]   .mmt-tab-icon[_ngcontent-%COMP%] {\n    width: 24px;\n    height: 24px;\n  }\n  .services-bar-container[_ngcontent-%COMP%]   .services-card-tabs[_ngcontent-%COMP%]   .service-tab-item[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n}\n/*# sourceMappingURL=services-bar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServicesBarComponent, [{
    type: Component,
    args: [{ selector: "app-services-bar", standalone: true, imports: [CommonModule, RouterLink], template: `<div class="services-bar-container">
  <nav class="services-card-tabs" aria-label="Services Navigation">
    @for (service of services; track service.id) {
      <a
        [routerLink]="service.route"
        class="service-tab-item"
        [class.active]="service.id === activeService"
        [attr.aria-current]="service.id === activeService ? 'page' : null"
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
`, styles: ["/* src/app/shared/components/services-bar/services-bar.component.scss */\n:host {\n  display: block;\n}\n.services-bar-container {\n  display: flex;\n  justify-content: center;\n}\n.services-bar-container .services-card-tabs {\n  font-family: var(--font-family-base);\n  background: var(--bg-card);\n  border-radius: 10px;\n  box-shadow: var(--shadow-md);\n  display: inline-flex;\n  align-items: stretch;\n  border: 1px solid var(--border-light);\n  overflow: hidden;\n}\n.services-bar-container .services-card-tabs .service-tab-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-width: 112px;\n  padding: 9px 26px 8px;\n  color: var(--text-sub);\n  text-decoration: none;\n  cursor: pointer;\n  position: relative;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  white-space: nowrap;\n  border-bottom: 3px solid transparent;\n  -webkit-user-select: none;\n  user-select: none;\n  background: var(--bg-card);\n}\n.services-bar-container .services-card-tabs .service-tab-item:not(:last-child) {\n  border-right: 1px solid var(--border-subtle);\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-icon {\n  width: 34px;\n  height: 34px;\n  margin-bottom: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  color: var(--text-sub);\n  transition: color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-icon .mmt-tab-icon {\n  width: 32px;\n  height: 32px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--icon-url);\n  mask-image: var(--icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item .tab-label {\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.15px;\n  line-height: 1.2;\n  color: var(--text-sub);\n  transition: color 0.15s ease;\n}\n.services-bar-container .services-card-tabs .service-tab-item:hover {\n  background: var(--bg-card-hover);\n}\n.services-bar-container .services-card-tabs .service-tab-item:hover .tab-icon {\n  color: var(--color-primary);\n  transform: translateY(-2px);\n}\n.services-bar-container .services-card-tabs .service-tab-item:hover .tab-label {\n  color: var(--color-primary);\n}\n.services-bar-container .services-card-tabs .service-tab-item.active {\n  border-bottom: 3px solid var(--color-primary);\n  background: var(--bg-card);\n}\n.services-bar-container .services-card-tabs .service-tab-item.active .tab-icon {\n  color: var(--color-primary);\n  transform: translateY(-1px);\n}\n.services-bar-container .services-card-tabs .service-tab-item.active .tab-label {\n  color: var(--color-primary);\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .services-bar-container .services-card-tabs {\n    border-radius: 8px;\n    width: 100%;\n    display: flex;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item {\n    flex: 1;\n    min-width: 65px;\n    padding: 7px 8px 6px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-icon {\n    width: 26px;\n    height: 26px;\n    margin-bottom: 2px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-icon .mmt-tab-icon {\n    width: 24px;\n    height: 24px;\n  }\n  .services-bar-container .services-card-tabs .service-tab-item .tab-label {\n    font-size: 11px;\n  }\n}\n/*# sourceMappingURL=services-bar.component.css.map */\n"] }]
  }], null, { activeService: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServicesBarComponent, { className: "ServicesBarComponent", filePath: "src/app/shared/components/services-bar/services-bar.component.ts", lineNumber: 21 });
})();

export {
  ServicesBarComponent
};
//# debugId=7054c9c0-7c70-5c0f-a794-8aa8be1d98d2
//# sourceMappingURL=chunk-HSUQKOKA.js.map
