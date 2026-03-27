import styles from "./Home.module.css";
import PlanningPage from "../planning-page/planningPage";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <PlanningPage />
    </div>
  );
}