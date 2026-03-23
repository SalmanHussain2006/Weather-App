import styles from "./stylerouteMakerPage.module.css"
import indicatorToggle from "../../assets/icons/Indicator.svg"
import sunImage from "../../assets/images/large_sun.png"
import { useState, useRef, useEffect} from "react"
import Map from "../../components/MapAPI/Map"
// import { SourceCity, DestinationCity } from "../../components/MapAPI/Map"

function SearchBar() {
  return (
    <div className={styles.searchBarContainer}> {/* all contents on search bar section */}
    <div className={styles.threeLineIconContainer}>
      <div className={styles.threeLineIcon}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="#606060"/>
        </svg>
      </div>
    </div> 
    <div className={styles.searchBar}>
      <input className={styles.searchInput} type="text" placeholder="Search starting point..."/>
    </div>
    <div className={styles.magnifyingIcon}>
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M26.1333 28L17.7333 19.6C17.0667 20.1333 16.3 20.5556 15.4333 20.8667C14.5667 21.1778 13.6444 21.3333 12.6667 21.3333C10.2444 21.3333 8.19444 20.4944 6.51667 18.8167C4.83889 17.1389 4 15.0889 4 12.6667C4 10.2444 4.83889 8.19444 6.51667 6.51667C8.19444 4.83889 10.2444 4 12.6667 4C15.0889 4 17.1389 4.83889 18.8167 6.51667C20.4944 8.19444 21.3333 10.2444 21.3333 12.6667C21.3333 13.6444 21.1778 14.5667 20.8667 15.4333C20.5556 16.3 20.1333 17.0667 19.6 17.7333L28 26.1333L26.1333 28ZM12.6667 18.6667C14.3333 18.6667 15.75 18.0833 16.9167 16.9167C18.0833 15.75 18.6667 14.3333 18.6667 12.6667C18.6667 11 18.0833 9.58333 16.9167 8.41667C15.75 7.25 14.3333 6.66667 12.6667 6.66667C11 6.66667 9.58333 7.25 8.41667 8.41667C7.25 9.58333 6.66667 11 6.66667 12.6667C6.66667 14.3333 7.25 15.75 8.41667 16.9167C9.58333 18.0833 11 18.6667 12.6667 18.6667Z" fill="#606060"/>
      </svg>
    </div>
  </div>
  );
}

function LocationInformation() {
  return (
    <div className={styles.currentLocationContainer}> {/* shows locations  */}
    <div className={styles.primaryLocationText}>Mile End</div>
    <div className={styles.secondaryLocationText}>London, UK</div>
  </div>
  );
}

function WeatherInformation() {
  return (
  <div className={styles.currentWeatherContainer}> {/* shows weather details  */}
    <div className={styles.temperatureText}>14°</div>
    <div className={styles.weatherIconImg} />
  </div>
  );
}

function InformationContainer() {
  return (
  <div className={styles.currentInfoContainer}> {/* tab info container  */}
    <LocationInformation />
    <WeatherInformation />
  </div>
  );
}

function LineTab() {
  return (
  <div className={styles.linetab}> {/* line tab */}
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="5" viewBox="0 0 158 5" fill="none">
      <path d="M0 2.5C0 1.11929 1.11929 0 2.5 0H155.5C156.881 0 158 1.11929 158 2.5C158 3.88071 156.881 5 155.5 5H2.5C1.11929 5 0 3.88071 0 2.5Z" fill="white" fillOpacity="0.79"/>
    </svg>
  </div>
  );
}

function PullDownTab() {
  return (
  <div className={styles.topSection}> {/* pulldown tab section */}
    <div className={styles.topSectionContainer}> {/* container for tab info */}
      <InformationContainer />
      <LineTab />
    </div>
  </div>
  );
}

function TabOverlay() {
  return (
    <div className={styles.tabOverlay}> 
      <PullDownTab />
      <Map />
    </div>
  );
}

export default function PlanningPage() {
  return (
    <div className={styles.wrapper}> {/* main wrapper */}
      <PullDownTab />
      
      <Map />
    </div>
  );
}