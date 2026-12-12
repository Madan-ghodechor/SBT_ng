export const environment = {
  production: true,
  env: 'production' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: false,
  apiUrl: '/api/v1',
  flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  // flightApiBaseUrl: 'https://www.nirixak.com/testuapi/api/flights',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal',
  themeColor: 'emerald' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 30
};

