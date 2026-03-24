import styles from "./styleplanningPage.module.css";
import snow from "../../assets/icons/snow.svg";
import indicator from "../../assets/icons/indicator.svg";


import daySunnyIcon from "../../assets/images/day-sunny.png";
import sunnyCloudyIcon from "../../assets/images/sunny-cloudy.png";
import dayCloudyIcon from "../../assets/images/day-cloudy.png";
import heavyRainIcon from "../../assets/images/heavy-rain.png";
import lightningRainIcon from "../../assets/images/lightning-rain.png";
import nightIcon from "../../assets/images/night.png";
import nightCloudyIcon from "../../assets/images/night-cloudy.png";
import largeSunIcon from "../../assets/images/large_sun.png";

import { useEffect, useState } from "react";
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi";
import { TopCOLORS } from "../../constants/theme";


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

function getTopWeatherIcon(iconCode = "01d") {
  if (iconCode === "01d") return largeSunIcon;
  return getLocalWeatherIcon(iconCode);
}



export default function PlanningPage() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        setLoading(true);
        setError("");

        const bundle = await getWeatherBundle("Mile End,GB");
        const data = normalizeWeather(bundle);
        console.log("Normalized weather data:", data);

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
  }, []);

  const currentTemp =
    weather?.currentTemp != null ? `${weather.currentTemp}°` : "14°";

  const locationName = weather?.locationName ?? "Mile End";

  const minMaxText =
    weather?.tempMax != null && weather?.tempMin != null
      ? `Max: ${weather.tempMax}° Min: ${weather.tempMin}°`
      : "Max: 15° Min: 10°";

  const currentIcon = weather?.currentIcon ?? "01d";
  const currentDesc = weather?.currentDesc ?? "weather";

  const getWeatherType = () => {
    if (currentDesc.includes("cloud")) return "cloudy";
    if (currentDesc.includes("rain")) return "rainy";
    if (currentDesc.includes("snow")) return "snowy";
    return "sunny";
  };

  const weatherType = getWeatherType();
  const topColour = TopCOLORS[weatherType];

  

  return (
    <div className={styles.wrapper}>

      <div className={styles.map}></div>

      <div
        className={styles.topOverlay}
        style={{
          background: `${topColour[2]}`,
          opacity: 0.7,
          zIndex: 1,
        }}
      >
        <div className={styles.backgroundGlow}>
        </div>
        <div className={styles.indicator}>
            <img src={indicator} alt="indicator" />
        </div>
      </div>

      <div className={styles.scrollContent}>
        <section className={styles.topPage} style={{ color: topColour[3] }}>
          <div className={styles.topSection}>
            <img
              className={styles.weatherIcon}
              src={getTopWeatherIcon(currentIcon)}
              alt={currentDesc}
            />

            <p className={styles.temperature} style={{ color: topColour[3] }}>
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
  );
}


