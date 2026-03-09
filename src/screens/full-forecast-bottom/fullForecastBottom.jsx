import "./stylebottom-forecast.css";
import snow from "../../assets/icons/snow.svg";
import car from "../../assets/icons/car.svg";
import raindrop from "../../assets/icons/Icon.svg"; // reuse as “humidity” icon
import indicator from "../../assets/icons/Indicator.svg"; // optional (or use the pill div)
import ellipse from "../../assets/icons/Ellipse.svg";
import { BottomCOLORS } from "../../constants/theme";
import Tint from "../../components/Tint/Tint";
import BlurredSection from "../../components/blurredSection/BlurredSection";

let colour = BottomCOLORS.rainy; // sunny, cloudy, rainy, snowy

export default function FullForecastBottom() {
  return (
    <div className="wrapper">
      {/* Map background + tint */}
      <div className="map"></div>
      <Tint backgroundColour={colour} />

      {/* Soft blur behind content */}
      <div className="blurOverlay"></div>

      {/* ===== Top cards (2x2 grid) ===== */}
      <div className="cardsGrid">
        {/* ICE RISK */}
        <div className="card" style={{ backgroundColor: colour[1] }}>
          <div className="cardLabel">
            <img src={snow} alt="ice risk" className="cardIcon" />
            <span>ICE RISK</span>
          </div>
          <p className="cardValue">VERY LOW</p>
          <p className="cardDesc">Moderate temp. in last 24h</p>
          <p className="cardDescSmall">No icy patches on roads.</p>
        </div>

        {/* DRIVING RISK */}
        <div className="card" style={{ backgroundColor: colour[1] }}>
          <div className="cardLabel">
            <img src={car} alt="driving risk" className="cardIcon" />
            <span>DRIVING RISK</span>
          </div>
          <p className="cardValue">LOW</p>

        <div className="gradientBar">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="4"
                viewBox="0 0 413 4"
                fill="none"
                preserveAspectRatio="none"
            >
                <path
                d="M39.9951 0C39.5339 0.588528 39.2686 1.2711 39.2686 2C39.2686 2.7289 39.5339 3.41147 39.9951 4H2C0.895435 3.99999 0 3.10457 0 2C0 0.895431 0.895431 4.65575e-08 2 0H39.9951ZM411 0C412.105 5.3473e-06 413 0.895434 413 2C413 3.10457 412.105 4 411 4H49.375C49.8363 3.41143 50.1016 2.72898 50.1016 2C50.1016 1.27102 49.8363 0.588569 49.375 0H411Z"
                fill="url(#paint0_linear)"
                />
                <defs>
                <linearGradient
                    id="paint0_linear"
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

            <img src={ellipse} alt="" className="ellipse" />
            </div>

          <p className="cardDesc">Low likelihood of sudden hazards</p>
          <p className="cardDescSmall">Surface conditions mostly dry or lightly damp</p>
        </div>

        {/* TIME SUGGESTIONS */}
        <div className="card" style={{ backgroundColor: colour[1] }}>
          <div className="cardLabel">
            <span className="dot"></span>
            <span>TIME SUGGESTIONS</span>
          </div>
          <p className="tipText">Aim to travel during daylight hours for better visibility</p>
        </div>

        {/* HUMIDITY */}
        <div className="card" style={{ backgroundColor: colour[1] }}>
          <div className="cardLabel">
            <img src={raindrop} alt="humidity" className="cardIcon" />
            <span>HUMIDITY</span>
          </div>
          <p className="cardValue">LOW</p>
          
        <div className="gradientBar">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="4"
                viewBox="0 0 413 4"
                fill="none"
                preserveAspectRatio="none"
            >
                <path
                d="M39.9951 0C39.5339 0.588528 39.2686 1.2711 39.2686 2C39.2686 2.7289 39.5339 3.41147 39.9951 4H2C0.895435 3.99999 0 3.10457 0 2C0 0.895431 0.895431 4.65575e-08 2 0H39.9951ZM411 0C412.105 5.3473e-06 413 0.895434 413 2C413 3.10457 412.105 4 411 4H49.375C49.8363 3.41143 50.1016 2.72898 50.1016 2C50.1016 1.27102 49.8363 0.588569 49.375 0H411Z"
                fill="url(#paint0_linear)"
                />
                <defs>
                <linearGradient
                    id="paint0_linear"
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

            <img src={ellipse} alt="" className="ellipse" />
            </div>

          <p className="cardDesc">Low likelihood of sudden hazards</p>
          <p className="cardDescSmall">Surface conditions mostly dry or lightly damp</p>
        </div>
      </div>

      {/* ===== Weekly forecast rows ===== */}
      <div className="weeklyList">
        <ForecastRow day="Today" desc="Cloudy and Sunny" iconClass="iconCloudSun" temps="3° | 9°" />
        <ForecastRow day="Tue" desc="Sunny" iconClass="iconSun" temps="1° | 7°" />
        <ForecastRow day="Wed" desc="Thunderstorm" iconClass="iconStorm" temps="3° | 11°" />
        <ForecastRow day="Thu" desc="Cloudy" iconClass="iconCloud" temps="4° | 9°" />
        <ForecastRow day="Fri" desc="Cloudy and Sunny" iconClass="iconCloudSun" temps="0° | 6°" />
        <ForecastRow day="Sat" desc="Sunny" iconClass="iconSun" temps="-1° | 5°" />
        <ForecastRow day="Sun" desc="Rainy" iconClass="iconRain" temps="2° | 9°" />
      </div>

      {/* Bottom fade like Figma */}
      <BlurredSection backgroundColour={colour} />

      {/* Bottom indicator (pick ONE) */}
      <div className="indicator">
        <img src={indicator} alt="indicator" />
      </div>

      {/* OR use a simple pill:
          <div className="pill"></div>
      */}
    </div>
    
  );
}

function ForecastRow({ day, desc, iconClass, temps }) {
  return (
    <div className="row" style={{ backgroundColor: colour[1] }}>
      <span className="rowDay">{day}</span>
      <span className="rowDesc">{desc}</span>

      <div className="rowRight">
        <div className={`weatherIcon ${iconClass}`} />
        <span className="rowTemps">{temps}</span>
      </div>
    </div>
  );
}