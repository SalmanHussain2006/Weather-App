// Notifications settings
import { useEffect, useRef, useState } from "react";
import "./notifications.css";

export default function Notifications({
  onBack,
  onClose,
  notificationSettings,
  setNotificationSettings,
}) {
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  // List of notification options shown in the panel
  const items = [
    {
      key: "drivingAlerts",
      title: "Driving alerts",
      subtitle: "Get alerts while you are actively driving",
    },
    {
      key: "weatherAlerts",
      title: "Severe weather alerts",
      subtitle: "Receive warnings for severe weather conditions",
    }
  ];

  // Clears any existing toast timer when the component unmounts
  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Shows a short confirmation toast when a notification setting changes
  const showToast = (message) => {
    clearTimeout(toastTimerRef.current);
    setToastMessage(message);

    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  // Displays when a notification setting is toggled
  const handleToggle = (key) => {
    setNotificationSettings((prev) => {
      const nextValue = !prev[key];

      if (key === "drivingAlerts") {
        showToast(
          nextValue ? "Driving alerts enabled" : "Driving alerts disabled"
        );
      }

      if (key === "weatherAlerts") {
        showToast(
          nextValue
            ? "Severe weather alerts enabled"
            : "Severe weather alerts disabled"
        );
      }

      return {
        ...prev,
        [key]: nextValue,
      };
    });
  };

  return (
    <div className="notifications-wrapper">
      <div className="notifications-panel">
        <div className="notifications-header">
          <button
            className="notifications-icon-button"
            onClick={onBack}
            type="button"
          >
            ←
          </button>
          <h1 className="notifications-title">Notifications</h1>
          <button
            className="notifications-icon-button"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div className="notifications-list">
          {items.map((item) => (
            <div key={item.key} className="notifications-row">
              <div className="notifications-text">
                <div className="notifications-row-title">{item.title}</div>
                <div className="notifications-row-subtitle">{item.subtitle}</div>
              </div>

              <button
                type="button"
                className={`notifications-toggle ${
                  notificationSettings[item.key] ? "on" : "off"
                }`}
                onClick={() => handleToggle(item.key)}
              >
                <span className="notifications-toggle-knob" />
              </button>
            </div>
          ))}
        </div>

        {toastMessage && (
          <div className="notifications-toast">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}