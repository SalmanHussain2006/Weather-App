{/*
    this component renders a single row in the full forecast screen so it displays the day, weather 
    description, icon, and temperatures. Its a single reusable row in the weekly/hourly forecast list.
*/}
import styles from "../../screens/full-forecast/FullForecast.module.css";
import { getLocalWeatherIcon } from "../../utils/fullForecastHelpers";

export default function ForecastRow({ day, desc, icon, temps, bottomColour, currentDesc }) {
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