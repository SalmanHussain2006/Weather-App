import styles from "./Home.module.css";
import { useState } from "react";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  function renderScreen() {
    if (isFullScreen) {
      return (
        <FullForecast
          isFullScreen={isFullScreen}
          onToggleScreen={setIsFullScreen}
        />
      );
    }

    return (
      <PlanningPage
        isFullScreen={isFullScreen}
        onToggleScreen={setIsFullScreen}
      />
    );
  }

  return (
    <div className={styles.homeContainer}>
      {renderScreen()}
    </div>
  );
}