// Home page container that coordinates the map, forecast views, and settings panel
import styles from "./Home.module.css";
import { useState, useEffect } from "react";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";
import SettingsPanel from "../settings/settings";
import Map from "../../components/MapAPI/Map";

// Default settings used when nothing has been saved yet
const DEFAULT_OVERLAY_SETTINGS = {
  rainIntensity: true,
  snowAccumulation: false,
  windSpeed: false,
  windDirection: false,
};

const DEFAULT_DISTANCE_UNIT = "Mile";
const DEFAULT_SELECTED_VEHICLE = "Car";

const DEFAULT_NOTIFICATION_SETTINGS = {
  drivingAlerts: true,
  weatherAlerts: true,
};

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Tracks whether the settings panel is open so the settings button can rotate correctly
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Loads saved settings from local storage, or falls back to defaults
  const [overlaySettings, setOverlaySettings] = useState(() => {
    const saved = localStorage.getItem("overlaySettings");
    return saved ? JSON.parse(saved) : DEFAULT_OVERLAY_SETTINGS;
  });

  const [distanceUnit, setDistanceUnit] = useState(() => {
    const saved = localStorage.getItem("distanceUnit");
    return saved ? JSON.parse(saved) : DEFAULT_DISTANCE_UNIT;
  });

  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem("notificationSettings");
    return saved ? JSON.parse(saved) : DEFAULT_NOTIFICATION_SETTINGS;
  });

  const [selectedVehicle, setSelectedVehicle] = useState(() => {
    const saved = localStorage.getItem("selectedVehicle");
    return saved ? JSON.parse(saved) : DEFAULT_SELECTED_VEHICLE;
  });

  // Saves settings whenever they change
  useEffect(() => {
    localStorage.setItem("overlaySettings", JSON.stringify(overlaySettings));
  }, [overlaySettings]);

  useEffect(() => {
    localStorage.setItem("distanceUnit", JSON.stringify(distanceUnit));
  }, [distanceUnit]);

  useEffect(() => {
    localStorage.setItem("selectedVehicle", JSON.stringify(selectedVehicle));
  }, [selectedVehicle]);

  useEffect(() => {
    localStorage.setItem(
      "notificationSettings",
      JSON.stringify(notificationSettings)
    );
  }, [notificationSettings]);

  // Toggles the settings panel open and closed
  const toggleSettings = () => setIsSettingsOpen((prev) => !prev);

  // Closes the settings panel when clicking out or exiting
  const closeSettings = () => setIsSettingsOpen(false);

  return (
    <div className={styles.homeContainer}>
      <Map
        overlaySettings={overlaySettings}
        distanceUnit={distanceUnit}
        selectedVehicle={selectedVehicle}
      />

      <div
        className={`${styles.screenLayer} ${
          isFullScreen ? styles.planningHidden : styles.planningVisible
        }`}
      >
        <PlanningPage
          isFullScreen={false}
          onToggleScreen={setIsFullScreen}
          onOpenSettings={toggleSettings}
          isSettingsOpen={isSettingsOpen}
        />
      </div>

      <div
        className={`${styles.screenLayer} ${
          isFullScreen ? styles.fullForecastVisible : styles.fullForecastHidden
        }`}
      >
        <FullForecast
          isFullScreen={isFullScreen}
          onToggleScreen={setIsFullScreen}
          onOpenSettings={toggleSettings}
          notificationSettings={notificationSettings}
        />
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={closeSettings}
        overlaySettings={overlaySettings}
        setOverlaySettings={setOverlaySettings}
        distanceUnit={distanceUnit}
        setDistanceUnit={setDistanceUnit}
        notificationSettings={notificationSettings}
        setNotificationSettings={setNotificationSettings}
        selectedVehicle={selectedVehicle}
        setSelectedVehicle={setSelectedVehicle}
      />
    </div>
  );
}