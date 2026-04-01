import { useEffect, useRef, useState } from "react";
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
import useKeepScreenOn from "./general/useKeepScreenOn";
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

const PAGE_TRANSITION_MS = 320;

export default function SettingsPanel({
  isOpen = false,
  onClose = () => {},
}) {
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const [pageStack, setPageStack] = useState(["settings"]);
  const [transition, setTransition] = useState(null);

  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const pageTimerRef = useRef(null);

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

  useKeepScreenOn(preventAutoLock);

  const [overlaySettings, setOverlaySettings] = useState(() => {
    const saved = localStorage.getItem("overlaySettings");
    return saved ? JSON.parse(saved) : DEFAULT_OVERLAY_SETTINGS;
  });

  useEffect(() => {
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);

    if (isOpen) {
      setShouldRender(true);
      setIsVisible(false);

      openTimerRef.current = setTimeout(() => {
        setIsVisible(true);
      }, 10);

      return;
    }

    setIsVisible(false);

    closeTimerRef.current = setTimeout(() => {
      setShouldRender(false);
      setPageStack(["settings"]);
      setTransition(null);
    }, 320);

    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(closeTimerRef.current);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(closeTimerRef.current);
      clearTimeout(pageTimerRef.current);
    };
  }, []);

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
    localStorage.setItem("preventAutoLock", JSON.stringify(preventAutoLock));
  }, [preventAutoLock]);

  useEffect(() => {
    localStorage.setItem("overlaySettings", JSON.stringify(overlaySettings));
  }, [overlaySettings]);

  if (!shouldRender) return null;

  const currentPage = pageStack[pageStack.length - 1];

  function navigateTo(nextPage) {
    if (transition || nextPage === currentPage) return;

    setTransition({
      from: currentPage,
      to: nextPage,
      direction: "forward",
    });

    pageTimerRef.current = setTimeout(() => {
      setPageStack((prev) => [...prev, nextPage]);
      setTransition(null);
    }, PAGE_TRANSITION_MS);
  }

  function goBack() {
    if (transition || pageStack.length <= 1) return;

    const previousPage = pageStack[pageStack.length - 2];

    setTransition({
      from: currentPage,
      to: previousPage,
      direction: "back",
    });

    pageTimerRef.current = setTimeout(() => {
      setPageStack((prev) => prev.slice(0, -1));
      setTransition(null);
    }, PAGE_TRANSITION_MS);
  }

  function renderPage(page) {
    switch (page) {
      case "driving-mode":
        return (
          <DrivingMode
            onBack={goBack}
            onClose={onClose}
            selectedVehicle={selectedVehicle}
            onSelectVehicle={setSelectedVehicle}
          />
        );

      case "preferences":
        return (
          <Preferences
            onBack={goBack}
            onClose={onClose}
            overlaySettings={overlaySettings}
            setOverlaySettings={setOverlaySettings}
          />
        );

      case "notifications":
        return (
          <Notification
            onBack={goBack}
            onClose={onClose}
            notificationSettings={notificationSettings}
            setNotificationSettings={setNotificationSettings}
          />
        );

      case "general":
        return (
          <General
            onBack={goBack}
            onClose={onClose}
            distanceUnit={distanceUnit}
            setDistanceUnit={setDistanceUnit}
            preventAutoLock={preventAutoLock}
            setPreventAutoLock={setPreventAutoLock}
            overlaySettings={overlaySettings}
            setOverlaySettings={setOverlaySettings}
          />
        );

      case "help-faq":
        return (
          <HelpFaq
            onBack={goBack}
            onClose={onClose}
          />
        );

      case "about":
        return (
          <About
            onBack={goBack}
            onClose={onClose}
          />
        );

      default:
        return (
          <SettingsHome
            selectedVehicle={selectedVehicle}
            onNavigate={navigateTo}
            onClose={onClose}
          />
        );
    }
  }

  function getPageClass(role) {
    if (!transition) {
      return "settings-page settings-page-active";
    }

    const isForward = transition.direction === "forward";

    if (role === "from") {
      return `settings-page ${
        isForward
          ? "settings-page-exit-left"
          : "settings-page-exit-right"
      }`;
    }

    return `settings-page ${
      isForward
        ? "settings-page-enter-right"
        : "settings-page-enter-left"
    }`;
  }

  const wrapperClassName = `settings-wrapper ${isVisible ? "open" : "closing"}`;

  return (
    <div className={wrapperClassName} onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-page-viewport">
          {transition ? (
            <>
              <div className={getPageClass("from")}>
                {renderPage(transition.from)}
              </div>

              <div className={getPageClass("to")}>
                {renderPage(transition.to)}
              </div>
            </>
          ) : (
            <div className="settings-page settings-page-active">
              {renderPage(currentPage)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingsHome({ selectedVehicle, onNavigate, onClose }) {
  const items = [
    {
      label: "Driving Mode",
      icon: driveIcon,
      color: "#22b8eb",
      subtitle: `Selected: ${selectedVehicle}`,
      page: "driving-mode",
    },
    {
      label: "Preferences",
      icon: tickIcon,
      className: "preferences",
      color: "#0aa33a",
      page: "preferences",
    },
    {
      label: "Notifications",
      icon: notificationIcon,
      color: "#be63e8",
      page: "notifications",
    },
    {
      label: "General",
      icon: settingsIcon,
      color: "#1bc9dc",
      page: "general",
    },
    {
      label: "Help & FAQ",
      icon: questionIcon,
      color: "#4c74ea",
      page: "help-faq",
    },
    {
      label: "About",
      icon: infoIcon,
      color: "#1ab5df",
      page: "about",
    },
  ];

  return (
    <>
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <button className="icon-button" onClick={onClose} type="button">
          ×
        </button>
      </div>

      <div className="settings-list">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={`settings-row ${index === 0 ? "first" : ""}`}
            onClick={() => onNavigate(item.page)}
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
    </>
  );
}