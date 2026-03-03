import FullForecastTop from '../full-forecast-top/fullForecastTop';
import styles from "./Home.module.css";

export default function Home() {
    return (
        <div className={styles.homeContainer}>
            <FullForecastTop />
        </div>
    );
}