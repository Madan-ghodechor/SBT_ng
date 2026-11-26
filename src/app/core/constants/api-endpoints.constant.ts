export const FLIGHT_API_BASE_URL = 'https://www.nirixak.com/uapi/api/flights';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    ME: '/auth/me'
  },
  FLIGHTS: {
    SEARCH_FLIGHTS_NEW: '/searchFlights_new',
    SEARCH_PRICES: '/searchPrices',
    VIEW_PRICES: '/searchPrices',
    MAKE_PRICE_REQUEST: '/makePriceRequest',
    MAKE_FINAL_PRICE_REQUEST: '/makeFinalPriceRequest',
    GET_TICKET_DATA: '/getTicketData',
    SEAT_MAP_REQUEST: '/seatMapRequest',
    GENERATE_KEYS: '/generateKeys',
    CANCELLATIONS_POLICIES: '/cancellationsPolicies',
    SEARCH: '/flights/search',
    DETAILS: (id: string | number) => `/flights/${id}`,
    SEAT_MAP: (id: string | number) => `/flights/${id}/seats`,
    AIRPORTS: '/flights/airports',
    POPULAR_ROUTES: '/flights/popular-routes'
  },
  HOTELS: {
    SEARCH: '/hotels/search',
    DETAILS: (id: string | number) => `/hotels/${id}`,
    ROOMS: (id: string | number) => `/hotels/${id}/rooms`,
    CITIES: '/hotels/cities'
  },
  BOOKINGS: {
    CREATE: '/bookings',
    GET_BY_ID: (id: string | number) => `/bookings/${id}`,
    MY_TRIPS: '/bookings/my-trips',
    CANCEL: (id: string | number) => `/bookings/${id}/cancel`
  },
  PAYMENTS: {
    INITIATE: '/payments/initiate',
    VERIFY: '/payments/verify',
    STATUS: (transactionId: string) => `/payments/${transactionId}/status`
  },
  OFFERS: {
    LIST: '/offers',
    VALIDATE_COUPON: '/offers/validate'
  },
  ADMIN: {
    STATS: '/admin/stats',
    BOOKINGS: '/admin/bookings',
    USERS: '/admin/users',
    FLIGHTS: '/admin/flights',
    HOTELS: '/admin/hotels',
    REPORTS: '/admin/reports'
  }
} as const;

