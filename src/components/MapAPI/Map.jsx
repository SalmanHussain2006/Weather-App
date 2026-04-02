import { useState, useRef, useEffect} from "react"
import styles from "./Map.module.css"

import { useMap, useMapsLibrary, APIProvider } from "@vis.gl/react-google-maps"
import { Map as GoogleMap } from "@vis.gl/react-google-maps";
import { getIPLocationData } from "../IPLocation/IPLocation"
import { getWeatherBundle, normalizeWeather } from "../../services/weatherApi"
import { TopCOLORS } from "../../constants/theme"
import { DEFAULT_LOCATION } from "../../constants/weatherConfig";

const placesLibrary = ["places"];
// rain intensity, snow, wind direction, wind speed

const WEATHER_LAYER_MAP = {
    rainIntensity: "PR0",
    snowAccumulation: "PAS0",
    windDirection: "WND",
    windSpeed: "WS10",
};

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

function Routing ({origin, destination, onRouteDetailsChange}) {
    const map = useMap();
    const routesLibrary = useMapsLibrary("routes");
    const polylinesRef = useRef([]);
    const lastRouteRecalcRef = useRef(0);

    useEffect(() => {
        let cancelledRequest = false;
        polylinesRef.current = []

        if (routesLibrary && map && origin && destination){
            console.log("We have reached the Routing function!");
            const { Route } = routesLibrary;

            async function calculateRoute() {
                const now = Date.now();
                if (now - lastRouteRecalcRef.current < 30000) return;
                lastRouteRecalcRef.current = now

                console.log(origin);
                console.log(destination);
                const { routes } = await Route.computeRoutes({
                    origin: origin,
                    destination: destination,
                    travelMode: "DRIVING",
                    fields: ["path", "distanceMeters", "durationMillis", "localizedValues"]
                })

                if (cancelledRequest) return;

                const route = routes[0];
                const polylines = route.createPolylines();
                polylines.forEach(p => p.setMap(map));
                polylinesRef.current = polylines;

                // Useful Console.log value here to know what data we are working with:
                console.log(routes[0]);
                console.log(route.distanceMeters);
                console.log(route.durationMillis);
                console.log(route.localizedValues);
                console.log(route.localizedValues.distance);
                console.log(route.localizedValues.duration);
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
        cancelledRequest = true;
        polylinesRef.current.forEach(p => p.setMap(null));
        polylinesRef.current = [];
        onRouteDetailsChange(null);
    }}, [map, routesLibrary, origin, destination, onRouteDetailsChange])

    return null
}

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
            const sourceAuto = new placesLibrary.Autocomplete(sourceRef.current);
            sourceListener = sourceAuto.addListener("place_changed", () => {
                const place = sourceAuto.getPlace();
                if (!place?.geometry) return;

                sourceLatLngRef.current = {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                };
                onSourceChange(sourceLatLngRef.current);

                if (sourceLatLngRef.current && destinationLatLngRef.current) {
                    fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
                }
            });
        }

        if (!showSourceSearchBar && destinationRef.current) {
            const destinationAuto = new placesLibrary.Autocomplete(destinationRef.current);
            destinationListener = destinationAuto.addListener("place_changed", () => {
                const place = destinationAuto.getPlace();
                if (!place?.geometry) return;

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
                    fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
                }
            });
        }

        return () => {
            if (sourceListener) sourceListener.remove();
            if (destinationListener) destinationListener.remove();
        }

    }, [placesLibrary, markerLibrary, map, onDestinationChange, onSourceChange, showSourceSearchBar])


    function fitMapBounds(sourceLatLng, destinationLatLng, map) {
        const bounds = new google.maps.LatLngBounds();
        bounds.extend(sourceLatLng);
        bounds.extend(destinationLatLng);
        map.fitBounds(bounds);
    }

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

function formatDistance(distanceMeters, distanceUnit) {
    if (distanceMeters == null) return "";

    if (distanceUnit === "km") {
        return `${(distanceMeters / 1000).toFixed(1)} km`;
    }

    return `${(distanceMeters / 1609.344).toFixed(1)} miles`;
}

function getSeverityLabel(value, thresholds) {
    if (value == null) return "Low";
    if (value >= thresholds.high) return "High";
    if (value >= thresholds.moderate) return "Moderate";
    return "Low";
}

function getRainAmountMm(weatherData) {
    return parseFloat(
        weatherData?.rainLast24Mm ?? weatherData?.forecastRainNext24Mm ?? 0
    ) || 0;
}

function getSnowAmountMm(weatherData) {
    const desc = String(weatherData?.currentDesc || "").toLowerCase();
    if (!desc.includes("snow")) return 0;

    return parseFloat(
        weatherData?.snowLast24Mm ?? weatherData?.forecastSnowNext24Mm ?? 1
    ) || 1;
}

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

    function getUserLocation() {
        hasGeocodedRef.current = false;
        if ("geolocation" in navigator) {
            if (watchID) {
                navigator.geolocation.clearWatch(watchID);
                setWatchID(null);
            }

            navigator.geolocation.getCurrentPosition( (position) => {
                const userPosition = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }
                console.log("User's latitude is :", userPosition.lat);
                console.log("User's longitude is :", userPosition.lng);
                
                setUserLocation({
                    lat: userPosition.lat,
                    lng: userPosition.lng
                })

                // setDataFromDestinationCity(null);

            }, (error) => {
                console.error("Error getting user location:",error);
            })
        } else {
            console.error("Geolocation is not available: ", error);
        }
    }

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
