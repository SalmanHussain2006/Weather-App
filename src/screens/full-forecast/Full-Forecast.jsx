// Full forecast screen with current weather, risk summaries, alerts, and weekly outlook
import styles from "./FullForecast.module.css";
import snow from "../../assets/icons/snow.svg";
import eye from "../../assets/icons/eye-open.svg";
import raindrop from "../../assets/icons/icon.svg";
import windy from "../../assets/icons/windy.svg";
import car from "../../assets/icons/car.svg";
import ellipse from "../../assets/icons/Ellipse.svg";

import daySunnyIcon from "../../assets/images/day-sunny.png";
import sunnyCloudyIcon from "../../assets/images/sunny-cloudy.png";
import dayCloudyIcon from "../../assets/images/day-cloudy.png";
import heavyRainIcon from "../../assets/images/heavy-rain.png";
import lightningRainIcon from "../../assets/images/lightning-rain.png";
import nightIcon from "../../assets/images/night.png";
import nightCloudyIcon from "../../assets/images/night-cloudy.png";
import largeSunIcon from "../../assets/images/large_sun.png";
import SettingsButton from "../../components/settingsButton/SettingsButton";
import { getIPLocationData } from "../../components/IPLocation/IPLocation";

import BlurredSection from "../../components/blurredSection/BlurredSection";
import Indicator from "../../components/indicator/Indicator";
import { useEffect, useRef, useState } from "react";
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi";
import { TopCOLORS, BottomCOLORS } from "../../constants/theme";
import { DEFAULT_LOCATION } from "../../constants/weatherConfig";

// Fallback hourly data used when live weather data is unavailable
const fallbackHourly = [
  { time: "Now", temp: 14, icon: "01d", desc: "clear sky" },
  { time: "5PM", temp: 14, icon: "02d", desc: "few clouds" },
  { time: "6PM", temp: 12, icon: "03d", desc: "cloudy" },
  { time: "7PM", temp: 12, icon: "02n", desc: "night clouds" },
  { time: "8PM", temp: 10, icon: "01n", desc: "clear night" },
];
const [weather, setWeather] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

// Fallback daily forecast data shown if the API does not return forecast values
const fallbackDaily = [
  { day: "Today", desc: "Cloudy and Sunny", icon: "02d", temps: "3° | 9°" },
  { day: "Tue", desc: "Sunny", icon: "01d", temps: "1° | 7°" },
  { day: "Wed", desc: "Thunderstorm", icon: "11d", temps: "3° | 11°" },
  { day: "Thu", desc: "Cloudy", icon: "03d", temps: "4° | 9°" },
  { day: "Fri", desc: "Cloudy and Sunny", icon: "02d", temps: "0° | 6°" },
  { day: "Sat", desc: "Sunny", icon: "01d", temps: "-1° | 5°" },
  { day: "Sun", desc: "Rainy", icon: "10d", temps: "2° | 9°" },
];

// Maps weather icon codes to locally stored weather images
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

// Converts humidity percentage into a simple readable level
function getHumidityLabel(humidity) {
  if (humidity == null) return "LOW";
  if (humidity < 40) return "LOW";
  if (humidity < 70) return "MODERATE";
  return "HIGH";
}

// Estimates driving risk by combining wind strength and reduced visibility into one score
function getDrivingRisk(windKmh, visibilityKm) {
  const wind = parseFloat(windKmh) || 0;
  const vis = parseFloat(visibilityKm) || 10;

  const windScore = Math.min(100, (wind / 80) * 100);
  const visScore = Math.min(100, ((10 - vis) / 10) * 100);

  return Math.round(windScore * 0.5 + visScore * 0.5);
}

// Converts the driving risk score into a text label for display
function getDrivingRiskLabel(risk) {
  if (risk < 30) return "LOW";
  if (risk < 60) return "MODERATE";
  if (risk < 80) return "HIGH";
  return "VERY HIGH";
}

// Provides a user-friendly explanation for the current driving risk level
function getDrivingRiskDescription(risk) {
  if (risk < 30) {
    return {
      main: "Low likelihood of sudden hazards",
      detail: "Surface conditions mostly dry or lightly damp",
    };
  }
  if (risk < 60) {
    return {
      main: "Some weather-related hazards possible",
      detail: "Stay alert for reduced visibility and damp roads",
    };
  }
  if (risk < 80) {
    return {
      main: "Elevated chance of hazardous driving conditions",
      detail: "Use extra caution and increase following distance",
    };
  }
  return {
    main: "High likelihood of significant road hazards",
    detail: "Delay travel if possible and drive defensively",
  };
}

// Gives a short traction-related explanation based on humidity level
function getHumidityDescription(humidity) {
  if (humidity < 40) {
    return {
      main: "Dry air supports steady tyre grip",
      detail: "Road surfaces are less likely to feel slick",
    };
  }
  if (humidity < 70) {
    return {
      main: "Moderate moisture may affect road feel",
      detail: "Expect occasional damp patches in shaded areas",
    };
  }
  return {
    main: "High moisture can reduce surface traction",
    detail: "Drive smoothly and allow extra braking distance",
  };
}

// Estimates ice risk using temperature, rain, and humidity to flag slippery road conditions
function getIceRisk(tempMin, currentTemp, humidity, rainMm) {
  const minTemp = parseFloat(tempMin);
  const nowTemp = parseFloat(currentTemp);
  const humid = parseFloat(humidity) || 0;
  const rain = parseFloat(rainMm) || 0;

  let score = 0;

  if (!Number.isNaN(minTemp)) {
    if (minTemp <= -2) score += 60;
    else if (minTemp <= 0) score += 45;
    else if (minTemp <= 2) score += 25;
    else if (minTemp <= 4) score += 10;
  }

  if (!Number.isNaN(nowTemp) && nowTemp <= 2) {
    score += 20;
  }

  if (rain >= 3) score += 15;
  else if (rain > 0) score += 8;

  if (humid >= 85) score += 10;
  else if (humid >= 70) score += 5;

  return Math.min(100, Math.max(0, Math.round(score)));
}

// Converts the ice risk score into a display label
function getIceRiskLabel(risk) {
  if (risk < 20) return "VERY LOW";
  if (risk < 40) return "LOW";
  if (risk < 65) return "MODERATE";
  if (risk < 85) return "HIGH";
  return "VERY HIGH";
}

// Provides a short safety explanation for the current ice risk level
function getIceRiskDescription(risk) {
  if (risk < 20) {
    return {
      main: "Minimal chance of icy spots",
      detail: "Road temperatures are generally above freezing",
    };
  }
  if (risk < 40) {
    return {
      main: "Low chance of isolated icy patches",
      detail: "Watch bridges and shaded roads in early hours",
    };
  }
  if (risk < 65) {
    return {
      main: "Moderate risk of slippery sections",
      detail: "Reduce speed where surfaces remain damp and cold",
    };
  }
  if (risk < 85) {
    return {
      main: "High likelihood of icy road segments",
      detail: "Increase braking distance and avoid abrupt steering",
    };
  }
  return {
    main: "Very high risk of widespread icy conditions",
    detail: "Delay non-essential travel until temperatures rise",
  };
}

// Suggests a better travel time based on risk levels and whether it is currently night
function getTimeSuggestion(drivingRisk, iceRisk, currentIcon, currentDesc) {
  const desc = String(currentDesc || "").toLowerCase();
  const isNight = String(currentIcon || "").endsWith("n");

  if (drivingRisk >= 80 || iceRisk >= 85) {
    return "Delay non-essential trips until conditions improve.";
  }

  if (isNight && (drivingRisk >= 50 || iceRisk >= 40)) {
    return "If possible, travel after sunrise for better visibility and grip.";
  }

  if (desc.includes("rain") || desc.includes("snow") || desc.includes("mist")) {
    return "Leave earlier and allow extra stopping distance in wet conditions.";
  }

  if (isNight) {
    return "Current conditions are manageable, but daytime travel offers clearer visibility.";
  }

  return "Conditions are favorable; standard travel times should be comfortable.";
}

function getRainfallValue(weather) {
  if (weather?.rainLast24Mm != null) return `${weather.rainLast24Mm} mm`;
  if (weather?.forecastRainNext24Mm != null) return `${weather.forecastRainNext24Mm} mm`;
  return "0 mm";
}

function getDateLabel() {
  const now = new Date();
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
  }).format(now);
}

// Creates the message shown when severe weather is detected
function getSevereWeatherType(weather) {
  const desc = String(weather?.currentDesc || "").toLowerCase();
  const windKmh = parseFloat(weather?.windKmh) || 0;
  const visibilityKm = parseFloat(weather?.visibilityKm) || 10;
  const rainMm =
    parseFloat(weather?.rainLast24Mm ?? weather?.forecastRainNext24Mm) || 0;
  const tempMin = parseFloat(weather?.tempMin);
  const currentTemp = parseFloat(weather?.currentTemp);

  if (desc.includes("thunder")) return "Thunderstorm";
  if (desc.includes("snow") && (visibilityKm <= 3 || windKmh >= 35)) return "Snow";
  if ((desc.includes("rain") || rainMm >= 8) && (rainMm >= 8 || visibilityKm <= 3)) {
    return "Rain";
  }
  if (desc.includes("mist") || desc.includes("fog") || visibilityKm <= 2) {
    return "Fog";
  }
  if (windKmh >= 50) return "Wind";
  if (
    (!Number.isNaN(tempMin) && tempMin <= 0) ||
    (!Number.isNaN(currentTemp) && currentTemp <= 0 && visibilityKm <= 5)
  ) {
    return "Ice";
  }

  return null;
}

// Creates the message shown when severe weather is detected
function getSevereWeatherMessage(weatherType) {
  if (!weatherType) return "";
  return `${weatherType} is severe in your location.`;
}

export default function FullForecast({
  isFullScreen,
  onToggleScreen,
  onOpenSettings,
  notificationSettings,
}) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userCoords, setUserCoords] = useState(null);
  const [locationQuery, setLocationQuery] = useState(DEFAULT_LOCATION);
  const [toastMessage, setToastMessage] = useState("");

  const lastDrivingAlertLevelRef = useRef(null);
  const lastWeatherAlertTypeRef = useRef(null);
  const toastTimerRef = useRef(null);

  // Clears any existing toast timer when the component unmounts
  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Tries to get the user's GPS coordinates for location-aware weather
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (geoError) => {
        console.log("Geolocation unavailable:", geoError);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, []);

  // Falls back to IP-based location lookup to set the weather query automatically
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

  // Loads and normalises weather data whenever the active location changes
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

  const hourlyData =
    weather?.hourly?.length > 0 ? weather.hourly.slice(0, 5) : fallbackHourly;

  const dailyData =
    weather?.daily?.length > 0 ? weather.daily : fallbackDaily;

  const currentTemp =
    weather?.currentTemp != null ? `${weather.currentTemp}°` : "14°";

  const locationName = weather?.locationName ?? "Mile End";

  const dailyTemps = weather?.daily[0]?.temps || "14° | 14°";
  const todayMaxTemp = parseInt(dailyTemps.split(" | ")[1]);
  const todayMinTemp = parseInt(dailyTemps.split(" | ")[0]);

  const minMaxText =
    weather?.tempMax != null && weather?.tempMin != null
      ? `Max: ${todayMaxTemp}° Min: ${todayMinTemp}°`
      : "Max: 15° Min: 10°";

  const visibilityText =
    weather?.visibilityKm != null ? `${weather.visibilityKm} km` : "22 km";

  const windText =
    weather?.windKmh != null ? `${weather.windKmh} km/h` : "22.4 km/h";

  const humidityLabel = getHumidityLabel(weather?.humidity);
  const humidityPercent =
    weather?.humidity != null ? `${weather.humidity}%` : null;

  const rainfallText = getRainfallValue(weather);
  const currentIcon = weather?.currentIcon ?? "01d";
  const currentDesc = weather?.currentDesc ?? "weather";

  // Derives the broad weather theme so matching colours can be applied across the screen
  const getWeatherType = () => {
    if (currentDesc.includes("cloud")) return "cloudy";
    if (currentDesc.includes("rain")) return "rainy";
    if (currentDesc.includes("snow")) return "snowy";
    return "sunny";
  };

  const weatherType = getWeatherType();
  const topColour = TopCOLORS[weatherType];
  const bottomColour = BottomCOLORS[weatherType];

  const drivingRisk = getDrivingRisk(weather?.windKmh, weather?.visibilityKm);
  const drivingRiskDescription = getDrivingRiskDescription(drivingRisk);

  const humidity = weather?.humidity ?? 0;
  const rainAmountMm =
    weather?.rainLast24Mm ?? weather?.forecastRainNext24Mm ?? 0;
  const iceRisk = getIceRisk(
    weather?.tempMin,
    weather?.currentTemp,
    humidity,
    rainAmountMm
  );
  const iceRiskLabel = getIceRiskLabel(iceRisk);
  const iceRiskDescription = getIceRiskDescription(iceRisk);
  const timeSuggestion = getTimeSuggestion(
    drivingRisk,
    iceRisk,
    currentIcon,
    currentDesc
  );
  const humidityDescription = getHumidityDescription(humidity);

  // Shows a toast only when driving risk crosses into a new alert level
  useEffect(() => {
    if (!notificationSettings?.drivingAlerts) {
      lastDrivingAlertLevelRef.current = null;
      return;
    }

    if (loading || !weather) return;

    let nextLevel = null;
    let nextMessage = "";

    if (drivingRisk >= 80) {
      nextLevel = "very-high";
      nextMessage =
        "Driving risk is very high! Consider delaying travel or taking extra precautions.";
    } else if (drivingRisk >= 60) {
      nextLevel = "high";
      nextMessage =
        "Driving risk is high! Exercise caution, especially on exposed roads.";
    }

    if (!nextLevel) {
      lastDrivingAlertLevelRef.current = null;
      return;
    }

    if (lastDrivingAlertLevelRef.current === nextLevel) {
      return;
    }

    lastDrivingAlertLevelRef.current = nextLevel;

    clearTimeout(toastTimerRef.current);
    setToastMessage(nextMessage);

    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 3000);
  }, [drivingRisk, notificationSettings, loading, weather]);

  // Shows a weather alert toast when severe weather is detected and notifications are enabled
  useEffect(() => {
    if (!notificationSettings?.weatherAlerts) {
      lastWeatherAlertTypeRef.current = null;
      return;
    }

    if (loading || !weather) return;

    const severeWeatherType = getSevereWeatherType(weather);

    if (!severeWeatherType) {
      lastWeatherAlertTypeRef.current = null;
      return;
    }

    if (lastWeatherAlertTypeRef.current === severeWeatherType) {
      return;
    }

    lastWeatherAlertTypeRef.current = severeWeatherType;

    clearTimeout(toastTimerRef.current);
    setToastMessage(getSevereWeatherMessage(severeWeatherType));

    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 3000);
  }, [weather, loading, notificationSettings]);

  // Renders one row in the weekly forecast list
  function ForecastRow({ day, desc, icon, temps }) {
    return (
      <div className={styles.row} style={{ background: bottomColour[1] }}>
        <span className={styles.rowDay}>{day}</span>
        <span className={styles.rowDesc}>
          {desc ? desc.charAt(0).toUpperCase() + desc.slice(1) : ""}
        </span>

        <div className={styles.rowRight}>
          <img
            className={styles.weatherIcon2}
            src={getLocalWeatherIcon(icon)}
            alt={currentDesc}
          />
        </div>
        <span className={styles.rowTemps}>{temps}</span>
      </div>
    );
  }

// Reusable gradient progress bar with a movable marker to represent risk
function GradientBar({ ellipse, id, value = 0 }) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const leftPercent = `calc(${clampedValue}% - 8px)`;

  return (
    <div className={styles.gradientBar} style={{ position: "relative" }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="8"
        viewBox="0 0 413 4"
        fill="none"
        preserveAspectRatio="none"
      >
        <rect width="413" height="4" rx="2" fill={`url(#${id})`} />
        <defs>
          <linearGradient
            id={id}
            x1="0"
            y1="0"
            x2="371.7"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4792F2" />
            <stop offset="0.151298" stopColor="#65DB7C" />
            <stop offset="0.347984" stopColor="#F5E753" />
            <stop offset="0.589142" stopColor="#E63A52" />
            <stop offset="1" stopColor="#75212D" />
          </linearGradient>
        </defs>
      </svg>

      <img
        src={ellipse}
        alt=""
        className={styles.ellipse}
        style={{
          position: "absolute",
          left: leftPercent,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      />
    </div>
  );
}

  return (
    <div className={styles.wrapper}>
      <Indicator
        isFullScreen={isFullScreen}
        onToggleScreen={onToggleScreen}
      />

      <div className={styles.content}>
        <BlurredSection backgroundColour={topColour} />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `${topColour[2]}`,
            opacity: 0.8,
            zIndex: 1,
          }}
        />

        <div className={styles.backgroundGlow}></div>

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

        <div className={styles.scrollContent}>
          <section className={styles.topPage} style={{ color: topColour[3] }}>
            <SettingsButton
              className={styles.settingsButtonAnchor}
              onClick={onOpenSettings}
            />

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

            <div
              className={styles.hourlySection}
              style={{ background: topColour[1] }}
            >
              <div className={styles.hourlyHeader}>
                <span className={styles.today} style={{ color: topColour[3] }}>
                  Today
                </span>
                <span className={styles.date} style={{ color: topColour[3] }}>
                  {getDateLabel()}
                </span>
              </div>

              <div className={styles.hourlyCards}>
                {hourlyData.map((item, index) => (
                  <div
                    key={`${item.time}-${index}`}
                    className={styles.hourCard}
                    style={{ background: bottomColour[0] }}
                  >
                    <p className={styles.hourLabel} style={{ color: topColour[3] }}>
                      {item.time}
                    </p>

                    <img
                      className={
                        index === 0
                          ? styles.Icon1
                          : index === 1
                          ? styles.Icon2
                          : index === 2
                          ? styles.Icon3
                          : index === 3
                          ? styles.Icon4
                          : styles.Icon5
                      }
                      src={getLocalWeatherIcon(item.icon)}
                      alt={item.desc || "weather"}
                    />

                    <p className={styles.hourTemp} style={{ color: topColour[3] }}>
                      {item.temp}°
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.statsRow}>
              <div
                className={styles.statItem}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.statLabel}>
                  <img
                    src={eye}
                    alt="visibility"
                    className={`${styles.statIcon} ${styles.svg_icon}`}
                  />
                  <span style={{ color: topColour[4] }}>VISIBILITY</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>
                  {loading ? "-- km" : visibilityText}
                </p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>
                  Perfectly clear view
                </p>
              </div>

              <div
                className={styles.statItem}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.statLabel}>
                  <img
                    src={raindrop}
                    alt="rainfall"
                    className={`${styles.statIcon} ${styles.svg_icon}`}
                  />
                  <span style={{ color: topColour[4] }}>RAINFALL</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>
                  {loading ? "-- mm" : rainfallText}
                </p>
                <p className={styles.statDesc} style={{ color: topColour[4] }}>
                  in recent forecast
                </p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>
                  Based on forecast response
                </p>
              </div>

              <div
                className={styles.statItem}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.statLabel}>
                  <img
                    src={windy}
                    alt="wind speed"
                    className={`${styles.statIcon} ${styles.svg_icon}`}
                  />
                  <span style={{ color: topColour[4] }}>WIND-SPEED</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>
                  {loading ? "-- km/h" : windText}
                </p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>
                  Moderate breeze
                </p>
              </div>
            </div>

            <div className={styles.riskRow}>
              <div
                className={`${styles.riskItem} ${styles.riskItemSmall}`}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.riskLabel}>
                  <img
                    src={snow}
                    alt="ice risk"
                    className={`${styles.statIcon} ${styles.svg_icon}`}
                  />
                  <span style={{ color: topColour[4] }}>ICE RISK</span>
                </div>
                <p className={styles.riskValue} style={{ color: topColour[4] }}>
                  {loading ? "--" : iceRiskLabel}
                </p>
                <p className={styles.riskDesc} style={{ color: topColour[4] }}>
                  {loading ? "Estimating icy-surface risk" : iceRiskDescription.main}
                </p>
                <p className={styles.riskDescSmall} style={{ color: topColour[4] }}>
                  {loading
                    ? "Checking temperature and moisture"
                    : iceRiskDescription.detail}
                </p>
              </div>

              <div
                className={`${styles.riskItem} ${styles.riskItemLarge}`}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.riskLabel}>
                  <img
                    src={car}
                    alt="driving risk"
                    className={`${styles.statIcon} ${styles.svg_icon}`}
                  />
                  <span style={{ color: topColour[4] }}>DRIVING RISK</span>
                </div>
                <p className={styles.riskValue} style={{ color: topColour[4] }}>
                  {loading ? "--" : getDrivingRiskLabel(drivingRisk)}
                </p>
                <GradientBar ellipse={ellipse} id="driving-gradient" value={drivingRisk} />
                <p className={styles.riskDesc} style={{ color: topColour[4] }}>
                  {loading ? "Checking road hazard trend" : drivingRiskDescription.main}
                </p>
                <p className={styles.riskDescSmall} style={{ color: topColour[4] }}>
                  {loading
                    ? "Assessing wind and visibility"
                    : drivingRiskDescription.detail}
                </p>
              </div>
            </div>
          </section>

          <section className={styles.bottomPage}>
            <div className={styles.cardsGrid}>
              <div
                className={styles.card}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.cardLabel}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="none"
                    className={styles.svg_icon}
                  >
                    <path
                      d="M14 12L10 10V5M10 19C14.9706 19 19 14.9706 19 10C19 5.02944 14.9706 1 10 1C5.02944 1 1 5.02944 1 10C1 14.9706 5.02944 19 10 19Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>TIME SUGGESTIONS</span>
                </div>
                <p className={styles.tipText}>
                  {loading ? "Preparing travel recommendation" : timeSuggestion}
                </p>
              </div>

              <div
                className={styles.card}
                style={{ background: bottomColour[1] }}
              >
                <div className={styles.cardLabel}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 18 24"
                    fill="none"
                    className={styles.svg_icon}
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16 16.3638C16 19.1811 13.1867 22 9 22C4.81327 22 2 19.1811 2 16.3638C2 13.4416 3.9006 9.8024 6.13452 6.6343C7.1442 5.20239 8.15754 3.95509 8.94997 3.03368C9.75748 4.02709 10.8053 5.37938 11.8493 6.90552C12.9378 8.49674 13.9966 10.2398 14.7767 11.9363C15.5711 13.6638 16 15.1806 16 16.3638ZM0 16.3638C0 10.927 5.13123 4.37097 7.64477 1.48563C8.4601 0.549704 9 0 9 0C9 0 9.51723 0.571768 10.3037 1.52955C12.7979 4.56699 18 11.4867 18 16.3638C18 20.5812 13.9706 24 9 24C4.02944 24 0 20.5812 0 16.3638ZM4.49834 13H6.64991C6.24509 13.9239 6 14.8001 6 15.5455C6 16.6901 7.11963 18 9 18V20C6.23858 20 4 18.0057 4 15.5455C4 14.7246 4.191 13.86 4.49834 13Z"
                      fill="white"
                    />
                  </svg>
                  <span>HUMIDITY</span>
                </div>

                <p className={styles.cardValue}>
                  {loading ? "LOW" : humidityLabel}
                </p>

                <GradientBar ellipse={ellipse} id="humidity-gradient" value={humidity} />

                <p className={styles.cardDesc}>
                  {loading ? "Analyzing moisture impact" : humidityDescription.main}
                </p>

                <p className={styles.cardDescSmall}>
                  {loading ? (
                    "Reading humidity levels"
                  ) : humidityPercent ? (
                    <>
                      Current humidity: {humidityPercent}.
                      <br />
                      {humidityDescription.detail}
                    </>
                  ) : (
                    humidityDescription.detail
                  )}
                </p>
              </div>
            </div>

            <div className={styles.weeklyList}>
              {dailyData.map((item) => (
                <ForecastRow
                  key={`${item.day}-${item.desc}`}
                  day={item.day}
                  desc={item.desc}
                  icon={item.icon}
                  temps={item.temps}
                />
              ))}
            </div>
          </section>
        </div>

        {toastMessage && (
          <div className={styles.toast}>
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}