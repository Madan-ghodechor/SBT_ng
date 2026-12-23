export const environment = {
  production: true,
  env: 'production' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: false,
  bookApi: false,
  apiUrl: '/api/v1',
  flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  // flightApiBaseUrl: 'https://www.nirixak.com/testuapi/api/flights',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal',
  themeColor: 'charcoal-crimson' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple' | 'gold' | 'charcoal-crimson',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 30
};

