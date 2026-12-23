export const environment = {
  production: false,
  env: 'demo' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: false,
  bookApi: false,
  apiUrl: 'http://localhost:8080/api/v1',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal (Dev)',
  themeColor: 'indigo' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple' | 'gold' | 'charcoal-crimson',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 60
};