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
  themeColor: 'gold' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple' | 'gold',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 30
};

