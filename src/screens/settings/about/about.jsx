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

          <div className="about-section-title about-section-gap">Legal</div>

          <button type="button" className="about-row about-button-row">
            <div className="about-text">
              <div className="about-row-title">Terms</div>
              <div className="about-row-subtitle">
                Read the terms and conditions for using the app
              </div>
            </div>
            <span className="about-chevron">›</span>
          </button>

          <button type="button" className="about-row about-button-row">
            <div className="about-text">
              <div className="about-row-title">Privacy Policy</div>
              <div className="about-row-subtitle">
                Learn how your data is handled and protected
              </div>
            </div>
            <span className="about-chevron">›</span>
          </button>

          <div className="about-section-title about-section-gap">More</div>

          <button type="button" className="about-row about-button-row">
            <div className="about-text">
              <div className="about-row-title">Open source licenses</div>
              <div className="about-row-subtitle">
                View third-party libraries and licenses
              </div>
            </div>
            <span className="about-chevron">›</span>
          </button>

          <div className="about-row">
            <div className="about-row-title">Support</div>
            <div className="help-answer"><a href="mailto:contact@thebestappever.com">contact@thebestappever.com</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}