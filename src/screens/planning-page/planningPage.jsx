// Planning page showing current weather summary
import styles from "./styleplanningPage.module.css";
import snow from "../../assets/icons/snow.svg";
import Indicator from "../../components/indicator/Indicator";

import daySunnyIcon from "../../assets/images/day-sunny.png";
import sunnyCloudyIcon from "../../assets/images/sunny-cloudy.png";
import dayCloudyIcon from "../../assets/images/day-cloudy.png";
import heavyRainIcon from "../../assets/images/heavy-rain.png";
import lightningRainIcon from "../../assets/images/lightning-rain.png";
import nightIcon from "../../assets/images/night.png";
import nightCloudyIcon from "../../assets/images/night-cloudy.png";
import largeSunIcon from "../../assets/images/large_sun.png";
import mapImage from "../../assets/images/Map.png";
import SettingsButton from "../../components/settingsButton/SettingsButton";
import { getIPLocationData } from "../../components/IPLocation/IPLocation";

import { useEffect, useState } from "react";
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi";
import { TopCOLORS } from "../../constants/theme";
import { DEFAULT_LOCATION } from "../../constants/weatherConfig";

// Hex to rgba converter
function hexToRgba(hex, alpha) {
  const safeHex = hex?.replace("#", "") || "000000";
  const normalized =
    safeHex.length === 3
      ? safeHex
          .split("")
          .map((char) => char + char)
          .join("")
      : safeHex;

  const value = parseInt(normalized, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// List of weather icons we made
function getLocalWeatherIcon(iconCode = "01d") {
  const iconMap = {
    "01d": daySunnyIcon,
    "01n": nightIcon,

    "02d": sunnyCloudyIcon,
    "02n": nightCloudyIcon,

    "03d": dayCloudyIcon,
    "03n": nightCloudyIcon,

    "04d": dayCloudyIcon,
    "04n": nightCloudyIcon,

    "09d": heavyRainIcon,
    "09n": heavyRainIcon,

    "10d": heavyRainIcon,
    "10n": heavyRainIcon,

    "11d": lightningRainIcon,
    "11n": lightningRainIcon,

    "13d": snow,
    "13n": snow,

    "50d": dayCloudyIcon,
    "50n": nightCloudyIcon,
  };

  return iconMap[iconCode] || daySunnyIcon;
}

// Returns weather icon of top bar
function getTopWeatherIcon(iconCode = "01d") {
  if (iconCode === "01d") return largeSunIcon;
  return getLocalWeatherIcon(iconCode);
}

// Returns google maps static api url for given coordinates
function getGoogleStaticMapUrl(coords) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!coords || !apiKey) return "";

  const { lat, lng } = coords;

  return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=14&size=1200x2000&scale=2&maptype=roadmap&markers=color:red%7C${lat},${lng}&key=${apiKey}`;
}

// Main component displaying map and today's weather info and planning page
export default function PlanningPage({
  isFullScreen,
  onToggleScreen,
  onOpenSettings,
  isSettingsOpen,
}) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userCoords, setUserCoords] = useState(null);
  const [locationQuery, setLocationQuery] = useState(DEFAULT_LOCATION);

  // Tries to get the user's GPS coordinates
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.log("Geolocation unavailable:", error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, []);

  // Uses IP lookup as a fallback way to determine which location to load weather for
  useEffect(() => {
    let cancelled = false;

    async function loadIPLocation() {
      try {
        const locationData = await getIPLocationData();

        if (!cancelled && locationData.locationQuery) {
          setLocationQuery(locationData.locationQuery);
        }
      } catch (ipError) {
        console.warn("IP location lookup failed:", ipError);
      }
    }

    loadIPLocation();

    return () => {
      cancelled = true;
    };
  }, []);

  // Loads and normalises weather data whenever the active location query changes
  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        setLoading(true);
        setError("");

        const bundle = await getWeatherBundle(locationQuery);
        const data = normalizeWeather(bundle);

        if (!cancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load weather");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [locationQuery]);


  const dailyTemps = weather?.daily[0]?.temps || "14° | 14°";
  const todayMaxTemp = parseInt(dailyTemps.split(" | ")[1]);
  const todayMinTemp = parseInt(dailyTemps.split(" | ")[0]);

  const currentTemp =
    weather?.currentTemp != null ? `${weather.currentTemp}°` : "14°";

  const locationName = weather?.locationName ?? "Mile End";

  const minMaxText =
    weather?.tempMax != null && weather?.tempMin != null
      ? `Max: ${todayMaxTemp}° Min: ${todayMinTemp}°`
      : "Max: 15° Min: 10°";

  const currentIcon = weather?.currentIcon ?? "01d";
  const currentDesc = weather?.currentDesc ?? "weather";
  const normalizedDesc = currentDesc.toLowerCase();

  // Derives the weather theme so the overlay colours can match current conditions
  const getWeatherType = () => {
    if (normalizedDesc.includes("cloud")) return "cloudy";
    if (normalizedDesc.includes("rain")) return "rainy";
    if (normalizedDesc.includes("snow")) return "snowy";
    return "sunny";
  };

  const weatherType = getWeatherType();
  const topColour = TopCOLORS[weatherType] || TopCOLORS.sunny;

  const topOverlayStyle = {
    background: hexToRgba(topColour[2], 0.8),
    zIndex: 1,
  };

  const backgroundGlowStyle = {
    background:
      "linear-gradient(to bottom, rgba(111, 148, 167, 0.25), rgba(122, 182, 201, 0.55), rgba(135, 206, 235, 0.75))",
  };

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.map}
        style={{
          backgroundImage: userCoords
            ? `url(${getGoogleStaticMapUrl(userCoords)})`
            : `url(${mapImage})`,
        }}
      ></div>

      <div className={styles.topOverlay} style={topOverlayStyle}>
        <div className="content">
          <div className={styles.backgroundGlow} style={backgroundGlowStyle}></div>
          <div className={styles.scrollContent}>
            <section className={styles.topPage} style={{ color: topColour[3] }}>
              <SettingsButton
                className={styles.settingsButtonAnchor}
                onClick={onOpenSettings}
                isOpen={isSettingsOpen}
              />

              <div className={styles.topSection}>
                <img
                  className={styles.weatherIcon}
                  src={getTopWeatherIcon(currentIcon)}
                  alt={currentDesc}
                />

                <p
                  className={styles.temperature}
                  style={{ color: topColour[3] }}
                >
                  {loading ? "--°" : currentTemp}
                </p>

                <p className={styles.location} style={{ color: topColour[3] }}>
                  {loading ? "Loading..." : locationName}
                </p>

                <p className={styles.temps} style={{ color: topColour[3] }}>
                  {loading ? "Max: --° Min: --°" : minMaxText}
                </p>
              </div>
            </section>
          </div>

          {error && (
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                right: 12,
                zIndex: 20,
                padding: "10px 12px",
                borderRadius: "12px",
                background: "rgba(180, 30, 30, 0.85)",
                color: "#fff",
                fontSize: "14px",
              }}
            >
              {error}
            </div>
          )}
        </div>
        <Indicator
          isFullScreen={isFullScreen}
          onToggleScreen={onToggleScreen}
        />
      </div>
    </div>
  );
}