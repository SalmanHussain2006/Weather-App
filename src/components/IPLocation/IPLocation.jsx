const IP_API_URL =
  "http://ip-api.com/json/?fields=status,message,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query";

export async function getIPLocationData() {
  const response = await fetch(IP_API_URL);

  // Failed IP lookup
  if (!response.ok) {
    throw new Error(`IP lookup failed with HTTP ${response.status}`);
  }

  const data = await response.json();

  if (data.status !== "success") {
    throw new Error(data.message || "IP lookup failed");
  }

  // Print to console successful lookup and details 
  console.log("%c[IPLocation] Location fetched successfully", "color:#4fffb0;font-weight:bold");
  console.group("%cDevice Location Details", "color:#00d4ff;font-size:13px;font-weight:bold");
  console.log("%cIP Address   %c" + data.query, "color:#555577", "color:#e8e8ff");
  console.log(
    "%cCountry      %c" + data.country + " (" + data.countryCode + ")",
    "color:#555577",
    "color:#e8e8ff"
  );
  console.log("%cRegion       %c" + (data.regionName || "—"), "color:#555577", "color:#e8e8ff");
  console.log("%cCity         %c" + (data.city || "—"), "color:#555577", "color:#4fffb0;font-weight:bold");
  console.log("%cPostcode     %c" + (data.zip || "—"), "color:#555577", "color:#e8e8ff");
  console.log("%cTimezone     %c" + (data.timezone || "—"), "color:#555577", "color:#e8e8ff");
  console.log("%cCoordinates  %c" + data.lat + ", " + data.lon, "color:#555577", "color:#e8e8ff");
  console.log("%cISP          %c" + (data.isp || "—"), "color:#555577", "color:#e8e8ff");
  console.log("%cOrg          %c" + (data.org || "—"), "color:#555577", "color:#e8e8ff");
  console.log("%cAS           %c" + (data.as || "—"), "color:#555577", "color:#e8e8ff");
  console.groupEnd();
  console.log("%c[IPLocation] Raw response:", "color:#555577", data);

  return {
    ...data,
    locationQuery:
      data.city && data.countryCode
        ? `${data.city},${data.countryCode}`
        : null,
  };
}

export default getIPLocationData;

