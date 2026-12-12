# Enterprise MakeMyTrip (MMT) Travel Booking Portal

A scalable, production-ready travel booking portal architecture built with **Angular (Standalone Components, Signals, Reactive Forms), TypeScript, SCSS, and Lazy Loaded Feature Routes**.

---

## Architecture Overview

```text
flight/ (travel-portal)
├── src/
│   ├── app/
│   │   ├── core/                           # Application-wide singletons, guards, interceptors, models
│   │   │   ├── constants/                  # API endpoints and application constants
│   │   │   ├── guards/                     # Functional route guards (authGuard, adminGuard)
│   │   │   ├── interceptors/               # HTTP Interceptors (auth, error, api-url)
│   │   │   ├── models/                     # User, API response & pagination models
│   │   │   └── services/                   # Auth, API, Storage, and Notification services
│   │   │
│   │   ├── shared/                         # Common UI elements, directives, pipes, utils
│   │   │   ├── components/                 # Navbar, Footer, Spinner, Modal, Dialog, PriceCard
│   │   │   ├── directives/                 # ClickOutside, ImageFallback directives
│   │   │   ├── models/                     # Common location, airport, search criteria interfaces
│   │   │   ├── pipes/                      # CurrencyFormat, Duration, DateFormat pipes
│   │   │   └── utils/                      # Date, Format, and Reactive Form validators
│   │   │
│   │   ├── layouts/                        # Strictly separated layout wrappers
│   │   │   ├── customer-layout/            # Customer shell (Navbar, Main Content, Footer)
│   │   │   └── admin-layout/               # Admin dashboard shell (Sidebar, Topbar, Content)
│   │   │
│   │   ├── features/                       # Lazy-loaded customer business modules
│   │   │   ├── home/                       # Landing page with service switcher
│   │   │   ├── flights/                    # Flight search, results, details, passenger form
│   │   │   │   ├── flight-search/
│   │   │   │   ├── flight-results/
│   │   │   │   ├── flight-details/
│   │   │   │   ├── passenger-details/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── hotels/                     # Hotel search, results, room details
│   │   │   │   ├── hotel-search/
│   │   │   │   ├── hotel-results/
│   │   │   │   ├── hotel-details/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── booking/                    # Booking review & trip insurance selection
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── payments/                   # Payment gateway methods (UPI, Card, NetBanking)
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── my-trips/                   # Customer bookings list and e-ticket viewer
│   │   │   ├── authentication/             # Login, Register, Forgot Password
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── forgot-password/
│   │   │   └── offers/                     # Promo codes & discount campaigns
│   │   │
│   │   ├── admin/                          # Lazy-loaded Admin portal (/admin/*)
│   │   │   ├── dashboard/                  # Key KPIs and revenue charts
│   │   │   ├── bookings/                   # Comprehensive transaction list
│   │   │   ├── users/                      # User account management
│   │   │   ├── hotels/                     # Hotel property inventory
│   │   │   ├── flights/                    # Airline schedules & routes
│   │   │   ├── reports/                    # Financial and tax export reports
│   │   │   ├── models/
│   │   │   └── services/
│   │   │
│   │   ├── app.component.ts                # Root application component
│   │   ├── app.component.html              # Top-level <router-outlet />
│   │   ├── app.component.scss
│   │   ├── app.config.ts                   # Angular application providers & HTTP interceptors
│   │   └── app.routes.ts                   # Master routing configuration with lazy routes
│   │
│   ├── assets/                             # Static brand assets
│   │   ├── banners/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── environments/                       # Environment configuration
│   │   ├── environment.ts                  # Production API settings
│   │   └── environment.development.ts      # Local development (Spring Boot / Node.js)
│   │
│   ├── styles.scss                         # Global SCSS resets, CSS variables & typography
│   ├── index.html
│   └── main.ts                             # Application bootstrapping
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## Key Architectural Decisions

1. **Standalone Components**: Every component, directive, and pipe is 100% standalone with zero `NgModule` bloat.
2. **Fine-Grained Signals**:
   - `AuthService` manages `currentUser`, `isAuthenticated`, and `isAdmin` using `signal()` and `computed()`.
   - Feature services (`FlightService`, `HotelService`, `BookingService`, `PaymentService`, `NotificationService`) expose reactive signals for search states, selections, and loaders.
   - Shared components like `ModalComponent` and `LoadingSpinnerComponent` utilize modern signal inputs (`input()`) and outputs (`output()`).
3. **Lazy Loading by Route**: All features (`/flights`, `/hotels`, `/booking`, `/payments`, `/my-trips`, `/auth`, `/offers`, and `/admin`) are split into independent lazy chunks.
4. **Layout Decoupling**: Customer and Admin areas are completely isolated with dedicated layout wrappers.
5. **Backend Ready**: Ready for direct REST / Spring Boot or Node.js integration via `API_ENDPOINTS`, strongly typed `ApiService`, and HTTP interceptors for automatic JWT attachment and centralized error handling.

---

## Running the Application

### 1. Navigate to the project directory:
```bash
cd flight
```

### 2. Start the local development server:
```bash
npm start
# or
ng serve
```
Open `http://localhost:4200/` in your browser.

### 3. Development Build:
```bash
ng build --configuration dev
# or
npm run build:dev
```

### 4. Production Build:
```bash
ng build --configuration production
# or
npm run build:prod
```
Build output is generated into `dist/flight`.
