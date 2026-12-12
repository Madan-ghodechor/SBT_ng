import {
  UpperCasePipe
} from "./chunk-ZCV7UMIS.js";
import {
  Component,
  Input,
  Output,
  computed,
  effect,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-R7SIHSNF.js";

// src/app/shared/components/flight-jetliner-svg/flight-jetliner-svg.component.ts
var FlightJetlinerSvgComponent = class _FlightJetlinerSvgComponent {
  static \u0275fac = function FlightJetlinerSvgComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FlightJetlinerSvgComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FlightJetlinerSvgComponent, selectors: [["app-flight-jetliner-svg"]], decls: 44, vars: 0, consts: [["viewBox", "0 0 380 220", "fill", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "jetliner-svg"], ["d", "M74 113L56 98L66 98L88 111L74 113Z", "fill", "var(--loader-plane-wing)"], ["d", "M56 98L66 98L88 111L82 112L56 98Z", "fill", "var(--loader-plane-wing-highlight)"], ["d", "M76 112L58 76L72 76L98 110L76 112Z", "fill", "var(--loader-plane-tail)"], ["d", "M76 112L58 76L65 76L84 111L76 112Z", "fill", "var(--loader-plane-tail-highlight)"], ["d", "M172 91C177 89 184 91 186 95C187 99 184 103 178 104L165 101C162 97 165 92 172 91Z", "fill", "var(--loader-plane-engine)"], ["cx", "182", "cy", "96", "rx", "3.8", "ry", "5.6", "fill", "var(--loader-plane-intake)"], ["cx", "182", "cy", "96", "rx", "5", "ry", "6.8", "stroke", "var(--loader-plane-engine-rim)", "stroke-width", "1.6"], ["d", "M180 104L152 74L164 74L234 100L180 104Z", "fill", "var(--loader-plane-wing)"], ["d", "M152 74L164 74L234 100L224 101L152 74Z", "fill", "var(--loader-plane-wing-highlight)"], ["cx", "168", "cy", "84", "rx", "4.2", "ry", "1.8", "transform", "rotate(33 168 84)", "fill", "var(--loader-plane-fuselage)"], ["cx", "182", "cy", "94", "rx", "4.2", "ry", "1.8", "transform", "rotate(33 182 94)", "fill", "var(--loader-plane-fuselage)"], ["d", "M64 118C66 111 76 105 96 103C135 99 235 97 288 98C318 99 336 107 342 117C344 124 328 134 298 136C238 137 136 135 96 129C76 126 65 123 64 118Z", "fill", "url(#jetBodyCrisp)"], ["d", "M66 120C76 126 92 129 114 131C162 135 245 137 298 136C320 134 336 127 341 119C330 126 310 129 284 129C226 129 144 127 104 124C84 123 72 122 66 120Z", "fill", "var(--loader-plane-belly)"], ["d", "M312 103L326 106L334 113L319 112L312 103Z", "fill", "var(--loader-plane-window)"], ["d", "M327 107L336 111L338 115L334 113L327 107Z", "fill", "var(--loader-plane-intake)"], ["fill", "var(--loader-plane-window)"], ["x", "292", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "284", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "276", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "268", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "260", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "252", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "244", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "236", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "180", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "172", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "164", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "156", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "148", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["x", "140", "y", "109", "width", "3.4", "height", "5.8", "rx", "1"], ["d", "M170 138C178 135 189 138 191 145C193 152 189 158 180 159L159 155C156 149 160 141 170 138Z", "fill", "var(--loader-plane-engine)"], ["cx", "185", "cy", "148", "rx", "5.8", "ry", "8.8", "fill", "var(--loader-plane-intake)"], ["cx", "185", "cy", "148", "rx", "7.4", "ry", "10.4", "stroke", "var(--loader-plane-engine-rim)", "stroke-width", "2"], ["d", "M172 121L128 172L146 172L242 118L172 121Z", "fill", "var(--loader-plane-wing)"], ["d", "M242 118L146 172L138 172L230 119L242 118Z", "fill", "var(--loader-plane-wing-highlight)"], ["cx", "156", "cy", "156", "rx", "5.4", "ry", "2.2", "transform", "rotate(-38 156 156)", "fill", "var(--loader-plane-fuselage)"], ["cx", "174", "cy", "142", "rx", "5.4", "ry", "2.2", "transform", "rotate(-38 174 142)", "fill", "var(--loader-plane-fuselage)"], ["d", "M76 121L48 148L62 148L94 122L76 121Z", "fill", "var(--loader-plane-wing)"], ["id", "jetBodyCrisp", "x1", "70", "y1", "104", "x2", "330", "y2", "128", "gradientUnits", "userSpaceOnUse"], ["offset", "0%", "stop-color", "var(--loader-plane-fuselage)"], ["offset", "72%", "stop-color", "var(--loader-plane-fuselage)"], ["offset", "100%", "stop-color", "var(--loader-plane-belly)"]], template: function FlightJetlinerSvgComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(0, "svg", 0);
      \u0275\u0275domElement(1, "path", 1)(2, "path", 2)(3, "path", 3)(4, "path", 4)(5, "path", 5)(6, "ellipse", 6)(7, "ellipse", 7)(8, "path", 8)(9, "path", 9)(10, "ellipse", 10)(11, "ellipse", 11)(12, "path", 12)(13, "path", 13)(14, "path", 14)(15, "path", 15);
      \u0275\u0275domElementStart(16, "g", 16);
      \u0275\u0275domElement(17, "rect", 17)(18, "rect", 18)(19, "rect", 19)(20, "rect", 20)(21, "rect", 21)(22, "rect", 22)(23, "rect", 23)(24, "rect", 24)(25, "rect", 25)(26, "rect", 26)(27, "rect", 27)(28, "rect", 28)(29, "rect", 29)(30, "rect", 30);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(31, "path", 31)(32, "ellipse", 32)(33, "ellipse", 33)(34, "path", 34)(35, "path", 35)(36, "ellipse", 36)(37, "ellipse", 37)(38, "path", 38);
      \u0275\u0275domElementStart(39, "defs")(40, "linearGradient", 39);
      \u0275\u0275domElement(41, "stop", 40)(42, "stop", 41)(43, "stop", 42);
      \u0275\u0275domElementEnd()()();
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 410px;\n  --%NS%loader-plane-fuselage: #ffffff;\n  --%NS%loader-plane-belly: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 82%, var(--%NS%color-primary, #0084ff) 18%);\n  --%NS%loader-plane-wing: color-mix(in srgb, var(--%NS%color-primary-dark, #0066cc) 76%, var(--%NS%text-title, #0f172a) 24%);\n  --%NS%loader-plane-wing-highlight: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 70%, #ffffff 30%);\n  --%NS%loader-plane-tail: var(--%NS%color-primary, #0084ff);\n  --%NS%loader-plane-tail-highlight: color-mix(in srgb, var(--%NS%color-primary, #0084ff) 62%, #ffffff 38%);\n  --%NS%loader-plane-engine: var(--%NS%color-primary, #0084ff);\n  --%NS%loader-plane-engine-rim: color-mix(in srgb, var(--%NS%color-primary, #0084ff) 32%, #ffffff 68%);\n  --%NS%loader-plane-intake: var(--%NS%bg-hero-end, #0b2239);\n  --%NS%loader-plane-window: var(--%NS%bg-hero-start, #051423);\n}\n[data-theme=dark][_nghost-%COMP%], [data-theme=dark]   [_nghost-%COMP%] {\n  --%NS%loader-plane-fuselage: #f1f5f9;\n  --%NS%loader-plane-belly: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 28%, #e2e8f0);\n  --%NS%loader-plane-wing: color-mix(in srgb, var(--%NS%color-primary-dark, #0284c7) 72%, #334155 28%);\n  --%NS%loader-plane-wing-highlight: #e2e8f0;\n  --%NS%loader-plane-tail: var(--%NS%color-primary, #38bdf8);\n  --%NS%loader-plane-tail-highlight: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 55%, #ffffff 45%);\n  --%NS%loader-plane-engine: var(--%NS%color-primary, #38bdf8);\n  --%NS%loader-plane-engine-rim: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 40%, #ffffff 60%);\n  --%NS%loader-plane-intake: #0f172a;\n  --%NS%loader-plane-window: #0f172a;\n}\n.jetliner-svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n  transform: rotateZ(-10deg);\n  transform-origin: center center;\n  filter: drop-shadow(0 16px 24px rgba(15, 23, 42, 0.14));\n}\n/*# sourceMappingURL=flight-jetliner-svg.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FlightJetlinerSvgComponent, [{
    type: Component,
    args: [{ selector: "app-flight-jetliner-svg", standalone: true, template: '<!-- Crisp 3/4 Jetliner -->\n<svg class="jetliner-svg" viewBox="0 0 380 220" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <!-- Far Horizontal Stabilizer (foreshortened, less visible) -->\n  <path d="M74 113L56 98L66 98L88 111L74 113Z" fill="var(--loader-plane-wing)" />\n  <path d="M56 98L66 98L88 111L82 112L56 98Z" fill="var(--loader-plane-wing-highlight)" />\n\n  <!-- Vertical Tail Fin (Small & Swept Back) -->\n  <path d="M76 112L58 76L72 76L98 110L76 112Z" fill="var(--loader-plane-tail)" />\n  <path d="M76 112L58 76L65 76L84 111L76 112Z" fill="var(--loader-plane-tail-highlight)" />\n\n  <!-- Far Turbine Engine (smaller, tucked below Far Wing) -->\n  <path\n    d="M172 91C177 89 184 91 186 95C187 99 184 103 178 104L165 101C162 97 165 92 172 91Z"\n    fill="var(--loader-plane-engine)"\n  />\n  <ellipse cx="182" cy="96" rx="3.8" ry="5.6" fill="var(--loader-plane-intake)" />\n  <ellipse\n    cx="182"\n    cy="96"\n    rx="5"\n    ry="6.8"\n    stroke="var(--loader-plane-engine-rim)"\n    stroke-width="1.6"\n  />\n\n  <!-- Far (Upper) V-Swept Wing (wider root at fuselage, tip unchanged) -->\n  <path d="M180 104L152 74L164 74L234 100L180 104Z" fill="var(--loader-plane-wing)" />\n  <path d="M152 74L164 74L234 100L224 101L152 74Z" fill="var(--loader-plane-wing-highlight)" />\n  <!-- Far Wing Flap Fairings -->\n  <ellipse cx="168" cy="84" rx="4.2" ry="1.8" transform="rotate(33 168 84)" fill="var(--loader-plane-fuselage)" />\n  <ellipse cx="182" cy="94" rx="4.2" ry="1.8" transform="rotate(33 182 94)" fill="var(--loader-plane-fuselage)" />\n\n  <!-- Main Widebody Horizontal Fuselage (taller middle cabin) -->\n  <path\n    d="M64 118C66 111 76 105 96 103C135 99 235 97 288 98C318 99 336 107 342 117C344 124 328 134 298 136C238 137 136 135 96 129C76 126 65 123 64 118Z"\n    fill="url(#jetBodyCrisp)"\n  />\n  <!-- Bottom Belly Shading -->\n  <path\n    d="M66 120C76 126 92 129 114 131C162 135 245 137 298 136C320 134 336 127 341 119C330 126 310 129 284 129C226 129 144 127 104 124C84 123 72 122 66 120Z"\n    fill="var(--loader-plane-belly)"\n  />\n\n  <!-- Cockpit Windshield -->\n  <path d="M312 103L326 106L334 113L319 112L312 103Z" fill="var(--loader-plane-window)" />\n  <path d="M327 107L336 111L338 115L334 113L327 107Z" fill="var(--loader-plane-intake)" />\n\n  <!-- Horizontal Passenger Windows Row -->\n  <g fill="var(--loader-plane-window)">\n    <rect x="292" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="284" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="276" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="268" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="260" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="252" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="244" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="236" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="180" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="172" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="164" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="156" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="148" y="109" width="3.4" height="5.8" rx="1" />\n    <rect x="140" y="109" width="3.4" height="5.8" rx="1" />\n  </g>\n\n  <!-- Near Turbine Engine (smaller, hanging cleanly BELOW Near Wing) -->\n  <path\n    d="M170 138C178 135 189 138 191 145C193 152 189 158 180 159L159 155C156 149 160 141 170 138Z"\n    fill="var(--loader-plane-engine)"\n  />\n  <ellipse cx="185" cy="148" rx="5.8" ry="8.8" fill="var(--loader-plane-intake)" />\n  <ellipse\n    cx="185"\n    cy="148"\n    rx="7.4"\n    ry="10.4"\n    stroke="var(--loader-plane-engine-rim)"\n    stroke-width="2"\n  />\n\n  <!-- Near (Lower) V-Swept Wing (wider root at fuselage, tip unchanged) -->\n  <path d="M172 121L128 172L146 172L242 118L172 121Z" fill="var(--loader-plane-wing)" />\n  <path d="M242 118L146 172L138 172L230 119L242 118Z" fill="var(--loader-plane-wing-highlight)" />\n  <!-- Near Wing Flap Fairings -->\n  <ellipse cx="156" cy="156" rx="5.4" ry="2.2" transform="rotate(-38 156 156)" fill="var(--loader-plane-fuselage)" />\n  <ellipse cx="174" cy="142" rx="5.4" ry="2.2" transform="rotate(-38 174 142)" fill="var(--loader-plane-fuselage)" />\n\n  <!-- Near Horizontal Stabilizer (closer, more visible) -->\n  <path d="M76 121L48 148L62 148L94 122L76 121Z" fill="var(--loader-plane-wing)" />\n\n  <defs>\n    <linearGradient id="jetBodyCrisp" x1="70" y1="104" x2="330" y2="128" gradientUnits="userSpaceOnUse">\n      <stop offset="0%" stop-color="var(--loader-plane-fuselage)" />\n      <stop offset="72%" stop-color="var(--loader-plane-fuselage)" />\n      <stop offset="100%" stop-color="var(--loader-plane-belly)" />\n    </linearGradient>\n  </defs>\n</svg>\n', styles: ["/* src/app/shared/components/flight-jetliner-svg/flight-jetliner-svg.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  max-width: 410px;\n  --loader-plane-fuselage: #ffffff;\n  --loader-plane-belly: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 82%, var(--color-primary, #0084ff) 18%);\n  --loader-plane-wing: color-mix(in srgb, var(--color-primary-dark, #0066cc) 76%, var(--text-title, #0f172a) 24%);\n  --loader-plane-wing-highlight: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 70%, #ffffff 30%);\n  --loader-plane-tail: var(--color-primary, #0084ff);\n  --loader-plane-tail-highlight: color-mix(in srgb, var(--color-primary, #0084ff) 62%, #ffffff 38%);\n  --loader-plane-engine: var(--color-primary, #0084ff);\n  --loader-plane-engine-rim: color-mix(in srgb, var(--color-primary, #0084ff) 32%, #ffffff 68%);\n  --loader-plane-intake: var(--bg-hero-end, #0b2239);\n  --loader-plane-window: var(--bg-hero-start, #051423);\n}\n:host-context([data-theme=dark]) {\n  --loader-plane-fuselage: #f1f5f9;\n  --loader-plane-belly: color-mix(in srgb, var(--color-primary, #38bdf8) 28%, #e2e8f0);\n  --loader-plane-wing: color-mix(in srgb, var(--color-primary-dark, #0284c7) 72%, #334155 28%);\n  --loader-plane-wing-highlight: #e2e8f0;\n  --loader-plane-tail: var(--color-primary, #38bdf8);\n  --loader-plane-tail-highlight: color-mix(in srgb, var(--color-primary, #38bdf8) 55%, #ffffff 45%);\n  --loader-plane-engine: var(--color-primary, #38bdf8);\n  --loader-plane-engine-rim: color-mix(in srgb, var(--color-primary, #38bdf8) 40%, #ffffff 60%);\n  --loader-plane-intake: #0f172a;\n  --loader-plane-window: #0f172a;\n}\n.jetliner-svg {\n  display: block;\n  width: 100%;\n  height: auto;\n  transform: rotateZ(-10deg);\n  transform-origin: center center;\n  filter: drop-shadow(0 16px 24px rgba(15, 23, 42, 0.14));\n}\n/*# sourceMappingURL=flight-jetliner-svg.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FlightJetlinerSvgComponent, { className: "FlightJetlinerSvgComponent", filePath: "src/app/shared/components/flight-jetliner-svg/flight-jetliner-svg.component.ts", lineNumber: 9 });
})();

// src/app/shared/components/fullscreen-flight-loader/fullscreen-flight-loader.component.ts
var _forTrack0 = ($index, $item) => $item.index;
function FullscreenFlightLoaderComponent_Conditional_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "uppercase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.message()));
  }
}
function FullscreenFlightLoaderComponent_Conditional_0_Conditional_41_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(step_r3.text);
  }
}
function FullscreenFlightLoaderComponent_Conditional_0_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275repeaterCreate(1, FullscreenFlightLoaderComponent_Conditional_0_Conditional_41_For_2_Template, 2, 1, "span", 35, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.currentSubStep());
  }
}
function FullscreenFlightLoaderComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("mousemove", function FullscreenFlightLoaderComponent_Conditional_0_Template_div_mousemove_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerMove($event));
    })("mouseleave", function FullscreenFlightLoaderComponent_Conditional_0_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerLeave());
    });
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 4);
    \u0275\u0275element(4, "path", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "svg", 4);
    \u0275\u0275element(6, "path", 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div", 6);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(8, "svg", 7);
    \u0275\u0275element(9, "path", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "svg", 7);
    \u0275\u0275element(11, "path", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(12, "div", 9);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(13, "svg", 10);
    \u0275\u0275element(14, "path", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "svg", 10);
    \u0275\u0275element(16, "path", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(17, "div", 12);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(18, "svg", 13);
    \u0275\u0275element(19, "path", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "svg", 13);
    \u0275\u0275element(21, "path", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275element(22, "div", 15)(23, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 17)(25, "div", 18);
    \u0275\u0275conditionalCreate(26, FullscreenFlightLoaderComponent_Conditional_0_Conditional_26_Template, 3, 3, "h3", 19);
    \u0275\u0275elementStart(27, "div", 20)(28, "div", 21)(29, "div", 22);
    \u0275\u0275element(30, "span", 23)(31, "span", 24)(32, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 26);
    \u0275\u0275element(34, "span", 27)(35, "span", 28)(36, "span", 29)(37, "span", 30)(38, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "app-flight-jetliner-svg");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 32);
    \u0275\u0275conditionalCreate(41, FullscreenFlightLoaderComponent_Conditional_0_Conditional_41_Template, 3, 0, "p");
    \u0275\u0275elementStart(42, "div", 33);
    \u0275\u0275element(43, "div", 34);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%px", ctx_r1.parallaxX())("--%NS%py", ctx_r1.parallaxY())("--%NS%loader-cycle-dur", ctx_r1.timing().cycleMs, "ms")("--%NS%loader-cycle-count", ctx_r1.timing().cycleCount)("--%NS%loader-cloud-in-dur", ctx_r1.timing().cloudInDurMs, "ms")("--%NS%loader-cloud-stagger", ctx_r1.timing().cloudStaggerMs, "ms")("--%NS%loader-cloud-out-dur", ctx_r1.timing().cloudOutDurMs, "ms")("--%NS%loader-cloud-out-stagger", ctx_r1.timing().cloudOutStaggerMs, "ms")("--%NS%loader-sky-out-delay", ctx_r1.timing().skyOutDelayMs, "ms")("--%NS%loader-sky-out-dur", ctx_r1.timing().skyOutDurMs, "ms");
    \u0275\u0275classProp("is-closing", ctx_r1.closing())("api-mode", ctx_r1.timing().stayEndMs === null);
    \u0275\u0275attribute("aria-label", ctx_r1.message());
    \u0275\u0275advance(26);
    \u0275\u0275conditional(ctx_r1.message() ? 26 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275conditional(ctx_r1.activeSubMessages().length > 0 ? 41 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("transform", ctx_r1.timing().stayEndMs === null ? "scaleX(" + ctx_r1.apiProgress() + ")" : null);
    \u0275\u0275classProp("api-progress", ctx_r1.timing().stayEndMs === null);
  }
}
var FullscreenFlightLoaderComponent = class _FullscreenFlightLoaderComponent {
  visible = input(
    false,
    ...ngDevMode ? [{ debugName: "visible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  duration = input(
    null,
    ...ngDevMode ? [{ debugName: "duration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  minDuration = input(
    0,
    ...ngDevMode ? [{ debugName: "minDuration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  maxDuration = input(
    45e3,
    ...ngDevMode ? [{ debugName: "maxDuration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  message = input(
    "Searching for the best flights...",
    ...ngDevMode ? [{ debugName: "message" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subMessage = input(
    "Fetching live fares and schedules from airlines",
    ...ngDevMode ? [{ debugName: "subMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subMessages = input(
    [],
    ...ngDevMode ? [{ debugName: "subMessages" }] : (
      /* istanbul ignore next */
      []
    )
  );
  closed = output();
  rendered = signal(
    false,
    ...ngDevMode ? [{ debugName: "rendered" }] : (
      /* istanbul ignore next */
      []
    )
  );
  closing = signal(
    false,
    ...ngDevMode ? [{ debugName: "closing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeStepIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "activeStepIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  apiProgress = signal(
    0,
    ...ngDevMode ? [{ debugName: "apiProgress" }] : (
      /* istanbul ignore next */
      []
    )
  );
  parallaxX = signal(
    0,
    ...ngDevMode ? [{ debugName: "parallaxX" }] : (
      /* istanbul ignore next */
      []
    )
  );
  parallaxY = signal(
    0,
    ...ngDevMode ? [{ debugName: "parallaxY" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeSubMessages = computed(
    () => {
      const list = this.subMessages().map((item) => item.trim()).filter(Boolean).slice(0, 3);
      if (list.length > 0) {
        return list;
      }
      const single = this.subMessage().trim();
      return single ? [single] : [];
    },
    ...ngDevMode ? [{ debugName: "activeSubMessages" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentSubStep = computed(
    () => {
      const list = this.activeSubMessages();
      if (list.length === 0) {
        return [];
      }
      const idx = Math.min(this.activeStepIndex(), list.length - 1);
      return [{ index: idx, text: list[idx] }];
    },
    ...ngDevMode ? [{ debugName: "currentSubStep" }] : (
      /* istanbul ignore next */
      []
    )
  );
  timing = computed(
    () => {
      const raw = this.duration();
      if (raw === null || raw <= 0) {
        return {
          cycleMs: 4e3,
          cycleCount: "infinite",
          cloudInDurMs: 500,
          cloudStaggerMs: 100,
          cloudOutDurMs: 450,
          cloudOutStaggerMs: 100,
          skyOutDelayMs: 550,
          skyOutDurMs: 300,
          stayEndMs: null,
          outMs: 850
        };
      }
      const total = Math.max(1500, raw);
      const inMs = Math.round(Math.min(1400, Math.max(450, total * 0.2)));
      const outMs = Math.round(Math.min(1400, Math.max(500, total * 0.2)));
      return {
        cycleMs: total,
        cycleCount: "1",
        cloudInDurMs: Math.round(inMs * 0.625),
        cloudStaggerMs: Math.round(inMs * 0.125),
        cloudOutDurMs: Math.round(outMs * 0.53),
        cloudOutStaggerMs: Math.round(outMs * 0.118),
        skyOutDelayMs: Math.round(outMs * 0.65),
        skyOutDurMs: Math.round(outMs * 0.35),
        stayEndMs: total - outMs,
        outMs
      };
    },
    ...ngDevMode ? [{ debugName: "timing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  stayTimer = null;
  closeTimer = null;
  subMessageTimer = null;
  apiProgressTimer = null;
  stepTimers = [];
  openedAtMs = 0;
  constructor() {
    effect(() => {
      const isVisible = this.visible();
      const t = this.timing();
      const stepCount = this.activeSubMessages().length;
      const minMs = Math.max(0, this.minDuration());
      const maxMs = Math.max(6e3, this.maxDuration());
      this.clearTimers();
      if (isVisible) {
        this.closing.set(false);
        this.rendered.set(true);
        this.activeStepIndex.set(0);
        this.openedAtMs = Date.now();
        if (t.stayEndMs === null) {
          this.apiProgress.set(0.06);
          this.apiProgressTimer = setInterval(() => {
            const elapsed = Date.now() - this.openedAtMs;
            const ratio = 1 - Math.exp(-2.6 * elapsed / maxMs);
            this.apiProgress.set(Math.min(0.92, Math.max(0.06, ratio * 0.92)));
          }, 250);
        }
        if (stepCount > 1) {
          if (t.stayEndMs !== null) {
            const visibleStartMs = Math.round(t.cycleMs * 0.15);
            const visibleEndMs = Math.round(t.cycleMs * 0.72);
            const slotMs = Math.max(500, Math.floor((visibleEndMs - visibleStartMs) / stepCount));
            for (let i = 1; i < stepCount; i++) {
              const timer = setTimeout(() => {
                this.activeStepIndex.set(i);
              }, visibleStartMs + i * slotMs);
              this.stepTimers.push(timer);
            }
          } else {
            this.subMessageTimer = setInterval(() => {
              this.activeStepIndex.update((current) => (current + 1) % stepCount);
            }, 3e3);
          }
        }
        if (t.stayEndMs !== null) {
          this.stayTimer = setTimeout(() => {
            this.stayTimer = null;
            this.startClosing(t.outMs, true);
          }, t.stayEndMs);
        }
      } else if (untracked(() => this.rendered())) {
        if (t.stayEndMs === null) {
          this.apiProgress.set(1);
        }
        const elapsed = Date.now() - this.openedAtMs;
        const remainingMinMs = Math.max(0, minMs - elapsed);
        if (remainingMinMs > 0) {
          this.stayTimer = setTimeout(() => {
            this.stayTimer = null;
            this.startClosing(t.outMs, false);
          }, remainingMinMs);
        } else {
          this.startClosing(t.outMs, false);
        }
      }
    });
  }
  startClosing(outMs, emitOnFinish) {
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.rendered.set(false);
      this.closing.set(false);
      this.closeTimer = null;
      if (emitOnFinish) {
        this.closed.emit();
      }
    }, outMs);
  }
  clearTimers() {
    if (this.stayTimer) {
      clearTimeout(this.stayTimer);
      this.stayTimer = null;
    }
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    if (this.subMessageTimer) {
      clearInterval(this.subMessageTimer);
      this.subMessageTimer = null;
    }
    if (this.apiProgressTimer) {
      clearInterval(this.apiProgressTimer);
      this.apiProgressTimer = null;
    }
    for (const timer of this.stepTimers) {
      clearTimeout(timer);
    }
    this.stepTimers = [];
  }
  onPointerMove(event) {
    const target = event.currentTarget;
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    this.parallaxX.set(Math.max(-1, Math.min(1, nx)));
    this.parallaxY.set(Math.max(-1, Math.min(1, ny)));
  }
  onPointerLeave() {
    this.parallaxX.set(0);
    this.parallaxY.set(0);
  }
  ngOnDestroy() {
    this.clearTimers();
  }
  static \u0275fac = function FullscreenFlightLoaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FullscreenFlightLoaderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FullscreenFlightLoaderComponent, selectors: [["app-fullscreen-flight-loader"]], inputs: { visible: [1, "visible"], duration: [1, "duration"], minDuration: [1, "minDuration"], maxDuration: [1, "maxDuration"], message: [1, "message"], subMessage: [1, "subMessage"], subMessages: [1, "subMessages"] }, outputs: { closed: "closed" }, decls: 1, vars: 1, consts: [["role", "dialog", "aria-modal", "true", "aria-live", "polite", 1, "flight-loader-sky", 3, "is-closing", "api-mode", "--%NS%px", "--%NS%py", "--%NS%loader-cycle-dur", "--%NS%loader-cycle-count", "--%NS%loader-cloud-in-dur", "--%NS%loader-cloud-stagger", "--%NS%loader-cloud-out-dur", "--%NS%loader-cloud-out-stagger", "--%NS%loader-sky-out-delay", "--%NS%loader-sky-out-dur"], ["role", "dialog", "aria-modal", "true", "aria-live", "polite", 1, "flight-loader-sky", 3, "mousemove", "mouseleave"], ["aria-hidden", "true", 1, "clouds-stage"], [1, "cloud-track", "track-top"], ["viewBox", "0 0 1440 220", "preserveAspectRatio", "none", 1, "cloud-bank"], ["d", "M0,0 L0,115 C75,155 170,150 245,105 C315,160 430,155 495,95 C575,145 695,140 760,85 C845,145 975,140 1045,90 C1125,150 1255,145 1330,95 C1375,120 1410,125 1440,115 L1440,0 Z", "fill", "var(--loader-cloud-top)"], [1, "cloud-track", "track-back"], ["viewBox", "0 0 1440 420", "preserveAspectRatio", "none", 1, "cloud-bank"], ["d", "M0,420 L0,165 C55,95 145,75 225,110 C285,35 415,40 465,125 C540,105 620,155 635,220 C695,180 785,200 820,255 C895,205 1005,225 1045,295 C1120,235 1235,240 1295,305 C1355,245 1405,220 1440,165 L1440,420 Z", "fill", "var(--loader-cloud-back)"], [1, "cloud-track", "track-mid"], ["viewBox", "0 0 1440 360", "preserveAspectRatio", "none", 1, "cloud-bank"], ["d", "M0,360 L0,195 C75,165 155,190 195,245 C265,180 385,195 430,265 C505,210 615,230 660,290 C745,210 890,205 955,280 C1015,195 1145,175 1215,240 C1265,135 1375,135 1440,195 L1440,360 Z", "fill", "var(--loader-cloud-mid)"], [1, "cloud-track", "track-front"], ["viewBox", "0 0 1440 280", "preserveAspectRatio", "none", 1, "cloud-bank"], ["d", "M0,280 L0,210 C50,175 120,185 160,220 C215,170 300,180 345,220 C390,145 500,130 560,185 C620,115 740,110 800,175 C855,120 965,120 1015,180 C1085,105 1215,110 1275,180 C1325,115 1395,145 1440,210 L1440,280 Z", "fill", "var(--loader-cloud-front)"], [1, "cloud-wisp", "wisp-1"], [1, "cloud-wisp", "wisp-2"], [1, "flight-center-stage"], [1, "heading-plane-stage"], [1, "loader-heading"], ["aria-hidden", "true", 1, "plane-overlay"], [1, "plane-scene"], [1, "contrail-ribbons"], [1, "ribbon", "r1"], [1, "ribbon", "r2"], [1, "ribbon", "r3"], [1, "speed-lines"], [1, "speed-line", "s1"], [1, "speed-line", "s2"], [1, "speed-line", "s3"], [1, "speed-line", "s4"], [1, "speed-line", "s5"], [1, "loader-copy"], ["aria-hidden", "true", 1, "progress-bar-track"], [1, "progress-bar-fill"], [1, "sub-message-text"]], template: function FullscreenFlightLoaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, FullscreenFlightLoaderComponent_Conditional_0_Template, 44, 31, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.rendered() ? 0 : -1);
    }
  }, dependencies: [FlightJetlinerSvgComponent, UpperCasePipe], styles: ['\n.flight-loader-sky[_ngcontent-%COMP%] {\n  --%NS%loader-sky-top: var(--%NS%bg-card, #ffffff);\n  --%NS%loader-sky-mid: var(--%NS%color-primary-subtle, #f0f7ff);\n  --%NS%loader-sky-bottom: var(--%NS%color-primary-light, #eaf5ff);\n  --%NS%loader-cloud-top: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 85%, #ffffff);\n  --%NS%loader-cloud-back: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 92%, var(--%NS%color-primary, #0084ff) 8%);\n  --%NS%loader-cloud-mid: color-mix(in srgb, var(--%NS%color-primary, #0084ff) 28%, var(--%NS%bg-card, #ffffff));\n  --%NS%loader-cloud-front: color-mix(in srgb, var(--%NS%color-primary-dark, #0066cc) 62%, var(--%NS%color-primary-light, #eaf5ff) 38%);\n  --%NS%loader-wisp: color-mix(in srgb, var(--%NS%bg-card, #ffffff) 62%, transparent);\n  --%NS%loader-plane-fuselage: #ffffff;\n  --%NS%loader-plane-belly: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 82%, var(--%NS%color-primary, #0084ff) 18%);\n  --%NS%loader-plane-wing: color-mix(in srgb, var(--%NS%color-primary-dark, #0066cc) 76%, var(--%NS%text-title, #0f172a) 24%);\n  --%NS%loader-plane-wing-highlight: color-mix(in srgb, var(--%NS%color-primary-light, #eaf5ff) 70%, #ffffff 30%);\n  --%NS%loader-plane-tail: var(--%NS%color-primary, #0084ff);\n  --%NS%loader-plane-tail-highlight: color-mix(in srgb, var(--%NS%color-primary, #0084ff) 62%, #ffffff 38%);\n  --%NS%loader-plane-engine: var(--%NS%color-primary, #0084ff);\n  --%NS%loader-plane-engine-rim: color-mix(in srgb, var(--%NS%color-primary, #0084ff) 32%, #ffffff 68%);\n  --%NS%loader-plane-intake: var(--%NS%bg-hero-end, #0b2239);\n  --%NS%loader-plane-window: var(--%NS%bg-hero-start, #051423);\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      180deg,\n      var(--%NS%loader-sky-top) 0%,\n      var(--%NS%loader-sky-mid) 65%,\n      var(--%NS%loader-sky-bottom) 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  animation: _ngcontent-%COMP%_skyFadeIn 0.25s ease-out;\n}\n[data-theme=dark][_nghost-%COMP%]   .flight-loader-sky[_ngcontent-%COMP%], [data-theme=dark]   [_nghost-%COMP%]   .flight-loader-sky[_ngcontent-%COMP%] {\n  --%NS%loader-sky-top: var(--%NS%bg-hero-start, #030712);\n  --%NS%loader-sky-mid: var(--%NS%bg-hero-end, #0b1120);\n  --%NS%loader-sky-bottom: var(--%NS%bg-card, #1e293b);\n  --%NS%loader-cloud-top: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 14%, transparent);\n  --%NS%loader-cloud-back: color-mix(in srgb, var(--%NS%bg-active, #1e3a5f) 55%, transparent);\n  --%NS%loader-cloud-mid: color-mix(in srgb, var(--%NS%color-primary-dark, #0284c7) 32%, transparent);\n  --%NS%loader-cloud-front: color-mix(in srgb, var(--%NS%color-primary-dark, #0284c7) 60%, var(--%NS%color-primary, #38bdf8) 40%);\n  --%NS%loader-wisp: color-mix(in srgb, var(--%NS%text-muted, #94a3b8) 24%, transparent);\n  --%NS%loader-plane-fuselage: #f1f5f9;\n  --%NS%loader-plane-belly: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 28%, #e2e8f0);\n  --%NS%loader-plane-wing: color-mix(in srgb, var(--%NS%color-primary-dark, #0284c7) 72%, #334155 28%);\n  --%NS%loader-plane-wing-highlight: #e2e8f0;\n  --%NS%loader-plane-tail: var(--%NS%color-primary, #38bdf8);\n  --%NS%loader-plane-tail-highlight: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 55%, #ffffff 45%);\n  --%NS%loader-plane-engine: var(--%NS%color-primary, #38bdf8);\n  --%NS%loader-plane-engine-rim: color-mix(in srgb, var(--%NS%color-primary, #38bdf8) 40%, #ffffff 60%);\n  --%NS%loader-plane-intake: #0f172a;\n  --%NS%loader-plane-window: #0f172a;\n}\n.clouds-stage[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 200%;\n  display: flex;\n  will-change: transform;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  width: 50%;\n  flex-shrink: 0;\n  display: block;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-top[_ngcontent-%COMP%] {\n  top: 0;\n  bottom: auto;\n  z-index: 1;\n  animation: _ngcontent-%COMP%_cloudScroll 24s linear infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-top[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  height: 24vh;\n  animation: _ngcontent-%COMP%_cloudEaseFromUp var(--%NS%loader-cloud-in-dur, 500ms) ease-in 0ms both, _ngcontent-%COMP%_cloudFloatUpDown 5.5s ease-in-out var(--%NS%loader-cloud-in-dur, 500ms) infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-back[_ngcontent-%COMP%] {\n  z-index: 1;\n  animation: _ngcontent-%COMP%_cloudScroll 26s linear infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-back[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  height: calc(56vh + 60px);\n  animation: _ngcontent-%COMP%_cloudEaseFromDown var(--%NS%loader-cloud-in-dur, 500ms) ease-in var(--%NS%loader-cloud-stagger, 100ms) both, _ngcontent-%COMP%_cloudFloatUpDown 6.5s ease-in-out calc(var(--%NS%loader-cloud-in-dur, 500ms) + var(--%NS%loader-cloud-stagger, 100ms)) infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-mid[_ngcontent-%COMP%] {\n  z-index: 2;\n  animation: _ngcontent-%COMP%_cloudScroll 18s linear infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-mid[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  height: calc(60vh + 60px);\n  animation: _ngcontent-%COMP%_cloudEaseFromDown var(--%NS%loader-cloud-in-dur, 500ms) ease-in calc(var(--%NS%loader-cloud-stagger, 100ms) * 2) both, _ngcontent-%COMP%_cloudFloatUpDown 5s ease-in-out calc(var(--%NS%loader-cloud-in-dur, 500ms) + var(--%NS%loader-cloud-stagger, 100ms) * 2) infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-front[_ngcontent-%COMP%] {\n  bottom: -6vh;\n  z-index: 3;\n  animation: _ngcontent-%COMP%_cloudScroll 12s linear infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-front[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  height: calc(34vh + 60px);\n  animation: _ngcontent-%COMP%_cloudEaseFromDown var(--%NS%loader-cloud-in-dur, 500ms) ease-in calc(var(--%NS%loader-cloud-stagger, 100ms) * 3) both, _ngcontent-%COMP%_cloudFloatUpDown 4.2s ease-in-out calc(var(--%NS%loader-cloud-in-dur, 500ms) + var(--%NS%loader-cloud-stagger, 100ms) * 3) infinite;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  z-index: 8;\n  border-radius: 999px;\n  background: var(--%NS%loader-wisp);\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp[_ngcontent-%COMP%]::before, \n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  background: inherit;\n  border-radius: 50%;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-1[_ngcontent-%COMP%] {\n  top: 34%;\n  width: 190px;\n  height: 46px;\n  animation: _ngcontent-%COMP%_wispDrift 9s linear infinite;\n  animation-delay: -2s;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-1[_ngcontent-%COMP%]::before {\n  width: 78px;\n  height: 78px;\n  top: -34px;\n  left: 30px;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-1[_ngcontent-%COMP%]::after {\n  width: 58px;\n  height: 58px;\n  top: -24px;\n  right: 28px;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-2[_ngcontent-%COMP%] {\n  top: 48%;\n  width: 230px;\n  height: 54px;\n  animation: _ngcontent-%COMP%_wispDrift 11s linear infinite;\n  animation-delay: -6.5s;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-2[_ngcontent-%COMP%]::before {\n  width: 96px;\n  height: 96px;\n  top: -42px;\n  left: 38px;\n}\n.clouds-stage[_ngcontent-%COMP%]   .cloud-wisp.wisp-2[_ngcontent-%COMP%]::after {\n  width: 70px;\n  height: 70px;\n  top: -28px;\n  right: 34px;\n}\n.flight-center-stage[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 10;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 0.85rem;\n  max-width: 1280px;\n  width: 100%;\n  transform: translateY(-15vh);\n}\n.heading-plane-stage[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.plane-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n  transform: translateY(100px);\n}\n.plane-scene[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 10;\n  width: 100%;\n  max-width: 460px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: _ngcontent-%COMP%_jetFlyThrough var(--%NS%loader-cycle-dur, 4s) ease-in-out var(--%NS%loader-cycle-count, infinite) both;\n}\n.plane-scene[_ngcontent-%COMP%]   .contrail-ribbons[_ngcontent-%COMP%] {\n  position: absolute;\n  left: -15%;\n  bottom: 28%;\n  transform: rotate(-10deg);\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  z-index: 1;\n}\n.plane-scene[_ngcontent-%COMP%]   .contrail-ribbons[_ngcontent-%COMP%]   .ribbon[_ngcontent-%COMP%] {\n  display: block;\n  height: 5px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0),\n      rgba(255, 255, 255, 0.92));\n  animation: _ngcontent-%COMP%_ribbonStream 1.2s ease-in-out infinite;\n}\n.plane-scene[_ngcontent-%COMP%]   .contrail-ribbons[_ngcontent-%COMP%]   .ribbon.r1[_ngcontent-%COMP%] {\n  width: 165px;\n  animation-delay: 0s;\n}\n.plane-scene[_ngcontent-%COMP%]   .contrail-ribbons[_ngcontent-%COMP%]   .ribbon.r2[_ngcontent-%COMP%] {\n  width: 200px;\n  animation-delay: 0.2s;\n}\n.plane-scene[_ngcontent-%COMP%]   .contrail-ribbons[_ngcontent-%COMP%]   .ribbon.r3[_ngcontent-%COMP%] {\n  width: 145px;\n  animation-delay: 0.4s;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: -8% -12%;\n  transform: rotate(-10deg);\n  pointer-events: none;\n  z-index: 3;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line[_ngcontent-%COMP%] {\n  position: absolute;\n  height: 2px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent 0%,\n      color-mix(in srgb, var(--%NS%color-primary, #0084ff) 52%, #ffffff) 55%,\n      transparent 100%);\n  animation: _ngcontent-%COMP%_speedStreak 0.85s linear infinite;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line.s1[_ngcontent-%COMP%] {\n  top: 14%;\n  left: 18%;\n  width: 110px;\n  animation-duration: 0.8s;\n  animation-delay: 0s;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line.s2[_ngcontent-%COMP%] {\n  top: 28%;\n  left: 6%;\n  width: 145px;\n  animation-duration: 0.95s;\n  animation-delay: 0.22s;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line.s3[_ngcontent-%COMP%] {\n  top: 56%;\n  left: 2%;\n  width: 125px;\n  animation-duration: 0.75s;\n  animation-delay: 0.45s;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line.s4[_ngcontent-%COMP%] {\n  top: 74%;\n  left: 14%;\n  width: 155px;\n  animation-duration: 0.9s;\n  animation-delay: 0.14s;\n}\n.plane-scene[_ngcontent-%COMP%]   .speed-lines[_ngcontent-%COMP%]   .speed-line.s5[_ngcontent-%COMP%] {\n  top: 86%;\n  left: 24%;\n  width: 95px;\n  animation-duration: 0.7s;\n  animation-delay: 0.36s;\n}\n.plane-scene[_ngcontent-%COMP%]   app-flight-jetliner-svg[_ngcontent-%COMP%], \n.plane-scene[_ngcontent-%COMP%]   .jetliner-svg[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 410px;\n  height: auto;\n}\n.loader-heading[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 4;\n  margin: 0;\n  padding: 0 1rem;\n  max-width: 1240px;\n  font-size: clamp(3rem, 7.5vw, 5.8rem);\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  line-height: 1.08;\n  color: var(--%NS%loader-cloud-mid);\n  text-shadow: 0 0 12px color-mix(in srgb, var(--%NS%loader-cloud-mid) 35%, transparent);\n  -webkit-mask-image:\n    linear-gradient(\n      180deg,\n      #000 38%,\n      rgba(0, 0, 0, 0.78) 58%,\n      rgba(0, 0, 0, 0.38) 76%,\n      rgba(0, 0, 0, 0.1) 90%,\n      transparent 100%);\n  mask-image:\n    linear-gradient(\n      180deg,\n      #000 38%,\n      rgba(0, 0, 0, 0.78) 58%,\n      rgba(0, 0, 0, 0.38) 76%,\n      rgba(0, 0, 0, 0.1) 90%,\n      transparent 100%);\n}\n.loader-copy[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 15;\n  margin-top: calc(2.2rem + 100px);\n  padding: 0.75rem 1.5rem 0.25rem;\n  width: 100%;\n  max-width: 1050px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.45rem;\n  animation: _ngcontent-%COMP%_textFadeUpHold var(--%NS%loader-cycle-dur, 4s) ease-in-out var(--%NS%loader-cycle-count, infinite) both;\n}\n.loader-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.45rem;\n  font-size: clamp(0.95rem, 1.4vw, 1.12rem);\n  font-weight: 500;\n  line-height: 1.4;\n  color: var(--%NS%text-sub, #4a4a4a);\n  text-shadow: 0 0 8px color-mix(in srgb, var(--%NS%bg-card, #ffffff) 65%, transparent);\n}\n.loader-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   .sub-message-text[_ngcontent-%COMP%] {\n  display: inline-block;\n  animation: _ngcontent-%COMP%_subMessageSwap 0.35s ease-out both;\n}\n.progress-bar-track[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 280px;\n  height: 6px;\n  background: var(--%NS%border-light, #e2e8f0);\n  border-radius: 999px;\n  overflow: hidden;\n}\n.progress-bar-track[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--%NS%primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  transform-origin: left center;\n  animation: _ngcontent-%COMP%_progressFill var(--%NS%loader-cycle-dur, 4s) ease-in-out var(--%NS%loader-cycle-count, infinite) both;\n}\n.progress-bar-track[_ngcontent-%COMP%]   .progress-bar-fill.api-progress[_ngcontent-%COMP%] {\n  animation: none;\n  transition: transform 0.35s ease-out;\n}\n@keyframes _ngcontent-%COMP%_skyFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_skyFadeOut {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.flight-loader-sky.api-mode[_ngcontent-%COMP%]   .plane-scene[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_jetEnterCenter 0.85s ease-out forwards, _ngcontent-%COMP%_jetCruiseFloat 2.8s ease-in-out 0.85s infinite;\n}\n.flight-loader-sky.api-mode[_ngcontent-%COMP%]   .loader-copy[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_textFadeInHold 0.55s ease-out 0.5s both;\n}\n.flight-loader-sky.api-mode.is-closing[_ngcontent-%COMP%]   .plane-scene[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_jetExitRight var(--%NS%loader-cloud-out-dur, 450ms) ease-in forwards;\n}\n.flight-loader-sky.api-mode.is-closing[_ngcontent-%COMP%]   .loader-copy[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_textFadeOutExit 0.25s ease-out forwards;\n}\n@keyframes _ngcontent-%COMP%_headingFadeUpOut {\n  from {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%] {\n  pointer-events: none;\n  animation: _ngcontent-%COMP%_skyFadeOut var(--%NS%loader-sky-out-dur, 300ms) ease-out var(--%NS%loader-sky-out-delay, 550ms) forwards;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .cloud-wisp[_ngcontent-%COMP%] {\n  opacity: 0;\n  transition: opacity 0.25s ease;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .loader-heading[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_headingFadeUpOut var(--%NS%loader-cloud-out-dur, 450ms) ease-out forwards;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-top[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cloudEaseOutToUp var(--%NS%loader-cloud-out-dur, 450ms) ease-in 0ms forwards;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-back[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cloudEaseOutToDown var(--%NS%loader-cloud-out-dur, 450ms) ease-in var(--%NS%loader-cloud-out-stagger, 100ms) forwards;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-mid[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cloudEaseOutToDown var(--%NS%loader-cloud-out-dur, 450ms) ease-in calc(var(--%NS%loader-cloud-out-stagger, 100ms) * 2) forwards;\n}\n.flight-loader-sky.is-closing[_ngcontent-%COMP%]   .clouds-stage[_ngcontent-%COMP%]   .cloud-track.track-front[_ngcontent-%COMP%]   .cloud-bank[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cloudEaseOutToDown var(--%NS%loader-cloud-out-dur, 450ms) ease-in calc(var(--%NS%loader-cloud-out-stagger, 100ms) * 3) forwards;\n}\n@keyframes _ngcontent-%COMP%_cloudScroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(-50%);\n  }\n}\n@keyframes _ngcontent-%COMP%_cloudEaseFromUp {\n  0% {\n    transform: translateY(-100%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_cloudEaseFromDown {\n  0% {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_cloudEaseOutToUp {\n  0% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(-100%);\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_cloudEaseOutToDown {\n  0% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_wispDrift {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-100vw - 280px));\n  }\n}\n@keyframes _ngcontent-%COMP%_cloudFloatUpDown {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(10px);\n  }\n}\n@keyframes _ngcontent-%COMP%_jetFlyThrough {\n  0% {\n    transform: translate(-65vw, 35px) scale(0.85) rotate(2deg);\n    opacity: 0;\n  }\n  14% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  45% {\n    transform: translate(6px, -8px) scale(1) rotate(-1deg);\n    opacity: 1;\n  }\n  75% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  100% {\n    transform: translate(65vw, -35px) scale(0.95) rotate(-3deg);\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_jetEnterCenter {\n  0% {\n    transform: translate(-65vw, 35px) scale(0.85) rotate(2deg);\n    opacity: 0;\n  }\n  100% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_jetCruiseFloat {\n  0%, 100% {\n    transform: translate(0, 0) rotate(0deg);\n  }\n  50% {\n    transform: translate(6px, -8px) rotate(-1deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_jetExitRight {\n  0% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  100% {\n    transform: translate(65vw, -35px) scale(0.95) rotate(-3deg);\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_textFadeInHold {\n  0% {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_textFadeOutExit {\n  from {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n}\n@keyframes _ngcontent-%COMP%_textFadeUpHold {\n  0%, 15% {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  24%, 70% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  84%, 100% {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n}\n@keyframes _ngcontent-%COMP%_ribbonStream {\n  0%, 100% {\n    opacity: 0.45;\n    transform: scaleX(0.9);\n  }\n  50% {\n    opacity: 1;\n    transform: scaleX(1.06);\n  }\n}\n@keyframes _ngcontent-%COMP%_speedStreak {\n  0% {\n    opacity: 0;\n    transform: translateX(70px) scaleX(0.7);\n  }\n  25% {\n    opacity: 0.9;\n  }\n  80% {\n    opacity: 0.65;\n  }\n  100% {\n    opacity: 0;\n    transform: translateX(-110px) scaleX(1.15);\n  }\n}\n@keyframes _ngcontent-%COMP%_progressFill {\n  0%, 16% {\n    transform: scaleX(0);\n  }\n  72%, 100% {\n    transform: scaleX(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_subMessageSwap {\n  0% {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=fullscreen-flight-loader.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FullscreenFlightLoaderComponent, [{
    type: Component,
    args: [{ selector: "app-fullscreen-flight-loader", standalone: true, imports: [UpperCasePipe, FlightJetlinerSvgComponent], template: `@if (rendered()) {
  <div
    class="flight-loader-sky"
    [class.is-closing]="closing()"
    [class.api-mode]="timing().stayEndMs === null"
    [style.--px]="parallaxX()"
    [style.--py]="parallaxY()"
    [style.--loader-cycle-dur.ms]="timing().cycleMs"
    [style.--loader-cycle-count]="timing().cycleCount"
    [style.--loader-cloud-in-dur.ms]="timing().cloudInDurMs"
    [style.--loader-cloud-stagger.ms]="timing().cloudStaggerMs"
    [style.--loader-cloud-out-dur.ms]="timing().cloudOutDurMs"
    [style.--loader-cloud-out-stagger.ms]="timing().cloudOutStaggerMs"
    [style.--loader-sky-out-delay.ms]="timing().skyOutDelayMs"
    [style.--loader-sky-out-dur.ms]="timing().skyOutDurMs"
    (mousemove)="onPointerMove($event)"
    (mouseleave)="onPointerLeave()"
    role="dialog"
    aria-modal="true"
    aria-live="polite"
    [attr.aria-label]="message()"
  >

    <!-- Seamless Layered Pastel Cloud Banks -->
    <div class="clouds-stage" aria-hidden="true">
      <!-- Top Soft Cloud Bank (Eases in from Up) -->
      <div class="cloud-track track-top">
        <svg class="cloud-bank" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path
            d="M0,0 L0,115 C75,155 170,150 245,105 C315,160 430,155 495,95 C575,145 695,140 760,85 C845,145 975,140 1045,90 C1125,150 1255,145 1330,95 C1375,120 1410,125 1440,115 L1440,0 Z"
            fill="var(--loader-cloud-top)"
          />
        </svg>
        <svg class="cloud-bank" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path
            d="M0,0 L0,115 C75,155 170,150 245,105 C315,160 430,155 495,95 C575,145 695,140 760,85 C845,145 975,140 1045,90 C1125,150 1255,145 1330,95 C1375,120 1410,125 1440,115 L1440,0 Z"
            fill="var(--loader-cloud-top)"
          />
        </svg>
      </div>

      <!-- Back Cloud Bank (2x seamless loop) -->
      <div class="cloud-track track-back">
        <svg class="cloud-bank" viewBox="0 0 1440 420" preserveAspectRatio="none">
          <path
            d="M0,420 L0,165 C55,95 145,75 225,110 C285,35 415,40 465,125 C540,105 620,155 635,220 C695,180 785,200 820,255 C895,205 1005,225 1045,295 C1120,235 1235,240 1295,305 C1355,245 1405,220 1440,165 L1440,420 Z"
            fill="var(--loader-cloud-back)"
          />
        </svg>
        <svg class="cloud-bank" viewBox="0 0 1440 420" preserveAspectRatio="none">
          <path
            d="M0,420 L0,165 C55,95 145,75 225,110 C285,35 415,40 465,125 C540,105 620,155 635,220 C695,180 785,200 820,255 C895,205 1005,225 1045,295 C1120,235 1235,240 1295,305 C1355,245 1405,220 1440,165 L1440,420 Z"
            fill="var(--loader-cloud-back)"
          />
        </svg>
      </div>

      <!-- Mid Cloud Bank (2x seamless loop) -->
      <div class="cloud-track track-mid">
        <svg class="cloud-bank" viewBox="0 0 1440 360" preserveAspectRatio="none">
          <path
            d="M0,360 L0,195 C75,165 155,190 195,245 C265,180 385,195 430,265 C505,210 615,230 660,290 C745,210 890,205 955,280 C1015,195 1145,175 1215,240 C1265,135 1375,135 1440,195 L1440,360 Z"
            fill="var(--loader-cloud-mid)"
          />
        </svg>
        <svg class="cloud-bank" viewBox="0 0 1440 360" preserveAspectRatio="none">
          <path
            d="M0,360 L0,195 C75,165 155,190 195,245 C265,180 385,195 430,265 C505,210 615,230 660,290 C745,210 890,205 955,280 C1015,195 1145,175 1215,240 C1265,135 1375,135 1440,195 L1440,360 Z"
            fill="var(--loader-cloud-mid)"
          />
        </svg>
      </div>

      <!-- Front Cloud Bank (passes in front of plane) -->
      <div class="cloud-track track-front">
        <svg class="cloud-bank" viewBox="0 0 1440 280" preserveAspectRatio="none">
          <path
            d="M0,280 L0,210 C50,175 120,185 160,220 C215,170 300,180 345,220 C390,145 500,130 560,185 C620,115 740,110 800,175 C855,120 965,120 1015,180 C1085,105 1215,110 1275,180 C1325,115 1395,145 1440,210 L1440,280 Z"
            fill="var(--loader-cloud-front)"
          />
        </svg>
        <svg class="cloud-bank" viewBox="0 0 1440 280" preserveAspectRatio="none">
          <path
            d="M0,280 L0,210 C50,175 120,185 160,220 C215,170 300,180 345,220 C390,145 500,130 560,185 C620,115 740,110 800,175 C855,120 965,120 1015,180 C1085,105 1215,110 1275,180 C1325,115 1395,145 1440,210 L1440,280 Z"
            fill="var(--loader-cloud-front)"
          />
        </svg>
      </div>

      <!-- Mid-Air Cloud Wisps drifting across the plane -->
      <div class="cloud-wisp wisp-1"></div>
      <div class="cloud-wisp wisp-2"></div>
    </div>

    <!-- Center Jetliner & Status -->
    <div class="flight-center-stage">
      <div class="heading-plane-stage">
        @if (message()) {
          <h3 class="loader-heading">{{ message() | uppercase }}</h3>
        }

        <div class="plane-overlay" aria-hidden="true">
          <div class="plane-scene">
            <!-- Diagonal Contrail Ribbons -->
            <div class="contrail-ribbons">
              <span class="ribbon r1"></span>
              <span class="ribbon r2"></span>
              <span class="ribbon r3"></span>
            </div>

            <!-- Aerodynamic Speed Lines near Plane -->
            <div class="speed-lines">
              <span class="speed-line s1"></span>
              <span class="speed-line s2"></span>
              <span class="speed-line s3"></span>
              <span class="speed-line s4"></span>
              <span class="speed-line s5"></span>
            </div>

            <!-- Crisp 3/4 Vector Jetliner -->
            <app-flight-jetliner-svg />
          </div>
        </div>
      </div>

      <div class="loader-copy">
        @if (activeSubMessages().length > 0) {
          <p>
            @for (step of currentSubStep(); track step.index) {
              <span class="sub-message-text">{{ step.text }}</span>
            }
          </p>
        }
        <div class="progress-bar-track" aria-hidden="true">
          <div
            class="progress-bar-fill"
            [class.api-progress]="timing().stayEndMs === null"
            [style.transform]="timing().stayEndMs === null ? 'scaleX(' + apiProgress() + ')' : null"
          ></div>
        </div>
      </div>
    </div>
  </div>
}
`, styles: ['/* src/app/shared/components/fullscreen-flight-loader/fullscreen-flight-loader.component.scss */\n.flight-loader-sky {\n  --loader-sky-top: var(--bg-card, #ffffff);\n  --loader-sky-mid: var(--color-primary-subtle, #f0f7ff);\n  --loader-sky-bottom: var(--color-primary-light, #eaf5ff);\n  --loader-cloud-top: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 85%, #ffffff);\n  --loader-cloud-back: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 92%, var(--color-primary, #0084ff) 8%);\n  --loader-cloud-mid: color-mix(in srgb, var(--color-primary, #0084ff) 28%, var(--bg-card, #ffffff));\n  --loader-cloud-front: color-mix(in srgb, var(--color-primary-dark, #0066cc) 62%, var(--color-primary-light, #eaf5ff) 38%);\n  --loader-wisp: color-mix(in srgb, var(--bg-card, #ffffff) 62%, transparent);\n  --loader-plane-fuselage: #ffffff;\n  --loader-plane-belly: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 82%, var(--color-primary, #0084ff) 18%);\n  --loader-plane-wing: color-mix(in srgb, var(--color-primary-dark, #0066cc) 76%, var(--text-title, #0f172a) 24%);\n  --loader-plane-wing-highlight: color-mix(in srgb, var(--color-primary-light, #eaf5ff) 70%, #ffffff 30%);\n  --loader-plane-tail: var(--color-primary, #0084ff);\n  --loader-plane-tail-highlight: color-mix(in srgb, var(--color-primary, #0084ff) 62%, #ffffff 38%);\n  --loader-plane-engine: var(--color-primary, #0084ff);\n  --loader-plane-engine-rim: color-mix(in srgb, var(--color-primary, #0084ff) 32%, #ffffff 68%);\n  --loader-plane-intake: var(--bg-hero-end, #0b2239);\n  --loader-plane-window: var(--bg-hero-start, #051423);\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      180deg,\n      var(--loader-sky-top) 0%,\n      var(--loader-sky-mid) 65%,\n      var(--loader-sky-bottom) 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  animation: skyFadeIn 0.25s ease-out;\n}\n:host-context([data-theme=dark]) .flight-loader-sky {\n  --loader-sky-top: var(--bg-hero-start, #030712);\n  --loader-sky-mid: var(--bg-hero-end, #0b1120);\n  --loader-sky-bottom: var(--bg-card, #1e293b);\n  --loader-cloud-top: color-mix(in srgb, var(--color-primary, #38bdf8) 14%, transparent);\n  --loader-cloud-back: color-mix(in srgb, var(--bg-active, #1e3a5f) 55%, transparent);\n  --loader-cloud-mid: color-mix(in srgb, var(--color-primary-dark, #0284c7) 32%, transparent);\n  --loader-cloud-front: color-mix(in srgb, var(--color-primary-dark, #0284c7) 60%, var(--color-primary, #38bdf8) 40%);\n  --loader-wisp: color-mix(in srgb, var(--text-muted, #94a3b8) 24%, transparent);\n  --loader-plane-fuselage: #f1f5f9;\n  --loader-plane-belly: color-mix(in srgb, var(--color-primary, #38bdf8) 28%, #e2e8f0);\n  --loader-plane-wing: color-mix(in srgb, var(--color-primary-dark, #0284c7) 72%, #334155 28%);\n  --loader-plane-wing-highlight: #e2e8f0;\n  --loader-plane-tail: var(--color-primary, #38bdf8);\n  --loader-plane-tail-highlight: color-mix(in srgb, var(--color-primary, #38bdf8) 55%, #ffffff 45%);\n  --loader-plane-engine: var(--color-primary, #38bdf8);\n  --loader-plane-engine-rim: color-mix(in srgb, var(--color-primary, #38bdf8) 40%, #ffffff 60%);\n  --loader-plane-intake: #0f172a;\n  --loader-plane-window: #0f172a;\n}\n.clouds-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.clouds-stage .cloud-track {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 200%;\n  display: flex;\n  will-change: transform;\n}\n.clouds-stage .cloud-track .cloud-bank {\n  width: 50%;\n  flex-shrink: 0;\n  display: block;\n}\n.clouds-stage .cloud-track.track-top {\n  top: 0;\n  bottom: auto;\n  z-index: 1;\n  animation: cloudScroll 24s linear infinite;\n}\n.clouds-stage .cloud-track.track-top .cloud-bank {\n  height: 24vh;\n  animation: cloudEaseFromUp var(--loader-cloud-in-dur, 500ms) ease-in 0ms both, cloudFloatUpDown 5.5s ease-in-out var(--loader-cloud-in-dur, 500ms) infinite;\n}\n.clouds-stage .cloud-track.track-back {\n  z-index: 1;\n  animation: cloudScroll 26s linear infinite;\n}\n.clouds-stage .cloud-track.track-back .cloud-bank {\n  height: calc(56vh + 60px);\n  animation: cloudEaseFromDown var(--loader-cloud-in-dur, 500ms) ease-in var(--loader-cloud-stagger, 100ms) both, cloudFloatUpDown 6.5s ease-in-out calc(var(--loader-cloud-in-dur, 500ms) + var(--loader-cloud-stagger, 100ms)) infinite;\n}\n.clouds-stage .cloud-track.track-mid {\n  z-index: 2;\n  animation: cloudScroll 18s linear infinite;\n}\n.clouds-stage .cloud-track.track-mid .cloud-bank {\n  height: calc(60vh + 60px);\n  animation: cloudEaseFromDown var(--loader-cloud-in-dur, 500ms) ease-in calc(var(--loader-cloud-stagger, 100ms) * 2) both, cloudFloatUpDown 5s ease-in-out calc(var(--loader-cloud-in-dur, 500ms) + var(--loader-cloud-stagger, 100ms) * 2) infinite;\n}\n.clouds-stage .cloud-track.track-front {\n  bottom: -6vh;\n  z-index: 3;\n  animation: cloudScroll 12s linear infinite;\n}\n.clouds-stage .cloud-track.track-front .cloud-bank {\n  height: calc(34vh + 60px);\n  animation: cloudEaseFromDown var(--loader-cloud-in-dur, 500ms) ease-in calc(var(--loader-cloud-stagger, 100ms) * 3) both, cloudFloatUpDown 4.2s ease-in-out calc(var(--loader-cloud-in-dur, 500ms) + var(--loader-cloud-stagger, 100ms) * 3) infinite;\n}\n.clouds-stage .cloud-wisp {\n  position: absolute;\n  left: 100%;\n  z-index: 8;\n  border-radius: 999px;\n  background: var(--loader-wisp);\n}\n.clouds-stage .cloud-wisp::before,\n.clouds-stage .cloud-wisp::after {\n  content: "";\n  position: absolute;\n  background: inherit;\n  border-radius: 50%;\n}\n.clouds-stage .cloud-wisp.wisp-1 {\n  top: 34%;\n  width: 190px;\n  height: 46px;\n  animation: wispDrift 9s linear infinite;\n  animation-delay: -2s;\n}\n.clouds-stage .cloud-wisp.wisp-1::before {\n  width: 78px;\n  height: 78px;\n  top: -34px;\n  left: 30px;\n}\n.clouds-stage .cloud-wisp.wisp-1::after {\n  width: 58px;\n  height: 58px;\n  top: -24px;\n  right: 28px;\n}\n.clouds-stage .cloud-wisp.wisp-2 {\n  top: 48%;\n  width: 230px;\n  height: 54px;\n  animation: wispDrift 11s linear infinite;\n  animation-delay: -6.5s;\n}\n.clouds-stage .cloud-wisp.wisp-2::before {\n  width: 96px;\n  height: 96px;\n  top: -42px;\n  left: 38px;\n}\n.clouds-stage .cloud-wisp.wisp-2::after {\n  width: 70px;\n  height: 70px;\n  top: -28px;\n  right: 34px;\n}\n.flight-center-stage {\n  position: relative;\n  z-index: 10;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 0.85rem;\n  max-width: 1280px;\n  width: 100%;\n  transform: translateY(-15vh);\n}\n.heading-plane-stage {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.plane-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n  transform: translateY(100px);\n}\n.plane-scene {\n  position: relative;\n  z-index: 10;\n  width: 100%;\n  max-width: 460px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: jetFlyThrough var(--loader-cycle-dur, 4s) ease-in-out var(--loader-cycle-count, infinite) both;\n}\n.plane-scene .contrail-ribbons {\n  position: absolute;\n  left: -15%;\n  bottom: 28%;\n  transform: rotate(-10deg);\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  z-index: 1;\n}\n.plane-scene .contrail-ribbons .ribbon {\n  display: block;\n  height: 5px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0),\n      rgba(255, 255, 255, 0.92));\n  animation: ribbonStream 1.2s ease-in-out infinite;\n}\n.plane-scene .contrail-ribbons .ribbon.r1 {\n  width: 165px;\n  animation-delay: 0s;\n}\n.plane-scene .contrail-ribbons .ribbon.r2 {\n  width: 200px;\n  animation-delay: 0.2s;\n}\n.plane-scene .contrail-ribbons .ribbon.r3 {\n  width: 145px;\n  animation-delay: 0.4s;\n}\n.plane-scene .speed-lines {\n  position: absolute;\n  inset: -8% -12%;\n  transform: rotate(-10deg);\n  pointer-events: none;\n  z-index: 3;\n}\n.plane-scene .speed-lines .speed-line {\n  position: absolute;\n  height: 2px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent 0%,\n      color-mix(in srgb, var(--color-primary, #0084ff) 52%, #ffffff) 55%,\n      transparent 100%);\n  animation: speedStreak 0.85s linear infinite;\n}\n.plane-scene .speed-lines .speed-line.s1 {\n  top: 14%;\n  left: 18%;\n  width: 110px;\n  animation-duration: 0.8s;\n  animation-delay: 0s;\n}\n.plane-scene .speed-lines .speed-line.s2 {\n  top: 28%;\n  left: 6%;\n  width: 145px;\n  animation-duration: 0.95s;\n  animation-delay: 0.22s;\n}\n.plane-scene .speed-lines .speed-line.s3 {\n  top: 56%;\n  left: 2%;\n  width: 125px;\n  animation-duration: 0.75s;\n  animation-delay: 0.45s;\n}\n.plane-scene .speed-lines .speed-line.s4 {\n  top: 74%;\n  left: 14%;\n  width: 155px;\n  animation-duration: 0.9s;\n  animation-delay: 0.14s;\n}\n.plane-scene .speed-lines .speed-line.s5 {\n  top: 86%;\n  left: 24%;\n  width: 95px;\n  animation-duration: 0.7s;\n  animation-delay: 0.36s;\n}\n.plane-scene app-flight-jetliner-svg,\n.plane-scene .jetliner-svg {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 410px;\n  height: auto;\n}\n.loader-heading {\n  position: relative;\n  z-index: 4;\n  margin: 0;\n  padding: 0 1rem;\n  max-width: 1240px;\n  font-size: clamp(3rem, 7.5vw, 5.8rem);\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  line-height: 1.08;\n  color: var(--loader-cloud-mid);\n  text-shadow: 0 0 12px color-mix(in srgb, var(--loader-cloud-mid) 35%, transparent);\n  -webkit-mask-image:\n    linear-gradient(\n      180deg,\n      #000 38%,\n      rgba(0, 0, 0, 0.78) 58%,\n      rgba(0, 0, 0, 0.38) 76%,\n      rgba(0, 0, 0, 0.1) 90%,\n      transparent 100%);\n  mask-image:\n    linear-gradient(\n      180deg,\n      #000 38%,\n      rgba(0, 0, 0, 0.78) 58%,\n      rgba(0, 0, 0, 0.38) 76%,\n      rgba(0, 0, 0, 0.1) 90%,\n      transparent 100%);\n}\n.loader-copy {\n  position: relative;\n  z-index: 15;\n  margin-top: calc(2.2rem + 100px);\n  padding: 0.75rem 1.5rem 0.25rem;\n  width: 100%;\n  max-width: 1050px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.45rem;\n  animation: textFadeUpHold var(--loader-cycle-dur, 4s) ease-in-out var(--loader-cycle-count, infinite) both;\n}\n.loader-copy p {\n  margin: 0 0 0.45rem;\n  font-size: clamp(0.95rem, 1.4vw, 1.12rem);\n  font-weight: 500;\n  line-height: 1.4;\n  color: var(--text-sub, #4a4a4a);\n  text-shadow: 0 0 8px color-mix(in srgb, var(--bg-card, #ffffff) 65%, transparent);\n}\n.loader-copy p .sub-message-text {\n  display: inline-block;\n  animation: subMessageSwap 0.35s ease-out both;\n}\n.progress-bar-track {\n  width: 100%;\n  max-width: 280px;\n  height: 6px;\n  background: var(--border-light, #e2e8f0);\n  border-radius: 999px;\n  overflow: hidden;\n}\n.progress-bar-track .progress-bar-fill {\n  width: 100%;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--primary-gradient, linear-gradient(93deg, #53b2fe, #065af3));\n  transform-origin: left center;\n  animation: progressFill var(--loader-cycle-dur, 4s) ease-in-out var(--loader-cycle-count, infinite) both;\n}\n.progress-bar-track .progress-bar-fill.api-progress {\n  animation: none;\n  transition: transform 0.35s ease-out;\n}\n@keyframes skyFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes skyFadeOut {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.flight-loader-sky.api-mode .plane-scene {\n  animation: jetEnterCenter 0.85s ease-out forwards, jetCruiseFloat 2.8s ease-in-out 0.85s infinite;\n}\n.flight-loader-sky.api-mode .loader-copy {\n  animation: textFadeInHold 0.55s ease-out 0.5s both;\n}\n.flight-loader-sky.api-mode.is-closing .plane-scene {\n  animation: jetExitRight var(--loader-cloud-out-dur, 450ms) ease-in forwards;\n}\n.flight-loader-sky.api-mode.is-closing .loader-copy {\n  animation: textFadeOutExit 0.25s ease-out forwards;\n}\n@keyframes headingFadeUpOut {\n  from {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n}\n.flight-loader-sky.is-closing {\n  pointer-events: none;\n  animation: skyFadeOut var(--loader-sky-out-dur, 300ms) ease-out var(--loader-sky-out-delay, 550ms) forwards;\n}\n.flight-loader-sky.is-closing .cloud-wisp {\n  opacity: 0;\n  transition: opacity 0.25s ease;\n}\n.flight-loader-sky.is-closing .loader-heading {\n  animation: headingFadeUpOut var(--loader-cloud-out-dur, 450ms) ease-out forwards;\n}\n.flight-loader-sky.is-closing .clouds-stage .cloud-track.track-top .cloud-bank {\n  animation: cloudEaseOutToUp var(--loader-cloud-out-dur, 450ms) ease-in 0ms forwards;\n}\n.flight-loader-sky.is-closing .clouds-stage .cloud-track.track-back .cloud-bank {\n  animation: cloudEaseOutToDown var(--loader-cloud-out-dur, 450ms) ease-in var(--loader-cloud-out-stagger, 100ms) forwards;\n}\n.flight-loader-sky.is-closing .clouds-stage .cloud-track.track-mid .cloud-bank {\n  animation: cloudEaseOutToDown var(--loader-cloud-out-dur, 450ms) ease-in calc(var(--loader-cloud-out-stagger, 100ms) * 2) forwards;\n}\n.flight-loader-sky.is-closing .clouds-stage .cloud-track.track-front .cloud-bank {\n  animation: cloudEaseOutToDown var(--loader-cloud-out-dur, 450ms) ease-in calc(var(--loader-cloud-out-stagger, 100ms) * 3) forwards;\n}\n@keyframes cloudScroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(-50%);\n  }\n}\n@keyframes cloudEaseFromUp {\n  0% {\n    transform: translateY(-100%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes cloudEaseFromDown {\n  0% {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes cloudEaseOutToUp {\n  0% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(-100%);\n    opacity: 0;\n  }\n}\n@keyframes cloudEaseOutToDown {\n  0% {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n}\n@keyframes wispDrift {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-100vw - 280px));\n  }\n}\n@keyframes cloudFloatUpDown {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(10px);\n  }\n}\n@keyframes jetFlyThrough {\n  0% {\n    transform: translate(-65vw, 35px) scale(0.85) rotate(2deg);\n    opacity: 0;\n  }\n  14% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  45% {\n    transform: translate(6px, -8px) scale(1) rotate(-1deg);\n    opacity: 1;\n  }\n  75% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  100% {\n    transform: translate(65vw, -35px) scale(0.95) rotate(-3deg);\n    opacity: 0;\n  }\n}\n@keyframes jetEnterCenter {\n  0% {\n    transform: translate(-65vw, 35px) scale(0.85) rotate(2deg);\n    opacity: 0;\n  }\n  100% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n}\n@keyframes jetCruiseFloat {\n  0%, 100% {\n    transform: translate(0, 0) rotate(0deg);\n  }\n  50% {\n    transform: translate(6px, -8px) rotate(-1deg);\n  }\n}\n@keyframes jetExitRight {\n  0% {\n    transform: translate(0, 0) scale(1) rotate(0deg);\n    opacity: 1;\n  }\n  100% {\n    transform: translate(65vw, -35px) scale(0.95) rotate(-3deg);\n    opacity: 0;\n  }\n}\n@keyframes textFadeInHold {\n  0% {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes textFadeOutExit {\n  from {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n}\n@keyframes textFadeUpHold {\n  0%, 15% {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  24%, 70% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n  84%, 100% {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n}\n@keyframes ribbonStream {\n  0%, 100% {\n    opacity: 0.45;\n    transform: scaleX(0.9);\n  }\n  50% {\n    opacity: 1;\n    transform: scaleX(1.06);\n  }\n}\n@keyframes speedStreak {\n  0% {\n    opacity: 0;\n    transform: translateX(70px) scaleX(0.7);\n  }\n  25% {\n    opacity: 0.9;\n  }\n  80% {\n    opacity: 0.65;\n  }\n  100% {\n    opacity: 0;\n    transform: translateX(-110px) scaleX(1.15);\n  }\n}\n@keyframes progressFill {\n  0%, 16% {\n    transform: scaleX(0);\n  }\n  72%, 100% {\n    transform: scaleX(1);\n  }\n}\n@keyframes subMessageSwap {\n  0% {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=fullscreen-flight-loader.component.css.map */\n'] }]
  }], () => [], { visible: [{ type: Input, args: [{ isSignal: true, alias: "visible", required: false }] }], duration: [{ type: Input, args: [{ isSignal: true, alias: "duration", required: false }] }], minDuration: [{ type: Input, args: [{ isSignal: true, alias: "minDuration", required: false }] }], maxDuration: [{ type: Input, args: [{ isSignal: true, alias: "maxDuration", required: false }] }], message: [{ type: Input, args: [{ isSignal: true, alias: "message", required: false }] }], subMessage: [{ type: Input, args: [{ isSignal: true, alias: "subMessage", required: false }] }], subMessages: [{ type: Input, args: [{ isSignal: true, alias: "subMessages", required: false }] }], closed: [{ type: Output, args: ["closed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FullscreenFlightLoaderComponent, { className: "FullscreenFlightLoaderComponent", filePath: "src/app/shared/components/fullscreen-flight-loader/fullscreen-flight-loader.component.ts", lineNumber: 25 });
})();

export {
  FlightJetlinerSvgComponent,
  FullscreenFlightLoaderComponent
};
//# debugId=56cd3428-034e-5a4e-999d-b04c9cd0b5ae
//# sourceMappingURL=chunk-4G7ZHVMV.js.map
