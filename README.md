# SkyPulse - Real-Time Weather App

A clean, minimal weather application that delivers real-time conditions and a 5-day forecast for any city worldwide, or your current location via the browser's Geolocation API.

> **Note:** This project was developed as part of an internship task.

---

## Features

- **City search** — look up current weather for any city in the world
- **Geolocation** — one-click detection of your current location using the browser API
- **Current conditions** — temperature, feels-like, humidity, wind speed, and weather description
- **5-day forecast** — daily high/low temperatures with weather icons
- **Responsive UI** — works across desktop and mobile viewports

---

## Tech Stack

| Layer    | Technology                                                                 |
|----------|----------------------------------------------------------------------------|
| Frontend | React 19, CSS3 (custom, no UI library)                                     |
| Backend  | Node.js, Express 5                                                         |
| Weather  | [Open-Meteo](https://open-meteo.com/) (free, no API key required)          |
| Geocoding| [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/)          |
| Reverse Geocoding | [BigDataCloud](https://www.bigdatacloud.com/geocoding-apis/free-reverse-geocode-to-city-api) (free tier) |

---

## Project Structure

```
skypulse/
├── client/                  # React frontend (Create React App)
│   ├── src/
│   │   ├── App.js           # Main component — search, locate, weather display
│   │   └── App.css          # All styles (dark theme, responsive)
│   └── package.json
│
└── server/                  # Express backend
│   ├── index.js             # API server — geocoding, weather fetch, reverse geocode
│    └── package.json
└──README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+

### 1. Clone the repository

```bash
git clone https://github.com/amansaikrishna/skypulse.git
cd skypulse
```

### 2. Start the backend server

```bash
cd server
npm install
node index.js
```

The server starts at `http://localhost:5000`.

### 3. Start the frontend

Open a new terminal:

```bash
cd client
npm install
npm start
```

The app opens at `http://localhost:3000`.

---

## API Reference

### `GET /weather`

Returns current weather and 5-day forecast for a given location.

**Query parameters (use one):**

| Parameter | Type   | Description                        |
|-----------|--------|------------------------------------|
| `city`    | string | City name (e.g. `?city=London`)    |
| `lat`     | number | Latitude (used with `lon`)         |
| `lon`     | number | Longitude (used with `lat`)        |

**Example request:**

```
GET http://localhost:5000/weather?city=Tokyo
```

**Example response:**

```json
{
  "name": "Tokyo",
  "country": "JP",
  "weather": {
    "current": {
      "temperature_2m": 27.4,
      "apparent_temperature": 29.1,
      "relative_humidity_2m": 72,
      "wind_speed_10m": 14.2,
      "weather_code": 2
    },
    "daily": {
      "time": ["2025-05-25", "..."],
      "temperature_2m_max": [29.0, "..."],
      "temperature_2m_min": [22.1, "..."],
      "weather_code": [2, "..."]
    }
  }
}
```

**Error response:**

```json
{ "error": "City not found. Please try another name." }
```

---

## WMO Weather Code Mapping

The app maps [WMO weather interpretation codes](https://open-meteo.com/en/docs#weathervariables) to icons and descriptions:

| Code Range | Description     | Icon |
|------------|-----------------|------|
| 0          | Clear Sky        | ☀️   |
| 1–2        | Partly Cloudy    | 🌤️  |
| 3          | Overcast         | ☁️   |
| 45–49      | Foggy            | 🌫️  |
| 50–59      | Drizzle          | 🌦️  |
| 60–69      | Rainy            | 🌧️  |
| 70–79      | Snowy            | ❄️   |
| 80–84      | Rain Showers     | 🌧️  |
| 85–94      | Snow Showers     | 🌨️  |
| 95–99      | Thunderstorm     | ⛈️  |

---

## External APIs Used

All APIs are free and require no API key.

- **Open-Meteo Forecast:** `https://api.open-meteo.com/v1/forecast`
- **Open-Meteo Geocoding:** `https://geocoding-api.open-meteo.com/v1/search`
- **BigDataCloud Reverse Geocoding:** `https://api.bigdatacloud.net/data/reverse-geocode-client`

---

## License

MIT License.
