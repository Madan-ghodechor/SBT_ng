import {
  FlightJetlinerSvgComponent,
  FullscreenFlightLoaderComponent
} from "./chunk-4G7ZHVMV.js";
import "./chunk-ZCV7UMIS.js";
import {
  Component,
  DOCUMENT,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-R7SIHSNF.js";

// src/app/features/test/test.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function TestComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function TestComponent_For_11_Template_button_click_0_listener() {
      const preset_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.applyThemePreset(preset_r2));
    });
    \u0275\u0275element(1, "span", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activePreset() === preset_r2.id);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", preset_r2.primary);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r2.label, " ");
  }
}
function TestComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function TestComponent_For_14_Template_button_click_0_listener() {
      const ms_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setDuration(ms_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ms_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.loaderDuration() === ms_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ms_r5 / 1e3, "s (", ms_r5, "ms) ");
  }
}
var TestComponent = class _TestComponent {
  document = inject(DOCUMENT);
  isLoaderVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isLoaderVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loaderDuration = signal(
    6e3,
    ...ngDevMode ? [{ debugName: "loaderDuration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  durationOptions = [3e3, 6e3, 7e4];
  mainMessagesList = [
    "Searching Flights"
  ];
  subMessagesList = [
    "Fetching live fares & schedules from airlines",
    "Comparing non-stop & connecting routes",
    "Locking in the best deals for you"
  ];
  isDarkTheme = signal(
    this.document.documentElement.getAttribute("data-theme") === "dark",
    ...ngDevMode ? [{ debugName: "isDarkTheme" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePreset = signal(
    "default",
    ...ngDevMode ? [{ debugName: "activePreset" }] : (
      /* istanbul ignore next */
      []
    )
  );
  themePresets = [
    {
      id: "default",
      label: "Portal Blue",
      primary: "#0084ff",
      primaryDark: "#0066cc",
      primaryLight: "#eaf5ff",
      primarySubtle: "#f0f7ff",
      gradient: "linear-gradient(93deg, #53b2fe, #065af3)"
    },
    {
      id: "teal",
      label: "Ocean Teal",
      primary: "#0d9488",
      primaryDark: "#0f766e",
      primaryLight: "#ccfbf1",
      primarySubtle: "#f0fdfa",
      gradient: "linear-gradient(93deg, #2dd4bf, #0d9488)"
    },
    {
      id: "indigo",
      label: "Royal Indigo",
      primary: "#4f46e5",
      primaryDark: "#4338ca",
      primaryLight: "#e0e7ff",
      primarySubtle: "#eef2ff",
      gradient: "linear-gradient(93deg, #818cf8, #4f46e5)"
    },
    {
      id: "coral",
      label: "Sunset Coral",
      primary: "#e11d48",
      primaryDark: "#be123c",
      primaryLight: "#ffe4e6",
      primarySubtle: "#fff1f2",
      gradient: "linear-gradient(93deg, #fb7185, #e11d48)"
    }
  ];
  setDuration(ms) {
    this.loaderDuration.set(ms);
  }
  toggleThemeMode() {
    const nextDark = !this.isDarkTheme();
    this.isDarkTheme.set(nextDark);
    this.document.documentElement.setAttribute("data-theme", nextDark ? "dark" : "light");
  }
  applyThemePreset(preset) {
    this.activePreset.set(preset.id);
    const rootStyle = this.document.documentElement.style;
    if (preset.id === "default") {
      rootStyle.removeProperty("--color-primary");
      rootStyle.removeProperty("--color-primary-dark");
      rootStyle.removeProperty("--color-primary-light");
      rootStyle.removeProperty("--color-primary-subtle");
      rootStyle.removeProperty("--primary-gradient");
      return;
    }
    rootStyle.setProperty("--color-primary", preset.primary);
    rootStyle.setProperty("--color-primary-dark", preset.primaryDark);
    rootStyle.setProperty("--color-primary-light", preset.primaryLight);
    rootStyle.setProperty("--color-primary-subtle", preset.primarySubtle);
    rootStyle.setProperty("--primary-gradient", preset.gradient);
  }
  openTestLoader() {
    this.isLoaderVisible.set(true);
  }
  closeTestLoader() {
    this.isLoaderVisible.set(false);
  }
  static \u0275fac = function TestComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TestComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TestComponent, selectors: [["app-test"]], decls: 20, vars: 5, consts: [[1, "test-page-container"], [1, "test-card"], [1, "theme-controls"], ["type", "button", 1, "btn-theme-mode", 3, "click"], ["role", "group", "aria-label", "Theme color presets", 1, "preset-group"], ["type", "button", 1, "btn-preset", 3, "active"], ["role", "group", "aria-label", "Duration presets", 1, "preset-group"], ["aria-label", "Live Plane SVG Preview", 1, "plane-preview-stage"], ["type", "button", 1, "btn-test-loader", 3, "click"], [3, "closed", "visible", "duration", "message", "subMessages"], ["type", "button", 1, "btn-preset", 3, "click"], [1, "swatch"]], template: function TestComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "UI Component Test Playground");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p");
      \u0275\u0275text(5, "Switch between Light/Dark mode or theme colors below, then click to preview the Full Screen Flight Loader.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 2)(7, "button", 3);
      \u0275\u0275listener("click", function TestComponent_Template_button_click_7_listener() {
        return ctx.toggleThemeMode();
      });
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 4);
      \u0275\u0275repeaterCreate(10, TestComponent_For_11_Template, 3, 5, "button", 5, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 6);
      \u0275\u0275repeaterCreate(13, TestComponent_For_14_Template, 2, 4, "button", 5, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 7);
      \u0275\u0275element(16, "app-flight-jetliner-svg");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "button", 8);
      \u0275\u0275listener("click", function TestComponent_Template_button_click_17_listener() {
        return ctx.openTestLoader();
      });
      \u0275\u0275text(18, " Test Flight Loader ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "app-fullscreen-flight-loader", 9);
      \u0275\u0275listener("closed", function TestComponent_Template_app_fullscreen_flight_loader_closed_19_listener() {
        return ctx.closeTestLoader();
      });
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.isDarkTheme() ? "\u{1F319} Dark Theme" : "\u2600\uFE0F Light Theme", " ");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.themePresets);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.durationOptions);
      \u0275\u0275advance(6);
      \u0275\u0275property("visible", ctx.isLoaderVisible())("duration", ctx.loaderDuration())("message", ctx.mainMessagesList[0])("subMessages", ctx.subMessagesList);
    }
  }, dependencies: [FullscreenFlightLoaderComponent, FlightJetlinerSvgComponent], styles: ["\n.test-page-container[_ngcontent-%COMP%] {\n  max-width: 720px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card, #ffffff);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: var(--%NS%shadow-sm, 0 1px 7px rgba(0, 0, 0, 0.08));\n  text-align: center;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.35rem;\n  color: var(--%NS%text-title, #0f172a);\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 1.25rem;\n  font-size: 0.9rem;\n  color: var(--%NS%text-muted, #64748b);\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .theme-controls[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-theme-mode[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-title, #0f172a);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 999px;\n  padding: 0.45rem 1rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .preset-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--%NS%bg-subtle, #f8fafc);\n  color: var(--%NS%text-main, #1e293b);\n  border: 1px solid var(--%NS%border-light, #e2e8f0);\n  border-radius: 999px;\n  padding: 0.35rem 0.8rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-preset.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%color-primary, #0084ff);\n  background: var(--%NS%color-primary-light, #eaf5ff);\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-preset[_ngcontent-%COMP%]   .swatch[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .plane-preview-stage[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  border-radius: 12px;\n  border: 1px dashed var(--%NS%border-light, #e2e8f0);\n  background:\n    linear-gradient(\n      180deg,\n      var(--%NS%bg-card, #ffffff) 0%,\n      var(--%NS%color-primary-subtle, #f0f7ff) 100%);\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-test-loader[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  border-radius: 10px;\n  padding: 0.8rem 2rem;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: var(--%NS%shadow-hover, 0 4px 12px rgba(0, 132, 255, 0.25));\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.test-page-container[_ngcontent-%COMP%]   .test-card[_ngcontent-%COMP%]   .btn-test-loader[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n/*# sourceMappingURL=test.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TestComponent, [{
    type: Component,
    args: [{ selector: "app-test", standalone: true, imports: [FullscreenFlightLoaderComponent, FlightJetlinerSvgComponent], template: `<section class="test-page-container">
  <div class="test-card">
    <h2>UI Component Test Playground</h2>
    <p>Switch between Light/Dark mode or theme colors below, then click to preview the Full Screen Flight Loader.</p>

    <div class="theme-controls">
      <button type="button" class="btn-theme-mode" (click)="toggleThemeMode()">
        {{ isDarkTheme() ? '\u{1F319} Dark Theme' : '\u2600\uFE0F Light Theme' }}
      </button>

      <div class="preset-group" role="group" aria-label="Theme color presets">
        @for (preset of themePresets; track preset.id) {
          <button
            type="button"
            class="btn-preset"
            [class.active]="activePreset() === preset.id"
            (click)="applyThemePreset(preset)"
          >
            <span class="swatch" [style.background]="preset.primary"></span>
            {{ preset.label }}
          </button>
        }
      </div>
      <div class="preset-group" role="group" aria-label="Duration presets">
        @for (ms of durationOptions; track ms) {
          <button
            type="button"
            class="btn-preset"
            [class.active]="loaderDuration() === ms"
            (click)="setDuration(ms)"
          >
            {{ ms / 1000 }}s ({{ ms }}ms)
          </button>
        }
      </div>
    </div>

    <div class="plane-preview-stage" aria-label="Live Plane SVG Preview">
      <app-flight-jetliner-svg />
    </div>

    <button type="button" class="btn-test-loader" (click)="openTestLoader()">
      Test Flight Loader
    </button>
  </div>

  <app-fullscreen-flight-loader
    [visible]="isLoaderVisible()"
    [duration]="loaderDuration()"
    [message]="mainMessagesList[0]"
    [subMessages]="subMessagesList"
    (closed)="closeTestLoader()"
  />
</section>
`, styles: ["/* src/app/features/test/test.component.scss */\n.test-page-container {\n  max-width: 720px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.test-page-container .test-card {\n  background: var(--bg-card, #ffffff);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: var(--shadow-sm, 0 1px 7px rgba(0, 0, 0, 0.08));\n  text-align: center;\n}\n.test-page-container .test-card h2 {\n  margin: 0 0 0.5rem;\n  font-size: 1.35rem;\n  color: var(--text-title, #0f172a);\n}\n.test-page-container .test-card p {\n  margin: 0 0 1.25rem;\n  font-size: 0.9rem;\n  color: var(--text-muted, #64748b);\n}\n.test-page-container .test-card .theme-controls {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n}\n.test-page-container .test-card .btn-theme-mode {\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-title, #0f172a);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 999px;\n  padding: 0.45rem 1rem;\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.test-page-container .test-card .preset-group {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.test-page-container .test-card .btn-preset {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: var(--bg-subtle, #f8fafc);\n  color: var(--text-main, #1e293b);\n  border: 1px solid var(--border-light, #e2e8f0);\n  border-radius: 999px;\n  padding: 0.35rem 0.8rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.test-page-container .test-card .btn-preset.active {\n  border-color: var(--color-primary, #0084ff);\n  background: var(--color-primary-light, #eaf5ff);\n}\n.test-page-container .test-card .btn-preset .swatch {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n}\n.test-page-container .test-card .plane-preview-stage {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  border-radius: 12px;\n  border: 1px dashed var(--border-light, #e2e8f0);\n  background:\n    linear-gradient(\n      180deg,\n      var(--bg-card, #ffffff) 0%,\n      var(--color-primary-subtle, #f0f7ff) 100%);\n}\n.test-page-container .test-card .btn-test-loader {\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  color: #ffffff;\n  border: none;\n  border-radius: 10px;\n  padding: 0.8rem 2rem;\n  font-size: 0.95rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: var(--shadow-hover, 0 4px 12px rgba(0, 132, 255, 0.25));\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.test-page-container .test-card .btn-test-loader:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));\n}\n/*# sourceMappingURL=test.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TestComponent, { className: "TestComponent", filePath: "src/app/features/test/test.component.ts", lineNumber: 23 });
})();
export {
  TestComponent
};
//# debugId=1ae8199b-0e8e-50a5-9fc2-fb4eae3e1f73
//# sourceMappingURL=chunk-OUAOZS4N.js.map
