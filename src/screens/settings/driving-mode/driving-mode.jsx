// Vehicle selection panel for choosing the driving mode in the settings
import "./driving-mode.css";

import privateIcon from "../../../assets/icons/car_icon.png";
import taxiIcon from "../../../assets/icons/truck_icon.png";
import motorcycleIcon from "../../../assets/icons/motorbike_icon.png";

export default function DrivingMode({
  onBack,
  onClose,
  selectedVehicle,
  onSelectVehicle,
}) {
  // List of available vehicle options shown in the panel
  const options = [
    {
      title: "Car",
      description: "Display routes suitable for cars and small vehicles",
      icon: privateIcon,
    },
    {
      title: "Truck",
      description: "Display routes suitable for trucks and large vehicles",
      icon: taxiIcon,
    },
    {
      title: "Motorcycle",
      description: "Displaty routes suitable for motorcycles and two-wheelers",
      icon: motorcycleIcon,
    },
  ];

  return (
    <div className="driving-wrapper">
      <div className="driving-panel">
        <div className="driving-header">
          <button className="driving-icon-button" onClick={onBack}>←</button>
          <h1 className="driving-title">Vehicle type</h1>
          <button className="driving-icon-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="driving-list">
          {options.map((option) => {
            const isSelected = selectedVehicle === option.title;

            return (
              <div
                key={option.title}
                className={`vehicle-row ${isSelected ? "selected" : ""}`}
                onClick={() => onSelectVehicle(option.title)}
              >
                <div className="vehicle-icon-area">
                  <img
                    src={option.icon}
                    alt={option.title}
                    className="vehicle-icon"
                  />
                </div>

                <div className="vehicle-text">
                  <div className="vehicle-name">{option.title}</div>
                  <div className="vehicle-description">{option.description}</div>
                </div>

                {isSelected && <div className="vehicle-check">✓</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}