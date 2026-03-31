import "./details.css";

export default function Details({
  title,
  settings,
  onToggle,
  onBack,
  onClose
}) {
  return (
    <div className="details-wrapper">
      <div className="details-panel">
        <div className="details-header">
          <button className="details-icon-button" onClick={onBack} type="button">
            ←
          </button>
          <h1 className="details-title">{title}</h1>
          <button className="details-icon-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="details-list">
          <div className="details-row">
            <span className="details-label">Show on map</span>
            <button
              className={`details-toggle ${settings.showOnMap ? "on" : "off"}`}
              onClick={() => onToggle("showOnMap")}
              type="button"
            >
              <span className="details-toggle-knob" />
            </button>
          </div>

          <div className="details-row">
            <span className="details-label">Alert while driving</span>
            <button
              className={`details-toggle ${settings.alertWhileDriving ? "on" : "off"}`}
              onClick={() => onToggle("alertWhileDriving")}
              type="button"
            >
              <span className="details-toggle-knob" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}