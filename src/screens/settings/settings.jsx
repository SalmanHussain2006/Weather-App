import { useEffect, useState } from "react";
import "./settings.css";

import driveIcon from "../../assets/icons/drive_icon.png";
import questionIcon from "../../assets/icons/question_mark_icon.png";
import infoIcon from "../../assets/icons/i_icon.png";
import settingsIcon from "../../assets/icons/settings_icon.png";
import notificationIcon from "../../assets/icons/notification_icon.png";
import tickIcon from "../../assets/icons/tick_icon.png";

import DrivingMode from "./driving-mode/driving-mode";
import Preferences from "./preferences/preferences";
import Notification from "./notifications/notifications";
import General from "./general/general";
import HelpFaq from "./help-and-faq/help-and-faq";
import About from "./about/about";

const DEFAULT_SELECTED_VEHICLE = "Car";

const DEFAULT_REPORT_SETTINGS = {
  Cameras: {
    showOnMap: true,
    alertWhileDriving: false,
  },
  "Level crossing": {
    showOnMap: true,
    alertWhileDriving: true,
  },
  Traffic: {
    showOnMap: true,
    alertWhileDriving: false,
  },
  Hazards: {
    showOnMap: true,
    alertWhileDriving: true,
  },
  "Bad weather": {
    showOnMap: false,
    alertWhileDriving: true,
  },
};

const DEFAULT_NOTIFICATION_SETTINGS = {
  drivingAlerts: true,
  trafficAlerts: true,
  hazardAlerts: true,
  weatherAlerts: true,
};

const DEFAULT_DISTANCE_UNIT = "Mile";
const DEFAULT_PREVENT_AUTO_LOCK = true;

const DEFAULT_OVERLAY_SETTINGS = {
  rainIntensity: true,
  snowAccumulation: true,
  windSpeed: true,
  windDirection: true,
};

export default function SettingsPanel({ onClose = () => {} }) {
  const [currentPage, setCurrentPage] = useState("settings");

  const [selectedVehicle, setSelectedVehicle] = useState(() => {
    const saved = localStorage.getItem("selectedVehicle");
    return saved ? JSON.parse(saved) : DEFAULT_SELECTED_VEHICLE;
  });

  const [reportSettings, setReportSettings] = useState(() => {
    const saved = localStorage.getItem("reportSettings");
    return saved ? JSON.parse(saved) : DEFAULT_REPORT_SETTINGS;
  });

  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem("notificationSettings");
    return saved ? JSON.parse(saved) : DEFAULT_NOTIFICATION_SETTINGS;
  });

  const [distanceUnit, setDistanceUnit] = useState(() => {
    const saved = localStorage.getItem("distanceUnit");
    return saved ? JSON.parse(saved) : DEFAULT_DISTANCE_UNIT;
  });

  const [preventAutoLock, setPreventAutoLock] = useState(() => {
    const saved = localStorage.getItem("preventAutoLock");
    return saved ? JSON.parse(saved) : DEFAULT_PREVENT_AUTO_LOCK;
  });

  const [overlaySettings, setOverlaySettings] = useState(() => {
    const saved = localStorage.getItem("overlaySettings");
    return saved ? JSON.parse(saved) : DEFAULT_OVERLAY_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem("selectedVehicle", JSON.stringify(selectedVehicle));
  }, [selectedVehicle]);

  useEffect(() => {
    localStorage.setItem("reportSettings", JSON.stringify(reportSettings));
  }, [reportSettings]);

  useEffect(() => {
    localStorage.setItem(
      "notificationSettings",
      JSON.stringify(notificationSettings)
    );
  }, [notificationSettings]);

  useEffect(() => {
    localStorage.setItem("distanceUnit", JSON.stringify(distanceUnit));
  }, [distanceUnit]);

  useEffect(() => {
    localStorage.setItem(
      "preventAutoLock",
      JSON.stringify(preventAutoLock)
    );
  }, [preventAutoLock]);

  useEffect(() => {
    localStorage.setItem(
      "overlaySettings",
      JSON.stringify(overlaySettings)
    );
  }, [overlaySettings]);

  const items = [
    {
      label: "Driving Mode",
      icon: driveIcon,
      color: "#22b8eb",
      subtitle: `Selected: ${selectedVehicle}`,
    },
    {
      label: "Preferences",
      icon: tickIcon,
      className: "preferences",
      color: "#0aa33a",
    },
    { label: "Notifications", icon: notificationIcon, color: "#be63e8" },
    { label: "General", icon: settingsIcon, color: "#1bc9dc" },
    { label: "Help & FAQ", icon: questionIcon, color: "#4c74ea" },
    { label: "About", icon: infoIcon, color: "#1ab5df" },
  ];

  if (currentPage === "driving-mode") {
    return (
      <DrivingMode
        onBack={() => setCurrentPage("settings")}
        selectedVehicle={selectedVehicle}
        onSelectVehicle={setSelectedVehicle}
      />
    );
  }

  if (currentPage === "preferences") {
    return (
      <Preferences
        onBack={() => setCurrentPage("settings")}
        reportSettings={reportSettings}
        setReportSettings={setReportSettings}
      />
    );
  }

  if (currentPage === "notifications") {
    return (
      <Notification
        onBack={() => setCurrentPage("settings")}
        notificationSettings={notificationSettings}
        setNotificationSettings={setNotificationSettings}
      />
    );
  }

  if (currentPage === "general") {
    return (
      <General
        onBack={() => setCurrentPage("settings")}
        distanceUnit={distanceUnit}
        setDistanceUnit={setDistanceUnit}
        preventAutoLock={preventAutoLock}
        setPreventAutoLock={setPreventAutoLock}
        overlaySettings={overlaySettings}
        setOverlaySettings={setOverlaySettings}
      />
    );
  }

  if (currentPage === "help-faq") {
    return <HelpFaq onBack={() => setCurrentPage("settings")} />;
  }

  if (currentPage === "about") {
    return <About onBack={() => setCurrentPage("settings")} />;
  }

  return (
    <div className="settings-wrapper" onClick={onClose}>
      <div className="settings-panel" onClick={(event) => event.stopPropagation()}>
        <div className="settings-header">
          <button className="icon-button" onClick={onClose}>←</button>
          <h1 className="settings-title">Settings</h1>
          <button className="icon-button" onClick={onClose}>×</button>
        </div>

        <div className="settings-list">
          {items.map((item, index) => (
            <div
              key={item.label}
              className={`settings-row ${index === 0 ? "first" : ""}`}
              onClick={() => {
                if (item.label === "Driving Mode") {
                  setCurrentPage("driving-mode");
                }

                if (item.label === "Preferences") {
                  setCurrentPage("preferences");
                }

                if (item.label === "Notifications") {
                  setCurrentPage("notifications");
                }

                if (item.label === "General") {
                  setCurrentPage("general");
                }

                if (item.label === "Help & FAQ") {
                  setCurrentPage("help-faq");
                }

                if (item.label === "About") {
                  setCurrentPage("about");
                }
              }}
            >
              <div
                className="settings-circle"
                style={{ background: item.color }}
              >
                <img src={item.icon} alt={item.label} className={item.className} />
              </div>

              <div className="settings-text">
                <span className="settings-label">{item.label}</span>
                {item.subtitle && (
                  <span className="settings-subtitle">{item.subtitle}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}