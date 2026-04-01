{/*This file contains fallback data for the full forecast screen, when API fails, waiting to load.*/}
{/*It includes hourly and daily forecast samples with associated weather icons.*/}

export const fallbackHourly = [
  { time: "Now", temp: 14, icon: "01d", desc: "clear sky" },
  { time: "5PM", temp: 14, icon: "02d", desc: "few clouds" },
  { time: "6PM", temp: 12, icon: "03d", desc: "cloudy" },
  { time: "7PM", temp: 12, icon: "02n", desc: "night clouds" },
  { time: "8PM", temp: 10, icon: "01n", desc: "clear night" },
];

export const fallbackDaily = [
  { day: "Today", desc: "Cloudy and Sunny", icon: "02d", temps: "3° | 9°" },
  { day: "Tue", desc: "Sunny", icon: "01d", temps: "1° | 7°" },
  { day: "Wed", desc: "Thunderstorm", icon: "11d", temps: "3° | 11°" },
  { day: "Thu", desc: "Cloudy", icon: "03d", temps: "4° | 9°" },
  { day: "Fri", desc: "Cloudy and Sunny", icon: "02d", temps: "0° | 6°" },
  { day: "Sat", desc: "Sunny", icon: "01d", temps: "-1° | 5°" },
  { day: "Sun", desc: "Rainy", icon: "10d", temps: "2° | 9°" },
];