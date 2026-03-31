import "./help-and-faq.css";

export default function HelpFaq({ 
  onBack,
  onClose 
}) {
  const faqItems = [
    {
      question: "How does Driving Mode work?",
      answer:
        "Driving Mode adjusts route guidance and risk interpretation based on your selected vehicle type.",
    },
    {
      question: "What do the Preferences settings control?",
      answer:
        "Preferences control which driving and weather details appear on the map and during your journey.",
    },
    {
      question: "Why is a warning more severe for some vehicles?",
      answer:
        "Some conditions, like strong wind, may pose a greater risk for trucks or motorcycles than for cars.",
    },
    {
      question: "How is Driving Risk calculated?",
      answer:
      "Driving Risk is estimated using live and recent weather conditions such as rain, wind, visibility, temperature, and possible road surface hazards.",
    },
    {
      question: "How is Driving Risk calculated?",
      answer:
      "Driving Risk is estimated using live and recent weather conditions such as rain, wind, visibility, temperature, and possible road surface hazards.",
    }
  ];

  return (
    <div className="help-wrapper">
      <div className="help-panel">
        <div className="help-header">
          <button className="help-icon-button" onClick={onBack} type="button">
            ←
          </button>
          <h1 className="help-title">Help & FAQ</h1>
          <button className="help-icon-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="help-list">
          <div className="help-section-title">Frequently asked questions</div>

          {faqItems.map((item) => (
            <div key={item.question} className="help-row">
              <div className="help-question">{item.question}</div>
              <div className="help-answer">{item.answer}</div>
            </div>
          ))}

          <div className="help-section-title contact-section">
            Contact & Support
          </div>

          <div className="help-row">
            <div className="help-question">Need more help?</div>
            <div className="help-answer">
              Contact support for help with app settings, alerts, and account-related issues.
            </div>
          </div>

          <div className="help-row">
            <div className="help-question">Support email</div>
            <div className="help-answer"><a href="mailto:contact@thebestappever.com">contact@thebestappever.com</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}