import {
  NotificationService,
  SnackbarService,
  ThemeService
} from "./chunk-NUOBMUTO.js";
import {
  AuthService
} from "./chunk-S4BG7I65.js";
import "./chunk-XYOEYHTW.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
  bootstrapApplication,
  provideHttpClient,
  provideRouter,
  withComponentInputBinding,
  withInterceptors,
  withViewTransitions
} from "./chunk-UCX4IO37.js";
import {
  isPlatformBrowser
} from "./chunk-IQY4SCLO.js";
import {
  Component,
  HostListener,
  Input,
  NgZone,
  Output,
  PLATFORM_ID,
  ViewChild,
  catchError,
  filter,
  inject,
  input,
  output,
  provideBrowserGlobalErrorListeners,
  setClassMetadata,
  signal,
  throwError,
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
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-UAXFDH4S.js";

// src/app/shared/components/navbar/navbar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function NavbarComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 31);
    \u0275\u0275element(1, "circle", 46)(2, "line", 47)(3, "line", 48)(4, "line", 49)(5, "line", 50)(6, "line", 51)(7, "line", 52)(8, "line", 53)(9, "line", 54);
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 31);
    \u0275\u0275element(1, "path", 55);
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_54_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 60);
    \u0275\u0275text(1, "Admin");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "span", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 57)(4, "span", 58);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 59);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_54_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.authService.logout());
    });
    \u0275\u0275text(7, "Logout");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, NavbarComponent_Conditional_54_Conditional_8_Template, 2, 0, "a", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.authService.currentUser()?.firstName?.charAt(0) || "U");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Hi ", ctx_r1.authService.currentUser()?.firstName);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.authService.isAdmin() ? 8 : -1);
  }
}
function NavbarComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 33)(1, "span", 61);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 62);
    \u0275\u0275element(3, "path", 63)(4, "circle", 64);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span", 65);
    \u0275\u0275text(6, "Login or Create Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 66);
    \u0275\u0275text(8, "\u25BC");
    \u0275\u0275elementEnd()();
  }
}
function NavbarComponent_For_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 67);
    \u0275\u0275listener("click", function NavbarComponent_For_63_Template_a_click_0_listener($event) {
      const tab_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToTab(tab_r4, $event));
    });
    \u0275\u0275element(1, "span", 68);
    \u0275\u0275elementStart(2, "span", 69);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActiveTab(tab_r4.route));
    \u0275\u0275property("routerLink", tab_r4.route);
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%icon-url", "url(" + tab_r4.icon + ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r4.name);
  }
}
function NavbarComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 31);
    \u0275\u0275element(1, "circle", 46)(2, "line", 47)(3, "line", 48)(4, "line", 49)(5, "line", 50)(6, "line", 51)(7, "line", 52)(8, "line", 53)(9, "line", 54);
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 31);
    \u0275\u0275element(1, "path", 55);
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "span", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 59);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_76_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.authService.logout());
    });
    \u0275\u0275text(4, "Logout");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.authService.currentUser()?.firstName?.charAt(0) || "U");
  }
}
function NavbarComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 45)(1, "span", 61);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 62);
    \u0275\u0275element(3, "path", 63)(4, "circle", 64);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span", 65);
    \u0275\u0275text(6, "Login");
    \u0275\u0275elementEnd()();
  }
}
var NavbarComponent = class _NavbarComponent {
  authService = inject(AuthService);
  themeService = inject(ThemeService);
  router = inject(Router);
  isScrolled = signal(
    false,
    ...ngDevMode ? [{ debugName: "isScrolled" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isHomePage = signal(
    true,
    ...ngDevMode ? [{ debugName: "isHomePage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isResultsPage = signal(
    false,
    ...ngDevMode ? [{ debugName: "isResultsPage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  serviceTabs = [
    { id: "flights", name: "Flights", route: "/", icon: "assets/icons/flights.svg" },
    { id: "hotels", name: "Hotels", route: "/hotels", icon: "assets/icons/hotels.svg" },
    { id: "cabs", name: "Cabs", route: "/offers", icon: "assets/icons/cabs.svg" },
    { id: "buses", name: "Buses", route: "/offers", icon: "assets/icons/buses.svg" }
  ];
  ngOnInit() {
    this.updateRouteState();
    this.checkScrollPosition();
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.updateRouteState();
      this.checkScrollPosition();
    });
  }
  updateRouteState() {
    const path = this.router.url.split("?")[0].split("#")[0];
    const isHome = path === "/" || path === "/flights" || path === "";
    const isResults = path.includes("/results");
    this.isHomePage.set(isHome);
    this.isResultsPage.set(isResults);
  }
  onWindowScroll() {
    this.checkScrollPosition();
  }
  checkScrollPosition() {
    if (!this.isHomePage()) {
      this.isScrolled.set(false);
      return;
    }
    const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled.set(scrollPos > 210);
  }
  isActiveTab(route) {
    if (route === "/") {
      return this.router.url === "/" || this.router.url.startsWith("/flights");
    }
    return this.router.url.startsWith(route);
  }
  navigateToTab(tab, event) {
    if (this.isActiveTab(tab.route) && this.router.url === tab.route) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  static \u0275fac = function NavbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], hostBindings: function NavbarComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function NavbarComponent_scroll_HostBindingHandler() {
        return ctx.onWindowScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 78, vars: 16, consts: [[1, "app-navbar"], [1, "navbar-default-view"], [1, "navbar-container"], [1, "brand"], ["routerLink", "/", "title", "Cotrav", 1, "brand-logo"], ["alt", "Cotrav Logo", 1, "brand-logo-img", 3, "src"], [1, "header-right-nav"], ["routerLink", "/offers", "title", "Super Offers", 1, "header-nav-item", "item-offers"], [1, "item-icon-box", "tag-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "header-svg-icon"], ["d", "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"], ["cx", "7", "cy", "7", "r", "1.5", "fill", "currentColor"], [1, "item-text-group"], [1, "item-title"], [1, "item-sub"], ["routerLink", "/offers", "title", "Corporate & Business Travel", 1, "header-nav-item", "item-biz"], [1, "item-icon-box", "biz-icon"], ["x", "2", "y", "7", "width", "20", "height", "14", "rx", "2", "ry", "2"], ["d", "M16 7V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3"], ["d", "M12 11v2"], ["routerLink", "/my-trips", "title", "Manage your bookings", 1, "header-nav-item", "item-trips"], [1, "item-icon-box", "trips-icon"], ["x", "6", "y", "6", "width", "12", "height", "14", "rx", "2"], ["d", "M9 6V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"], ["x1", "9", "y1", "20", "x2", "9", "y2", "22"], ["x1", "15", "y1", "20", "x2", "15", "y2", "22"], ["x1", "10", "y1", "11", "x2", "14", "y2", "11"], ["title", "Language & Currency", 1, "header-nav-item", "item-currency"], [1, "flag-icon"], [1, "caret-down"], ["type", "button", 1, "theme-toggle-btn", 3, "click", "title"], ["viewBox", "0 0 24 24", "fill", "currentColor", 1, "theme-svg"], [1, "user-profile-menu"], ["routerLink", "/auth/login", 1, "mmt-login-btn"], [1, "navbar-sticky-view"], ["routerLink", "/", "title", "Cotrav", 1, "brand-logo", "sticky-logo"], ["src", "assets/images/main-logo.png", "alt", "Cotrav Logo", 1, "brand-logo-img", "sticky-logo-img"], ["aria-label", "Services Navigation", 1, "sticky-service-tabs"], [1, "sticky-tab-item", 3, "routerLink", "active"], [1, "sticky-right-actions"], ["routerLink", "/my-trips", "title", "My Trips", 1, "sticky-trips-link"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "trips-mini-svg"], [1, "trips-text"], ["type", "button", 1, "theme-toggle-btn", "sticky-theme-btn", 3, "click", "title"], [1, "user-profile-menu", "sticky-profile"], ["routerLink", "/auth/login", 1, "mmt-login-btn", "sticky-login-btn"], ["cx", "12", "cy", "12", "r", "5"], ["x1", "12", "y1", "1", "x2", "12", "y2", "3", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "12", "y1", "21", "x2", "12", "y2", "23", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "4.22", "y1", "4.22", "x2", "5.64", "y2", "5.64", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "18.36", "y1", "18.36", "x2", "19.78", "y2", "19.78", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "1", "y1", "12", "x2", "3", "y2", "12", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "21", "y1", "12", "x2", "23", "y2", "12", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "4.22", "y1", "19.78", "x2", "5.64", "y2", "18.36", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["x1", "18.36", "y1", "5.64", "x2", "19.78", "y2", "4.22", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["d", "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"], [1, "avatar"], [1, "user-info"], [1, "greeting"], ["type", "button", 1, "btn-logout", 3, "click"], ["routerLink", "/admin", 1, "btn-admin"], [1, "login-user-badge"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", 1, "user-badge-svg"], ["d", "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"], ["cx", "12", "cy", "7", "r", "4"], [1, "login-label"], [1, "caret-arrow"], [1, "sticky-tab-item", 3, "click", "routerLink"], ["aria-hidden", "true", 1, "sticky-tab-icon"], [1, "sticky-tab-label"]], template: function NavbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "a", 4);
      \u0275\u0275element(5, "img", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 6)(7, "a", 7)(8, "span", 8);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(9, "svg", 9);
      \u0275\u0275element(10, "path", 10)(11, "circle", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(12, "div", 12)(13, "span", 13);
      \u0275\u0275text(14, "Super Offers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "span", 14);
      \u0275\u0275text(16, "Explore great deals");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "a", 15)(18, "span", 16);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(19, "svg", 9);
      \u0275\u0275element(20, "rect", 17)(21, "path", 18)(22, "path", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(23, "div", 12)(24, "span", 13);
      \u0275\u0275text(25, "Introducing myBiz");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 14);
      \u0275\u0275text(27, "Business Travel Solution");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(28, "a", 20)(29, "span", 21);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(30, "svg", 9);
      \u0275\u0275element(31, "rect", 22)(32, "path", 23)(33, "line", 24)(34, "line", 25)(35, "line", 26);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(36, "div", 12)(37, "span", 13);
      \u0275\u0275text(38, "My Trips");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "span", 14);
      \u0275\u0275text(40, "Manage your bookings");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(41, "div", 27)(42, "span", 28);
      \u0275\u0275text(43, "\u{1F1EE}\u{1F1F3}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 12)(45, "span", 13);
      \u0275\u0275text(46, " IN | ENG | INR ");
      \u0275\u0275elementStart(47, "span", 29);
      \u0275\u0275text(48, "\u25BC");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "span", 14);
      \u0275\u0275text(50, "India (\u20B9)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(51, "button", 30);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_51_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275conditionalCreate(52, NavbarComponent_Conditional_52_Template, 10, 0, "svg", 31)(53, NavbarComponent_Conditional_53_Template, 2, 0, "svg", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(54, NavbarComponent_Conditional_54_Template, 9, 3, "div", 32)(55, NavbarComponent_Conditional_55_Template, 9, 0, "a", 33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(56, "div", 34)(57, "div", 2)(58, "div", 3)(59, "a", 35);
      \u0275\u0275element(60, "img", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "nav", 37);
      \u0275\u0275repeaterCreate(62, NavbarComponent_For_63_Template, 4, 6, "a", 38, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 39)(65, "a", 40);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(66, "svg", 41);
      \u0275\u0275element(67, "rect", 22)(68, "path", 23)(69, "line", 24)(70, "line", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(71, "span", 42);
      \u0275\u0275text(72, "My Trips");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(73, "button", 43);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_73_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275conditionalCreate(74, NavbarComponent_Conditional_74_Template, 10, 0, "svg", 31)(75, NavbarComponent_Conditional_75_Template, 2, 0, "svg", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(76, NavbarComponent_Conditional_76_Template, 5, 1, "div", 44)(77, NavbarComponent_Conditional_77_Template, 7, 0, "a", 45);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("scrolled-sticky", ctx.isScrolled())("is-home-page", ctx.isHomePage())("is-other-page", !ctx.isHomePage() && !ctx.isResultsPage())("is-results-page", ctx.isResultsPage());
      \u0275\u0275advance(5);
      \u0275\u0275property("src", ctx.isHomePage() ? "assets/images/main-full-white.svg" : "assets/images/main-logo.png");
      \u0275\u0275advance(46);
      \u0275\u0275property("title", ctx.themeService.currentTheme() === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme");
      \u0275\u0275attribute("aria-label", ctx.themeService.currentTheme() === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.themeService.currentTheme() === "dark" ? 52 : 53);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.authService.isAuthenticated() ? 54 : 55);
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.serviceTabs);
      \u0275\u0275advance(11);
      \u0275\u0275property("title", ctx.themeService.currentTheme() === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.themeService.currentTheme() === "dark" ? 74 : 75);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.authService.isAuthenticated() ? 76 : 77);
    }
  }, dependencies: [RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.app-navbar[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  background: var(--%NS%bg-card);\n  color: var(--%NS%text-title);\n  box-shadow: var(--%NS%shadow-sm);\n  border-bottom: 1px solid var(--%NS%border-light);\n  transition:\n    background 0.25s ease,\n    color 0.25s ease,\n    box-shadow 0.25s ease,\n    border-color 0.25s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0.65rem 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  color: var(--%NS%text-title);\n  box-shadow: var(--%NS%shadow-sm);\n  border-bottom: 1px solid var(--%NS%border-light);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 0;\n  box-shadow: none;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   .brand-logo-img[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   .brand-logo-img[_ngcontent-%COMP%] {\n  height: 32px;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%] {\n  color: var(--%NS%text-main);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  color: var(--%NS%color-primary);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%]   .header-svg-icon[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%]   .header-svg-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover, \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-card-hover);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n  color: var(--%NS%text-main);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%]:hover, \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-card-hover);\n  color: var(--%NS%color-primary);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-light);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .greeting[_ngcontent-%COMP%], \n.app-navbar.is-other-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .greeting[_ngcontent-%COMP%] {\n  color: var(--%NS%text-title);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 900;\n  background: transparent;\n  color: #ffffff;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  border-bottom: none;\n  box-shadow: none;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 0;\n  border-radius: 0;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  color: #f8fafc;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 50%;\n  color: #ffffff;\n  box-shadow: none;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%]   .header-svg-icon[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.65);\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  box-shadow: none;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%], \n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  border-radius: 999px;\n  color: #ffffff;\n  box-shadow: none;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%]   .greeting[_ngcontent-%COMP%], \n.app-navbar.is-home-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .greeting[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.app-navbar.is-results-page[_ngcontent-%COMP%] {\n  height: 56px;\n}\n.app-navbar.is-results-page[_ngcontent-%COMP%]   .navbar-default-view[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.app-navbar.is-results-page[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%] {\n  position: relative;\n  top: auto;\n  left: auto;\n  right: auto;\n  width: 100%;\n  z-index: 900;\n  transform: none !important;\n  opacity: 1 !important;\n  visibility: visible !important;\n  pointer-events: auto !important;\n  transition: none !important;\n  box-shadow: 0 1px 7px rgba(0, 0, 0, 0.1);\n  border-bottom: 1px solid var(--%NS%border-light);\n}\n.app-navbar.is-results-page[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-logo[_ngcontent-%COMP%], \n.app-navbar.is-results-page[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%], \n.app-navbar.is-results-page[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%] {\n  animation: none !important;\n  opacity: 1 !important;\n  transform: none !important;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  width: 100%;\n  z-index: 9999;\n  background: var(--%NS%bg-card);\n  color: var(--%NS%text-main);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  border-bottom: 1px solid var(--%NS%border-light);\n  transform: translateY(-100%);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition:\n    transform 0.32s cubic-bezier(0.16, 1, 0.3, 1),\n    opacity 0.25s ease,\n    visibility 0.32s;\n  will-change: transform, opacity;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.25rem;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .sticky-logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  text-decoration: none;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .sticky-logo[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  opacity: 0.92;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .sticky-logo[_ngcontent-%COMP%]   .sticky-logo-img[_ngcontent-%COMP%] {\n  height: 30px;\n  width: auto;\n  max-width: 135px;\n  display: block;\n  object-fit: contain;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  gap: 0.35rem;\n  height: 56px;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 18px;\n  color: var(--%NS%text-sub);\n  text-decoration: none;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.1px;\n  border-bottom: 3px solid transparent;\n  transition: all 0.15s ease;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  white-space: nowrap;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]   .sticky-tab-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--%NS%icon-url);\n  mask-image: var(--%NS%icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%color-highlight);\n  background: var(--%NS%bg-card-hover);\n  transform: translateY(-1px);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item.active[_ngcontent-%COMP%] {\n  color: var(--%NS%color-highlight);\n  border-bottom: 3px solid var(--%NS%color-highlight);\n  font-weight: 800;\n  background: var(--%NS%bg-card);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-trips-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--%NS%text-sub);\n  text-decoration: none;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 6px 10px;\n  border-radius: 6px;\n  transition: color 0.15s ease, background 0.15s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-trips-link[_ngcontent-%COMP%]   .trips-mini-svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  color: #10b981;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-trips-link[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%color-primary);\n  background: var(--%NS%bg-card-hover);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-theme-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-color);\n  color: var(--%NS%text-main);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-theme-btn[_ngcontent-%COMP%]   .theme-svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-theme-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-card-hover);\n  color: var(--%NS%color-primary);\n  transform: scale(1.06);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-login-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  background: var(--%NS%primary-gradient);\n  padding: 4px 12px 4px 5px;\n  border-radius: 20px;\n  text-decoration: none;\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary-dark) 30%, transparent);\n  transition: all 0.15s ease;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-login-btn[_ngcontent-%COMP%]   .login-user-badge[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--%NS%color-primary-dark);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-login-btn[_ngcontent-%COMP%]   .login-user-badge[_ngcontent-%COMP%]   .user-badge-svg[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  color: var(--%NS%color-primary-dark);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-login-btn[_ngcontent-%COMP%]   .login-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: #ffffff;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-login-btn[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--%NS%shadow-hover);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 3px 8px 3px 4px;\n  border-radius: 16px;\n  background: var(--%NS%bg-subtle);\n  border: 1px solid var(--%NS%border-color);\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-profile[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 11px;\n}\n.app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%]   .sticky-profile[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #ef4444;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0 4px;\n}\n.app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  background: #ffffff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  text-decoration: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n}\n.app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   .brand-logo-img[_ngcontent-%COMP%] {\n  height: 32px;\n  width: auto;\n  max-width: 140px;\n  display: block;\n  object-fit: contain;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.15rem;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  text-decoration: none;\n  padding: 5px 8px;\n  border-radius: 6px;\n  transition: background 0.2s ease, transform 0.15s ease;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: transform 0.2s ease, background 0.2s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box[_ngcontent-%COMP%]   .header-svg-icon[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  display: block;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box.tag-icon[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box.biz-icon[_ngcontent-%COMP%] {\n  color: #38bdf8;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-icon-box.trips-icon[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .flag-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.2;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: color 0.15s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%]   .caret-down[_ngcontent-%COMP%] {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.7);\n  margin-left: 2px;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.65);\n  line-height: 1.2;\n  margin-top: 1px;\n  white-space: nowrap;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover   .item-icon-box[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.14);\n  transform: translateY(-1px);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item[_ngcontent-%COMP%]:hover   .item-text-group[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%] {\n  color: var(--%NS%color-primary);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffffff;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%]   .theme-svg[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  display: block;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .theme-toggle-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n  color: #f59e0b;\n  transform: scale(1.08);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  background: var(--%NS%primary-gradient);\n  padding: 5px 14px 5px 6px;\n  border-radius: 20px;\n  text-decoration: none;\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--%NS%color-primary-dark) 35%, transparent);\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]   .login-user-badge[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n  color: var(--%NS%color-primary-dark);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]   .login-user-badge[_ngcontent-%COMP%]   .user-badge-svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  color: var(--%NS%color-primary-dark);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]   .login-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: #ffffff;\n  letter-spacing: 0.15px;\n  white-space: nowrap;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]   .caret-arrow[_ngcontent-%COMP%] {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.85);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--%NS%shadow-hover);\n  filter: brightness(1.04);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(255, 255, 255, 0.08);\n  padding: 4px 12px 4px 6px;\n  border-radius: 20px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: var(--%NS%color-primary);\n  color: #ffffff;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .greeting[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.2;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: #ef4444;\n  font-size: 10px;\n  cursor: pointer;\n  text-align: left;\n  padding: 0;\n  font-weight: 600;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .btn-admin[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #ff9800;\n  color: #ff9800;\n  padding: 2px 7px;\n  border-radius: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .user-profile-menu[_ngcontent-%COMP%]   .btn-admin[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 152, 0, 0.15);\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%] {\n  transform: translateY(0);\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-logo[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_stickyItemPop 0.35s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_stickyItemPop 0.38s cubic-bezier(0.16, 1, 0.3, 1) backwards;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0.06s;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.1s;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.14s;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.18s;\n}\n.app-navbar.is-home-page.scrolled-sticky[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-right-actions[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_stickyItemPop 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;\n}\n@keyframes _ngcontent-%COMP%_stickySlideDown {\n  0% {\n    transform: translateY(-100%);\n    opacity: 0;\n    box-shadow: 0 0 0 rgba(0, 0, 0, 0);\n  }\n  60% {\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  }\n}\n@keyframes _ngcontent-%COMP%_stickyItemPop {\n  0% {\n    opacity: 0;\n    transform: translateY(-8px) scale(0.96);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@media (max-width: 1080px) {\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%] {\n    gap: 0.75rem;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item.item-biz[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%] {\n    padding: 0 12px;\n  }\n}\n@media (max-width: 860px) {\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item.item-offers[_ngcontent-%COMP%], \n   .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item.item-currency[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-trips-link[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n    padding: 4px 8px;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   .brand-logo-img[_ngcontent-%COMP%] {\n    height: 24px;\n    max-width: 105px;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%] {\n    gap: 0.5rem;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .header-nav-item.item-trips[_ngcontent-%COMP%]   .item-text-group[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%] {\n    padding: 4px 8px 4px 4px;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .header-right-nav[_ngcontent-%COMP%]   .mmt-login-btn[_ngcontent-%COMP%]   .login-label[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    scrollbar-width: none;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]::-webkit-scrollbar {\n    display: none;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%] {\n    padding: 0 10px;\n  }\n  .app-navbar[_ngcontent-%COMP%]   .navbar-sticky-view[_ngcontent-%COMP%]   .sticky-service-tabs[_ngcontent-%COMP%]   .sticky-tab-item[_ngcontent-%COMP%]   .sticky-tab-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [RouterLink], template: `<header
  class="app-navbar"
  [class.scrolled-sticky]="isScrolled()"
  [class.is-home-page]="isHomePage()"
  [class.is-other-page]="!isHomePage() && !isResultsPage()"
  [class.is-results-page]="isResultsPage()"
>
  <!-- 1. Top Default Executive Header (Visible when at top of page) -->
  <div class="navbar-default-view">
    <div class="navbar-container">
      <!-- Brand Logo (Cotrav) -->
      <div class="brand">
        <a routerLink="/" class="brand-logo" title="Cotrav">
          <img
            [src]="isHomePage() ? 'assets/images/main-full-white.svg' : 'assets/images/main-logo.png'"
            alt="Cotrav Logo"
            class="brand-logo-img"
          />
        </a>
      </div>

      <!-- Right Header Navigation Items -->
      <div class="header-right-nav">
        <!-- Super Offers -->
        <a routerLink="/offers" class="header-nav-item item-offers" title="Super Offers">
          <span class="item-icon-box tag-icon">
            <svg class="header-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
              <circle cx="7" cy="7" r="1.5" fill="currentColor"/>
            </svg>
          </span>
          <div class="item-text-group">
            <span class="item-title">Super Offers</span>
            <span class="item-sub">Explore great deals</span>
          </div>
        </a>

        <!-- Introducing myBiz -->
        <a routerLink="/offers" class="header-nav-item item-biz" title="Corporate & Business Travel">
          <span class="item-icon-box biz-icon">
            <svg class="header-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 7V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3"/>
              <path d="M12 11v2"/>
            </svg>
          </span>
          <div class="item-text-group">
            <span class="item-title">Introducing myBiz</span>
            <span class="item-sub">Business Travel Solution</span>
          </div>
        </a>

        <!-- My Trips -->
        <a routerLink="/my-trips" class="header-nav-item item-trips" title="Manage your bookings">
          <span class="item-icon-box trips-icon">
            <svg class="header-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="6" y="6" width="12" height="14" rx="2"/>
              <path d="M9 6V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>
              <line x1="9" y1="20" x2="9" y2="22"/>
              <line x1="15" y1="20" x2="15" y2="22"/>
              <line x1="10" y1="11" x2="14" y2="11"/>
            </svg>
          </span>
          <div class="item-text-group">
            <span class="item-title">My Trips</span>
            <span class="item-sub">Manage your bookings</span>
          </div>
        </a>

        <!-- Country / Language / Currency -->
        <div class="header-nav-item item-currency" title="Language & Currency">
          <span class="flag-icon">\u{1F1EE}\u{1F1F3}</span>
          <div class="item-text-group">
            <span class="item-title">
              IN | ENG | INR
              <span class="caret-down">\u25BC</span>
            </span>
            <span class="item-sub">India (\u20B9)</span>
          </div>
        </div>

        <!-- Theme Switcher -->
        <button
          type="button"
          class="theme-toggle-btn"
          (click)="themeService.toggleTheme()"
          [title]="themeService.currentTheme() === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'"
          [attr.aria-label]="themeService.currentTheme() === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'"
        >
          @if (themeService.currentTheme() === 'dark') {
            <svg viewBox="0 0 24 24" fill="currentColor" class="theme-svg">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          } @else {
            <svg viewBox="0 0 24 24" fill="currentColor" class="theme-svg">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          }
        </button>

        <!-- MakeMyTrip Signature Login Button -->
        @if (authService.isAuthenticated()) {
          <div class="user-profile-menu">
            <span class="avatar">{{ authService.currentUser()?.firstName?.charAt(0) || 'U' }}</span>
            <div class="user-info">
              <span class="greeting">Hi {{ authService.currentUser()?.firstName }}</span>
              <button (click)="authService.logout()" class="btn-logout" type="button">Logout</button>
            </div>
            @if (authService.isAdmin()) {
              <a routerLink="/admin" class="btn-admin">Admin</a>
            }
          </div>
        } @else {
          <a routerLink="/auth/login" class="mmt-login-btn">
            <span class="login-user-badge">
              <svg class="user-badge-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </span>
            <span class="login-label">Login or Create Account</span>
            <span class="caret-arrow">\u25BC</span>
          </a>
        }
      </div>
    </div>
  </div>

  <!-- 2. Sticky Tab Navigation Bar (Visible when scrolled past hero tabs) -->
  <div class="navbar-sticky-view">
    <div class="navbar-container">
      <!-- Brand Logo in Sticky Bar -->
      <div class="brand">
        <a routerLink="/" class="brand-logo sticky-logo" title="Cotrav">
          <img src="assets/images/main-logo.png" alt="Cotrav Logo" class="brand-logo-img sticky-logo-img" />
        </a>
      </div>

      <!-- Pinned Service Navigation Tabs -->
      <nav class="sticky-service-tabs" aria-label="Services Navigation">
        @for (tab of serviceTabs; track tab.id) {
          <a
            [routerLink]="tab.route"
            class="sticky-tab-item"
            [class.active]="isActiveTab(tab.route)"
            (click)="navigateToTab(tab, $event)"
          >
            <span
              class="sticky-tab-icon"
              [style.--icon-url]="'url(' + tab.icon + ')'"
              aria-hidden="true"
            ></span>
            <span class="sticky-tab-label">{{ tab.name }}</span>
          </a>
        }
      </nav>

      <!-- Sticky Right Actions -->
      <div class="sticky-right-actions">
        <!-- My Trips Link -->
        <a routerLink="/my-trips" class="sticky-trips-link" title="My Trips">
          <svg class="trips-mini-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="6" width="12" height="14" rx="2"/>
            <path d="M9 6V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>
            <line x1="9" y1="20" x2="9" y2="22"/>
            <line x1="15" y1="20" x2="15" y2="22"/>
          </svg>
          <span class="trips-text">My Trips</span>
        </a>

        <!-- Theme Toggle -->
        <button
          type="button"
          class="theme-toggle-btn sticky-theme-btn"
          (click)="themeService.toggleTheme()"
          [title]="themeService.currentTheme() === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'"
        >
          @if (themeService.currentTheme() === 'dark') {
            <svg viewBox="0 0 24 24" fill="currentColor" class="theme-svg">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          } @else {
            <svg viewBox="0 0 24 24" fill="currentColor" class="theme-svg">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          }
        </button>

        <!-- Login Button in Sticky Mode -->
        @if (authService.isAuthenticated()) {
          <div class="user-profile-menu sticky-profile">
            <span class="avatar">{{ authService.currentUser()?.firstName?.charAt(0) || 'U' }}</span>
            <button (click)="authService.logout()" class="btn-logout" type="button">Logout</button>
          </div>
        } @else {
          <a routerLink="/auth/login" class="mmt-login-btn sticky-login-btn">
            <span class="login-user-badge">
              <svg class="user-badge-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </span>
            <span class="login-label">Login</span>
          </a>
        }
      </div>
    </div>
  </div>
</header>
`, styles: ["/* src/app/shared/components/navbar/navbar.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.app-navbar {\n  position: relative;\n  width: 100%;\n}\n.app-navbar .navbar-default-view {\n  display: block;\n  width: 100%;\n  background: var(--bg-card);\n  color: var(--text-title);\n  box-shadow: var(--shadow-sm);\n  border-bottom: 1px solid var(--border-light);\n  transition:\n    background 0.25s ease,\n    color 0.25s ease,\n    box-shadow 0.25s ease,\n    border-color 0.25s ease;\n}\n.app-navbar .navbar-default-view .navbar-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0.65rem 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}\n.app-navbar.is-home-page .navbar-default-view,\n.app-navbar.is-other-page .navbar-default-view {\n  background: var(--bg-card);\n  color: var(--text-title);\n  box-shadow: var(--shadow-sm);\n  border-bottom: 1px solid var(--border-light);\n}\n.app-navbar.is-home-page .navbar-default-view .brand .brand-logo,\n.app-navbar.is-other-page .navbar-default-view .brand .brand-logo {\n  background: transparent;\n  padding: 0;\n  box-shadow: none;\n}\n.app-navbar.is-home-page .navbar-default-view .brand .brand-logo .brand-logo-img,\n.app-navbar.is-other-page .navbar-default-view .brand .brand-logo .brand-logo-img {\n  height: 32px;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item {\n  color: var(--text-main);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box {\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  color: var(--color-primary);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box .header-svg-icon,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box .header-svg-icon {\n  color: var(--color-primary);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-title,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-title {\n  color: var(--text-title);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-sub,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-sub {\n  color: var(--text-muted);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item:hover,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .header-nav-item:hover {\n  background: var(--bg-card-hover);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .theme-toggle-btn,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .theme-toggle-btn {\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n  color: var(--text-main);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .theme-toggle-btn:hover,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .theme-toggle-btn:hover {\n  background: var(--bg-card-hover);\n  color: var(--color-primary);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .user-profile-menu,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .user-profile-menu {\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-light);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .user-profile-menu .greeting,\n.app-navbar.is-other-page .navbar-default-view .header-right-nav .user-profile-menu .greeting {\n  color: var(--text-title);\n}\n.app-navbar.is-home-page .navbar-default-view {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 900;\n  background: transparent;\n  color: #ffffff;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  border-bottom: none;\n  box-shadow: none;\n}\n.app-navbar.is-home-page .navbar-default-view .brand .brand-logo {\n  background: transparent;\n  padding: 0;\n  border-radius: 0;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item {\n  border-radius: 10px;\n  color: #f8fafc;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box {\n  background: rgba(255, 255, 255, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 50%;\n  color: #ffffff;\n  box-shadow: none;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-icon-box .header-svg-icon {\n  color: #ffffff;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-title {\n  color: #ffffff;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item .item-text-group .item-sub {\n  color: rgba(255, 255, 255, 0.65);\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .header-nav-item:hover {\n  background: rgba(255, 255, 255, 0.1);\n  box-shadow: none;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .theme-toggle-btn,\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .user-profile-menu {\n  background: rgba(255, 255, 255, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  border-radius: 999px;\n  color: #ffffff;\n  box-shadow: none;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .theme-toggle-btn .greeting,\n.app-navbar.is-home-page .navbar-default-view .header-right-nav .user-profile-menu .greeting {\n  color: #ffffff;\n}\n.app-navbar.is-results-page {\n  height: 56px;\n}\n.app-navbar.is-results-page .navbar-default-view {\n  display: none !important;\n}\n.app-navbar.is-results-page .navbar-sticky-view {\n  position: relative;\n  top: auto;\n  left: auto;\n  right: auto;\n  width: 100%;\n  z-index: 900;\n  transform: none !important;\n  opacity: 1 !important;\n  visibility: visible !important;\n  pointer-events: auto !important;\n  transition: none !important;\n  box-shadow: 0 1px 7px rgba(0, 0, 0, 0.1);\n  border-bottom: 1px solid var(--border-light);\n}\n.app-navbar.is-results-page .navbar-sticky-view .sticky-logo,\n.app-navbar.is-results-page .navbar-sticky-view .sticky-service-tabs .sticky-tab-item,\n.app-navbar.is-results-page .navbar-sticky-view .sticky-right-actions {\n  animation: none !important;\n  opacity: 1 !important;\n  transform: none !important;\n}\n.app-navbar .navbar-sticky-view {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  width: 100%;\n  z-index: 9999;\n  background: var(--bg-card);\n  color: var(--text-main);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  border-bottom: 1px solid var(--border-light);\n  transform: translateY(-100%);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition:\n    transform 0.32s cubic-bezier(0.16, 1, 0.3, 1),\n    opacity 0.25s ease,\n    visibility 0.32s;\n  will-change: transform, opacity;\n}\n.app-navbar .navbar-sticky-view .navbar-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.25rem;\n}\n.app-navbar .navbar-sticky-view .brand {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.app-navbar .navbar-sticky-view .brand .sticky-logo {\n  display: inline-flex;\n  align-items: center;\n  text-decoration: none;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n}\n.app-navbar .navbar-sticky-view .brand .sticky-logo:hover {\n  transform: translateY(-1px);\n  opacity: 0.92;\n}\n.app-navbar .navbar-sticky-view .brand .sticky-logo .sticky-logo-img {\n  height: 30px;\n  width: auto;\n  max-width: 135px;\n  display: block;\n  object-fit: contain;\n}\n.app-navbar .navbar-sticky-view .sticky-service-tabs {\n  display: flex;\n  align-items: stretch;\n  gap: 0.35rem;\n  height: 56px;\n}\n.app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 18px;\n  color: var(--text-sub);\n  text-decoration: none;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.1px;\n  border-bottom: 3px solid transparent;\n  transition: all 0.15s ease;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  white-space: nowrap;\n}\n.app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item .sticky-tab-icon {\n  width: 20px;\n  height: 20px;\n  display: inline-block;\n  background-color: currentColor;\n  -webkit-mask-image: var(--icon-url);\n  mask-image: var(--icon-url);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: contain;\n  mask-size: contain;\n  transition: background-color 0.15s ease;\n}\n.app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item:hover {\n  color: var(--color-highlight);\n  background: var(--bg-card-hover);\n  transform: translateY(-1px);\n}\n.app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item.active {\n  color: var(--color-highlight);\n  border-bottom: 3px solid var(--color-highlight);\n  font-weight: 800;\n  background: var(--bg-card);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-trips-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-sub);\n  text-decoration: none;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 6px 10px;\n  border-radius: 6px;\n  transition: color 0.15s ease, background 0.15s ease;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-trips-link .trips-mini-svg {\n  width: 16px;\n  height: 16px;\n  color: #10b981;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-trips-link:hover {\n  color: var(--color-primary);\n  background: var(--bg-card-hover);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-theme-btn {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-color);\n  color: var(--text-main);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  flex-shrink: 0;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-theme-btn .theme-svg {\n  width: 16px;\n  height: 16px;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-theme-btn:hover {\n  background: var(--bg-card-hover);\n  color: var(--color-primary);\n  transform: scale(1.06);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-login-btn {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  background: var(--primary-gradient);\n  padding: 4px 12px 4px 5px;\n  border-radius: 20px;\n  text-decoration: none;\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary-dark) 30%, transparent);\n  transition: all 0.15s ease;\n  flex-shrink: 0;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-login-btn .login-user-badge {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--color-primary-dark);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-login-btn .login-user-badge .user-badge-svg {\n  width: 12px;\n  height: 12px;\n  color: var(--color-primary-dark);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-login-btn .login-label {\n  font-size: 12px;\n  font-weight: 800;\n  color: #ffffff;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-login-btn:hover {\n  box-shadow: var(--shadow-hover);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-profile {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 3px 8px 3px 4px;\n  border-radius: 16px;\n  background: var(--bg-subtle);\n  border: 1px solid var(--border-color);\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-profile .avatar {\n  width: 24px;\n  height: 24px;\n  font-size: 11px;\n}\n.app-navbar .navbar-sticky-view .sticky-right-actions .sticky-profile .btn-logout {\n  background: none;\n  border: none;\n  color: #ef4444;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0 4px;\n}\n.app-navbar .brand {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.app-navbar .brand .brand-logo {\n  display: inline-flex;\n  align-items: center;\n  background: #ffffff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  text-decoration: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.app-navbar .brand .brand-logo:hover {\n  transform: translateY(-1px);\n}\n.app-navbar .brand .brand-logo .brand-logo-img {\n  height: 32px;\n  width: auto;\n  max-width: 140px;\n  display: block;\n  object-fit: contain;\n}\n.app-navbar .header-right-nav {\n  display: flex;\n  align-items: center;\n  gap: 1.15rem;\n}\n.app-navbar .header-right-nav .header-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  text-decoration: none;\n  padding: 5px 8px;\n  border-radius: 6px;\n  transition: background 0.2s ease, transform 0.15s ease;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.app-navbar .header-right-nav .header-nav-item .item-icon-box {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: transform 0.2s ease, background 0.2s ease;\n}\n.app-navbar .header-right-nav .header-nav-item .item-icon-box .header-svg-icon {\n  width: 17px;\n  height: 17px;\n  display: block;\n}\n.app-navbar .header-right-nav .header-nav-item .item-icon-box.tag-icon {\n  color: #f59e0b;\n}\n.app-navbar .header-right-nav .header-nav-item .item-icon-box.biz-icon {\n  color: #38bdf8;\n}\n.app-navbar .header-right-nav .header-nav-item .item-icon-box.trips-icon {\n  color: #34d399;\n}\n.app-navbar .header-right-nav .header-nav-item .flag-icon {\n  font-size: 20px;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.app-navbar .header-right-nav .header-nav-item .item-text-group {\n  display: flex;\n  flex-direction: column;\n}\n.app-navbar .header-right-nav .header-nav-item .item-text-group .item-title {\n  font-size: 13px;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.2;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: color 0.15s ease;\n}\n.app-navbar .header-right-nav .header-nav-item .item-text-group .item-title .caret-down {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.7);\n  margin-left: 2px;\n}\n.app-navbar .header-right-nav .header-nav-item .item-text-group .item-sub {\n  font-size: 10px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.65);\n  line-height: 1.2;\n  margin-top: 1px;\n  white-space: nowrap;\n}\n.app-navbar .header-right-nav .header-nav-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.app-navbar .header-right-nav .header-nav-item:hover .item-icon-box {\n  background: rgba(255, 255, 255, 0.14);\n  transform: translateY(-1px);\n}\n.app-navbar .header-right-nav .header-nav-item:hover .item-text-group .item-title {\n  color: var(--color-primary);\n}\n.app-navbar .header-right-nav .theme-toggle-btn {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffffff;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.app-navbar .header-right-nav .theme-toggle-btn .theme-svg {\n  width: 17px;\n  height: 17px;\n  display: block;\n}\n.app-navbar .header-right-nav .theme-toggle-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n  color: #f59e0b;\n  transform: scale(1.08);\n}\n.app-navbar .header-right-nav .mmt-login-btn {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  background: var(--primary-gradient);\n  padding: 5px 14px 5px 6px;\n  border-radius: 20px;\n  text-decoration: none;\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--color-primary-dark) 35%, transparent);\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.app-navbar .header-right-nav .mmt-login-btn .login-user-badge {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n  color: var(--color-primary-dark);\n}\n.app-navbar .header-right-nav .mmt-login-btn .login-user-badge .user-badge-svg {\n  width: 14px;\n  height: 14px;\n  color: var(--color-primary-dark);\n}\n.app-navbar .header-right-nav .mmt-login-btn .login-label {\n  font-size: 12px;\n  font-weight: 800;\n  color: #ffffff;\n  letter-spacing: 0.15px;\n  white-space: nowrap;\n}\n.app-navbar .header-right-nav .mmt-login-btn .caret-arrow {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.85);\n}\n.app-navbar .header-right-nav .mmt-login-btn:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-hover);\n  filter: brightness(1.04);\n}\n.app-navbar .header-right-nav .user-profile-menu {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(255, 255, 255, 0.08);\n  padding: 4px 12px 4px 6px;\n  border-radius: 20px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n.app-navbar .header-right-nav .user-profile-menu .avatar {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: #ffffff;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n}\n.app-navbar .header-right-nav .user-profile-menu .user-info {\n  display: flex;\n  flex-direction: column;\n}\n.app-navbar .header-right-nav .user-profile-menu .user-info .greeting {\n  font-size: 12px;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.2;\n}\n.app-navbar .header-right-nav .user-profile-menu .user-info .btn-logout {\n  background: transparent;\n  border: none;\n  color: #ef4444;\n  font-size: 10px;\n  cursor: pointer;\n  text-align: left;\n  padding: 0;\n  font-weight: 600;\n}\n.app-navbar .header-right-nav .user-profile-menu .user-info .btn-logout:hover {\n  text-decoration: underline;\n}\n.app-navbar .header-right-nav .user-profile-menu .btn-admin {\n  background: transparent;\n  border: 1px solid #ff9800;\n  color: #ff9800;\n  padding: 2px 7px;\n  border-radius: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.app-navbar .header-right-nav .user-profile-menu .btn-admin:hover {\n  background: rgba(255, 152, 0, 0.15);\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view {\n  transform: translateY(0);\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-logo {\n  animation: stickyItemPop 0.35s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-service-tabs .sticky-tab-item {\n  animation: stickyItemPop 0.38s cubic-bezier(0.16, 1, 0.3, 1) backwards;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-service-tabs .sticky-tab-item:nth-child(1) {\n  animation-delay: 0.06s;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-service-tabs .sticky-tab-item:nth-child(2) {\n  animation-delay: 0.1s;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-service-tabs .sticky-tab-item:nth-child(3) {\n  animation-delay: 0.14s;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-service-tabs .sticky-tab-item:nth-child(4) {\n  animation-delay: 0.18s;\n}\n.app-navbar.is-home-page.scrolled-sticky .navbar-sticky-view .sticky-right-actions {\n  animation: stickyItemPop 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;\n}\n@keyframes stickySlideDown {\n  0% {\n    transform: translateY(-100%);\n    opacity: 0;\n    box-shadow: 0 0 0 rgba(0, 0, 0, 0);\n  }\n  60% {\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(0);\n    opacity: 1;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  }\n}\n@keyframes stickyItemPop {\n  0% {\n    opacity: 0;\n    transform: translateY(-8px) scale(0.96);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@media (max-width: 1080px) {\n  .app-navbar .header-right-nav {\n    gap: 0.75rem;\n  }\n  .app-navbar .header-right-nav .header-nav-item.item-biz {\n    display: none;\n  }\n  .app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item {\n    padding: 0 12px;\n  }\n}\n@media (max-width: 860px) {\n  .app-navbar .header-right-nav .header-nav-item.item-offers,\n  .app-navbar .header-right-nav .header-nav-item.item-currency {\n    display: none;\n  }\n  .app-navbar .navbar-sticky-view .sticky-trips-link {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .app-navbar .brand .brand-logo {\n    padding: 4px 8px;\n  }\n  .app-navbar .brand .brand-logo .brand-logo-img {\n    height: 24px;\n    max-width: 105px;\n  }\n  .app-navbar .header-right-nav {\n    gap: 0.5rem;\n  }\n  .app-navbar .header-right-nav .header-nav-item.item-trips .item-text-group {\n    display: none;\n  }\n  .app-navbar .header-right-nav .mmt-login-btn {\n    padding: 4px 8px 4px 4px;\n  }\n  .app-navbar .header-right-nav .mmt-login-btn .login-label {\n    font-size: 11px;\n  }\n  .app-navbar .navbar-sticky-view .sticky-service-tabs {\n    overflow-x: auto;\n    scrollbar-width: none;\n  }\n  .app-navbar .navbar-sticky-view .sticky-service-tabs::-webkit-scrollbar {\n    display: none;\n  }\n  .app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item {\n    padding: 0 10px;\n  }\n  .app-navbar .navbar-sticky-view .sticky-service-tabs .sticky-tab-item .sticky-tab-label {\n    display: none;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */\n"] }]
  }], null, { onWindowScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src/app/shared/components/navbar/navbar.component.ts", lineNumber: 21 });
})();

// src/app/shared/components/footer/footer.component.ts
var FooterComponent = class _FooterComponent {
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  static \u0275fac = function FooterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FooterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], decls: 82, vars: 1, consts: [[1, "app-footer"], [1, "footer-container"], [1, "footer-column", "brand-col"], [1, "footer-logo"], ["src", "assets/images/main-logo.png", "alt", "Cotrav Logo", 1, "footer-logo-img"], [1, "tagline"], [1, "payment-partners"], [1, "partner-badges"], [1, "badge"], [1, "footer-column"], ["routerLink", "/"], ["href", "javascript:void(0)"], [1, "footer-bottom"], [1, "bottom-container"]], template: function FooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 5);
      \u0275\u0275text(6, "India's leading online travel company offering the best deals on flight tickets, hotels, and holiday packages across 500+ airlines and 100,000+ hotels globally.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 6)(8, "span");
      \u0275\u0275text(9, "\u{1F512} 100% Secure Payments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 7)(11, "span", 8);
      \u0275\u0275text(12, "UPI");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 8);
      \u0275\u0275text(14, "VISA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "span", 8);
      \u0275\u0275text(16, "MasterCard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 8);
      \u0275\u0275text(18, "RuPay");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span", 8);
      \u0275\u0275text(20, "NetBanking");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(21, "div", 9)(22, "h4");
      \u0275\u0275text(23, "Popular Domestic Flights");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "ul")(25, "li")(26, "a", 10);
      \u0275\u0275text(27, "Delhi to Mumbai Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "li")(29, "a", 10);
      \u0275\u0275text(30, "Bangalore to Delhi Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "li")(32, "a", 10);
      \u0275\u0275text(33, "Mumbai to Goa Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "li")(35, "a", 10);
      \u0275\u0275text(36, "Delhi to Goa Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "li")(38, "a", 10);
      \u0275\u0275text(39, "Kolkata to Bangalore Flights");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(40, "div", 9)(41, "h4");
      \u0275\u0275text(42, "Airlines in India");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "ul")(44, "li")(45, "a", 11);
      \u0275\u0275text(46, "IndiGo Airlines");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "li")(48, "a", 11);
      \u0275\u0275text(49, "Air India Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "li")(51, "a", 11);
      \u0275\u0275text(52, "Akasa Air");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "li")(54, "a", 11);
      \u0275\u0275text(55, "SpiceJet Flights");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "li")(57, "a", 11);
      \u0275\u0275text(58, "Vistara Airlines");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(59, "div", 9)(60, "h4");
      \u0275\u0275text(61, "Customer Support");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "ul")(63, "li")(64, "a", 11);
      \u0275\u0275text(65, "24x7 Help Center");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "li")(67, "a", 11);
      \u0275\u0275text(68, "Flight Web Check-In");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(69, "li")(70, "a", 11);
      \u0275\u0275text(71, "Baggage Allowance Policy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(72, "li")(73, "a", 11);
      \u0275\u0275text(74, "Cancellation & Refund Status");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(75, "li")(76, "a", 11);
      \u0275\u0275text(77, "Privacy Policy & Terms");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(78, "div", 12)(79, "div", 13)(80, "p");
      \u0275\u0275text(81);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(81);
      \u0275\u0275textInterpolate1("\xA9 ", ctx.currentYear, " Cotrav Enterprise Travel Portal. All trademarks and logos belong to their respective owners.");
    }
  }, dependencies: [RouterLink], styles: ["\n.app-footer[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-hero-gradient, linear-gradient(180deg, #06110c 0%, #171717 100%));\n  color: #94a3b8;\n  padding: 3.5rem 0 1.5rem;\n  border-top: 1px solid color-mix(in srgb, var(--%NS%color-main, #1e293b) 65%, transparent);\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr 1fr;\n  gap: 2rem;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .footer-logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  background: #ffffff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  margin-bottom: 0.75rem;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .footer-logo[_ngcontent-%COMP%]   .footer-logo-img[_ngcontent-%COMP%] {\n  height: 28px;\n  width: auto;\n  display: block;\n  object-fit: contain;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .tagline[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  line-height: 1.5;\n  margin-bottom: 1.25rem;\n  color: #64748b;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .payment-partners[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #cbd5e1;\n  font-weight: 600;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .payment-partners[_ngcontent-%COMP%]   .partner-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.4rem;\n  margin-top: 0.4rem;\n  flex-wrap: wrap;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   .brand-col[_ngcontent-%COMP%]   .payment-partners[_ngcontent-%COMP%]   .partner-badges[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.08);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.7rem;\n  color: #94a3b8;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 700;\n  margin: 0 0 1rem;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 0.5rem;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  text-decoration: none;\n  font-size: 0.82rem;\n  transition: color 0.2s;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #0084ff;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%] {\n  border-top: 1px solid #162438;\n  margin-top: 2.5rem;\n  padding-top: 1.5rem;\n}\n.app-footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   .bottom-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  text-align: center;\n  font-size: 0.78rem;\n  color: #64748b;\n}\n@media (max-width: 900px) {\n  .app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 580px) {\n  .app-footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=footer.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterComponent, [{
    type: Component,
    args: [{ selector: "app-footer", standalone: true, imports: [RouterLink], template: `<footer class="app-footer">
  <div class="footer-container">
    <div class="footer-column brand-col">
      <div class="footer-logo">
        <img src="assets/images/main-logo.png" alt="Cotrav Logo" class="footer-logo-img" />
      </div>
      <p class="tagline">India's leading online travel company offering the best deals on flight tickets, hotels, and holiday packages across 500+ airlines and 100,000+ hotels globally.</p>
      <div class="payment-partners">
        <span>\u{1F512} 100% Secure Payments</span>
        <div class="partner-badges">
          <span class="badge">UPI</span>
          <span class="badge">VISA</span>
          <span class="badge">MasterCard</span>
          <span class="badge">RuPay</span>
          <span class="badge">NetBanking</span>
        </div>
      </div>
    </div>

    <div class="footer-column">
      <h4>Popular Domestic Flights</h4>
      <ul>
        <li><a routerLink="/">Delhi to Mumbai Flights</a></li>
        <li><a routerLink="/">Bangalore to Delhi Flights</a></li>
        <li><a routerLink="/">Mumbai to Goa Flights</a></li>
        <li><a routerLink="/">Delhi to Goa Flights</a></li>
        <li><a routerLink="/">Kolkata to Bangalore Flights</a></li>
      </ul>
    </div>

    <div class="footer-column">
      <h4>Airlines in India</h4>
      <ul>
        <li><a href="javascript:void(0)">IndiGo Airlines</a></li>
        <li><a href="javascript:void(0)">Air India Flights</a></li>
        <li><a href="javascript:void(0)">Akasa Air</a></li>
        <li><a href="javascript:void(0)">SpiceJet Flights</a></li>
        <li><a href="javascript:void(0)">Vistara Airlines</a></li>
      </ul>
    </div>

    <div class="footer-column">
      <h4>Customer Support</h4>
      <ul>
        <li><a href="javascript:void(0)">24x7 Help Center</a></li>
        <li><a href="javascript:void(0)">Flight Web Check-In</a></li>
        <li><a href="javascript:void(0)">Baggage Allowance Policy</a></li>
        <li><a href="javascript:void(0)">Cancellation & Refund Status</a></li>
        <li><a href="javascript:void(0)">Privacy Policy & Terms</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="bottom-container">
      <p>&copy; {{ currentYear }} Cotrav Enterprise Travel Portal. All trademarks and logos belong to their respective owners.</p>
    </div>
  </div>
</footer>
`, styles: ["/* src/app/shared/components/footer/footer.component.scss */\n.app-footer {\n  background: var(--bg-hero-gradient, linear-gradient(180deg, #06110c 0%, #171717 100%));\n  color: #94a3b8;\n  padding: 3.5rem 0 1.5rem;\n  border-top: 1px solid color-mix(in srgb, var(--color-main, #1e293b) 65%, transparent);\n}\n.app-footer .footer-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr 1fr;\n  gap: 2rem;\n}\n.app-footer .footer-container .brand-col .footer-logo {\n  display: inline-flex;\n  align-items: center;\n  background: #ffffff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  margin-bottom: 0.75rem;\n}\n.app-footer .footer-container .brand-col .footer-logo .footer-logo-img {\n  height: 28px;\n  width: auto;\n  display: block;\n  object-fit: contain;\n}\n.app-footer .footer-container .brand-col .tagline {\n  font-size: 0.85rem;\n  line-height: 1.5;\n  margin-bottom: 1.25rem;\n  color: #64748b;\n}\n.app-footer .footer-container .brand-col .payment-partners {\n  font-size: 0.78rem;\n  color: #cbd5e1;\n  font-weight: 600;\n}\n.app-footer .footer-container .brand-col .payment-partners .partner-badges {\n  display: flex;\n  gap: 0.4rem;\n  margin-top: 0.4rem;\n  flex-wrap: wrap;\n}\n.app-footer .footer-container .brand-col .payment-partners .partner-badges .badge {\n  background: rgba(255, 255, 255, 0.08);\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.7rem;\n  color: #94a3b8;\n}\n.app-footer .footer-container h4 {\n  color: #fff;\n  font-size: 0.95rem;\n  font-weight: 700;\n  margin: 0 0 1rem;\n}\n.app-footer .footer-container ul {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.app-footer .footer-container ul li {\n  margin-bottom: 0.5rem;\n}\n.app-footer .footer-container ul li a {\n  color: #94a3b8;\n  text-decoration: none;\n  font-size: 0.82rem;\n  transition: color 0.2s;\n}\n.app-footer .footer-container ul li a:hover {\n  color: #0084ff;\n}\n.app-footer .footer-bottom {\n  border-top: 1px solid #162438;\n  margin-top: 2.5rem;\n  padding-top: 1.5rem;\n}\n.app-footer .footer-bottom .bottom-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n  text-align: center;\n  font-size: 0.78rem;\n  color: #64748b;\n}\n@media (max-width: 900px) {\n  .app-footer .footer-container {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 580px) {\n  .app-footer .footer-container {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=footer.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src/app/shared/components/footer/footer.component.ts", lineNumber: 11 });
})();

// src/app/layouts/customer-layout/customer-layout.component.ts
var CustomerLayoutComponent = class _CustomerLayoutComponent {
  static \u0275fac = function CustomerLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CustomerLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CustomerLayoutComponent, selectors: [["app-customer-layout"]], decls: 5, vars: 0, consts: [[1, "customer-layout-shell"], [1, "customer-main-content"]], template: function CustomerLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-navbar");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275element(4, "app-footer");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [RouterOutlet, NavbarComponent, FooterComponent], styles: ["\n.customer-layout-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  background-color: #f2f5f8;\n}\n.customer-layout-shell[_ngcontent-%COMP%]   app-navbar[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  position: relative;\n  z-index: 900;\n}\n.customer-layout-shell[_ngcontent-%COMP%]   .customer-main-content[_ngcontent-%COMP%] {\n  flex: 1 0 auto;\n  width: 100%;\n  position: relative;\n  z-index: 1;\n}\n/*# sourceMappingURL=customer-layout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CustomerLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-customer-layout", standalone: true, imports: [RouterOutlet, NavbarComponent, FooterComponent], template: '<div class="customer-layout-shell">\n  <app-navbar />\n  <main class="customer-main-content">\n    <router-outlet />\n  </main>\n  <app-footer />\n</div>\n\n', styles: ["/* src/app/layouts/customer-layout/customer-layout.component.scss */\n.customer-layout-shell {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  background-color: #f2f5f8;\n}\n.customer-layout-shell app-navbar {\n  display: block;\n  width: 100%;\n  position: relative;\n  z-index: 900;\n}\n.customer-layout-shell .customer-main-content {\n  flex: 1 0 auto;\n  width: 100%;\n  position: relative;\n  z-index: 1;\n}\n/*# sourceMappingURL=customer-layout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CustomerLayoutComponent, { className: "CustomerLayoutComponent", filePath: "src/app/layouts/customer-layout/customer-layout.component.ts", lineNumber: 13 });
})();

// src/app/core/guards/auth.guard.ts
var authGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated()) {
    return true;
  }
  return router.createUrlTree(["/auth/login"], {
    queryParams: { returnUrl: state.url }
  });
};

// src/app/core/guards/admin.guard.ts
var adminGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true;
  }
  if (authService.isAuthenticated()) {
    return router.createUrlTree(["/"]);
  }
  return router.createUrlTree(["/auth/login"], {
    queryParams: { returnUrl: state.url }
  });
};

// src/app/app.routes.ts
var routes = [
  // Customer-facing portal layout
  {
    path: "",
    component: CustomerLayoutComponent,
    children: [
      // Primary default route: Opens the flagship Flights search & booking UI directly on /
      {
        path: "",
        loadChildren: () => import("./chunk-47IOATIN.js").then((m) => m.FLIGHTS_ROUTES)
      },
      // Direct /flights route (also loads flight feature)
      {
        path: "flights",
        loadChildren: () => import("./chunk-47IOATIN.js").then((m) => m.FLIGHTS_ROUTES)
      },
      {
        path: "hotels",
        loadChildren: () => import("./chunk-45KD3NDF.js").then((m) => m.HOTELS_ROUTES)
      },
      {
        path: "booking",
        loadChildren: () => import("./chunk-ACHXXPG5.js").then((m) => m.BOOKING_ROUTES)
      },
      {
        path: "payments",
        loadChildren: () => import("./chunk-4RUUTZRS.js").then((m) => m.PAYMENTS_ROUTES)
      },
      {
        path: "my-trips",
        canActivate: [authGuard],
        loadChildren: () => import("./chunk-7UL6TW3I.js").then((m) => m.MY_TRIPS_ROUTES)
      },
      {
        path: "auth",
        loadChildren: () => import("./chunk-C6UIQXFM.js").then((m) => m.AUTHENTICATION_ROUTES)
      },
      {
        path: "offers",
        loadChildren: () => import("./chunk-MM7JF7XC.js").then((m) => m.OFFERS_ROUTES)
      },
      {
        path: "test",
        loadComponent: () => import("./chunk-ZNCUX4TF.js").then((m) => m.TestComponent)
      }
    ]
  },
  // Separate Admin layout
  {
    path: "admin",
    canActivate: [adminGuard],
    loadComponent: () => import("./chunk-FFLHHBOK.js").then((m) => m.AdminLayoutComponent),
    loadChildren: () => import("./chunk-7LIJ4PZY.js").then((m) => m.ADMIN_ROUTES)
  },
  // Fallback wildcard route
  {
    path: "**",
    redirectTo: ""
  }
];

// src/app/core/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getAccessToken();
  if (token && !req.headers.has("Authorization")) {
    const authReq = req.clone({
      headers: req.headers.set("Authorization", `Bearer ${token}`)
    });
    return next(authReq);
  }
  return next(req);
};

// src/app/core/interceptors/error.interceptor.ts
var errorInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const notificationService = inject(NotificationService);
  return next(req).pipe(
    catchError((error) => {
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.error instanceof ErrorEvent) {
        errorMessage = error.error.message;
      } else {
        switch (error.status) {
          case 401:
            errorMessage = "Session expired. Please log in again.";
            authService.logout();
            break;
          case 403:
            errorMessage = "You do not have permission to perform this action.";
            break;
          case 404:
            errorMessage = "The requested resource was not found.";
            break;
          case 500:
          case 502:
          case 503:
            errorMessage = "Server error. Our team has been notified.";
            break;
          default:
            errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
        }
      }
      notificationService.error(errorMessage);
      return throwError(() => error);
    })
  );
};

// src/app/core/interceptors/api-url.interceptor.ts
var apiUrlInterceptor = (req, next) => {
  let clonedHeaders = req.headers;
  if (!clonedHeaders.has("Accept")) {
    clonedHeaders = clonedHeaders.set("Accept", "application/json");
  }
  const modifiedReq = req.clone({
    headers: clonedHeaders
  });
  return next(modifiedReq);
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor, apiUrlInterceptor]))
  ]
};

// src/app/shared/components/floating-scrollbar/floating-scrollbar.component.ts
var _c0 = ["track"];
function FloatingScrollbarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2, 0);
    \u0275\u0275domListener("pointerdown", function FloatingScrollbarComponent_Conditional_0_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTrackPointerDown($event));
    });
    \u0275\u0275domElementStart(2, "div", 3);
    \u0275\u0275domListener("pointerdown", function FloatingScrollbarComponent_Conditional_0_Template_div_pointerdown_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onThumbPointerDown($event));
    });
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-active", ctx_r1.isScrolling() || ctx_r1.isDragging())("is-dragging", ctx_r1.isDragging());
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("height", ctx_r1.thumbHeight(), "px")("transform", "translateY(" + ctx_r1.thumbTop() + "px)");
  }
}
var FloatingScrollbarComponent = class _FloatingScrollbarComponent {
  platformId = inject(PLATFORM_ID);
  ngZone = inject(NgZone);
  trackRef;
  isScrollable = signal(
    false,
    ...ngDevMode ? [{ debugName: "isScrollable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isScrolling = signal(
    false,
    ...ngDevMode ? [{ debugName: "isScrolling" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isDragging = signal(
    false,
    ...ngDevMode ? [{ debugName: "isDragging" }] : (
      /* istanbul ignore next */
      []
    )
  );
  thumbHeight = signal(
    48,
    ...ngDevMode ? [{ debugName: "thumbHeight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  thumbTop = signal(
    0,
    ...ngDevMode ? [{ debugName: "thumbTop" }] : (
      /* istanbul ignore next */
      []
    )
  );
  rafId = null;
  idleTimer = null;
  resizeObserver;
  dragStartY = 0;
  dragStartScrollTop = 0;
  onScrollOrResize = () => {
    this.isScrolling.set(true);
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }
    this.idleTimer = setTimeout(() => {
      this.isScrolling.set(false);
    }, 900);
    this.scheduleMeasure();
  };
  onPointerMove = (event) => {
    if (!this.isDragging())
      return;
    const trackHeight = this.getTrackHeight();
    const maxThumbTop = Math.max(trackHeight - this.thumbHeight(), 1);
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    const deltaY = event.clientY - this.dragStartY;
    const nextScrollTop = this.dragStartScrollTop + deltaY / maxThumbTop * maxScroll;
    window.scrollTo({
      top: Math.max(0, Math.min(maxScroll, nextScrollTop)),
      behavior: "auto"
    });
  };
  onPointerUp = () => {
    if (!this.isDragging())
      return;
    this.isDragging.set(false);
    document.body.style.userSelect = "";
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
  };
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener("scroll", this.onScrollOrResize, { passive: true });
      window.addEventListener("resize", this.onScrollOrResize, { passive: true });
      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver(() => this.scheduleMeasure());
        this.resizeObserver.observe(document.documentElement);
        if (document.body) {
          this.resizeObserver.observe(document.body);
        }
      }
    });
    this.scheduleMeasure();
  }
  ngOnDestroy() {
    if (!isPlatformBrowser(this.platformId))
      return;
    window.removeEventListener("scroll", this.onScrollOrResize);
    window.removeEventListener("resize", this.onScrollOrResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    document.body.style.userSelect = "";
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }
  }
  onThumbPointerDown(event) {
    event.stopPropagation();
    event.preventDefault();
    this.isDragging.set(true);
    this.dragStartY = event.clientY;
    this.dragStartScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.userSelect = "none";
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener("pointermove", this.onPointerMove);
      window.addEventListener("pointerup", this.onPointerUp);
    });
  }
  onTrackPointerDown(event) {
    const trackEl = this.trackRef?.nativeElement;
    if (!trackEl)
      return;
    const rect = trackEl.getBoundingClientRect();
    const clickY = event.clientY - rect.top;
    const trackHeight = rect.height;
    const thumbH = this.thumbHeight();
    const maxThumbTop = Math.max(trackHeight - thumbH, 1);
    const targetThumbTop = Math.max(0, Math.min(maxThumbTop, clickY - thumbH / 2));
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    window.scrollTo({
      top: targetThumbTop / maxThumbTop * maxScroll,
      behavior: "smooth"
    });
  }
  getTrackHeight() {
    return this.trackRef?.nativeElement.clientHeight || Math.max(window.innerHeight - 16, 100);
  }
  scheduleMeasure() {
    if (this.rafId !== null)
      return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.measure();
    });
  }
  measure() {
    const viewportHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollable = scrollHeight > viewportHeight + 1;
    this.isScrollable.set(scrollable);
    if (!scrollable)
      return;
    const trackHeight = this.getTrackHeight();
    const thumbH = Math.max(36, Math.round(viewportHeight / scrollHeight * trackHeight));
    const maxScroll = Math.max(scrollHeight - viewportHeight, 1);
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxThumbTop = Math.max(trackHeight - thumbH, 0);
    const top = Math.min(maxThumbTop, Math.max(0, scrollTop / maxScroll * maxThumbTop));
    this.thumbHeight.set(thumbH);
    this.thumbTop.set(top);
  }
  static \u0275fac = function FloatingScrollbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FloatingScrollbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FloatingScrollbarComponent, selectors: [["app-floating-scrollbar"]], viewQuery: function FloatingScrollbarComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.trackRef = _t.first);
    }
  }, decls: 1, vars: 1, consts: [["track", ""], ["aria-hidden", "true", 1, "floating-scrollbar-track", 3, "is-active", "is-dragging"], ["aria-hidden", "true", 1, "floating-scrollbar-track", 3, "pointerdown"], [1, "floating-scrollbar-thumb", 3, "pointerdown"]], template: function FloatingScrollbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, FloatingScrollbarComponent_Conditional_0_Template, 3, 8, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.isScrollable() ? 0 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: contents;\n}\n.floating-scrollbar-track[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 8px;\n  right: 4px;\n  bottom: 8px;\n  width: 8px;\n  z-index: 9999;\n  border-radius: 999px;\n  background: transparent;\n  cursor: pointer;\n  opacity: 0.7;\n  transition: opacity 0.22s ease, background-color 0.2s ease;\n  touch-action: none;\n}\n.floating-scrollbar-track[_ngcontent-%COMP%]:hover, \n.floating-scrollbar-track.is-active[_ngcontent-%COMP%] {\n  opacity: 1;\n  background: color-mix(in srgb, var(--%NS%color-primary) 6%, transparent);\n}\n.floating-scrollbar-track[_ngcontent-%COMP%]:hover   .floating-scrollbar-thumb[_ngcontent-%COMP%], \n.floating-scrollbar-track.is-dragging[_ngcontent-%COMP%]   .floating-scrollbar-thumb[_ngcontent-%COMP%] {\n  width: 6px;\n  background: color-mix(in srgb, var(--%NS%color-primary) 72%, transparent);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--%NS%color-primary) 28%, transparent);\n}\n.floating-scrollbar-thumb[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  right: 1px;\n  width: 4px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%color-primary) 42%, transparent);\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--%NS%color-primary) 20%, transparent);\n  cursor: grab;\n  transition:\n    width 0.16s ease,\n    background-color 0.16s ease,\n    box-shadow 0.16s ease;\n  will-change: transform, height;\n}\n.floating-scrollbar-thumb[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n@media (pointer: coarse) {\n  .floating-scrollbar-track[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=floating-scrollbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FloatingScrollbarComponent, [{
    type: Component,
    args: [{ selector: "app-floating-scrollbar", standalone: true, template: `
    @if (isScrollable()) {
      <div
        #track
        class="floating-scrollbar-track"
        [class.is-active]="isScrolling() || isDragging()"
        [class.is-dragging]="isDragging()"
        aria-hidden="true"
        (pointerdown)="onTrackPointerDown($event)"
      >
        <div
          class="floating-scrollbar-thumb"
          [style.height.px]="thumbHeight()"
          [style.transform]="'translateY(' + thumbTop() + 'px)'"
          (pointerdown)="onThumbPointerDown($event)"
        ></div>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;f815e5da717fa357;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\floating-scrollbar\\floating-scrollbar.component.ts */\n:host {\n  display: contents;\n}\n.floating-scrollbar-track {\n  position: fixed;\n  top: 8px;\n  right: 4px;\n  bottom: 8px;\n  width: 8px;\n  z-index: 9999;\n  border-radius: 999px;\n  background: transparent;\n  cursor: pointer;\n  opacity: 0.7;\n  transition: opacity 0.22s ease, background-color 0.2s ease;\n  touch-action: none;\n}\n.floating-scrollbar-track:hover,\n.floating-scrollbar-track.is-active {\n  opacity: 1;\n  background: color-mix(in srgb, var(--color-primary) 6%, transparent);\n}\n.floating-scrollbar-track:hover .floating-scrollbar-thumb,\n.floating-scrollbar-track.is-dragging .floating-scrollbar-thumb {\n  width: 6px;\n  background: color-mix(in srgb, var(--color-primary) 72%, transparent);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-primary) 28%, transparent);\n}\n.floating-scrollbar-thumb {\n  position: absolute;\n  top: 0;\n  right: 1px;\n  width: 4px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--color-primary) 42%, transparent);\n  box-shadow: 0 1px 4px color-mix(in srgb, var(--color-primary) 20%, transparent);\n  cursor: grab;\n  transition:\n    width 0.16s ease,\n    background-color 0.16s ease,\n    box-shadow 0.16s ease;\n  will-change: transform, height;\n}\n.floating-scrollbar-thumb:active {\n  cursor: grabbing;\n}\n@media (pointer: coarse) {\n  .floating-scrollbar-track {\n    display: none;\n  }\n}\n/*# sourceMappingURL=floating-scrollbar.component.css.map */\n"] }]
  }], null, { trackRef: [{
    type: ViewChild,
    args: ["track"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FloatingScrollbarComponent, { className: "FloatingScrollbarComponent", filePath: "src/app/shared/components/floating-scrollbar/floating-scrollbar.component.ts", lineNumber: 93 });
})();

// src/app/shared/components/snackbar/annotated-snackbar.component.ts
function AnnotatedSnackbarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.item().icon);
  }
}
function AnnotatedSnackbarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275domElementEnd();
  }
}
function AnnotatedSnackbarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "!");
    \u0275\u0275domElementEnd();
  }
}
function AnnotatedSnackbarComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275domElementEnd();
  }
}
function AnnotatedSnackbarComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "i");
    \u0275\u0275domElementEnd();
  }
}
function AnnotatedSnackbarComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.item().annotation);
  }
}
function AnnotatedSnackbarComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 9);
    \u0275\u0275domListener("click", function AnnotatedSnackbarComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.action.emit(ctx_r0.item().id));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.item().actionLabel, " ");
  }
}
function AnnotatedSnackbarComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "div", 10);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("animation-duration", ctx_r0.item().duration, "ms");
  }
}
var AnnotatedSnackbarComponent = class _AnnotatedSnackbarComponent {
  item = input.required(
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dismiss = output();
  action = output();
  static \u0275fac = function AnnotatedSnackbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnnotatedSnackbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnotatedSnackbarComponent, selectors: [["app-annotated-snackbar"]], inputs: { item: [1, "item"] }, outputs: { dismiss: "dismiss", action: "action" }, decls: 16, vars: 15, consts: [["role", "status", "aria-live", "polite", 1, "annotated-snackbar"], ["aria-hidden", "true", 1, "snackbar-badge"], [1, "snackbar-body"], [1, "snackbar-message"], [1, "snackbar-annotation"], [1, "snackbar-controls"], ["type", "button", 1, "snackbar-action-btn"], ["type", "button", "aria-label", "Dismiss notification", 1, "snackbar-close-btn", 3, "click"], [1, "snackbar-timer-bar", 3, "animation-duration"], ["type", "button", 1, "snackbar-action-btn", 3, "click"], [1, "snackbar-timer-bar"]], template: function AnnotatedSnackbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, AnnotatedSnackbarComponent_Conditional_2_Template, 2, 1, "span")(3, AnnotatedSnackbarComponent_Conditional_3_Template, 2, 0, "span")(4, AnnotatedSnackbarComponent_Conditional_4_Template, 2, 0, "span")(5, AnnotatedSnackbarComponent_Conditional_5_Template, 2, 0, "span")(6, AnnotatedSnackbarComponent_Conditional_6_Template, 2, 0, "span");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "div", 2)(8, "div", 3);
      \u0275\u0275text(9);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(10, AnnotatedSnackbarComponent_Conditional_10_Template, 2, 1, "div", 4);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(11, "div", 5);
      \u0275\u0275conditionalCreate(12, AnnotatedSnackbarComponent_Conditional_12_Template, 2, 1, "button", 6);
      \u0275\u0275domElementStart(13, "button", 7);
      \u0275\u0275domListener("click", function AnnotatedSnackbarComponent_Template_button_click_13_listener() {
        return ctx.dismiss.emit(ctx.item().id);
      });
      \u0275\u0275text(14, " \u2715 ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(15, AnnotatedSnackbarComponent_Conditional_15_Template, 1, 2, "div", 8);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275classProp("tone-success", ctx.item().tone === "success")("tone-info", ctx.item().tone === "info")("tone-warning", ctx.item().tone === "warning")("tone-error", ctx.item().tone === "error")("leaving", ctx.item().isLeaving);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.item().icon ? 2 : ctx.item().tone === "success" ? 3 : ctx.item().tone === "warning" ? 4 : ctx.item().tone === "error" ? 5 : 6);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.item().message);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item().annotation ? 10 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.item().actionLabel ? 12 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.item().duration > 0 ? 15 : -1);
    }
  }, styles: ["\n.annotated-snackbar[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 280px;\n  max-width: 390px;\n  padding: 0.65rem 0.8rem 0.78rem;\n  border-radius: 10px;\n  background-color: var(--%NS%snackbar-bg);\n  background: var(--%NS%snackbar-gradient);\n  color: #ffffff;\n  border: 1px solid rgba(147, 197, 253, 0.25);\n  box-shadow: 0 10px 26px rgba(6, 40, 99, 0.38);\n  overflow: hidden;\n  pointer-events: auto;\n  animation: _ngcontent-%COMP%_snackbar-enter 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.annotated-snackbar.leaving[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_snackbar-exit 0.2s ease forwards;\n}\n.annotated-snackbar.tone-success[_ngcontent-%COMP%]   .snackbar-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-success[_ngcontent-%COMP%]   .snackbar-timer-bar[_ngcontent-%COMP%] {\n  background: #ffffff;\n}\n.annotated-snackbar.tone-info[_ngcontent-%COMP%]   .snackbar-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-info[_ngcontent-%COMP%]   .snackbar-timer-bar[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.85);\n}\n.annotated-snackbar.tone-warning[_ngcontent-%COMP%] {\n  background-color: #d97706;\n  background:\n    linear-gradient(\n      93deg,\n      #f59e0b,\n      #d97706);\n  box-shadow: 0 8px 22px rgba(217, 119, 6, 0.28);\n}\n.annotated-snackbar.tone-warning[_ngcontent-%COMP%]   .snackbar-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-warning[_ngcontent-%COMP%]   .snackbar-timer-bar[_ngcontent-%COMP%] {\n  background: #ffffff;\n}\n.annotated-snackbar.tone-error[_ngcontent-%COMP%] {\n  background-color: #dc2626;\n  background:\n    linear-gradient(\n      93deg,\n      #f87171,\n      #dc2626);\n  box-shadow: 0 8px 22px rgba(220, 38, 38, 0.28);\n}\n.annotated-snackbar.tone-error[_ngcontent-%COMP%]   .snackbar-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-error[_ngcontent-%COMP%]   .snackbar-timer-bar[_ngcontent-%COMP%] {\n  background: #ffffff;\n}\n.snackbar-badge[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.snackbar-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.12rem;\n}\n.snackbar-message[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.3;\n}\n.snackbar-annotation[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: rgba(255, 255, 255, 0.88);\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.snackbar-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-shrink: 0;\n}\n.snackbar-action-btn[_ngcontent-%COMP%] {\n  padding: 0.24rem 0.55rem;\n  border-radius: 6px;\n  border: 1px solid rgba(255, 255, 255, 0.45);\n  background: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n.snackbar-action-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.3);\n  border-color: #ffffff;\n}\n.snackbar-close-btn[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  border: none;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.72rem;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.snackbar-close-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n}\n.snackbar-timer-bar[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  height: 3px;\n  width: 100%;\n  transform-origin: left;\n  animation-name: _ngcontent-%COMP%_snackbar-shrink;\n  animation-timing-function: linear;\n  animation-fill-mode: forwards;\n}\n@keyframes _ngcontent-%COMP%_snackbar-enter {\n  from {\n    opacity: 0;\n    transform: translateY(-12px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_snackbar-exit {\n  from {\n    opacity: 1;\n    transform: translateX(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateX(18px);\n  }\n}\n@keyframes _ngcontent-%COMP%_snackbar-shrink {\n  from {\n    transform: scaleX(1);\n  }\n  to {\n    transform: scaleX(0);\n  }\n}\n@media (max-width: 640px) {\n  .annotated-snackbar[_ngcontent-%COMP%] {\n    min-width: 0;\n    max-width: 100%;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=annotated-snackbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnotatedSnackbarComponent, [{
    type: Component,
    args: [{ selector: "app-annotated-snackbar", standalone: true, template: `
    <div
      class="annotated-snackbar"
      [class.tone-success]="item().tone === 'success'"
      [class.tone-info]="item().tone === 'info'"
      [class.tone-warning]="item().tone === 'warning'"
      [class.tone-error]="item().tone === 'error'"
      [class.leaving]="item().isLeaving"
      role="status"
      aria-live="polite"
    >
      <div class="snackbar-badge" aria-hidden="true">
        @if (item().icon) {
          <span>{{ item().icon }}</span>
        } @else if (item().tone === 'success') {
          <span>\u2713</span>
        } @else if (item().tone === 'warning') {
          <span>!</span>
        } @else if (item().tone === 'error') {
          <span>\u2715</span>
        } @else {
          <span>i</span>
        }
      </div>

      <div class="snackbar-body">
        <div class="snackbar-message">{{ item().message }}</div>
        @if (item().annotation) {
          <div class="snackbar-annotation">{{ item().annotation }}</div>
        }
      </div>

      <div class="snackbar-controls">
        @if (item().actionLabel) {
          <button
            type="button"
            class="snackbar-action-btn"
            (click)="action.emit(item().id)"
          >
            {{ item().actionLabel }}
          </button>
        }
        <button
          type="button"
          class="snackbar-close-btn"
          (click)="dismiss.emit(item().id)"
          aria-label="Dismiss notification"
        >
          \u2715
        </button>
      </div>

      @if (item().duration > 0) {
        <div
          class="snackbar-timer-bar"
          [style.animation-duration.ms]="item().duration"
        ></div>
      }
    </div>
  `, styles: ["/* src/app/shared/components/snackbar/annotated-snackbar.component.scss */\n.annotated-snackbar {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  min-width: 280px;\n  max-width: 390px;\n  padding: 0.65rem 0.8rem 0.78rem;\n  border-radius: 10px;\n  background-color: var(--snackbar-bg);\n  background: var(--snackbar-gradient);\n  color: #ffffff;\n  border: 1px solid rgba(147, 197, 253, 0.25);\n  box-shadow: 0 10px 26px rgba(6, 40, 99, 0.38);\n  overflow: hidden;\n  pointer-events: auto;\n  animation: snackbar-enter 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.annotated-snackbar.leaving {\n  animation: snackbar-exit 0.2s ease forwards;\n}\n.annotated-snackbar.tone-success .snackbar-badge {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-success .snackbar-timer-bar {\n  background: #ffffff;\n}\n.annotated-snackbar.tone-info .snackbar-badge {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-info .snackbar-timer-bar {\n  background: rgba(255, 255, 255, 0.85);\n}\n.annotated-snackbar.tone-warning {\n  background-color: #d97706;\n  background:\n    linear-gradient(\n      93deg,\n      #f59e0b,\n      #d97706);\n  box-shadow: 0 8px 22px rgba(217, 119, 6, 0.28);\n}\n.annotated-snackbar.tone-warning .snackbar-badge {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-warning .snackbar-timer-bar {\n  background: #ffffff;\n}\n.annotated-snackbar.tone-error {\n  background-color: #dc2626;\n  background:\n    linear-gradient(\n      93deg,\n      #f87171,\n      #dc2626);\n  box-shadow: 0 8px 22px rgba(220, 38, 38, 0.28);\n}\n.annotated-snackbar.tone-error .snackbar-badge {\n  background: rgba(255, 255, 255, 0.2);\n  color: #ffffff;\n  border-color: rgba(255, 255, 255, 0.35);\n}\n.annotated-snackbar.tone-error .snackbar-timer-bar {\n  background: #ffffff;\n}\n.snackbar-badge {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.snackbar-body {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.12rem;\n}\n.snackbar-message {\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: #ffffff;\n  line-height: 1.3;\n}\n.snackbar-annotation {\n  font-size: 0.72rem;\n  color: rgba(255, 255, 255, 0.88);\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.snackbar-controls {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  flex-shrink: 0;\n}\n.snackbar-action-btn {\n  padding: 0.24rem 0.55rem;\n  border-radius: 6px;\n  border: 1px solid rgba(255, 255, 255, 0.45);\n  background: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n  font-size: 0.7rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n.snackbar-action-btn:hover {\n  background: rgba(255, 255, 255, 0.3);\n  border-color: #ffffff;\n}\n.snackbar-close-btn {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  border: none;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.72rem;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.snackbar-close-btn:hover {\n  background: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n}\n.snackbar-timer-bar {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  height: 3px;\n  width: 100%;\n  transform-origin: left;\n  animation-name: snackbar-shrink;\n  animation-timing-function: linear;\n  animation-fill-mode: forwards;\n}\n@keyframes snackbar-enter {\n  from {\n    opacity: 0;\n    transform: translateY(-12px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes snackbar-exit {\n  from {\n    opacity: 1;\n    transform: translateX(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateX(18px);\n  }\n}\n@keyframes snackbar-shrink {\n  from {\n    transform: scaleX(1);\n  }\n  to {\n    transform: scaleX(0);\n  }\n}\n@media (max-width: 640px) {\n  .annotated-snackbar {\n    min-width: 0;\n    max-width: 100%;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=annotated-snackbar.component.css.map */\n"] }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }], dismiss: [{ type: Output, args: ["dismiss"] }], action: [{ type: Output, args: ["action"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnotatedSnackbarComponent, { className: "AnnotatedSnackbarComponent", filePath: "src/app/shared/components/snackbar/annotated-snackbar.component.ts", lineNumber: 69 });
})();

// src/app/shared/components/snackbar/snackbar-stack.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function SnackbarStackComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-annotated-snackbar", 2);
    \u0275\u0275listener("dismiss", function SnackbarStackComponent_Conditional_0_For_2_Template_app_annotated_snackbar_dismiss_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.snackbarService.dismiss($event));
    })("action", function SnackbarStackComponent_Conditional_0_For_2_Template_app_annotated_snackbar_action_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.snackbarService.triggerAction($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("item", item_r3);
  }
}
function SnackbarStackComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275repeaterCreate(1, SnackbarStackComponent_Conditional_0_For_2_Template, 1, 1, "app-annotated-snackbar", 1, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.snackbars());
  }
}
var SnackbarStackComponent = class _SnackbarStackComponent {
  snackbarService = inject(SnackbarService);
  snackbars = this.snackbarService.snackbars;
  static \u0275fac = function SnackbarStackComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SnackbarStackComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SnackbarStackComponent, selectors: [["app-snackbar-stack"]], decls: 1, vars: 1, consts: [["aria-label", "Action notifications", 1, "snackbar-ladder"], [3, "item"], [3, "dismiss", "action", "item"]], template: function SnackbarStackComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SnackbarStackComponent_Conditional_0_Template, 3, 0, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.snackbars().length > 0 ? 0 : -1);
    }
  }, dependencies: [AnnotatedSnackbarComponent], styles: ["\n.snackbar-ladder[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 4.5rem;\n  right: 1.25rem;\n  z-index: 9999;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  pointer-events: none;\n}\n@media (max-width: 640px) {\n  .snackbar-ladder[_ngcontent-%COMP%] {\n    top: 4rem;\n    left: 0.75rem;\n    right: 0.75rem;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=snackbar-stack.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SnackbarStackComponent, [{
    type: Component,
    args: [{ selector: "app-snackbar-stack", standalone: true, imports: [AnnotatedSnackbarComponent], template: `
    @if (snackbars().length > 0) {
      <div class="snackbar-ladder" aria-label="Action notifications">
        @for (item of snackbars(); track item.id) {
          <app-annotated-snackbar
            [item]="item"
            (dismiss)="snackbarService.dismiss($event)"
            (action)="snackbarService.triggerAction($event)"
          />
        }
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;27537a1e4dbb26aa;M:\\SBT NEW\\flight\\src\\app\\shared\\components\\snackbar\\snackbar-stack.component.ts */\n.snackbar-ladder {\n  position: fixed;\n  top: 4.5rem;\n  right: 1.25rem;\n  z-index: 9999;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  pointer-events: none;\n}\n@media (max-width: 640px) {\n  .snackbar-ladder {\n    top: 4rem;\n    left: 0.75rem;\n    right: 0.75rem;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=snackbar-stack.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SnackbarStackComponent, { className: "SnackbarStackComponent", filePath: "src/app/shared/components/snackbar/snackbar-stack.component.ts", lineNumber: 45 });
})();

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  themeService = inject(ThemeService);
  title = "MakeMyTrip Enterprise Travel Booking Portal";
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 3, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet")(1, "app-floating-scrollbar")(2, "app-snackbar-stack");
    }
  }, dependencies: [RouterOutlet, FloatingScrollbarComponent, SnackbarStackComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet, FloatingScrollbarComponent, SnackbarStackComponent], template: "<router-outlet />\n<app-floating-scrollbar />\n<app-snackbar-stack />\n\n", styles: ["/* src/app/app.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 14 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# debugId=aefd1978-4935-52ea-854e-61b7e0bb7558
//# sourceMappingURL=main.js.map
