import styles from "./End_Location.module.css"
import indicatorToggle from "../../assets/icons/Indicator.svg"
import sunImage from "../../assets/images/large_sun.png"
// import map from "../../assets/images/Map.png"
import { useState, useRef, useEffect} from "react"
import Map from "../../components/MapAPI/Map"

// Renders general location of user from the API
function LocationDisplay() {
    return (
        <div className={styles.locationDisplay} id="location-display">
            <h3 className={styles.specificLocation}>Mile End</h3>
            <h4 className={styles.generalLocation}>London, UK</h4>
        </div>
    )
}

// Renders todays temperature based on user's location and weather forecasts.
// This will rely on an API to fetch the temperature info.
function TodayTemperature() {
    return (
        <div className={styles.todayTemperature} id="today-temperature">
            <h2>14°</h2>
        </div>
    )
}

// Renders todays weather condition based on user's location and weather forecasts
// This will rely on an API to fetch the weather condition as well as the corresponding image.
function TodayWeatherCondition() {
    return (
        <div id="today-weather-condition">
            <img className={styles.todayWeatherConditionIcon} src={sunImage}/>
        </div>
    )
}

// Renders both todays temperature and weather condition based on user's location and weather forecasts.
// This extra function is important in regards to CSS stylings to do with flex-boxes.
function TodayTemperatureCondition() {
    return (
        <div className={styles.todayTemperatureCondition} id="today-temperature-condition">
            <TodayTemperature />
            <TodayWeatherCondition />
        </div>
    )
}

// Renders the location, temperature and weather condition of today based on user's location
// and weather forecasts by combining previous components into a single component.
function TodayState() {
    return (
        <div className={styles.todayState} id="today-state">
            <LocationDisplay />
            <TodayTemperatureCondition />
        </div>
    )
}

// Slide down toggle that allows the user to access the full weather forecast.
function ToggleFullForecast() {
    return (
        <div className={styles.toggleFullForecast} id="toggle-full-forecast">
            <img src={indicatorToggle}/>
        </div>
    )
}


// Displays todays current state as well as the ability to access the full weather forecast
// by combining previous components into 1.
function WeatherDisplay() {
    return (
        <div className={styles.weatherDisplay} id="weather-display">
            <TodayState />
            <ToggleFullForecast />
        </div>
    )
}

function EndLocation() {
    return (
        <div className={styles.endLocation} id="end-location">
            <WeatherDisplay />
            <Map />
            {/* <SearchBar /> */}
        </div>
    )
}

export default EndLocation;