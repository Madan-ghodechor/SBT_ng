export const environment = {
  production: false,
  env: 'development' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: true,
  apiUrl: 'http://localhost:8080/api/v1',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  flightApiBaseUrl: 'https://www.nirixak.com/testuapi/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal (Dev)',
  themeColor: 'purple' as 'default' | 'burgundy' | 'emerald' | 'indigo' | 'purple',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 60
};

