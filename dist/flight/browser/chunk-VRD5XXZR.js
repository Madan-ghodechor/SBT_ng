import {
  AuthService
} from "./chunk-XLAHQPVK.js";
import {
  AppValidators
} from "./chunk-CFEFHHGC.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-VHJWPRVI.js";
import "./chunk-L5FZKIJX.js";
import {
  Router,
  RouterLink
} from "./chunk-4G7NO3WO.js";
import "./chunk-ZCV7UMIS.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-R7SIHSNF.js";

// src/app/features/authentication/login/login.component.ts
function LoginComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1, "Enter a valid email address");
    \u0275\u0275elementEnd();
  }
}
var LoginComponent = class _LoginComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  authService = inject(AuthService);
  loginForm = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]]
  });
  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const userEmail = this.loginForm.value.email;
    const isAdmin = userEmail.includes("admin");
    this.authService.currentUser.set({
      id: "USR-1",
      email: userEmail,
      firstName: isAdmin ? "Admin" : "Traveler",
      lastName: "User",
      role: isAdmin ? "ADMIN" : "CUSTOMER",
      isEmailVerified: true,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (isAdmin) {
      this.router.navigate(["/admin/dashboard"]);
    } else {
      this.router.navigate(["/"]);
    }
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 27, vars: 3, consts: [[1, "auth-page-container"], [1, "auth-card"], [1, "header"], [3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "e.g. traveler@domain.com or admin@domain.com"], [1, "error"], [1, "label-row"], ["for", "password"], ["routerLink", "/auth/forgot-password", 1, "forgot-link"], ["id", "password", "type", "password", "formControlName", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"], ["type", "submit", 1, "btn-submit", 3, "disabled"], [1, "footer-links"], ["routerLink", "/auth/register"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4, "Welcome Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Log in to access your bookings, saved travelers, and exclusive discounts");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "form", 3);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_7_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(8, "div", 4)(9, "label", 5);
      \u0275\u0275text(10, "Email Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 6);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, LoginComponent_Conditional_12_Template, 2, 0, "span", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 4)(14, "div", 8)(15, "label", 9);
      \u0275\u0275text(16, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "a", 10);
      \u0275\u0275text(18, "Forgot?");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "input", 11);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "button", 12);
      \u0275\u0275text(21, "LOGIN");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 13)(23, "span");
      \u0275\u0275text(24, "Don't have an account? ");
      \u0275\u0275elementStart(25, "a", 14);
      \u0275\u0275text(26, "Create Account");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("formGroup", ctx.loginForm);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loginForm.get("email")?.touched && ctx.loginForm.get("email")?.invalid ? 12 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loginForm.invalid);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n.auth-page-container[_ngcontent-%COMP%] {\n  max-width: 440px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .label-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .label-row[_ngcontent-%COMP%]   .forgot-link[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #0084ff;\n  text-decoration: none;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .error[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-size: 0.75rem;\n  margin-top: 0.25rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n  margin-top: 0.5rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%]:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #0084ff;\n  font-weight: 600;\n  text-decoration: none;\n}\n/*# sourceMappingURL=login.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [ReactiveFormsModule, RouterLink], template: `<div class="auth-page-container">
  <div class="auth-card">
    <div class="header">
      <h2>Welcome Back</h2>
      <p>Log in to access your bookings, saved travelers, and exclusive discounts</p>
    </div>

    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label for="email">Email Address</label>
        <input id="email" type="email" formControlName="email" placeholder="e.g. traveler@domain.com or admin@domain.com" />
        @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
          <span class="error">Enter a valid email address</span>
        }
      </div>

      <div class="form-group">
        <div class="label-row">
          <label for="password">Password</label>
          <a routerLink="/auth/forgot-password" class="forgot-link">Forgot?</a>
        </div>
        <input id="password" type="password" formControlName="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" />
      </div>

      <button type="submit" class="btn-submit" [disabled]="loginForm.invalid">LOGIN</button>
    </form>

    <div class="footer-links">
      <span>Don't have an account? <a routerLink="/auth/register">Create Account</a></span>
    </div>
  </div>
</div>

`, styles: ["/* src/app/features/authentication/login/login.component.scss */\n.auth-page-container {\n  max-width: 440px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container .auth-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container .auth-card .header {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.auth-page-container .auth-card .header h2 {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container .auth-card .header p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.auth-page-container .auth-card .form-group {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.auth-page-container .auth-card .form-group .label-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container .auth-card .form-group .label-row .forgot-link {\n  font-size: 0.8rem;\n  color: #0084ff;\n  text-decoration: none;\n}\n.auth-page-container .auth-card .form-group label {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container .auth-card .form-group input {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container .auth-card .form-group input:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container .auth-card .form-group .error {\n  color: #ef4444;\n  font-size: 0.75rem;\n  margin-top: 0.25rem;\n}\n.auth-page-container .auth-card .btn-submit {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n  margin-top: 0.5rem;\n}\n.auth-page-container .auth-card .btn-submit:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container .auth-card .footer-links {\n  text-align: center;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container .auth-card .footer-links a {\n  color: #0084ff;\n  font-weight: 600;\n  text-decoration: none;\n}\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/authentication/login/login.component.ts", lineNumber: 13 });
})();

// src/app/features/authentication/register/register.component.ts
var RegisterComponent = class _RegisterComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  registerForm = this.fb.group({
    firstName: ["", [Validators.required, Validators.minLength(2)]],
    lastName: ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.required, AppValidators.phoneNumberValidator()]],
    password: ["", [Validators.required, Validators.minLength(8)]]
  });
  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.router.navigate(["/auth/login"]);
  }
  static \u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 36, vars: 2, consts: [[1, "auth-page-container"], [1, "auth-card"], [1, "header"], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "form-group"], ["for", "firstName"], ["id", "firstName", "type", "text", "formControlName", "firstName"], ["for", "lastName"], ["id", "lastName", "type", "text", "formControlName", "lastName"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "user@domain.com"], ["for", "phone"], ["id", "phone", "type", "tel", "formControlName", "phone", "placeholder", "10-digit mobile"], ["for", "password"], ["id", "password", "type", "password", "formControlName", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"], ["type", "submit", 1, "btn-submit", 3, "disabled"], [1, "footer-links"], ["routerLink", "/auth/login"]], template: function RegisterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4, "Create Your Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Sign up to unlock member-only secret flight & hotel rates");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "form", 3);
      \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_7_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "label", 6);
      \u0275\u0275text(11, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 5)(14, "label", 8);
      \u0275\u0275text(15, "Last Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "div", 5)(18, "label", 10);
      \u0275\u0275text(19, "Email Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 11);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 5)(22, "label", 12);
      \u0275\u0275text(23, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 5)(26, "label", 14);
      \u0275\u0275text(27, "Password (min 8 characters)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "button", 16);
      \u0275\u0275text(30, "REGISTER");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 17)(32, "span");
      \u0275\u0275text(33, "Already have an account? ");
      \u0275\u0275elementStart(34, "a", 18);
      \u0275\u0275text(35, "Login here");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("formGroup", ctx.registerForm);
      \u0275\u0275advance(5);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.registerForm.invalid);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n.auth-page-container[_ngcontent-%COMP%] {\n  max-width: 480px;\n  margin: 2.5rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 1.5rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.1rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.8rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n  margin-top: 0.75rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%]:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #0084ff;\n  font-weight: 600;\n  text-decoration: none;\n}\n/*# sourceMappingURL=register.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [ReactiveFormsModule, RouterLink], template: '<div class="auth-page-container">\n  <div class="auth-card">\n    <div class="header">\n      <h2>Create Your Account</h2>\n      <p>Sign up to unlock member-only secret flight & hotel rates</p>\n    </div>\n\n    <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">\n      <div class="row">\n        <div class="form-group">\n          <label for="firstName">First Name</label>\n          <input id="firstName" type="text" formControlName="firstName" />\n        </div>\n        <div class="form-group">\n          <label for="lastName">Last Name</label>\n          <input id="lastName" type="text" formControlName="lastName" />\n        </div>\n      </div>\n\n      <div class="form-group">\n        <label for="email">Email Address</label>\n        <input id="email" type="email" formControlName="email" placeholder="user@domain.com" />\n      </div>\n\n      <div class="form-group">\n        <label for="phone">Phone Number</label>\n        <input id="phone" type="tel" formControlName="phone" placeholder="10-digit mobile" />\n      </div>\n\n      <div class="form-group">\n        <label for="password">Password (min 8 characters)</label>\n        <input id="password" type="password" formControlName="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" />\n      </div>\n\n      <button type="submit" class="btn-submit" [disabled]="registerForm.invalid">REGISTER</button>\n    </form>\n\n    <div class="footer-links">\n      <span>Already have an account? <a routerLink="/auth/login">Login here</a></span>\n    </div>\n  </div>\n</div>\n\n', styles: ["/* src/app/features/authentication/register/register.component.scss */\n.auth-page-container {\n  max-width: 480px;\n  margin: 2.5rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container .auth-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container .auth-card .header {\n  text-align: center;\n  margin-bottom: 1.5rem;\n}\n.auth-page-container .auth-card .header h2 {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container .auth-card .header p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container .auth-card .row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.auth-page-container .auth-card .form-group {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.1rem;\n}\n.auth-page-container .auth-card .form-group label {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container .auth-card .form-group input {\n  padding: 0.6rem 0.8rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container .auth-card .form-group input:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container .auth-card .btn-submit {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n  margin-top: 0.75rem;\n}\n.auth-page-container .auth-card .btn-submit:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container .auth-card .footer-links {\n  text-align: center;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.auth-page-container .auth-card .footer-links a {\n  color: #0084ff;\n  font-weight: 600;\n  text-decoration: none;\n}\n/*# sourceMappingURL=register.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/features/authentication/register/register.component.ts", lineNumber: 13 });
})();

// src/app/features/authentication/forgot-password/forgot-password.component.ts
function ForgotPasswordComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 4);
    \u0275\u0275text(2, "\u2709\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "A password reset link has been dispatched to ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, ".");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 5);
    \u0275\u0275text(9, "Back to Login");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.forgotForm.get("email")?.value);
  }
}
function ForgotPasswordComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 6);
    \u0275\u0275listener("ngSubmit", function ForgotPasswordComponent_Conditional_8_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "label", 8);
    \u0275\u0275text(3, "Registered Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 10);
    \u0275\u0275text(6, "SEND RESET LINK");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 11)(8, "a", 12);
    \u0275\u0275text(9, "\u2190 Back to Login");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r0.forgotForm);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.forgotForm.invalid);
  }
}
var ForgotPasswordComponent = class _ForgotPasswordComponent {
  fb = inject(FormBuilder);
  isSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "isSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  forgotForm = this.fb.group({
    email: ["", [Validators.required, Validators.email]]
  });
  onSubmit() {
    if (this.forgotForm.valid) {
      this.isSubmitted.set(true);
    }
  }
  static \u0275fac = function ForgotPasswordComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForgotPasswordComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForgotPasswordComponent, selectors: [["app-forgot-password"]], decls: 9, vars: 1, consts: [[1, "auth-page-container"], [1, "auth-card"], [1, "header"], [1, "success-message"], [1, "icon"], ["routerLink", "/auth/login", 1, "btn-back"], [3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "user@domain.com"], ["type", "submit", 1, "btn-submit", 3, "disabled"], [1, "footer-links"], ["routerLink", "/auth/login"]], template: function ForgotPasswordComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4, "Reset Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Enter your registered email address and we'll send you password reset instructions.");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, ForgotPasswordComponent_Conditional_7_Template, 10, 1, "div", 3)(8, ForgotPasswordComponent_Conditional_8_Template, 10, 2);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.isSubmitted() ? 7 : 8);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n.auth-page-container[_ngcontent-%COMP%] {\n  max-width: 440px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%]:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #334155;\n  margin: 1rem 0 1.5rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 600;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.5rem;\n}\n.auth-page-container[_ngcontent-%COMP%]   .auth-card[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #0084ff;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n/*# sourceMappingURL=forgot-password.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForgotPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-forgot-password", standalone: true, imports: [ReactiveFormsModule, RouterLink], template: `<div class="auth-page-container">
  <div class="auth-card">
    <div class="header">
      <h2>Reset Password</h2>
      <p>Enter your registered email address and we'll send you password reset instructions.</p>
    </div>

    @if (isSubmitted()) {
      <div class="success-message">
        <span class="icon">\u2709\uFE0F</span>
        <p>A password reset link has been dispatched to <strong>{{ forgotForm.get('email')?.value }}</strong>.</p>
        <a routerLink="/auth/login" class="btn-back">Back to Login</a>
      </div>
    } @else {
      <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="email">Registered Email</label>
          <input id="email" type="email" formControlName="email" placeholder="user@domain.com" />
        </div>
        <button type="submit" class="btn-submit" [disabled]="forgotForm.invalid">SEND RESET LINK</button>
      </form>
      <div class="footer-links">
        <a routerLink="/auth/login">\u2190 Back to Login</a>
      </div>
    }
  </div>
</div>

`, styles: ["/* src/app/features/authentication/forgot-password/forgot-password.component.scss */\n.auth-page-container {\n  max-width: 440px;\n  margin: 3rem auto;\n  padding: 0 1rem;\n}\n.auth-page-container .auth-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 2rem;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);\n}\n.auth-page-container .auth-card .header {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.auth-page-container .auth-card .header h2 {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.auth-page-container .auth-card .header p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n.auth-page-container .auth-card .form-group {\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1.25rem;\n}\n.auth-page-container .auth-card .form-group label {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #475569;\n  margin-bottom: 0.35rem;\n}\n.auth-page-container .auth-card .form-group input {\n  padding: 0.65rem 0.85rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n}\n.auth-page-container .auth-card .form-group input:focus {\n  outline: none;\n  border-color: #0084ff;\n}\n.auth-page-container .auth-card .btn-submit {\n  width: 100%;\n  background:\n    linear-gradient(\n      93deg,\n      #53b2fe,\n      #065af3);\n  color: #ffffff;\n  padding: 0.8rem;\n  border: none;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n}\n.auth-page-container .auth-card .btn-submit:disabled {\n  background: #cbd5e1;\n  cursor: not-allowed;\n}\n.auth-page-container .auth-card .success-message {\n  text-align: center;\n}\n.auth-page-container .auth-card .success-message .icon {\n  font-size: 2.5rem;\n}\n.auth-page-container .auth-card .success-message p {\n  color: #334155;\n  margin: 1rem 0 1.5rem;\n}\n.auth-page-container .auth-card .success-message .btn-back {\n  display: inline-block;\n  background: #0084ff;\n  color: #ffffff;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  text-decoration: none;\n  font-weight: 600;\n}\n.auth-page-container .auth-card .footer-links {\n  text-align: center;\n  margin-top: 1.5rem;\n}\n.auth-page-container .auth-card .footer-links a {\n  color: #0084ff;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n/*# sourceMappingURL=forgot-password.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForgotPasswordComponent, { className: "ForgotPasswordComponent", filePath: "src/app/features/authentication/forgot-password/forgot-password.component.ts", lineNumber: 12 });
})();

// src/app/features/authentication/authentication.routes.ts
var AUTHENTICATION_ROUTES = [
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full"
  },
  {
    path: "login",
    component: LoginComponent
  },
  {
    path: "register",
    component: RegisterComponent
  },
  {
    path: "forgot-password",
    component: ForgotPasswordComponent
  }
];
export {
  AUTHENTICATION_ROUTES
};
//# debugId=176e5f8e-6aee-5df1-900b-0d20bdb65270
//# sourceMappingURL=chunk-VRD5XXZR.js.map
