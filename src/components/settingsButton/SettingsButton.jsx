import styles from "./SettingsButton.module.css";
import settingsIcon from "../../assets/icons/settings_icon.png";

// Settings button component with optional custom styling and click handler
export default function SettingsButton({
  className = "",
  onClick,
  ariaLabel = "Open settings",
  isOpen = false,
}) {
  // Combines the default button style with any extra class passed in
  const buttonClassName = className
    ? `${styles.button} ${className}`
    : styles.button;

  // Adds a rotation class to the icon when the settings panel is open
  const iconClassName = isOpen
    ? `${styles.icon} ${styles.iconOpen}`
    : styles.icon;

  return (
    <button
      type="button"
      className={buttonClassName}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <img src={settingsIcon} alt="" className={iconClassName} />
    </button>
  );
}