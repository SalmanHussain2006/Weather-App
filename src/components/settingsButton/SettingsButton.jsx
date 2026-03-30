import styles from "./SettingsButton.module.css";
import settingsIcon from "../../assets/icons/settings_icon.png";

export default function SettingsButton({
  className = "",
  onClick,
  ariaLabel = "Open settings",
}) {
  const buttonClassName = className
    ? `${styles.button} ${className}`
    : styles.button;

  return (
    <button
      type="button"
      className={buttonClassName}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <img src={settingsIcon} alt="" className={styles.icon} />
    </button>
  );
}
