
import FullForecast from "../full-forecast/Full-Forecast";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <FullForecast />
    </div>
  );
}