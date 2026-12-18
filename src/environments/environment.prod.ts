export const environment = {
  production: true,
  env: 'production' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: false,
  bookApi: false,
  apiUrl: '/api/v1',
  flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal',
  themeColor: 'burgundy' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple' | 'gold',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 30
};
