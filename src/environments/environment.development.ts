export const environment = {
  production: false,
  env: 'test' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: true,
  bookApi: false,
  apiUrl: 'http://localhost:8080/api/v1',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal (Dev)',
  themeColor: 'indigo' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple' | 'gold',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 60
};

