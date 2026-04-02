// OpenWeather service for loading weather data used across the app
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE = "https://api.openweathermap.org";

// Shared fetch helper that throws an error if the API response is not successful
async function fetchJson(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status}`);
  }

  return res.json();
}

// Converts a location search string into latitude and longitude coordinates
export async function getCoords(locationQuery) {
  const q = encodeURIComponent(locationQuery);

  return fetchJson(
    `${BASE}/geo/1.0/direct?q=${q}&limit=1&appid=${API_KEY}`
  );
}

// Loads the current weather for the given coordinates
export async function getCurrentWeather(lat, lon) {
  return fetchJson(
    `${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=en&appid=${API_KEY}`
  );
}

// Loads the forecast weather data for the given coordinates
export async function getForecast(lat, lon) {
  return fetchJson(
    `${BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=en&appid=${API_KEY}`
  );
}

// Combines geocoding, current weather, and forecast into one response for a location
export async function getWeatherBundle(locationQuery = "Mile End,GB") {
  const matches = await getCoords(locationQuery);

  if (!matches.length) {
    throw new Error("Location not found");
  }

  const { lat, lon, name, country } = matches[0];

  const [current, forecast] = await Promise.all([
    getCurrentWeather(lat, lon),
    getForecast(lat, lon),
  ]);

  return {
    location: { name, country, lat, lon },
    current,
    forecast,
  };
}

// Formats a forecast timestamp into an hour label adjusted for the location's timezone
function formatHour(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);

  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    hour12: true,
    timeZone: "UTC",
  })
    .format(date)
    .replace(" ", "");
}

// Formats a forecast timestamp into a short weekday label
function formatDay(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    timeZone: "UTC",
  }).format(date);
}

function pickDailyRows(list) {
  const byDay = new Map();

  for (const item of list) {
    const dayKey = item.dt_txt.slice(0, 10);

    if (!byDay.has(dayKey)) {
      byDay.set(dayKey, []);
    }

    byDay.get(dayKey).push(item);
  }

  return Array.from(byDay.values())
    .slice(0, 5)
    .map((entries, index) => {
      const noonish =
        entries.find((entry) => entry.dt_txt.includes("12:00:00")) || entries[0];

      const dayMin = Math.min(...entries.map((entry) => entry.main.temp_min));
      const dayMax = Math.max(...entries.map((entry) => entry.main.temp_max));

      return {
        day: index === 0 ? "Today" : formatDay(noonish.dt),
        desc: noonish.weather?.[0]?.description ?? "",
        icon: noonish.weather?.[0]?.icon ?? "01d",
        temps: `${Math.round(dayMin)}° | ${Math.round(dayMax)}°`,
      };
    });
}

// Reshapes the raw API into the simpler weather format used by the UI
export function normalizeWeather(bundle) {
  const { current, forecast, location } = bundle;
  const tz = current.timezone ?? 0;

  return {
    locationName: location.name,
    currentTemp: Math.round(current.main.temp),
    tempMin: Math.round(current.main.temp_min),
    tempMax: Math.round(current.main.temp_max),
    visibilityKm: (current.visibility / 1000).toFixed(0),
    humidity: current.main.humidity,
    windKmh: (current.wind.speed * 3.6).toFixed(1),
    currentIcon: current.weather?.[0]?.icon ?? "01d",
    currentDesc: current.weather?.[0]?.description ?? "",

    hourly: forecast.list.slice(0, 5).map((item, index) => ({
      time: index === 0 ? "Now" : formatHour(item.dt, tz),
      temp: Math.round(item.main.temp),
      icon: item.weather?.[0]?.icon ?? "01d",
      desc: item.weather?.[0]?.description ?? "",
    })),

    daily: pickDailyRows(forecast.list),
  };
}