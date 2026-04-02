// Preferences panel for choosing which weather overlay appears on the map
import "./preferences.css";

// List of available map overlay options shown in the preferences panel
const items = [
  {
    key: "rainIntensity",
    title: "Rain intensity",
    subtitle: "Show rainfall intensity as a map overlay",
  },
  {
    key: "snowAccumulation",
    title: "Snow accumulation",
    subtitle: "Show snow buildup as a map overlay",
  },
  {
    key: "windSpeed",
    title: "Wind speed",
    subtitle: "Show wind speed as a map overlay",
  },
  {
    key: "windDirection",
    title: "Wind direction",
    subtitle: "Show wind direction as a map overlay",
  },
];

export default function Preferences({
  onBack,
  onClose,
  overlaySettings = {},
  setOverlaySettings,
}) {
  // Ensures only one overlay option can be active at a time, or turns all off if the active one is tapped again
  const handleToggle = (key) => {
    if (!setOverlaySettings) return;

    setOverlaySettings((prev) => {
      const isCurrentlyOn = !!prev[key];

      const nextState = {};
      items.forEach((item) => {
        nextState[item.key] = false;
      });

      if (!isCurrentlyOn) {
        nextState[key] = true;
      }

      return nextState;
    });
  };

  return (
    <div className="widgets-wrapper">
      <div className="widgets-panel">
        <div className="widgets-header">
          <button
            className="widgets-icon-button"
            onClick={onBack}
            type="button"
            aria-label="Go back"
          >
            ←
          </button>

          <h1 className="widgets-title">Preferences</h1>

          <button
            className="widgets-icon-button"
            onClick={onClose}
            type="button"
            aria-label="Close overlays"
          >
            ×
          </button>
        </div>

        <div className="widgets-list">
          {items.map((item) => (
            <div key={item.key} className="widgets-row">
              <div className="widgets-text">
                <div className="widgets-row-title">{item.title}</div>
                <div className="widgets-row-subtitle">{item.subtitle}</div>
              </div>

              <button
                type="button"
                className={`widgets-toggle ${overlaySettings[item.key] ? "on" : "off"}`}
                onClick={() => handleToggle(item.key)}
                aria-pressed={!!overlaySettings[item.key]}
                aria-label={`Toggle ${item.title}`}
              >
                <span className="widgets-toggle-knob" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}