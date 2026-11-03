export const APP_CONSTANTS = {
  STORAGE_KEYS: {
    AUTH_TOKEN: 'ttp_auth_token',
    REFRESH_TOKEN: 'ttp_refresh_token',
    USER_PROFILE: 'ttp_user_profile',
    RECENT_SEARCHES: 'ttp_recent_searches',
    SELECTED_CURRENCY: 'ttp_currency'
  },
  DATE_FORMATS: {
    API_DATE: 'YYYY-MM-DD',
    DISPLAY_DATE: 'dd MMM, yyyy',
    DISPLAY_DATE_TIME: 'dd MMM yyyy, hh:mm a',
    DAY_DATE: 'EEE, dd MMM'
  },
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 20, 50]
  },
  CURRENCIES: ['INR', 'USD', 'EUR', 'GBP', 'AED'] as const,
  DEFAULT_CURRENCY: 'INR'
} as const;

