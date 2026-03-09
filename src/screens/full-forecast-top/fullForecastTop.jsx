import styles from "./styles.module.css";
import snow from "../../assets/icons/snow.svg";
import eye from "../../assets/icons/eye-open.svg";
import raindrop from "../../assets/icons/icon.svg";
import indicator from "../../assets/icons/indicator.svg";
import car from "../../assets/icons/car.svg";
import ellipse from "../../assets/icons/Ellipse.svg";
import BlurSection from "../../components/BlurSection/BlurSection";
import { TopCOLORS } from "../../constants/theme";

let colour = TopCOLORS.rainy;

export default function FullForecastTop() {
    return (
        <div className={styles.wrapper}>
            {/* Map background */}
            <div className={styles.map}></div>

            {/* Full-screen blue tint */}
            <div className={styles.blueTint}></div>

            {/* Bottom blur overlay */}
            <BlurSection backgroundColour={TopCOLORS.sunny} />

            {/* Top weather info */}
            <div className={styles.topSection}>
                <div className={styles.weatherIcon}></div>
                <p className={styles.temperature}>14°</p>
                <p className={styles.location}>Mile End</p>
                <p className={styles.temps}>Max: 15°  Min: 10°</p>
            </div>

            {/* Hourly forecast */}
            <div className={styles.hourlySection}>
                <div className={styles.hourlyHeader}>
                    <span className={styles.today}>Today</span>
                    <span className={styles.date}>Mar, 10</span>
                </div>
                <div className={styles.hourlyCards}>
                    <div className={styles.hourCard}>
                        <p className={styles.hourLabel}>Now</p>
                        <div className={styles.Icon1}></div>
                        <p className={styles.hourTemp}>14°</p>
                    </div>
                    <div className={styles.hourCard}>
                        <p className={styles.hourLabel}>5PM</p>
                        <div className={styles.Icon2}></div>
                        <p className={styles.hourTemp}>14°</p>
                    </div>
                    <div className={styles.hourCard}>
                        <p className={styles.hourLabel}>6PM</p>
                        <div className={styles.Icon3}></div>
                        <p className={styles.hourTemp}>12°</p>
                    </div>
                    <div className={styles.hourCard}>
                        <p className={styles.hourLabel}>7PM</p>
                        <div className={styles.Icon4}></div>
                        <p className={styles.hourTemp}>12°</p>
                    </div>
                    <div className={styles.hourCard}>
                        <p className={styles.hourLabel}>8PM</p>
                        <div className={styles.Icon5}></div>
                        <p className={styles.hourTemp}>10°</p>
                    </div>
                </div>
            </div>

            {/* Stats row: Visibility, Rainfall, Wind-Speed */}
            <div className={styles.statsRow}>
                <div className={styles.statItem}>
                    <div className={styles.statLabel}>
                        <img src={eye} alt="visibility" className={styles.statIcon} />
                        <span>VISIBILITY</span>
                    </div>
                    <p className={styles.statValue}>22 km</p>
                    <p className={styles.statDescSmall}>Perfectly clear view</p>
                </div>
                <div className={styles.statItem}>
                    <div className={styles.statLabel}>
                        <img src={raindrop} alt="rainfall" className={styles.statIcon} />
                        <span>RAINFALL</span>
                    </div>
                    <p className={styles.statValue}>0 mm</p>
                    <p className={styles.statDesc}>in last 24h</p>
                    <p className={styles.statDescSmall}>4 mm expected in next 24h</p>
                </div>
                <div className={styles.statItem}>
                    <div className={styles.statLabel}>
                        <div className={styles.windIcon}></div>
                        <span>WIND-SPEED</span>
                    </div>
                    <p className={styles.statValue}>22.4 km/h</p>
                    <p className={styles.statDescSmall}>Moderate breeze</p>
                </div>
            </div>
            {/* Risk row: Ice Risk, Driving Risk */}
            <div className={styles.riskRow}>
                <div className={`${styles.riskItem} ${styles.riskItemSmall}`}>
                    <div className={styles.riskLabel}>
                        <img src={snow} alt="ice risk" className={styles.statIcon} />
                        <span>ICE RISK</span>
                    </div>
                    <p className={styles.riskValue}>VERY LOW</p>
                    <p className={styles.riskDesc}>Moderate temp. in last 24h</p>
                    <p className={styles.riskDescSmall}>No icy patches on roads.</p>
                </div>
                <div className={`${styles.riskItem} ${styles.riskItemLarge}`}>
                    <div className={styles.riskLabel}>
                        <img src={car} alt="driving risk" className={styles.statIcon} />
                        <span>DRIVING RISK</span>
                    </div>
                    <p className={styles.riskValue}>LOW</p>
                    {/* Gradient indicator bar */}
                    <div className={styles.gradientBar}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="4" viewBox="0 0 413 4" fill="none" preserveAspectRatio="none">
                            <path d="M39.9951 0C39.5339 0.588528 39.2686 1.2711 39.2686 2C39.2686 2.7289 39.5339 3.41147 39.9951 4H2C0.895435 3.99999 0 3.10457 0 2C0 0.895431 0.895431 4.65575e-08 2 0H39.9951ZM411 0C412.105 5.3473e-06 413 0.895434 413 2C413 3.10457 412.105 4 411 4H49.375C49.8363 3.41143 50.1016 2.72898 50.1016 2C50.1016 1.27102 49.8363 0.588569 49.375 0H411Z" fill="url(#paint0_linear)" />
                            <defs>
                                <linearGradient id="paint0_linear" x1="0" y1="0" x2="371.7" y2="0" gradientUnits="userSpaceOnUse">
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
                    <p className={styles.riskDesc}>Low likelihood of sudden hazards</p>
                    <p className={styles.riskDescSmall}>Surface conditions mostly dry or lightly damp</p>
                </div>
            </div>
            {/* blur section to hide bottom of map and create depth effect */}
            <BlurSection backgroundColour={colour} />
            {/* Bottom indicator */}
            <div className={styles.indicator}>
                <img src={indicator} alt="indicator" />
            </div>
            
            
        </div>
    );
}