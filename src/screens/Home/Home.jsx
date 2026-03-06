import Settings from '../settings/settings';
import styles from "./Home.module.css";

export default function Home() {
    return (
        <div className={styles.homeContainer}>
            <Settings />
        </div>
    );
}