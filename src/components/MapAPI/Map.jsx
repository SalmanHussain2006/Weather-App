import { useState, useRef, useEffect} from "react"
import styles from "./Map.module.css"

import { useMap, useMapsLibrary, APIProvider } from "@vis.gl/react-google-maps"
import { Map as GoogleMap } from "@vis.gl/react-google-maps";
import { getIPLocationData } from "../IPLocation/IPLocation"
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi"
import { TopCOLORS } from "../../constants/theme"
import { DEFAULT_LOCATION } from "../../constants/weatherConfig";

// Weather layer types: rain intensity, snow, wind direction, wind speed
const WEATHER_LAYER_MAP = {
    rainIntensity: "PR0",
    snowAccumulation: "PAS0",
    windDirection: "WND",
    windSpeed: "WS10",
};

// Vehicle severity thresholds. Numbers needed to determine labels of: Low, Moderate, High for each weather condition and vehicle type
const VEHICLE_SEVERITY_THRESHOLDS = {
    Car: {
        rain: { moderate: 2, high: 8 },
        snow: { moderate: 0.5, high: 2 },
        wind: { moderate: 40, high: 60 },
    },
    Truck: {
        rain: { moderate: 3, high: 9 },
        snow: { moderate: 0.5, high: 2 },
        wind: { moderate: 25, high: 40 },
    },
    Motorcycle: {
        rain: { moderate: 1, high: 4 },
        snow: { moderate: 0.2, high: 1 },
        wind: { moderate: 20, high: 30 },
    },
};

// Three line icon found in the search bar
function ThreeLineIcon() {
    return (
        <div className={styles.threeLineIconContainer}>
            <div className={styles.threeLineIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M 3 18 V 16 H 21 V 18 H 3 Z M 3 13 V 11 H 21 V 13 H 3 Z M 3 8 V 6 H 21 V 8 H 3 Z" fill="#606060"/>
                </svg>
            </div>
        </div>
    );
}

// Back arrow icon found in the source search bar to go back to destination search bar
function BackArrowIcon({goBack}) {
    return (
        <button type="button" className={styles.backArrowIconContainer} onClick={goBack}>
            <div className={styles.backArrowIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M14.75 5.75L8.5 12L14.75 18.25" fill="#606060"/>
                </svg>
            </div>
        </button>
    );
}

// Magnifying glass icon found in the search bars
function MagnifyingIcon() {
    return (
        <button type="button" className={styles.magnifyingIconContainer}>
            <div className={styles.magnifyingIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32" fill="none">
                    <path d="M26.1333 28L17.7333 19.6C17.0667 20.1333 16.3 20.5556 15.4333 20.8667C14.5667 21.1778 13.6444 21.3333 12.6667 21.3333C10.2444 21.3333 8.19444 20.4944 6.51667 18.8167C4.83889 17.1389 4 15.0889 4 12.6667C4 10.2444 4.83889 8.19444 6.51667 6.51667C8.19444 4.83889 10.2444 4 12.6667 4C15.0889 4 17.1389 4.83889 18.8167 6.51667C20.4944 8.19444 21.3333 10.2444 21.3333 12.6667C21.3333 13.6444 21.1778 14.5667 20.8667 15.4333C20.5556 16.3 20.1333 17.0667 19.6 17.7333L28 26.1333L26.1333 28ZM12.6667 18.6667C14.3333 18.6667 15.75 18.0833 16.9167 16.9167C18.0833 15.75 18.6667 14.3333 18.6667 12.6667C18.6667 11 18.0833 9.58333 16.9167 8.41667C15.75 7.25 14.3333 6.66667 12.6667 6.66667C11 6.66667 9.58333 7.25 8.41667 8.41667C7.25 9.58333 6.66667 11 6.66667 12.6667C6.66667 14.3333 7.25 15.75 8.41667 16.9167C9.58333 18.0833 11 18.6667 12.6667 18.6667Z" fill="#606060"/>
                </svg>
            </div>
        </button>
    );
}

// Pin point icon found in the source search bar to use current location as source
function PinPointIcon({getUserLocation}) { /* has the get user function */
    return (
        <button type="button" className={styles.pinPointIconContainer} onClick={getUserLocation}>
            <div className={styles.pinPointIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#606060"/>
                </svg>
            </div>
        </button>
    );
}

// This function gets the colour theme based on the weather condition
function getWeatherThemeColour(currentDesc = "") {
    const desc = currentDesc.toLowerCase();
    let weatherType = "sunny";
    if (desc.includes("cloud")) weatherType = "cloudy";
    else if (desc.includes("rain")) weatherType = "rainy";
    else if (desc.includes("snow")) weatherType = "snowy";
    return TopCOLORS[weatherType][1];
}

// Component to display route distance and duration when route calculated
function RouteDetails({ distanceMeters, duration, distanceUnit }) {
    return (
        <div className={styles.routeDetailsContainer}>
            <div className={styles.routeDetailItem}>
                <span className={styles.routeDetailLabel}>Distance</span>
                <span className={styles.routeDetailValue}>
                    {formatDistance(distanceMeters, distanceUnit)}
                </span>
            </div>
            <div className={styles.routeDetailDivider} />
            <div className={styles.routeDetailItem}>
                <span className={styles.routeDetailLabel}>Duration</span>
                <span className={styles.routeDetailValue}>{duration}</span>
            </div>
        </div>
    );
}

// Main routing component calculating route and displaying the path on the map
function Routing ({origin, destination, onRouteDetailsChange}) {
    const map = useMap();
    const routesLibrary = useMapsLibrary("routes");
    const polylinesRef = useRef([]);
    const lastRouteRecalcRef = useRef(0);
    const prevOriginRef = useRef(null);
    const prevDestinationRef = useRef(null);


    useEffect(() => {
        let cancelledRequest = false;

        // Routing function has successfully been executed
        if (routesLibrary && map && origin && destination){
            const { Route } = routesLibrary;
            const originChanged = origin?.lat !== prevOriginRef.current?.lat || origin?.lng !== prevOriginRef.current?.lng;
            const destinationChanged = destination?.lat !== prevDestinationRef.current?.lat || destination?.lng !== prevDestinationRef.current?.lng;

            async function calculateRoute() {
                const now = Date.now();
                const enoughTimePassed = now - lastRouteRecalcRef.current < 10000;
                // Conditional check to see if enough time has passed before the next query as well as both the 
                // origin and destination are not the same as in the previous routing request.
                if (enoughTimePassed && !originChanged && !destinationChanged) return;
                
                // Stores key information that will be used by the routing function in future requests to avoid spam and unnecessary usage of the API/
                prevOriginRef.current = origin;
                prevDestinationRef.current = destination;
                lastRouteRecalcRef.current = now;

                // Sends a request to the API with the start and end position as well as specifying the fields to be returned alongside
                // the route that is to be displayed on the map.
                const { routes } = await Route.computeRoutes({
                    origin: origin,
                    destination: destination,
                    travelMode: "DRIVING", // Focus is on the drivers, so the only travel mode that is considered is DRIVING.
                    fields: ["path", "distanceMeters", "durationMillis", "localizedValues"]
                })

                // Check to see that the routes contains actual data within as well as to see if the user cancelled their request at any point.
                if (!routes || routes.length == 0){
                    onRouteDetailsChange(null);
                    return;
                } else if (cancelledRequest) return;

                // Extracts the information after requesting from the API. Then draws the polylines from the routing request onto the map for the routing.
                const route = routes[0];
                const polylines = route.createPolylines();
                polylines.forEach(p => p.setMap(map));
                polylinesRef.current = polylines;

                // Stores the distance and time information to display to the user about the current routing information.
                onRouteDetailsChange({
                    distanceMeters: route.distanceMeters,
                    duration: route.localizedValues.duration?.text ?? route.localizedValues.duration
                });
            }

            calculateRoute()
        } else {
            onRouteDetailsChange(null);
        }

    return () => {
        // Sets a flag to cancel any further request sent to the API, then removes all the polylines and reset the polylinesRef.
        cancelledRequest = true;
        polylinesRef.current.forEach(p => p.setMap(null));
        polylinesRef.current = [];
        onRouteDetailsChange(null);
    }}, [map, routesLibrary, origin, destination, onRouteDetailsChange])

    return null
}

// Component to pan and zoom to user location and display a marker there
function GoToLocation({userLocation }) {
    const markerLibrary = useMapsLibrary("marker");
    const map = useMap();
    const userMarkerRef = useRef(null);

    useEffect(() => {
        if (userMarkerRef.current) {
            userMarkerRef.current.map = null;
        }

        if (map && userLocation) {
            map.panTo(userLocation);
            map.setZoom(20);
        }

        if (markerLibrary) {
            const { AdvancedMarkerElement } = markerLibrary;
            const userPinPoint = document.createElement("img");
            userPinPoint.src = new URL("./../../assets/images/icon_userpointer.png", import.meta.url).href;
            userPinPoint.style.width = "50px";
            userPinPoint.style.height = "auto";
            userMarkerRef.current = new AdvancedMarkerElement({
                map,
                position: userLocation,
                title: "Your Location!",
                content: userPinPoint
            });
        }
    }, [map, userLocation])

    return null
}

// Component to search the starting and end location and calculate route between them and display
function PlacesSearch({onSourceChange, onDestinationChange, userLocation, getUserLocation, onClearRoute, hasGeocodedRef}) {
    const placesLibrary = useMapsLibrary("places");
    const markerLibrary = useMapsLibrary("marker");
    const sourceRef = useRef(null);
    const destinationRef = useRef(null);
    const destinationMarkerRef = useRef(null);
    const sourceLatLngRef = useRef(null);
    const destinationLatLngRef = useRef(null);
    const [showSourceSearchBar, setShowSourceSearchBar] = useState(false); 
    const map = useMap();

    function goBackToDestinationSearchBar() {
        clearRoute();
        setShowSourceSearchBar(false);
    }

    function clearRoute() {
        sourceLatLngRef.current = null;
        destinationLatLngRef.current = null;
        onClearRoute(); 
        if (sourceRef.current) {
            sourceRef.current.value = "";
        }
        if (destinationRef.current) {
            destinationRef.current.value = "";
        }
        if (destinationMarkerRef.current) {
            destinationMarkerRef.current.map = null;
            destinationMarkerRef.current = null;
        }
    }

    useEffect(() => {
        if (!placesLibrary || !map) return;

        let sourceListener = null;
        let destinationListener = null;

        if (showSourceSearchBar && sourceRef.current) {
            // Calls the Autocomplete service from the API which provides 5 maximum options of locations that match to some degree what the user typed.
            const sourceAuto = new placesLibrary.Autocomplete(sourceRef.current);
            sourceListener = sourceAuto.addListener("place_changed", () => {
                const place = sourceAuto.getPlace();
                if (!place?.geometry) return;

                // Extracts the latitude and longitude values from the selected option by the user from the API.
                sourceLatLngRef.current = {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                };
                onSourceChange(sourceLatLngRef.current);

                if (sourceLatLngRef.current && destinationLatLngRef.current) {
                    // Makes the map zoom out and displays the whole route. The user can still interact with the map and zoom in to where they are at.
                    fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
                }
            });
        }

        if (!showSourceSearchBar && destinationRef.current) {
            // Calls the Autocomplete service from the API which provides 5 maximum options of locations that match to some degree what the user typed.
            const destinationAuto = new placesLibrary.Autocomplete(destinationRef.current);
            destinationListener = destinationAuto.addListener("place_changed", () => {
                const place = destinationAuto.getPlace();
                if (!place?.geometry) return;

                // Extracts the latitude and longitude values from the selected option by the user from the API.
                destinationLatLngRef.current = {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                };

                if (destinationMarkerRef.current) {
                    destinationMarkerRef.current.map = null;
                }

                onDestinationChange(destinationLatLngRef.current);
                setShowSourceSearchBar(true);

                if (markerLibrary) {
                    const { AdvancedMarkerElement } = markerLibrary;
                    const destinationPinPoint = document.createElement("img");
                    destinationPinPoint.src = new URL("./../../assets/images/icon_endpointer.png", import.meta.url).href;
                    destinationPinPoint.style.width = "40px";
                    destinationPinPoint.style.height = "auto";
                    destinationMarkerRef.current = new AdvancedMarkerElement({
                        map,
                        position: destinationLatLngRef.current,
                        title: "Destination here!",
                        content: destinationPinPoint
                    });
                }

                if (sourceLatLngRef.current && destinationLatLngRef.current) {
                    // Makes the map zoom out and displays the whole route. The user can still interact with the map and zoom in to where they are at.
                    fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
                }
            });
        }

        return () => {
            if (sourceListener) sourceListener.remove();
            if (destinationListener) destinationListener.remove();
        }

    }, [placesLibrary, markerLibrary, map, onDestinationChange, onSourceChange, showSourceSearchBar])

    // Calls the current instance of the map and uses the latitude and longitude values of the source and destination location to set bounds,
    // zooming the correct amount to be able display the whole route to the user.
    function fitMapBounds(sourceLatLng, destinationLatLng, map) {
        const bounds = new google.maps.LatLngBounds();
        bounds.extend(sourceLatLng);
        bounds.extend(destinationLatLng);
        map.fitBounds(bounds);
    }


    // When the user allows for the map to detect its position, then the latitude and longitude values can be stored
    // to both sourceLatLngRef as well as sourceLocation for later use. This also checks to see if the routing can already
    // be displayed to the user, zooming out to display it completely.
    function onUserLocationAsSource(latLng) {
        sourceLatLngRef.current = latLng;
        onSourceChange(latLng);

        if (sourceLatLngRef.current && destinationLatLngRef.current) {
            fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
        }
    }

    return (
        <div className={styles.searchPosition}>
            {showSourceSearchBar ? (
                <SourceSearchBar
                    sourceRef={sourceRef} 
                    userLocation={userLocation} 
                    getUserLocation={getUserLocation}
                    onUserLocationAsSource={onUserLocationAsSource}
                    hasGeocodedRef={hasGeocodedRef}
                    goBack={goBackToDestinationSearchBar}
                />
            ) : (
                <DestinationSearchBar destinationRef={destinationRef} />
            )}
        </div>
    )
}

// Search bar component for starting point input
function SourceSearchBar({ sourceRef, userLocation, getUserLocation, onUserLocationAsSource, hasGeocodedRef, goBack }) {
    const geocodingLib = useMapsLibrary("geocoding");
    const map = useMap();


    useEffect(() => {
        if (!geocodingLib || !map || !userLocation) return;
        if (hasGeocodedRef.current) return;
        const geocoder = new geocodingLib.Geocoder();
        console.log(geocoder);

        geocoder.geocode({location : userLocation})
            .then(response => {
                if(sourceRef.current && response?.results?.length) {
                    sourceRef.current.value = response.results[0].formatted_address;
                    console.log(response.results[0].formatted_address);
                    onUserLocationAsSource(userLocation);
                    hasGeocodedRef.current = true;
                }
            }
        )
    }, [geocodingLib, map, userLocation])

    return (
        <div className={styles.sourceSearchBarContainer}> 
            <BackArrowIcon goBack={goBack}/>
            <input className={styles.searchInput}
                ref={sourceRef}
                id="source-city-input"
                type="text"
                placeholder="Entering starting point..."
            />
            <PinPointIcon getUserLocation={getUserLocation} />
            <MagnifyingIcon />
        </div>
    );
}

// Search bar component for destination point input
function DestinationSearchBar({ destinationRef }) {
    return (
        <div className={styles.destinationSearchBarContainer}> 
            <ThreeLineIcon />
            <input className={styles.searchInput}
                ref={destinationRef}
                id="destination-city-input"
                type="text"
                placeholder="Enter destination..."
            />
            <MagnifyingIcon />
        </div>
    );
}

// Weather overlay component to display weather layers on map when user selects respective overlay settings 
function WeatherOverlay({ overlaySettings }) {
    const map = useMap();

    useEffect(() => {
        if (!map || !overlaySettings) return;

        const activeKey = Object.keys(overlaySettings).find(
            (key) => overlaySettings[key]
        );

        if (!activeKey) return;

        const weatherType = WEATHER_LAYER_MAP[activeKey];
        if (!weatherType) return;

        const weatherLayer = new google.maps.ImageMapType({
            getTileUrl: (coords, zoom) => {
                return `https://maps.openweathermap.org/maps/2.0/weather/${weatherType}/${zoom}/${coords.x}/${coords.y}?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`;
            },
            tileSize: new google.maps.Size(256, 256),
            name: activeKey,
            opacity: 0.5
        });

        map.overlayMapTypes.push(weatherLayer);

        return () => {
            const index = map.overlayMapTypes.getArray().indexOf(weatherLayer);
            if (index !== -1) {
                map.overlayMapTypes.removeAt(index);
            }
        };
    }, [map, overlaySettings]);

    return null;
}

// Zooms to user's IP location 
function IPLocationController({ ipLocation }) {
    const map = useMap();
    const hasZoomedRef = useRef(false);

    useEffect(() => {
        if (map && ipLocation && !hasZoomedRef.current) {
            map.panTo(ipLocation);
            map.setZoom(13);
            hasZoomedRef.current = true;
        }
    }, [map, ipLocation]);

    return null;
}

// Function to convert distance from km <-> miles based on user's preferences
function formatDistance(distanceMeters, distanceUnit) {
    if (distanceMeters == null) return "";

    if (distanceUnit === "km") {
        return `${(distanceMeters / 1000).toFixed(1)} km`;
    }

    return `${(distanceMeters / 1609.344).toFixed(1)} miles`;
}

// Converts a weather value into a simple Low / Moderate / High label using the selected thresholds
function getSeverityLabel(value, thresholds) {
    if (value == null) return "Low";
    if (value >= thresholds.high) return "High";
    if (value >= thresholds.moderate) return "Moderate";
    return "Low";
}

// Uses recorded rain first, then forecast rain, so the panel still works even if one field is missing
function getRainAmountMm(weatherData) {
    return parseFloat(
        weatherData?.rainLast24Mm ?? weatherData?.forecastRainNext24Mm ?? 0
    ) || 0;
}

// Only treats snow as relevant when the current weather description actually mentions snow
function getSnowAmountMm(weatherData) {
    const desc = String(weatherData?.currentDesc || "").toLowerCase();
    if (!desc.includes("snow")) return 0;

    return parseFloat(
        weatherData?.snowLast24Mm ?? weatherData?.forecastSnowNext24Mm ?? 1
    ) || 1;
}

// Builds a small risk summary panel showing how current weather conditions affect the selected vehicle
function VehicleSeverityPanel({ selectedVehicle, weatherData, className, style = {} }) {
    const thresholds =
        VEHICLE_SEVERITY_THRESHOLDS[selectedVehicle] ||
        VEHICLE_SEVERITY_THRESHOLDS.Car;

    const rainMm = getRainAmountMm(weatherData);
    const snowMm = getSnowAmountMm(weatherData);
    const windKmh = parseFloat(weatherData?.windKmh) || 0;

    const rainSeverity = getSeverityLabel(rainMm, thresholds.rain);
    const snowSeverity = getSeverityLabel(snowMm, thresholds.snow);
    const windSeverity = getSeverityLabel(windKmh, thresholds.wind);

    return (
        <div
            className={`${styles.vehicleSeverityPanel} ${className}`}
            style={style}
        >
            <div className={styles.vehicleSeverityTitle}>
                Vehicle: {selectedVehicle}
            </div>

            <div className={styles.vehicleSeverityRow}>
                <span>Rain:</span>
                <span>{rainSeverity}</span>
            </div>

            <div className={styles.vehicleSeverityRow}>
                <span>Snow:</span>
                <span>{snowSeverity}</span>
            </div>

            <div className={styles.vehicleSeverityRow}>
                <span>Wind:</span>
                <span>{windSeverity}</span>
            </div>
        </div>
    );
}

// Main component displaying map of area, weather overlays, user location, route and route details 
function Map({ overlaySettings, distanceUnit, selectedVehicle }) {
    const [dataFromSourceCity, setDataFromSourceCity] = useState(null)
    const [dataFromDestinationCity, setDataFromDestinationCity] = useState(null)
    const [userLocation, setUserLocation] = useState(null)
    const [watchID, setWatchID] = useState(null);
    const [trackingStatus, setTrackingStatus] = useState(null);
    const lastLiveUpdateTime = useRef(0);
    const hasGeocodedRef = useRef(false);
    const [routeDetails, setRouteDetails] = useState(null)
    const [ipLocation, setIpLocation] = useState(null)
    const [showPlacesSearch, setShowPlacesSearch] = useState(false)
    const [buttonColour, setButtonColour] = useState(TopCOLORS["sunny"][2])
    const [weatherData, setWeatherData] = useState(null);

    // https://developers.google.com/maps/documentation/javascript/reference/places-widget#Autocomplete.getPlace
    // https://developers.google.com/maps/documentation/javascript/reference/places-service#PlaceResult

    useEffect(() => {
        let cancelled = false;
        getWeatherBundle(DEFAULT_LOCATION)
            .then((bundle) => {
                if (cancelled) return;
                const data = normalizeWeather(bundle);
                setWeatherData(data);
                setButtonColour(getWeatherThemeColour(data.currentDesc));
            })
            .catch(() => {});
        return () => { cancelled = true; };
    }, [])

    useEffect(() => {
        trackRealTimeMovement();

        getIPLocationData()
            .then((data) => {
                if (data.lat && data.lon) {
                    setIpLocation({ lat: data.lat, lng: data.lon });
                }
            })
            .catch(() => {});

        return () => {
            stopRealTimeMovementTrack();
        }
    }, [])

    // Gets users location based on geolocation api from browser
    function getUserLocation() {
        // Resets the hasGeocodedRef as well checking to see if the user has given permission for the app to use their location and fetch information through GPS.
        hasGeocodedRef.current = false;
        if ("geolocation" in navigator) {
            if (watchIDRef.current) {
                navigator.geolocation.clearWatch(watchIDRef.current);
                watchIDRef.current = null;
            }

            // Gets the current location of the user once by extracting their latitude and longitude values and setting it to the userLocation state.
            navigator.geolocation.getCurrentPosition( (position) => {
                const userPosition = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }
                
                setUserLocation({
                    lat: userPosition.lat,
                    lng: userPosition.lng
                })

            }, (error) => {
                console.error("Error getting user location:",error);
            })
        } else {
            console.error("Geolocation is not available: ", error);
        }
    }

    // Tracks users real time movement and updates marker on map
    function trackRealTimeMovement() {
        if (!("geolocation" in navigator)) {
            setTrackingStatus('denied');
            return;
        }

        if (watchID) return;

        const ID = navigator.geolocation.watchPosition( 
            (position) => {
                const now = Date.now();
                const isTooSoon = now - lastLiveUpdateTime.current < 5000;

                if (isTooSoon) return;

                lastLiveUpdateTime.current = now;
                setUserLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                })
                setTrackingStatus('tracking');
        }, (error) => {
            console.log(error);
            setTrackingStatus('denied');
        },
        {
            enableHighAccuracy: true,
            maximumAge: 10000,
            timeout: 5000
        })

        setWatchID(ID);
    }

     // Stops tracking the real time movement of the user if there is a watchID from when the app first started tracking the user's real time movement.
    function stopRealTimeMovementTrack() {
        if (!watchID) return;
        navigator.geolocation.clearWatch(watchID);
        setWatchID(null);
        setTrackingStatus('idle');
    }

    function clearRoute() {
        setDataFromSourceCity(null);
        setDataFromDestinationCity(null);
        setRouteDetails(null);
    }

    return (
        <div className={styles.map} id="map">
            <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                <GoogleMap
                    style={{ width: "100%", height: "100%" }}
                    defaultCenter={{ lat: 51.505, lng: -0.09 }}
                    defaultZoom={14}
                    disableDefaultUI={true}
                    clickableIcons={false}
                    mapId={"DEMO_MAP_ID"}
                    gestureHandling="greedy"
                    scrollwheel={true}
                    zoomControl={false}
                    disableDoubleClickZoom={false}
                >
                    {/* The following employs short circuiting to check if the source location is from the user manually typing the information
                    or if the source location is obtained by getting the user's geolocation. This is to minimise API requests and conflicts that may occur. */}
                    {dataFromSourceCity && dataFromDestinationCity ? (
                        <Routing
                            origin={dataFromSourceCity}
                            destination={dataFromDestinationCity}
                            onRouteDetailsChange={setRouteDetails}
                        />
                    ) : userLocation && dataFromDestinationCity ? (
                        <Routing
                            origin={userLocation}
                            destination={dataFromDestinationCity}
                            onRouteDetailsChange={setRouteDetails}
                        />
                    ) : null}
                    <GoToLocation userLocation={userLocation} />
                    <IPLocationController ipLocation={ipLocation} />
                    <WeatherOverlay overlaySettings={overlaySettings} />
                </GoogleMap>

                {showPlacesSearch && (
                    <VehicleSeverityPanel
                        selectedVehicle={selectedVehicle}
                        weatherData={weatherData}
                        style={{ background: buttonColour }}
                    />
                )}

                {routeDetails ? (
                    <RouteDetails 
                        distanceMeters={routeDetails.distanceMeters}
                        duration={routeDetails.duration}
                        distanceUnit={distanceUnit}
                    />
                ) : null}
                {showPlacesSearch ? (
                    <PlacesSearch
                        onSourceChange={setDataFromSourceCity}
                        onDestinationChange={setDataFromDestinationCity}
                        userLocation={userLocation}
                        getUserLocation={getUserLocation}
                        hasGeocodedRef={hasGeocodedRef}
                        onClearRoute={clearRoute}
                    />
                ) : (
                    <button
                        className={styles.startPlanningButton}
                        style={{ background: buttonColour }}
                        onClick={() => setShowPlacesSearch(true)}
                    >
                        Start Planning
                    </button>
                )}
            </APIProvider>
        </div>
    )
}

export default Map
