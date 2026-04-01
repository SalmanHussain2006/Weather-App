{/*
    This file contains helper functions for the full forecast screen. Centralises logic for interpreting data.
    Choosing correct weather icons, calculating driving and ice risk, 
    and humidity labels and descriptions based on weather data.
    Building map URLs and formatting date labels for the forecast screen (rainfall & time suggestions).
    .JS file as its for logic, utilities and helpers.
*/}

import snow from "../assets/icons/snow.svg";

import daySunnyIcon from "../assets/images/day-sunny.png";
import sunnyCloudyIcon from "../assets/images/sunny-cloudy.png";
import dayCloudyIcon from "../assets/images/day-cloudy.png";
import heavyRainIcon from "../assets/images/heavy-rain.png";
import lightningRainIcon from "../assets/images/lightning-rain.png";
import nightIcon from "../assets/images/night.png";
import nightCloudyIcon from "../assets/images/night-cloudy.png";
import largeSunIcon from "../assets/images/large_sun.png";

{/*Lookup map with O(1) access instead of condition chains to openweather map api icon codes to my custom image files */}
export function getLocalWeatherIcon(iconCode = "01d") {
  const iconMap = {
    "01d": daySunnyIcon,
    "01n": nightIcon,

    "02d": sunnyCloudyIcon,
    "02n": nightCloudyIcon,

    "03d": dayCloudyIcon,
    "03n": nightCloudyIcon,

    "04d": dayCloudyIcon,
    "04n": nightCloudyIcon,

    "09d": heavyRainIcon,
    "09n": heavyRainIcon,

    "10d": heavyRainIcon,
    "10n": heavyRainIcon,

    "11d": lightningRainIcon,
    "11n": lightningRainIcon,

    "13d": snow,
    "13n": snow,

    "50d": dayCloudyIcon,
    "50n": nightCloudyIcon,
  };

  return iconMap[iconCode] || daySunnyIcon;
}

{/*For the top large weather icon, I want to show a big sun icon.*/ }
export function getTopWeatherIcon(iconCode = "01d") {
  if (iconCode === "01d") return largeSunIcon;
  return getLocalWeatherIcon(iconCode);
}

{/*Helper function that returns a humidity label based on the humidity percentage. */}
export function getHumidityLabel(humidity) {
  if (humidity == null) return "LOW";
  if (humidity < 40) return "LOW";
  if (humidity < 70) return "MODERATE";
  return "HIGH";
}

{/*Helper function: mini-algorithmish, normalise scores and combines them, 
  like a weighted scoring system that combined those two factors to estimate driving risk.
  Windscore: converts windspeed to percentage risk /80 as 80km/h assuming to be very dangerous.
  Math.min ensures it stays between 0 and 100 for a clean normalised scale.
  Visibility score: does opposite: 10-vis, as high vis is safe, and score 0 = safe, 100 = dangerous.
  Lastly we combine both scores in the return as they both contribute 50% each to overall driving risk.*/}
export function getDrivingRisk(windKmh, visibilityKm) {
  const wind = parseFloat(windKmh) || 0;
  const vis = parseFloat(visibilityKm) || 10;

  const windScore = Math.min(100, (wind / 80) * 100);
  const visScore = Math.min(100, ((10 - vis) / 10) * 100);

  return Math.round(windScore * 0.5 + visScore * 0.5);
}

export function getDrivingRiskLabel(risk) {
  if (risk < 30) return "LOW";
  if (risk < 60) return "MODERATE";
  if (risk < 80) return "HIGH";
  return "VERY HIGH";
}

export function getDrivingRiskDescription(risk) {
  if (risk < 30) {
    return {
      main: "Low likelihood of sudden hazards",
      detail: "Surface conditions mostly dry or lightly damp",
    };
  }
  if (risk < 60) {
    return {
      main: "Some weather-related hazards possible",
      detail: "Stay alert for reduced visibility and damp roads",
    };
  }
  if (risk < 80) {
    return {
      main: "Elevated chance of hazardous driving conditions",
      detail: "Use extra caution and increase following distance",
    };
  }
  return {
    main: "High likelihood of significant road hazards",
    detail: "Delay travel if possible and drive defensively",
  };
}

export function getHumidityDescription(humidity) {
  if (humidity < 40) {
    return {
      main: "Dry air supports steady tyre grip",
      detail: "Road surfaces are less likely to feel slick",
    };
  }
  if (humidity < 70) {
    return {
      main: "Moderate moisture may affect road feel",
      detail: "Expect occasional damp patches in shaded areas",
    };
  }
  return {
    main: "High moisture can reduce surface traction",
    detail: "Drive smoothly and allow extra braking distance",
  };
}

{/*The getIceRisk function calculates an ice risk based on temperature, rain, and humidity.*/}
export function getIceRisk(tempMin, currentTemp, humidity, rainMm) {
  const minTemp = parseFloat(tempMin);
  const nowTemp = parseFloat(currentTemp);
  const humid = parseFloat(humidity) || 0;
  const rain = parseFloat(rainMm) || 0;

  let score = 0;

  if (!Number.isNaN(minTemp)) {
    if (minTemp <= -2) score += 60;
    else if (minTemp <= 0) score += 45;
    else if (minTemp <= 2) score += 25;
    else if (minTemp <= 4) score += 10;
  }

  if (!Number.isNaN(nowTemp) && nowTemp <= 2) {
    score += 20;
  }

  if (rain >= 3) score += 15;
  else if (rain > 0) score += 8;

  if (humid >= 85) score += 10;
  else if (humid >= 70) score += 5;

  return Math.min(100, Math.max(0, Math.round(score)));
}

export function getIceRiskLabel(risk) {
  if (risk < 20) return "VERY LOW";
  if (risk < 40) return "LOW";
  if (risk < 65) return "MODERATE";
  if (risk < 85) return "HIGH";
  return "VERY HIGH";
}

export function getIceRiskDescription(risk) {
  if (risk < 20) {
    return {
      main: "Minimal chance of icy spots",
      detail: "Road temperatures are generally above freezing",
    };
  }
  if (risk < 40) {
    return {
      main: "Low chance of isolated icy patches",
      detail: "Watch bridges and shaded roads in early hours",
    };
  }
  if (risk < 65) {
    return {
      main: "Moderate risk of slippery sections",
      detail: "Reduce speed where surfaces remain damp and cold",
    };
  }
  if (risk < 85) {
    return {
      main: "High likelihood of icy road segments",
      detail: "Increase braking distance and avoid abrupt steering",
    };
  }
  return {
    main: "Very high risk of widespread icy conditions",
    detail: "Delay non-essential travel until temperatures rise",
  };
}

{/*Time suggestion based on risk: high risk -> delay travel, night + medium ice risk -> Wait till morning
  Rain/Snow -> Drive carefully. Implemented conditional logic based on these factors 
*/}
export function getTimeSuggestion(drivingRisk, iceRisk, currentIcon, currentDesc) {
  const desc = String(currentDesc || "").toLowerCase();
  const isNight = String(currentIcon || "").endsWith("n");

  if (drivingRisk >= 80 || iceRisk >= 85) {
    return "Delay non-essential trips until conditions improve.";
  }

  if (isNight && (drivingRisk >= 50 || iceRisk >= 40)) {
    return "If possible, travel after sunrise for better visibility and grip.";
  }

  if (desc.includes("rain") || desc.includes("snow") || desc.includes("mist")) {
    return "Leave earlier and allow extra stopping distance in wet conditions.";
  }

  if (isNight) {
    return "Current conditions are manageable, but daytime travel offers clearer visibility.";
  }

  return "Conditions are favorable; standard travel times should be comfortable.";
}

{/*Handles rainfall value formatting (e.g 5 -> 5 mm), handles missing rain data.*/}
export function getRainfallValue(weather) {
  if (weather?.rainLast24Mm != null) return `${weather.rainLast24Mm} mm`;
  if (weather?.forecastRainNext24Mm != null) return `${weather.forecastRainNext24Mm} mm`;
  return "0 mm";
}

export function getDateLabel() {
  const now = new Date();
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
  }).format(now);
}

{/*Builds the Google Static Map URL with the provided coordinates and API key.*/}
export function getGoogleStaticMapUrl(coords) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!coords || !apiKey) return "";

  const { lat, lng } = coords;

  return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=14&size=1200x2000&scale=2&maptype=roadmap&markers=color:red%7C${lat},${lng}&key=${apiKey}`;
}

export function getWeatherType(currentDesc = "") {
  const desc = String(currentDesc).toLowerCase();

  if (desc.includes("cloud")) return "cloudy";
  if (desc.includes("rain")) return "rainy";
  if (desc.includes("snow")) return "snowy";
  return "sunny";
}