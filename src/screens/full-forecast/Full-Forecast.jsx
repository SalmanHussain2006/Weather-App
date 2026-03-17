import styles from "./FullForecast.module.css";
import snow from "../../assets/icons/snow.svg";
import eye from "../../assets/icons/eye-open.svg";
import raindrop from "../../assets/icons/icon.svg";
import indicator from "../../assets/icons/indicator.svg";
import windy from "../../assets/icons/windy.svg";
import car from "../../assets/icons/car.svg";
import ellipse from "../../assets/icons/Ellipse.svg";
import { topColour, bottomColour } from "../../constants/weatherConfig";
import BlurredSection from "../../components/blurredSection/BlurredSection";
import { useEffect, useState } from "react";
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi";

const weeklyForecast = [
  { day: "Today", desc: "Cloudy and Sunny", iconClass: "iconCloudSun", temps: "3° | 9°" },
  { day: "Tue", desc: "Sunny", iconClass: "iconSun", temps: "1° | 7°" },
  { day: "Wed", desc: "Thunderstorm", iconClass: "iconStorm", temps: "3° | 11°" },
  { day: "Thu", desc: "Cloudy", iconClass: "iconCloud", temps: "4° | 9°" },
  { day: "Fri", desc: "Cloudy and Sunny", iconClass: "iconCloudSun", temps: "0° | 6°" },
  { day: "Sat", desc: "Sunny", iconClass: "iconSun", temps: "-1° | 5°" },
  { day: "Sun", desc: "Rainy", iconClass: "iconRain", temps: "2° | 9°" },
];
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


export default function FullForecast() {
  return (
    <div className={styles.wrapper}>
      <BlurredSection backgroundColour={topColour} />
      {/* Shared background */}
      <div className={styles.map}></div>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `${topColour[2]}`, // 80 for 50% opacity in hex
        opacity: 0.7,
        zIndex: 1,
      }}></div>
      <div className={styles.backgroundGlow}></div>

      {/* Scrollable content inside the phone screen */}
      <div className={styles.scrollContent}>
        {/* ================= TOP PAGE =================  */}
          <section className={styles.topPage} style={{ color: topColour[3] }}>
            <div className={styles.topSection}>
              <div className={styles.weatherIcon}></div>
              <p className={styles.temperature} style={{ color: topColour[3] }}>14°</p>
              <p className={styles.location} style={{ color: topColour[3] }}>Mile End</p>
              <p className={styles.temps} style={{ color: topColour[3] }}>Max: 15° Min: 10°</p>
            </div>

            <div className={styles.hourlySection} style={{ background: topColour[1] }}>
              <div className={styles.hourlyHeader}>
                <span className={styles.today} style={{ color: topColour[3] }}>Today</span>
                <span className={styles.date} style={{ color: topColour[3] }}>Mar, 10</span>
              </div>

              <div className={styles.hourlyCards}>
                <div className={styles.hourCard} style={{ background: bottomColour[0] }}>
            <p className={styles.hourLabel} style={{ color: topColour[3] }}>Now</p>
            <div className={styles.Icon1}></div>
            <p className={styles.hourTemp} style={{ color: topColour[3] }}>14°</p>
                </div>

                <div className={styles.hourCard} style={{ background: bottomColour[0] }}>
            <p className={styles.hourLabel} style={{ color: topColour[3] }}>5PM</p>
            <div className={styles.Icon2}></div>
            <p className={styles.hourTemp} style={{ color: topColour[3] }}>14°</p>
                </div>

                <div className={styles.hourCard} style={{ background: bottomColour[0] }}>
            <p className={styles.hourLabel} style={{ color: topColour[3] }}>6PM</p>
            <div className={styles.Icon3}></div>
            <p className={styles.hourTemp} style={{ color: topColour[3] }}>12°</p>
                </div>

                <div className={styles.hourCard} style={{ background: bottomColour[0] }}>
            <p className={styles.hourLabel} style={{ color: topColour[3] }}>7PM</p>
            <div className={styles.Icon4}></div>
            <p className={styles.hourTemp} style={{ color: topColour[3] }}>12°</p>
                </div>

                <div className={styles.hourCard} style={{ background: bottomColour[0] }}>
            <p className={styles.hourLabel} style={{ color: topColour[3] }}>8PM</p>
            <div className={styles.Icon5}></div>
            <p className={styles.hourTemp} style={{ color: topColour[3] }}>10°</p>
                </div>
              </div>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statItem} style={{ background: bottomColour[1] }}>
                <div className={styles.statLabel}>
                  <img src={eye} alt="visibility" className={`${styles.statIcon} ${styles.svg_icon}`} />
                  <span style={{ color: topColour[4] }}>VISIBILITY</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>22 km</p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>Perfectly clear view</p>
              </div>

              <div className={styles.statItem} style={{ background: bottomColour[1] }}>
                <div className={styles.statLabel}>
            <img src={raindrop} alt="rainfall" className={`${styles.statIcon} ${styles.svg_icon}`} />
            <span style={{ color: topColour[4] }}>RAINFALL</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>0 mm</p>
                <p className={styles.statDesc} style={{ color: topColour[4] }}>in last 24h</p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>4 mm expected in next 24h</p>
              </div>

              <div className={styles.statItem} style={{ background: bottomColour[1] }}>
                <div className={styles.statLabel}>
                  <img src={windy} alt="wind speed" className={`${styles.statIcon} ${styles.svg_icon}`} />
                  <span style={{ color: topColour[4] }}>WIND-SPEED</span>
                </div>
                <p className={styles.statValue} style={{ color: topColour[4] }}>22.4 km/h</p>
                <p className={styles.statDescSmall} style={{ color: topColour[4] }}>Moderate breeze</p>
              </div>
            </div>

            <div className={styles.riskRow}>
              <div className={`${styles.riskItem} ${styles.riskItemSmall}`} style={{ background: bottomColour[1] }}>
                <div className={styles.riskLabel}>
                  <img src={snow} alt="ice risk" className={`${styles.statIcon} ${styles.svg_icon}`} />
                  <span style={{ color: topColour[4] }}>ICE RISK</span>
                </div>
                <p className={styles.riskValue} style={{ color: topColour[4] }}>VERY LOW</p>
                <p className={styles.riskDesc} style={{ color: topColour[4] }}>Moderate temp. in last 24h</p>
                <p className={styles.riskDescSmall} style={{ color: topColour[4] }}>No icy patches on roads.</p>
              </div>

              <div className={`${styles.riskItem} ${styles.riskItemLarge}`} style={{ background: bottomColour[1] }}>
                <div className={styles.riskLabel}>
                  <img src={car} alt="driving risk" className={`${styles.statIcon} ${styles.svg_icon}`} />
                  <span style={{ color: topColour[4] }}>DRIVING RISK</span>
                </div>
                <p className={styles.riskValue} style={{ color: topColour[4] }}>LOW</p>
                <GradientBar ellipse={ellipse} id="top-gradient" />
                <p className={styles.riskDesc} style={{ color: topColour[4] }}>Low likelihood of sudden hazards</p>
                <p className={styles.riskDescSmall} style={{ color: topColour[4] }}>Surface conditions mostly dry or lightly damp</p>
              </div>
            </div>
          </section>
          
          

          {/* ================= BOTTOM PAGE ================= */}
        <section className={styles.bottomPage}>
          <div className={styles.cardsGrid}>
     


            <div className={styles.card} style={{ background: bottomColour[1] }}>
              <div className={styles.cardLabel}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" className={styles.svg_icon}>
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
              <p className={styles.tipText}>Aim to travel during daylight hours for better visibility</p>
            </div>

            <div className={styles.card} style={{ background: bottomColour[1] }}>
              <div className={styles.cardLabel}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 24" fill="none" className={styles.svg_icon}>
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16 16.3638C16 19.1811 13.1867 22 9 22C4.81327 22 2 19.1811 2 16.3638C2 13.4416 3.9006 9.8024 6.13452 6.6343C7.1442 5.20239 8.15754 3.95509 8.94997 3.03368C9.75748 4.02709 10.8053 5.37938 11.8493 6.90552C12.9378 8.49674 13.9966 10.2398 14.7767 11.9363C15.5711 13.6638 16 15.1806 16 16.3638ZM0 16.3638C0 10.927 5.13123 4.37097 7.64477 1.48563C8.4601 0.549704 9 0 9 0C9 0 9.51723 0.571768 10.3037 1.52955C12.7979 4.56699 18 11.4867 18 16.3638C18 20.5812 13.9706 24 9 24C4.02944 24 0 20.5812 0 16.3638ZM4.49834 13H6.64991C6.24509 13.9239 6 14.8001 6 15.5455C6 16.6901 7.11963 18 9 18V20C6.23858 20 4 18.0057 4 15.5455C4 14.7246 4.191 13.86 4.49834 13Z"
                    fill="white"
                  />
                </svg>
                <span>HUMIDITY</span>
              </div>
              <p className={styles.cardValue}>LOW</p>
              <GradientBar ellipse={ellipse} id="bottom-gradient-2" />
              <p className={styles.cardDesc}>Tyre grip remains stable in dry conditions</p>
              <p className={styles.cardDescSmall}>Clearer visibility during driving</p>
            </div>
          </div>

          <div className={styles.weeklyList}>
            {weeklyForecast.map((item) => (
              <ForecastRow
                key={item.day}
                day={item.day}
                desc={item.desc}
                iconClass={item.iconClass}
                temps={item.temps}
              />
            ))}
          </div>
        </section>
      </div>

      <div className={styles.indicator}>
        <img src={indicator} alt="indicator" />
      </div>
    </div>
  );
}

function ForecastRow({ day, desc, iconClass, temps }) {
  return (
    <div className={styles.row} style={{ background: bottomColour[1] }}>
      <span className={styles.rowDay}>{day}</span>
      <span className={styles.rowDesc}>{desc}</span>

      <div className={styles.rowRight}>
        <div className={`${styles.weatherRowIcon} ${styles[iconClass]}`} />
        <span className={styles.rowTemps}>{temps}</span>
      </div>
    </div>
  );
}

function GradientBar({ ellipse, id }) {
  return (
    <div className={styles.gradientBar}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="8" viewBox="0 0 413 4" fill="none" preserveAspectRatio="none">
        <path
          d="M39.9951 0C39.5339 0.588528 39.2686 1.2711 39.2686 2C39.2686 2.7289 39.5339 3.41147 39.9951 4H2C0.895435 3.99999 0 3.10457 0 2C0 0.895431 0.895431 4.65575e-08 2 0H39.9951ZM411 0C412.105 5.3473e-06 413 0.895434 413 2C413 3.10457 412.105 4 411 4H49.375C49.8363 3.41143 50.1016 2.72898 50.1016 2C50.1016 1.27102 49.8363 0.588569 49.375 0H411Z"
          fill={`url(#${id})`}
        />
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="371.7" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4792F2" />
            <stop offset="0.151298" stopColor="#65DB7C" />
            <stop offset="0.347984" stopColor="#F5E753" />
            <stop offset="0.589142" stopColor="#E63A52" />
            <stop offset="1" stopColor="#75212D" />
          </linearGradient>
        </defs>
      </svg>

      <img src={ellipse} alt="" className={styles.ellipse} />
    </div>
  );
}