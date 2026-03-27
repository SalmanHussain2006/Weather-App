import styles from "./Home.module.css";
import { useState } from "react";
import mapImage from "../../assets/images/Map.png";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  return (
    <div className={styles.homeContainer}>
      <div
        className={styles.mapLayer}
        style={{ backgroundImage: `url(${mapImage})` }}
      ></div>

      <div
        className={`${styles.screenLayer} ${isFullScreen ? styles.planningHidden : styles.planningVisible}`}
      >
        <PlanningPage
          isFullScreen={false}
          onToggleScreen={setIsFullScreen}
        />
      </div>

      <div
        className={`${styles.screenLayer} ${isFullScreen ? styles.fullForecastVisible : styles.fullForecastHidden}`}
      >
        <FullForecast
          isFullScreen={true}
          onToggleScreen={setIsFullScreen}
        />
      </div>
    </div>
  );
}