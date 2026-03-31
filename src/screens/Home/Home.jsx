import styles from "./Home.module.css";
import { useState } from "react";
import mapImage from "../../assets/images/Map.png";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";
import SettingsPanel from "../settings/settings";
import Settings from '../settings/settings';
import FullForecastTop from '../full-forecast-top/fullForecastTop';
import FullForecastBottom from "../full-forecast-bottom/fullForecastBottom";

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const toggleSettings = () => setIsSettingsOpen((prev) => !prev);
  const closeSettings = () => setIsSettingsOpen(false);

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
          onOpenSettings={toggleSettings}
        />
      </div>

      <div
        className={`${styles.screenLayer} ${isFullScreen ? styles.fullForecastVisible : styles.fullForecastHidden}`}
      >
        <FullForecast
          isFullScreen={isFullScreen}
          onToggleScreen={setIsFullScreen}
          onOpenSettings={toggleSettings}
        />
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={closeSettings}
      />
            <PlanningPage />
    </div>
  );
  // return (
  //       <div className={styles.homeContainer}>
  //           <Settings />
  //           <FullForecastTop />
  //           <FullForecastBottom />
  //           <PlanningPage />
  //       </div>
  //   );
}