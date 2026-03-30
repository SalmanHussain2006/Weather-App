import styles from "./Home.module.css";
import { useState } from "react";
import mapImage from "../../assets/images/Map.png";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";
import SettingsPanel from "../settings/settings";

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const openSettings = () => setIsSettingsOpen(true);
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
          onOpenSettings={openSettings}
        />
      </div>

      <div
        className={`${styles.screenLayer} ${isFullScreen ? styles.fullForecastVisible : styles.fullForecastHidden}`}
      >
        <FullForecast
          isFullScreen={true}
          onToggleScreen={setIsFullScreen}
          onOpenSettings={openSettings}
        />
      </div>

      {isSettingsOpen && (
        <div className={styles.settingsOverlay}>
          <SettingsPanel onClose={closeSettings} />
        </div>
      )}
    </div>
  );
}