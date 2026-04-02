// About page component showing app info, legal links, and support details
import "./about.css";

export default function About({ 
  onBack,
  onClose
}) {
  return (
    <div className="about-wrapper">
      <div className="about-panel">
        <div className="about-header">
          <button className="about-icon-button" onClick={onBack} type="button">
            ←
          </button>
          <h1 className="about-title">About</h1>
          <button className="about-icon-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="about-list">
          <div className="about-section-title">App information</div>

          <div className="about-row">
            <div className="about-row-title">Version</div>
            <div className="about-row-subtitle">1.0.0</div>
          </div>

          <div className="about-row">
            <div className="about-row-title">Build</div>
            <div className="about-row-subtitle">2026.01</div>
          </div>
        </div>
      </div>
    </div>
  );
}