import { Injectable, computed, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

export type AppEnvironment = 'production' | 'test' | 'demo' | 'development';

@Injectable({
  providedIn: 'root'
})
export class EnvironmentService {
  /**
   * The current active environment ('production' | 'test' | 'demo' | 'development')
   */
  readonly currentEnv = signal<AppEnvironment>(this.detectRuntimeEnvironment());

  /**
   * Manual override flag to force test/demo UI visibility (null = auto)
   */
  readonly testModeOverride = signal<boolean | null>(this.getStoredTestModeOverride());

  /**
   * True if running in production
   */
  readonly isProduction = computed(() => this.currentEnv() === 'production');

  /**
   * True if running in test environment
   */
  readonly isTest = computed(() => this.currentEnv() === 'test');

  /**
   * True if running in demo environment
   */
  readonly isDemo = computed(() => this.currentEnv() === 'demo');

  /**
   * True if running in local development
   */
  readonly isDevelopment = computed(() => this.currentEnv() === 'development');

  /**
   * Master boolean indicating whether test buttons / debug UI should be shown.
   * Uses an explicit runtime override when set, otherwise the build environment flag.
   */
  readonly showTestButtons = computed(() => {
    // 1. Check explicit manual override if set
    const override = this.testModeOverride();
    if (override !== null) {
      return override;
    }

    // The build flag is authoritative. Environment detection is used only as a
    // fallback for builds that do not define the flag.
    const configuredValue = (environment as any)?.showTestButtons;
    if (typeof configuredValue === 'boolean') {
      return configuredValue;
    }

    const env = this.currentEnv();
    return env === 'test' || env === 'demo' || env === 'development';
  });

  constructor() {
    this.checkUrlOverrides();
  }

  /**
   * Sets the active environment dynamically at runtime
   */
  setEnvironment(env: AppEnvironment): void {
    this.currentEnv.set(env);
    // A manually forced test-button setting must not leak across environments.
    this.testModeOverride.set(null);
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem('APP_ACTIVE_ENV', env);
      window.sessionStorage.removeItem('APP_SHOW_TEST_BUTTONS');
    }
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.delete('test');
      params.delete('testMode');
      params.delete('demo');
      const query = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
    }
  }

  /**
   * Toggle test buttons on/off manually at runtime
   */
  toggleTestButtons(): boolean {
    const nextVal = !this.showTestButtons();
    this.testModeOverride.set(nextVal);
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem('APP_SHOW_TEST_BUTTONS', String(nextVal));
    }
    return nextVal;
  }

  /**
   * Detects the runtime environment by checking URL hostname, query parameters, and environment config
   */
  private detectRuntimeEnvironment(): AppEnvironment {
    if (typeof window === 'undefined') {
      return (environment as any)?.env || (environment.production ? 'production' : 'development');
    }

    // 1. Session Storage Override (persisted within current browser tab)
    const storedEnv = window.sessionStorage?.getItem('APP_ACTIVE_ENV') as AppEnvironment | null;
    if (storedEnv && ['production', 'test', 'demo', 'development'].includes(storedEnv)) {
      return storedEnv;
    }

    // 2. Query Parameter Override (e.g. ?env=demo, ?env=test, ?env=dev, ?env=prod)
    const urlParams = new URLSearchParams(window.location.search);
    const qEnv = urlParams.get('env')?.toLowerCase();
    if (qEnv === 'demo') return 'demo';
    if (qEnv === 'test') return 'test';
    if (qEnv === 'dev' || qEnv === 'development') return 'development';
    if (qEnv === 'prod' || qEnv === 'production') return 'production';

    // 3. Hostname Detection (automatic detection during runtime)
    const hostname = window.location.hostname.toLowerCase();

    // Local development
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
      return 'development';
    }

    // Demo environments
    if (hostname.includes('demo') || hostname.includes('preview')) {
      return 'demo';
    }

    // Test / Staging / QA / UAT environments
    if (
      hostname.includes('test') ||
      hostname.includes('stage') ||
      hostname.includes('staging') ||
      hostname.includes('qa') ||
      hostname.includes('uat')
    ) {
      return 'test';
    }

    // 4. Fallback to Angular build environment config
    if ((environment as any)?.env) {
      return (environment as any).env;
    }

    return environment.production ? 'production' : 'development';
  }

  /**
   * Read stored test mode toggle override
   */
  private getStoredTestModeOverride(): boolean | null {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const item = window.sessionStorage.getItem('APP_SHOW_TEST_BUTTONS');
    if (item === 'true') return true;
    if (item === 'false') return false;
    return null;
  }

  /**
   * Inspect URL search params for quick test flags (e.g. ?testMode=true or ?test=1)
   */
  private checkUrlOverrides(): void {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('test') || params.has('testMode') || params.get('demo') === 'true') {
      this.testModeOverride.set(true);
    }
  }
}
