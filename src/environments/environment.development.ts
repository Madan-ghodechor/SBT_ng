export const environment = {
  production: false,
  env: 'development' as 'production' | 'test' | 'demo' | 'development',
  showTestButtons: true,
  apiUrl: 'http://localhost:8080/api/v1', // Java Spring Boot or Node.js backend
  // flightApiBaseUrl: 'https://www.nirixak.com/uapi/api/flights',
  flightApiBaseUrl: 'https://www.nirixak.com/testuapi/api/flights',
  // flightApiBaseUrl: 'http://localhost:3000/api/flights',
  appName: 'MakeMyTrip Enterprise Travel Portal (Dev)',
  defaultCurrency: 'INR',
  sessionTimeoutMinutes: 60
};

