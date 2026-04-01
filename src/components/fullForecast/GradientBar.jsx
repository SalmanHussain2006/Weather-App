{/*Renders a gradient progress bar with a movable indicator (the ellipse) based on a value from 0–100. 
    Clamp values to force them to stay between 0 - 100. */}

import styles from "../../screens/full-forecast/FullForecast.module.css";

export default function GradientBar({ ellipse, id, value = 0 }) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const leftPercent = `calc(${clampedValue}% - 8px)`;

  return (
    <div className={styles.gradientBar} style={{ position: "relative" }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="8"
        viewBox="0 0 413 4"
        fill="none"
        preserveAspectRatio="none"
      >
        <rect width="413" height="4" rx="2" fill={`url(#${id})`} />
        <defs>
          <linearGradient
            id={id}
            x1="0"
            y1="0"
            x2="371.7"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4792F2" />
            <stop offset="0.151298" stopColor="#65DB7C" />
            <stop offset="0.347984" stopColor="#F5E753" />
            <stop offset="0.589142" stopColor="#E63A52" />
            <stop offset="1" stopColor="#75212D" />
          </linearGradient>
        </defs>
      </svg>

      <img
        src={ellipse}
        alt=""
        className={styles.ellipse}
        style={{
          position: "absolute",
          left: leftPercent,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      />
    </div>
  );
}