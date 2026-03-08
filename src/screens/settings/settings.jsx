// SettingsPanel.jsx
import "./settings.css";

import driveIcon from "../../assets/icons/drive_icon.png";
import globeIcon from "../../assets/icons/globe_icon.png";
import questionIcon from "../../assets/icons/question_mark_icon.png";
import infoIcon from "../../assets/icons/i_icon.png";
import settingsIcon from "../../assets/icons/settings_icon.png";
import notificationIcon from "../../assets/icons/notification_icon.png";
import tickIcon from "../../assets/icons/tick_icon.png";

export default function SettingsPanel() {
  const items = [
    { label: "Driving Mode", icon: driveIcon, color: "#22b8eb" },
    { label: "Preferences", icon: tickIcon, className: "preferences", color: "#0aa33a" },
    { label: "Notifications", icon: notificationIcon, color: "#be63e8" },
    { label: "General", icon: settingsIcon, color: "#1bc9dc" },
    { label: "Language", icon: globeIcon, className: "globe", color: "#2f8eed" },
    { label: "Help & FAQ", icon: questionIcon, color: "#4c74ea" },
    { label: "About", icon: infoIcon, color: "#1ab5df" },
  ];


  return (
    <div className="settings-wrapper">
      <div className="settings-background">
        <div className="settings-panel">
            <div className="settings-header">
              <button className="icon-button">←</button>
              <h1 className="settings-title">Settings</h1>
              <button className="icon-button">×</button>
            </div>

            <div className="settings-list">
              {items.map((item, index) => (
                <div
                  key={item.label}
                  className={`settings-row ${index === 0 ? "first" : ""}`}
                >
                  <div
                    className="settings-circle"
                    style={{ background: item.color }}
                  >
                    <img src={item.icon} alt={item.label} className={item.className} />
                  </div>
                  <span className="settings-label">{item.label}</span>
                </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
}

