import {
  AuthService
} from "./chunk-XLAHQPVK.js";
import "./chunk-L5FZKIJX.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-4G7NO3WO.js";
import "./chunk-ZCV7UMIS.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-R7SIHSNF.js";

// src/app/layouts/admin-layout/admin-layout.component.ts
var AdminLayoutComponent = class _AdminLayoutComponent {
  authService = inject(AuthService);
  static \u0275fac = function AdminLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayoutComponent, selectors: [["app-admin-layout"]], decls: 47, vars: 1, consts: [[1, "admin-shell"], [1, "admin-sidebar"], [1, "sidebar-brand"], [1, "brand-title"], [1, "sidebar-nav"], ["routerLink", "/admin/dashboard", "routerLinkActive", "active", 1, "sidebar-link"], [1, "icon"], ["routerLink", "/admin/bookings", "routerLinkActive", "active", 1, "sidebar-link"], ["routerLink", "/admin/flights", "routerLinkActive", "active", 1, "sidebar-link"], ["routerLink", "/admin/hotels", "routerLinkActive", "active", 1, "sidebar-link"], ["routerLink", "/admin/users", "routerLinkActive", "active", 1, "sidebar-link"], ["routerLink", "/admin/reports", "routerLinkActive", "active", 1, "sidebar-link"], [1, "sidebar-footer"], ["routerLink", "/", 1, "back-link"], [1, "admin-main"], [1, "admin-topbar"], [1, "topbar-info"], [1, "portal-badge"], [1, "admin-profile"], ["type", "button", 1, "btn-logout", 3, "click"], [1, "admin-content"]], template: function AdminLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "TravelPortal Admin");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "nav", 4)(6, "a", 5)(7, "span", 6);
      \u0275\u0275text(8, "\u{1F4CA}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(9, " Dashboard ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "a", 7)(11, "span", 6);
      \u0275\u0275text(12, "\u{1F4D1}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Bookings ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 8)(15, "span", 6);
      \u0275\u0275text(16, "\u2708\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(17, " Flights Management ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 9)(19, "span", 6);
      \u0275\u0275text(20, "\u{1F3E8}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(21, " Hotels Management ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "a", 10)(23, "span", 6);
      \u0275\u0275text(24, "\u{1F465}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(25, " Users ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 11)(27, "span", 6);
      \u0275\u0275text(28, "\u{1F4C8}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(29, " Reports & Analytics ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 12)(31, "a", 13);
      \u0275\u0275text(32, "\u2190 Back to Portal");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "div", 14)(34, "header", 15)(35, "div", 16)(36, "span", 17);
      \u0275\u0275text(37, "Admin Workspace");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div", 18)(39, "span");
      \u0275\u0275text(40, "Logged in as: ");
      \u0275\u0275elementStart(41, "strong");
      \u0275\u0275text(42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "button", 19);
      \u0275\u0275listener("click", function AdminLayoutComponent_Template_button_click_43_listener() {
        return ctx.authService.logout();
      });
      \u0275\u0275text(44, "Logout");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "main", 20);
      \u0275\u0275element(46, "router-outlet");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(42);
      \u0275\u0275textInterpolate(ctx.authService.currentUser()?.firstName || "Administrator");
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive], styles: ["\n.admin-shell[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background-color: #0f172a;\n  color: #f8fafc;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background-color: #1e293b;\n  border-right: 1px solid #334155;\n  display: flex;\n  flex-direction: column;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-brand[_ngcontent-%COMP%] {\n  padding: 1.5rem 1.25rem;\n  border-bottom: 1px solid #334155;\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #38bdf8;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%] {\n  padding: 1rem 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%]   .sidebar-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1.25rem;\n  color: #94a3b8;\n  text-decoration: none;\n  font-size: 0.95rem;\n  transition: all 0.2s;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%]   .sidebar-link[_ngcontent-%COMP%]:hover, \n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%]   .sidebar-link.active[_ngcontent-%COMP%] {\n  color: #ffffff;\n  background-color: #0f172a;\n  border-left: 3px solid #38bdf8;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-footer[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 1rem 1.25rem;\n  border-top: 1px solid #334155;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-sidebar[_ngcontent-%COMP%]   .sidebar-footer[_ngcontent-%COMP%]   .back-link[_ngcontent-%COMP%] {\n  color: #38bdf8;\n  text-decoration: none;\n  font-size: 0.9rem;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  background-color: #f8fafc;\n  color: #1e293b;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%]   .admin-topbar[_ngcontent-%COMP%] {\n  height: 64px;\n  background-color: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 1.5rem;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%]   .admin-topbar[_ngcontent-%COMP%]   .portal-badge[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0369a1;\n  font-size: 0.8rem;\n  font-weight: 600;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%]   .admin-topbar[_ngcontent-%COMP%]   .admin-profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  font-size: 0.9rem;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%]   .admin-topbar[_ngcontent-%COMP%]   .admin-profile[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%] {\n  background: #ef4444;\n  color: #ffffff;\n  border: none;\n  padding: 0.35rem 0.75rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.admin-shell[_ngcontent-%COMP%]   .admin-main[_ngcontent-%COMP%]   .admin-content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 1.5rem;\n}\n/*# sourceMappingURL=admin-layout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-admin-layout", standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `<div class="admin-shell">
  <aside class="admin-sidebar">
    <div class="sidebar-brand">
      <span class="brand-title">TravelPortal Admin</span>
    </div>
    <nav class="sidebar-nav">
      <a routerLink="/admin/dashboard" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u{1F4CA}</span> Dashboard
      </a>
      <a routerLink="/admin/bookings" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u{1F4D1}</span> Bookings
      </a>
      <a routerLink="/admin/flights" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u2708\uFE0F</span> Flights Management
      </a>
      <a routerLink="/admin/hotels" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u{1F3E8}</span> Hotels Management
      </a>
      <a routerLink="/admin/users" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u{1F465}</span> Users
      </a>
      <a routerLink="/admin/reports" routerLinkActive="active" class="sidebar-link">
        <span class="icon">\u{1F4C8}</span> Reports & Analytics
      </a>
    </nav>
    <div class="sidebar-footer">
      <a routerLink="/" class="back-link">\u2190 Back to Portal</a>
    </div>
  </aside>

  <div class="admin-main">
    <header class="admin-topbar">
      <div class="topbar-info">
        <span class="portal-badge">Admin Workspace</span>
      </div>
      <div class="admin-profile">
        <span>Logged in as: <strong>{{ authService.currentUser()?.firstName || 'Administrator' }}</strong></span>
        <button (click)="authService.logout()" class="btn-logout" type="button">Logout</button>
      </div>
    </header>

    <main class="admin-content">
      <router-outlet />
    </main>
  </div>
</div>

`, styles: ["/* src/app/layouts/admin-layout/admin-layout.component.scss */\n.admin-shell {\n  display: flex;\n  min-height: 100vh;\n  background-color: #0f172a;\n  color: #f8fafc;\n}\n.admin-shell .admin-sidebar {\n  width: 260px;\n  background-color: #1e293b;\n  border-right: 1px solid #334155;\n  display: flex;\n  flex-direction: column;\n}\n.admin-shell .admin-sidebar .sidebar-brand {\n  padding: 1.5rem 1.25rem;\n  border-bottom: 1px solid #334155;\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #38bdf8;\n}\n.admin-shell .admin-sidebar .sidebar-nav {\n  padding: 1rem 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.admin-shell .admin-sidebar .sidebar-nav .sidebar-link {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1.25rem;\n  color: #94a3b8;\n  text-decoration: none;\n  font-size: 0.95rem;\n  transition: all 0.2s;\n}\n.admin-shell .admin-sidebar .sidebar-nav .sidebar-link:hover,\n.admin-shell .admin-sidebar .sidebar-nav .sidebar-link.active {\n  color: #ffffff;\n  background-color: #0f172a;\n  border-left: 3px solid #38bdf8;\n}\n.admin-shell .admin-sidebar .sidebar-footer {\n  margin-top: auto;\n  padding: 1rem 1.25rem;\n  border-top: 1px solid #334155;\n}\n.admin-shell .admin-sidebar .sidebar-footer .back-link {\n  color: #38bdf8;\n  text-decoration: none;\n  font-size: 0.9rem;\n}\n.admin-shell .admin-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  background-color: #f8fafc;\n  color: #1e293b;\n}\n.admin-shell .admin-main .admin-topbar {\n  height: 64px;\n  background-color: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 1.5rem;\n}\n.admin-shell .admin-main .admin-topbar .portal-badge {\n  background: #e0f2fe;\n  color: #0369a1;\n  font-size: 0.8rem;\n  font-weight: 600;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n}\n.admin-shell .admin-main .admin-topbar .admin-profile {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  font-size: 0.9rem;\n}\n.admin-shell .admin-main .admin-topbar .admin-profile .btn-logout {\n  background: #ef4444;\n  color: #ffffff;\n  border: none;\n  padding: 0.35rem 0.75rem;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.admin-shell .admin-main .admin-content {\n  flex: 1;\n  padding: 1.5rem;\n}\n/*# sourceMappingURL=admin-layout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayoutComponent, { className: "AdminLayoutComponent", filePath: "src/app/layouts/admin-layout/admin-layout.component.ts", lineNumber: 12 });
})();
export {
  AdminLayoutComponent
};
//# debugId=e1e44b91-d962-5357-9c39-efdfc87b97ce
//# sourceMappingURL=chunk-35MC6GY4.js.map
