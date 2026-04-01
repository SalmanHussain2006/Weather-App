import { TopCOLORS, BottomCOLORS } from "./theme";

// change this value to update the theme everywhere so: "sunny", "cloudy", "rainy", "snowy"
const WEATHER = "sunny";

// change this value to update the weather location everywhere
export const DEFAULT_LOCATION = "Mile End,GB";

export const topColour = TopCOLORS[WEATHER];
export const bottomColour = BottomCOLORS[WEATHER];
