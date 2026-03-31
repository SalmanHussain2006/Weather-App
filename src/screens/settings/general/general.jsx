import { useState } from "react";
import "./general.css";
import Overlays from "./overlays/overlays";

export default function General({
  onBack,
  onClose,
  distanceUnit,
  setDistanceUnit,
  preventAutoLock,
  setPreventAutoLock,
  overlaySettings,
  setOverlaySettings,
}) {
  const [showOverlaysPage, setShowOverlaysPage] = useState(false);

  if (showOverlaysPage) {
    return (
      <Overlays
        onBack={() => setShowOverlaysPage(false)}
        onClose={onClose}
        overlaySettings={overlaySettings}
        setOverlaySettings={setOverlaySettings}
      />
    );
  }

  return (
    <div className="general-wrapper">
      <div className="general-panel">
        <div className="general-header">
          <button
            className="general-icon-button"
            onClick={onBack}
            type="button"
            aria-label="Go back"
          >
            ←
          </button>

          <h1 className="general-title">General</h1>

          <button
            className="general-icon-button"
            onClick={onClose}
            type="button"
            aria-label="Close settings"
          >
            ×
          </button>
        </div>

        <div className="general-list">
          <div className="general-row general-row-large">
            <div className="general-text">
              <div className="general-row-title">Distance units</div>
            </div>

            <div className="distance-toggle">
              <button
                type="button"
                className={`distance-option ${distanceUnit === "Mile" ? "selected" : ""}`}
                onClick={() => setDistanceUnit("Mile")}
              >
                Mile
              </button>

              <button
                type="button"
                className={`distance-option ${distanceUnit === "km" ? "selected" : ""}`}
                onClick={() => setDistanceUnit("km")}
              >
                km
              </button>
            </div>
          </div>

          <div className="general-row">
            <div className="general-text">
              <div className="general-row-title">Prevent auto-lock</div>
            </div>

            <button
              type="button"
              className={`general-toggle ${preventAutoLock ? "on" : "off"}`}
              onClick={() => setPreventAutoLock((prev) => !prev)}
              aria-pressed={preventAutoLock}
              aria-label="Toggle prevent auto-lock"
            >
              <span className="general-toggle-knob" />
            </button>
          </div>

          <button
            type="button"
            className="general-row general-button-row"
            onClick={() => setShowOverlaysPage(true)}
          >
            <div className="general-text">
              <div className="general-row-title">Overlays</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}