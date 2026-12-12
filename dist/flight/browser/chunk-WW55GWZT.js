import {
  Component,
  Input,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnextContext,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-R7SIHSNF.js";

// src/app/shared/components/loading-spinner/loading-spinner.component.ts
function LoadingSpinnerComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.message());
  }
}
var LoadingSpinnerComponent = class _LoadingSpinnerComponent {
  message = input(
    "Loading...",
    ...ngDevMode ? [{ debugName: "message" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function LoadingSpinnerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoadingSpinnerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoadingSpinnerComponent, selectors: [["app-loading-spinner"]], inputs: { message: [1, "message"] }, decls: 3, vars: 1, consts: [[1, "spinner-container"], [1, "spinner"], [1, "spinner-text"]], template: function LoadingSpinnerComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275domElement(1, "div", 1);
      \u0275\u0275conditionalCreate(2, LoadingSpinnerComponent_Conditional_2_Template, 2, 1, "p", 2);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.message() ? 2 : -1);
    }
  }, styles: ["\n.spinner-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n}\n.spinner-container[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0084ff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.spinner-container[_ngcontent-%COMP%]   .spinner-text[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=loading-spinner.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadingSpinnerComponent, [{
    type: Component,
    args: [{ selector: "app-loading-spinner", standalone: true, template: `
    <div class="spinner-container">
      <div class="spinner"></div>
      @if (message()) {
        <p class="spinner-text">{{ message() }}</p>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;2c74d9f65e86c3dc;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\loading-spinner\\loading-spinner.component.ts */\n.spinner-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n}\n.spinner-container .spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0084ff;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.spinner-container .spinner-text {\n  margin-top: 1rem;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=loading-spinner.component.css.map */\n"] }]
  }], null, { message: [{ type: Input, args: [{ isSignal: true, alias: "message", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoadingSpinnerComponent, { className: "LoadingSpinnerComponent", filePath: "src/app/shared/components/loading-spinner/loading-spinner.component.ts", lineNumber: 43 });
})();

export {
  LoadingSpinnerComponent
};
//# debugId=27c4006c-d32f-5af8-8818-158e1edc3d1d
//# sourceMappingURL=chunk-WW55GWZT.js.map
