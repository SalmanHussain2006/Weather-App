import styles from "./Home.module.css";
import { useState, useEffect } from "react";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";
import SettingsPanel from "../settings/settings";
import Map from "../../components/MapAPI/Map";

const DEFAULT_OVERLAY_SETTINGS = {
  rainIntensity: true,
  snowAccumulation: false,
  windSpeed: false,
  windDirection: false,
};

// Main home page component displaying everything from map to weather info to settings panel. 
export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [overlaySettings, setOverlaySettings] = useState(() => {
    const saved = localStorage.getItem("overlaySettings");
    return saved ? JSON.parse(saved) : DEFAULT_OVERLAY_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem("overlaySettings", JSON.stringify(overlaySettings));
  }, [overlaySettings]);

  const toggleSettings = () => setIsSettingsOpen((prev) => !prev);
  const closeSettings = () => setIsSettingsOpen(false);

  return (
    <div className={styles.homeContainer}>
      <Map overlaySettings={overlaySettings} />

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
        overlaySettings={overlaySettings}
        setOverlaySettings={setOverlaySettings}
      />
    </div>
  );
}