import "./styleplanningPage.css";

export default function PlanningPage() {
  return (
    <div className="wrapper"> {/* main wrapper */}
      <div className="topSection"> {/* pulldown tab section */}
        <div className="topSectionContainer"> {/* container for tab info */}
          <div className="currentInfoContainer"> {/* tab info container  */}
            <div className="currentLocationContainer"> {/* shows locations  */}
              <div className="primaryLocationText">Mile End</div>
              <div className="secondaryLocationText">London, UK</div>
            </div>
            <div className="currentWeatherContainer"> {/* shows weather details  */}
              <div className="temperatureText">14°</div>
              <div className="weatherIconImg" />
            </div>
          </div>
          <div className="linetab">
            <svg xmlns="http://www.w3.org/2000/svg" width="110" height="5" viewBox="0 0 158 5" fill="none">
              <path d="M0 2.5C0 1.11929 1.11929 0 2.5 0H155.5C156.881 0 158 1.11929 158 2.5C158 3.88071 156.881 5 155.5 5H2.5C1.11929 5 0 3.88071 0 2.5Z" fill="white" fill-opacity="0.79"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="map" />
    </div>
  );
}