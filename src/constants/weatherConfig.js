import { TopCOLORS, BottomCOLORS } from "./theme";

// Change this value to update the theme everywhere: "sunny", "cloudy", "rainy", "snowy"
const WEATHER = "cloudy";

// Change this value to update the weather location everywhere
export const DEFAULT_LOCATION = "Mile End,GB";

export const topColour = TopCOLORS[WEATHER];
export const bottomColour = BottomCOLORS[WEATHER];
