import "./notifications.css";

export default function Notifications({
  onBack,
  onClose,
  notificationSettings,
  setNotificationSettings,
}) {
  const items = [
    {
      key: "drivingAlerts",
      title: "Driving alerts",
      subtitle: "Get alerts while you are actively driving",
    },
    {
      key: "trafficAlerts",
      title: "Traffic alerts",
      subtitle: "Receive updates about congestion and delays",
    },
    {
      key: "hazardAlerts",
      title: "Hazard alerts",
      subtitle: "Be notified about road hazards and incidents",
    },
    {
      key: "weatherAlerts",
      title: "Severe weather alerts",
      subtitle: "Receive warnings for severe weather conditions",
    }
  ];

  const handleToggle = (key) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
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
          <button className="notifications-icon-button" onClick={onClose} type="button">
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
      </div>
    </div>
  );
}