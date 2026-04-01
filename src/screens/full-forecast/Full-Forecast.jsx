{/* 
   Full forecast component

    This screen provides a detailed weather forecast, including current conditions, 
    hourly updates, and a weekly outlook. It also offers insights into driving risks, 
    ice risks, and humidity levels based on the weather data. 
    The component fetches weather data based on the user's location (using geolocation or IP lookup) 
    and displays in a UI friendly way.

    Everything is modularised into smaller components and helper functions for clarity and maintainability.
    The main component manages state and data fetching, while child components handle specific UI elements 
    like the gradient bar and forecast rows.
*/}

import styles from "./FullForecast.module.css";
import snow from "../../assets/icons/snow.svg";
import eye from "../../assets/icons/eye-open.svg";
import raindrop from "../../assets/icons/icon.svg";
import windy from "../../assets/icons/windy.svg";
import car from "../../assets/icons/car.svg";
import ellipse from "../../assets/icons/Ellipse.svg";
import mapImage from "../../assets/images/Map.png";

import SettingsButton from "../../components/settingsButton/SettingsButton";
import { getIPLocationData } from "../../components/IPLocation/IPLocation";
import BlurredSection from "../../components/blurredSection/BlurredSection";
import Indicator from "../../components/indicator/Indicator";
import ForecastRow from "../../components/fullForecast/ForecastRow";
import GradientBar from "../../components/fullForecast/GradientBar";

import { useEffect, useState } from "react";
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi";
import { TopCOLORS, BottomCOLORS } from "../../constants/theme";
import { DEFAULT_LOCATION } from "../../constants/weatherConfig";
import { fallbackHourly, fallbackDaily } from "../../constants/fullForecastFallbacks";
import {
  getLocalWeatherIcon,
  getTopWeatherIcon,
  getHumidityLabel,
  getDrivingRisk,
  getDrivingRiskLabel,
  getDrivingRiskDescription,
  getHumidityDescription,
  getIceRisk,
  getIceRiskLabel,
  getIceRiskDescription,
  getTimeSuggestion,
  getRainfallValue,
  getDateLabel,
  getGoogleStaticMapUrl,
  getWeatherType,
} from "../../utils/fullForecastHelpers";

export default function FullForecast({ isFullScreen, onToggleScreen, onOpenSettings }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userCoords, setUserCoords] = useState(null);
  const [locationQuery, setLocationQuery] = useState(DEFAULT_LOCATION);

  /**
   * Attempt to retrieve precise user coordinates using browser geolocation.
   * This enables more accurate weather + map rendering.
   *
   * Fallback is that  if denied/unavailable, IP-based location will be used instead.
   */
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

  /**
   * Fallback location detection using IP lookup.
   * Used when GPS is unavailable or denied by the user.
   *
   * This ensures the app still provides relevant weather data.
   */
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


/**
 * Fetches weather data bundle from API based on current location query.
 *
 * 
 * First Call API service (getWeatherBundle)
 * Then Normalises the raw API response into the structure I defined below
 * Finally I then store processed data in state
 *
 * Includes error handling and cancellation guard to prevent memory leaks!!!
 */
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

  /*Fallback, if API data is unavailable/fails we use predefined static data, preventing UI breakage.
   Also allows for consistent UI rendering behaviour during loading states or net fails.
    Raw API data is transformed into meaningful UI metrics and labels using helper functions, e.g:
    Risk levels (driving, ice), Human-readable labels and descriptions, Weather-based theme colours*/

  const hourlyData =
    weather?.hourly?.length > 0 ? weather.hourly.slice(0, 5) : fallbackHourly;

  const dailyData =
    weather?.daily?.length > 0 ? weather.daily : fallbackDaily;

  const currentTemp =
    weather?.currentTemp != null ? `${weather.currentTemp}°` : "14°";

  const locationName = weather?.locationName ?? "Mile End";

  const minMaxText =
    weather?.tempMax != null && weather?.tempMin != null
      ? `Max: ${weather.tempMax}° Min: ${weather.tempMin}°`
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

  const weatherType = getWeatherType(currentDesc);
  const topColour = TopCOLORS[weatherType];
  const bottomColour = BottomCOLORS[weatherType];

  const drivingRisk = getDrivingRisk(weather?.windKmh, weather?.visibilityKm);
  const drivingRiskDescription = getDrivingRiskDescription(drivingRisk);

  const humidity = weather?.humidity ?? 0;
  const rainAmountMm = weather?.rainLast24Mm ?? weather?.forecastRainNext24Mm ?? 0;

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

  /**
 * Map background
 * Uses Google Static Maps API when coordinates are available.
 * Falls back to a default image if location is unknown.
 */
  const mapBackgroundUrl = userCoords
    ? getGoogleStaticMapUrl(userCoords) || mapImage
    : mapImage;

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.map}
        style={{
          backgroundImage: `url(${mapBackgroundUrl})`,
        }}
      ></div>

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
        ></div>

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
          {/* ===== TOP WEATHER SUMMARY ===== */}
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
            {/* ===== HOURLY FORECAST ===== */}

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
            {/* ===== WEATHER METRICS ===== */}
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
              {/* Risk analysis */}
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
                  {loading ? "Checking temperature and moisture" : iceRiskDescription.detail}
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
                  {loading ? "Assessing wind and visibility" : drivingRiskDescription.detail}
                </p>
              </div>
            </div>
          </section>
            {/* ===== BOTTOM CARDS ===== */}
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
                  {loading
                    ? "Reading humidity levels"
                    : humidityPercent
                    ? (
                      <>
                        Current humidity: {humidityPercent}.
                        <br />
                        {humidityDescription.detail}
                      </>
                    )
                    : humidityDescription.detail}
                </p>
              </div>
            </div>

            {/* ===== WEEKLY FORECAST ===== */}
            <div className={styles.weeklyList}>
              {dailyData.map((item) => (
                <ForecastRow
                  key={`${item.day}-${item.desc}`}
                  day={item.day}
                  desc={item.desc}
                  icon={item.icon}
                  temps={item.temps}
                  bottomColour={bottomColour}
                  currentDesc={currentDesc}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}