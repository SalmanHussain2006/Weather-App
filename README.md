# 🚗 DriveWeather — Driver-Focused Weather App

A React web application designed to help drivers make safe, informed decisions about their journeys based on real-time weather conditions. Built with a glanceable, low-cognitive-load interface tailored specifically for drivers of passenger vehicles, large-profile vehicles (LPVs), and two-wheeled vehicles.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Vehicle Profiles](#vehicle-profiles)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Design Principles](#design-principles)
- [Team](#team)

---

## Overview

DriveWeather translates raw weather data into **actionable driving guidance**. Rather than showing generic forecasts, the app communicates driving-specific risks — ice, aquaplaning likelihood, crosswind danger, visibility levels — so drivers can decide whether to start, delay, reroute, or cancel a journey in seconds.

Key insight from our research: **57% of surveyed drivers have experienced an accident**, with weather (ice, fog, heavy rain) as the leading contributing factor. This app is designed to reduce that statistic.

---

## Features

### Home Screen
- **Current conditions at a glance** — large temperature display, weather icon, and location shown immediately on launch
- **4-hour hourly forecast strip** — scrollable cards showing temperature and condition icons for the next 4 hours
- **Interactive weather radar map** — dark-to-light colour scale showing precipitation intensity in real time; centred on the user's current location
- **Driving Risk Badge** — colour-coded LOW / MEDIUM / HIGH risk rating derived from current conditions
- **Start Planning button** — one-tap access to route-based journey planning

### Journey Planning
- **Route-based weather overlay** — weather conditions visualised along a planned route, not just at a single point
- **Hazard summaries** — plain-language alerts such as *"High risk: low visibility after rainfall"*
- **Vehicle-specific risk assessment** — warnings calibrated to the selected vehicle type (see Vehicle Profiles below)
- **Saved locations** — Home, Work, School shortcuts for quick departure-point selection

### Alerts & Notifications
- **Severe condition alerts** — push notifications for dangerous conditions (ice, heavy rain, fog, high winds)
- **Customisable alert thresholds** — users can opt into alerts for specific conditions only
- **Non-intrusive design** — alerts are glanceable and do not require interaction while driving

### Detailed Forecast (Pull-Down Panel)
- Extended forecast beyond 4 hours, accessible by pulling down the top panel
- Humidity, wind speed, visibility, and precipitation intensity metrics
- Contextual tips (e.g. *"Aim to travel during daylight hours for better visibility"*)

---

## Vehicle Profiles

Users select their vehicle type on first launch. The app adjusts its risk calculations and tips accordingly.

| Profile | Key Risks Highlighted |
|---|---|
| **Passenger Vehicle** (cars, small cars) | Aquaplaning risk, sudden weather changes, reduced stopping distance in rain |
| **Large-Profile Vehicle** (buses, trucks, coaches) | Crosswind warnings on exposed roads/bridges, extended stopping distance in rain/ice, cargo safety |
| **Two-Wheeled Vehicle** (bikes, motorbikes) | Tyre grip on wet surfaces, visor fogging, wind gust alerts near large vehicles |

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm or yarn
- A weather API key (see [API Integration](#api-integration))

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/drive-weather.git
cd drive-weather

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

### Environment Variables

Add the following to your `.env` file:

```env
REACT_APP_WEATHER_API_KEY=your_api_key_here
REACT_APP_WEATHER_API_BASE_URL=https://api.yourweatherprovider.com/v1
```

### Running the App

```bash
# Start the development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

The app will be available at `http://localhost:3000`.

---

## Project Structure

```
drive-weather/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── HomeScreen/
│   │   │   ├── WeatherHeader.jsx        # Current temp + location display
│   │   │   ├── HourlyForecastStrip.jsx  # 4-hour scrollable card strip
│   │   │   ├── DrivingRiskBadge.jsx     # LOW/MEDIUM/HIGH risk indicator
│   │   │   └── RadarMap.jsx             # Interactive weather overlay map
│   │   ├── JourneyPlanning/
│   │   │   ├── RouteInput.jsx           # Origin/destination inputs
│   │   │   ├── RouteWeatherOverlay.jsx  # Weather along route
│   │   │   └── HazardSummary.jsx        # Plain-language risk summary
│   │   ├── Alerts/
│   │   │   ├── AlertBanner.jsx          # In-app severe condition banners
│   │   │   └── AlertSettings.jsx        # Customisable alert preferences
│   │   ├── ForecastPanel/
│   │   │   └── DetailedForecast.jsx     # Pull-down extended forecast
│   │   └── shared/
│   │       ├── WeatherIcon.jsx          # Custom simplified weather icons
│   │       └── VehicleSelector.jsx      # Vehicle profile picker
│   ├── hooks/
│   │   ├── useWeatherData.js            # Fetches and caches weather API data
│   │   ├── useLocation.js               # Geolocation with user permission
│   │   └── useDrivingRisk.js            # Risk calculation logic per vehicle type
│   ├── utils/
│   │   ├── riskCalculator.js            # Converts weather data to risk scores
│   │   └── weatherHelpers.js            # Unit conversions, condition labels
│   ├── constants/
│   │   └── vehicleProfiles.js           # Risk thresholds per vehicle type
│   ├── App.jsx
│   └── index.js
├── .env.example
├── package.json
└── README.md
```

---

## API Integration

The app requires a weather data provider that supports:

- **Current conditions** — temperature, precipitation, wind speed, visibility, humidity
- **Hourly forecasts** — at minimum 4 hours ahead; ideally 24 hours
- **Radar/precipitation tiles** — for the map overlay
- **Route-based queries** — weather at multiple waypoints along a route

Recommended providers (any of the following will work):

- [Open-Meteo](https://open-meteo.com/) — free tier available
- [OpenWeatherMap](https://openweathermap.org/api) — widely used, free tier available
- [Tomorrow.io](https://www.tomorrow.io/) — strong driving/route forecast support

All API calls are handled in `src/hooks/useWeatherData.js`. To swap providers, update the `fetchCurrentWeather` and `fetchHourlyForecast` functions in that file.

---

## Design Principles

This interface was designed from the ground up based on a **60-person driver questionnaire** and competitive analysis. The guiding principles are:

**Glanceability first** — 90% of surveyed drivers prefer a minimal or balanced home screen. Information must be readable in under 3 seconds without interaction.

**Risk over raw data** — Drivers need to know *what the weather means for their drive*, not just the temperature. The app translates conditions into driving risk wherever possible.

**Large text and icons** — 43% of users prefer big numbers and icons when in a rush. No small print on primary screens.

**Low cognitive load** — Graphs are hidden by default (only 3% wanted them during a rush). Cards and chips are the primary display format.

**Distraction-free compliance** — The UI is designed in accordance with hands-free driving legislation. No interaction is required to read key information on the home screen.

**Colour-coded hazard levels:**

| Colour | Risk Level | Meaning |
|--------|------------|---------|
| 🟢 Green | LOW | Safe to drive, no significant hazards |
| 🟡 Amber | MEDIUM | Drive with caution; some hazard present |
| 🔴 Red | HIGH | Significant risk; consider delaying journey |

---

## Team

| Name | Role |
|------|------|
| Ahmad Rashed Ahmadzai | Home page development, multi-page navigation, testing |
| Hakim Lubwama Mabike | Secondary pages, API integration, video production |
| Zachariah Zergoug | Secondary pages, API configuration, UI design |
| Salman Hussain | Buttons & widgets, dynamic API-driven features, testing |
| Mohammad Sabur Ali Mahdi | JavaScript functionality, dynamic features, video processing |

---

## Licence

This project was produced as part of a university GUI design assignment. All rights reserved by the team.