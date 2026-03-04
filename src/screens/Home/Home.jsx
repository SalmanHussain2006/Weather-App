import FullForecastBottom from "../full-forecast-bottom/fullForecastBottom";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <FullForecastBottom />
    </div>
  );
}