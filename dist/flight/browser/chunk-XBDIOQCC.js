import {
  environment
} from "./chunk-4G7NO3WO.js";
import {
  Injectable,
  __spreadProps,
  __spreadValues,
  effect,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-R7SIHSNF.js";

// src/app/core/services/theme.service.ts
var ThemeService = class _ThemeService {
  THEME_STORAGE_KEY = "sbt_app_theme";
  currentTheme = signal(
    "light",
    ...ngDevMode ? [{ debugName: "currentTheme" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentThemeColor = signal(
    environment.themeColor ?? "default",
    ...ngDevMode ? [{ debugName: "currentThemeColor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    const saved = typeof window !== "undefined" && localStorage.getItem(this.THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      this.currentTheme.set(saved);
    }
    effect(() => {
      const theme = this.currentTheme();
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", theme);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem(this.THEME_STORAGE_KEY, theme);
      }
    });
    effect(() => {
      const themeColor = this.currentThemeColor();
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme-color", themeColor);
      }
    });
  }
  toggleTheme() {
    this.currentTheme.update((t) => t === "light" ? "dark" : "light");
  }
  setTheme(theme) {
    this.currentTheme.set(theme);
  }
  setThemeColor(themeColor) {
    this.currentThemeColor.set(themeColor);
  }
  static \u0275fac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/core/services/snackbar.service.ts
var SnackbarService = class _SnackbarService {
  maxStackSize = 5;
  defaultDurationMs = 3500;
  exitAnimationMs = 200;
  timers = /* @__PURE__ */ new Map();
  _snackbars = signal(
    [],
    ...ngDevMode ? [{ debugName: "_snackbars" }] : (
      /* istanbul ignore next */
      []
    )
  );
  snackbars = this._snackbars.asReadonly();
  /** Show a new annotated snackbar in the ladder stack with its own auto-dismiss timer. */
  show(options) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const duration = options.duration ?? this.defaultDurationMs;
    const item = __spreadProps(__spreadValues({}, options), {
      id,
      tone: options.tone ?? "success",
      duration,
      createdAt: Date.now()
    });
    this._snackbars.update((items) => {
      const next = [...items, item];
      if (next.length > this.maxStackSize) {
        const overflow = next.slice(0, next.length - this.maxStackSize);
        for (const old of overflow) {
          this.clearTimer(old.id);
        }
        return next.slice(next.length - this.maxStackSize);
      }
      return next;
    });
    if (duration > 0) {
      const timer = setTimeout(() => {
        this.dismiss(id);
      }, duration);
      this.timers.set(id, timer);
    }
    return id;
  }
  /** Convenience helper for completed user actions. */
  action(message, annotation, options) {
    return this.show(__spreadValues({
      tone: "success",
      message,
      annotation
    }, options));
  }
  /** Trigger the optional action callback and dismiss the snackbar. */
  triggerAction(id) {
    const target = this._snackbars().find((s) => s.id === id);
    target?.onAction?.();
    this.dismiss(id);
  }
  /** Dismiss a single snackbar by id with a brief exit animation. */
  dismiss(id) {
    this.clearTimer(id);
    const exists = this._snackbars().some((s) => s.id === id && !s.isLeaving);
    if (!exists)
      return;
    this._snackbars.update((items) => items.map((s) => s.id === id ? __spreadProps(__spreadValues({}, s), { isLeaving: true }) : s));
    setTimeout(() => {
      this._snackbars.update((items) => items.filter((s) => s.id !== id));
    }, this.exitAnimationMs);
  }
  clearAll() {
    for (const id of this.timers.keys()) {
      this.clearTimer(id);
    }
    this._snackbars.set([]);
  }
  clearTimer(id) {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
  static \u0275fac = function SnackbarService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SnackbarService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SnackbarService, factory: _SnackbarService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SnackbarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/core/services/notification.service.ts
var NotificationService = class _NotificationService {
  _notifications = signal(
    [],
    ...ngDevMode ? [{ debugName: "_notifications" }] : (
      /* istanbul ignore next */
      []
    )
  );
  notifications = this._notifications.asReadonly();
  show(type, message, title, duration = 4e3) {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const notification = { id, type, title, message, duration };
    this._notifications.update((items) => [...items, notification]);
    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }
  }
  success(message, title) {
    this.show("success", message, title);
  }
  error(message, title) {
    this.show("error", message, title, 6e3);
  }
  warning(message, title) {
    this.show("warning", message, title);
  }
  info(message, title) {
    this.show("info", message, title);
  }
  dismiss(id) {
    this._notifications.update((items) => items.filter((n) => n.id !== id));
  }
  clear() {
    this._notifications.set([]);
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ThemeService,
  SnackbarService,
  NotificationService
};
//# debugId=b84c216c-2071-5133-b8bf-44be8de9d152
//# sourceMappingURL=chunk-XBDIOQCC.js.map
