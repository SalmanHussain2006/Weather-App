import { useState } from "react";
import "./preferences.css";

import cameraIcon from "../../../assets/icons/camera_icon.png";
import levelCrossingIcon from "../../../assets/icons/level_crossing_icon.png";
import trafficIcon from "../../../assets/icons/traffic_icon.png";
import hazardsIcon from "../../../assets/icons/hazard_icon.png";
import badWeatherIcon from "../../../assets/icons/bad_weather_icon.png";

import ReportDetail from "./details";

export default function Preferences({ 
  onBack,
  onClose,
  reportSettings, 
  setReportSettings 

}) {
  const [activeReport, setActiveReport] = useState(null);

  const reportItems = [
    {
      title: "Cameras",
      icon: cameraIcon,
      details: "",
      settings: {
        showOnMap: true,
        alertWhileDriving: false,
      },
    },
    {
      title: "Level crossing",
      icon: levelCrossingIcon,
      details: "Show on map, Alert while driving",
      settings: {
        showOnMap: true,
        alertWhileDriving: true,
      },
    },
    {
      title: "Traffic",
      icon: trafficIcon,
      details: "Show on map",
      settings: {
        showOnMap: true,
        alertWhileDriving: false,
      },
    },
    {
      title: "Hazards",
      icon: hazardsIcon,
      details: "Show on map, Alert while driving",
      settings: {
        showOnMap: true,
        alertWhileDriving: true,
      },
    },
    {
      title: "Bad weather",
      icon: badWeatherIcon,
      details: "Alert while driving",
      settings: {
        showOnMap: false,
        alertWhileDriving: true,
      },
    },
  ];

  const activeItem = reportItems.find((item) => item.title === activeReport);

  const handleToggle = (field) => {
    setReportSettings((prev) => ({
      ...prev,
      [activeReport]: {
        ...prev[activeReport],
        [field]: !prev[activeReport][field],
      },
    }));
  };

  const getDetailsText = (title) => {
    const settings = reportSettings[title];
    if (!settings) return "";

    const parts = [];

    if (settings.showOnMap) {
      parts.push("Show on map");
    }

    if (settings.alertWhileDriving) {
      parts.push("Alert while driving");
    }

    return parts.join(", ");
  };

  if (activeReport && activeItem) {
    return (
      <ReportDetail
        title={activeItem.title}
        settings={reportSettings[activeReport]}
        onToggle={handleToggle}
        onBack={() => setActiveReport(null)}
        onClose={onClose}
      />
    );
  }

  return (
    <div className="preferences-wrapper">
        <div className="preferences-panel">
          <div className="preferences-header">
            <button className="preferences-icon-button" onClick={onBack}>
              ←
            </button>
            <h1 className="preferences-title">Preferences</h1>
            <button className="preferences-icon-button" onClick={onClose} type="button">
              ×
            </button>
          </div>

          <div className="preferences-intro">
            Customise the info you see while driving
          </div>

          <div className="preferences-list">
            {reportItems.map((item) => (
              <div
                key={item.title}
                className="preferences-row"
                onClick={() => setActiveReport(item.title)}
              >
                <div className="preferences-icon-wrap">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="preferences-row-icon"
                  />
                </div>

                <div className="preferences-text">
                  <div className="preferences-row-title">{item.title}</div>
                  {getDetailsText(item.title) && (
                    <div className="preferences-row-subtitle">
                      {getDetailsText(item.title)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
    </div>
  );
}