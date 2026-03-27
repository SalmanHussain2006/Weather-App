import styles from "./Home.module.css";
import PlanningPage from "../planning-page/planningPage";
import FullForecast from "../full-forecast/Full-Forecast";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <PlanningPage />
      {/* <FullForecast /> */}
    </div>
  );
}