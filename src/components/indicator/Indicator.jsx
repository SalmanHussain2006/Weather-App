import styles from "./Indicator.module.css";
import indicator from "../../assets/icons/indicator.svg";

export default function Indicator({ isFullScreen, onToggleScreen }) {
    function handleToggleScreen() {
        if (typeof onToggleScreen === "function") {
            onToggleScreen(!isFullScreen);
        }
    }

    return (
        <button
            type="button"
            className={styles.indicator}
            onClick={handleToggleScreen}
            aria-label={isFullScreen ? "Switch to planning page" : "Switch to full forecast"}
        >
            <img src={indicator} alt="indicator" />
        </button>
    )
}