import Settings from '../settings/settings';
import FullForecastTop from '../full-forecast-top/fullForecastTop';
import FullForecastBottom from "../full-forecast-bottom/fullForecastBottom";
import PlanningPage from '../planning-page/planningPage';

import styles from "./Home.module.css";

export default function Home() {
    return (
        <div className={styles.homeContainer}>
            <Settings />
            <FullForecastTop />
            <FullForecastBottom />
            <PlanningPage />
        </div>
    );
}