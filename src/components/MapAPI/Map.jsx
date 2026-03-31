import { useState, useRef, useEffect} from "react"
import styles from "./Map.module.css"

import { useMap, useMapsLibrary, APIProvider, AdvancedMarker } from "@vis.gl/react-google-maps"
import { Map as GoogleMap } from "@vis.gl/react-google-maps";

const placesLibrary = ['places']

function ThreeLineIcon() {
    return (
        <div className={styles.threeLineIconContainer}>
            <div className={styles.threeLineIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="#606060"/>
                </svg>
            </div>
        </div>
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

function PinPointIconTMP({ getUserLocation }) { /* has the get user function */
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

function PinPointIcon() { /* clearly doesnt have a get user function here */
    return (
        <button type="button" className={styles.pinPointIconContainer}>
            <div className={styles.pinPointIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#606060"/>
                </svg>
            </div>
        </button>
    );
}

function Routing ({origin, destination}) {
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
                    travelMode: 'DRIVING',
                    fields: ['path', 'distanceMeters', 'durationMillis', 'localizedValues']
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
            }

            calculateRoute()
        }

    return () => {
        cancelledRequest = true;
        polylinesRef.current.forEach(p => p.setMap(null));
        polylinesRef.current = [];
        
    }}, [map, routesLibrary, origin, destination])

    return null
}

function GoToLocation({userLocation }) {
    const map = useMap();

    useEffect(() => {
        if (map && userLocation) {
            map.panTo(userLocation);
            map.setZoom(20);
    }  }, [map, userLocation])

    return null
}

function PlacesSearch({onSourceChange, onDestinationChange, userLocation, getUserLocation, hasGeocodedRef}) {
    const placesLibrary = useMapsLibrary('places');
    const sourceRef = useRef(null);
    const destinationRef = useRef(null);
    const map = useMap();
    const sourceLatLngRef = useRef(null);
    const destinationLatLngRef = useRef(null);

    useEffect(() => {
        if (!placesLibrary) return;

        const sourceAuto = new placesLibrary.Autocomplete(sourceRef.current);
        const sourceListener = sourceAuto.addListener('place_changed', () => {
            const place = sourceAuto.getPlace();
            if (!place?.geometry) return;

            sourceLatLngRef.current = {
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng()
            }
            onSourceChange(sourceLatLngRef.current);

            if (sourceLatLngRef.current && destinationLatLngRef.current) {
                fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
            }
        })

        const destinationAuto = new placesLibrary.Autocomplete(destinationRef.current);
        const destinationListener = destinationAuto.addListener('place_changed', () => {
            const place = destinationAuto.getPlace();
            if (!place?.geometry) return;

            destinationLatLngRef.current = {
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng()
            }
            onDestinationChange(destinationLatLngRef.current)

            if (sourceLatLngRef.current && destinationLatLngRef.current) {
                fitMapBounds(sourceLatLngRef.current, destinationLatLngRef.current, map);
            }
        })

        return () => {
            sourceListener.remove();
            destinationListener.remove();
        }

    }, [placesLibrary, map])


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
            <SourceSearchBar 
                sourceRef={sourceRef} 
                userLocation={userLocation} 
                getUserLocation={getUserLocation}
                onUserLocationAsSource={onUserLocationAsSource}    
                hasGeocodedRef={hasGeocodedRef}
            />
            <DestinationSearchBar destinationRef={destinationRef} />
        </div>
    )
}

function SourceSearchBar({ sourceRef, userLocation, getUserLocation, onUserLocationAsSource, hasGeocodedRef}) {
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
            <ThreeLineIcon />
            <input className={styles.searchInput}
                ref={sourceRef}
                id="source-city-input"
                type="text"
                placeholder="Entering starting point..."
            />
            <PinPointIconTMP getUserLocation={getUserLocation} />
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

function Map() {
    const [dataFromSourceCity, setDataFromSourceCity] = useState(null)
    const [dataFromDestinationCity, setDataFromDestinationCity] = useState(null)
    const [userLocation, setUserLocation] = useState(null)
    const [watchID, setWatchID] = useState(null);
    const [trackingStatus, setTrackingStatus] = useState(null);
    const lastLiveUpdateTime = useRef(0);
    const hasGeocodedRef = useRef(false);

    // https://developers.google.com/maps/documentation/javascript/reference/places-widget#Autocomplete.getPlace
    // https://developers.google.com/maps/documentation/javascript/reference/places-service#PlaceResult

    useEffect(() => {
        trackRealTimeMovement();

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

    return (
        <div className={styles.map} id="map">
            <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                <GoogleMap
                    style={{ width: '100%', height: '100vh' }}
                    defaultCenter={{ lat: 51.505, lng: -0.09 }}
                    defaultZoom={10}
                    disableDefaultUI={true}
                    clickableIcons={false}
                >
                    {dataFromSourceCity && dataFromDestinationCity ? (
                        <Routing
                            origin={dataFromSourceCity}
                            destination={dataFromDestinationCity}
                        />
                    ) : userLocation && dataFromDestinationCity ? (
                        <Routing
                            origin={userLocation}
                            destination={dataFromDestinationCity}
                        />
                    ) : null}
                    {/* {userLocation && (
                        <AdvancedMarker
                            position={userLocation}
                        />
                    )} */}
                    <GoToLocation userLocation={userLocation} />
                </GoogleMap>
                <PlacesSearch
                    onSourceChange={setDataFromSourceCity}
                    onDestinationChange={setDataFromDestinationCity}
                    userLocation={userLocation}
                    getUserLocation={getUserLocation}
                    hasGeocodedRef={hasGeocodedRef}
                />
            </APIProvider>
        </div>
    )
}

export default Map
