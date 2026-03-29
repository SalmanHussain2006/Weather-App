import { useState, useRef, useEffect} from "react"
import styles from "./Map.module.css"


// Other Imports:
// import {Autocomplete, TextField} from "@mui/material"

// Google Map Imports:
// import { GoogleMap, LoadScript, Autocomplete} from '@react-google-maps/api' 

// Leaflet Imports Below:
// import {MapContainer, TileLayer, useMap, Marker, Popup, useMapEvents} from 'react-leaflet'
// import L from "leaflet"

// Leaflet Routing Machine Imports:
// import "leaflet-routing-machine"
// import "leaflet-routing-machine/dist/leaflet-routing-machine.css"


// Geocoding Imports Below:
// import "leaflet-control-geocoder/dist/Control.Geocoder.css"
// import "leaflet-control-geocoder/dist/Control.Geocoder.js"
// import * as LCG from "leaflet-control-geocoder"
import { useMap, useMapsLibrary, APIProvider } from "@vis.gl/react-google-maps"
import { Map as GoogleMap } from "@vis.gl/react-google-maps";

const placesLibrary = ['places']

// function LocationMarker({ locateTrigger }) {
//     const [position, setPosition] = useState(null)
//     const map = useMapEvents({
//         locationfound(e) {
//             setPosition(e.latlng)
//             map.flyTo(e.latlng, map.getZoom())
//         },
//     })

//     useEffect(() => {
//         if (!locateTrigger) {
//             return
//         }

//         map.locate()
//     }, [locateTrigger, map])

//     return position === null ? null : (
//         <Marker position={position}>
//             <Popup>You are here!</Popup>
//         </Marker>
//     )
// }

// async function FetchCity(value) {
//     if (value === ""){
//         return
//     }

//     const response = await fetch(`https://photon.komoot.io/api/?q=${value}&limit=5`);
    
//     if (response.status === 400) {
//         console.log("Bad request from the server (Only for developers): https://photon.komoot.io/api/?q=&limit=5");
//         return;
//     }
    
//     const data = await response.json();
//     const cities = data.features.map(f => {
//         if (f.properties.osm_id && f.properties.name && f.properties.type && f.properties.country) {
//             return {
//                 osm_id: f.properties.osm_id,
//                 lat: f.geometry.coordinates[0],
//                 lng: f.geometry.coordinates[1],
//                 city: f.properties.name,
//                 type: f.properties.type,
//                 country: f.properties.country
//             }
//         }
//     }).filter(f => f !== undefined)

//     console.log(cities) // first 5 top results from api

//     return cities
// }

// function FetchCityCoordinates(value) {
//     console.log(value)

//     const cityCoordinates = {
//         lat : value.lat,
//         lng : value.lng
//     }
//     console.log(cityCoordinates);

//     return cityCoordinates
// }

// function SearchBar({ inputProps, InputProps, placeholder, ...params }) {
//   return (
//     <div className={styles.searchBarContainer} ref={InputProps?.ref}>
//         <div className={styles.searchBar}>
//             <input className={styles.searchInput} {...inputProps} {...params} placeholder={placeholder} />
//         </div>
//     </div>
//   );
// }


// function SourceCity({ setDataFromSourceCity, currentLocationClick }) {
//     const [sourceCity, setSourceCity] = useState([]);

//     return (
//         <div className={styles.searchBarContainer} id="source-city-container">
//             {threeLineIcon()}
//             <Autocomplete
//                 id="source-city"
//                 onInputChange={async (event, value) => {
//                     const result = await FetchCity(value);
//                     if (result !== ""){
//                         setSourceCity(result)
//                     }
//                 }}
//                 onChange={(event, value) => {
//                     console.log(value)
//                     if (value && typeof value === "object"){
//                         const result = FetchCityCoordinates(value);
//                         setDataFromSourceCity(result)
//                     }
//                 }}
//                 options={Array.isArray(sourceCity) ? sourceCity: []}
//                 // classes={classes}
//                 getOptionKey={(options) => options.osm_id}
//                 getOptionLabel={(option) => `${option.city}, ${option.country}`}
//                 renderInput={(params) => <SearchBar {...params} placeholder="Enter starting point..."/>}
//             />
//             <PinPointIcon currentLocationClick={currentLocationClick} />
//             {magnifyingIcon()}
//         </div>
//     )
// }

// function DestinationCity({setDataFromDestinationCity}) {
//     const [destinationCity, setDestinationCity] = useState({})

//     return (
//         <div className={styles.destinationCity} id="destination-city-container">
//             <Autocomplete
//                 id="destination-city"
//                 onInputChange={async (event, value) => {
//                     const result = await FetchCity(value);
//                     if (result !== ""){
//                         setDestinationCity(result)
//                     }
//                 }}
//                 onChange={(event, value) => {
//                     console.log(value)
//                     if (value && typeof value === "object") {
//                         const result = FetchCityCoordinates(value);
//                         setDataFromDestinationCity(result)                       
//                     }

//                 }}
//                 options={Array.isArray(destinationCity) ? destinationCity: []}
//                 // classes={classes}
//                 getOptionKey={(options) => options.osm_id}
//                 getOptionLabel={(option) => `${option.city}, ${option.country}`}
//                 renderInput={(params) => <SearchBar {...params} placeholder="Enter destination..."/>}
//             />
//         </div>
//     )
// }


// function Routing({ sourceCity, destinationCity }) {
//     const map = useMap();
//     const routingControlRef = useRef(null);
//     console.log(sourceCity, destinationCity);

//     useEffect(() => {
//         if (sourceCity && destinationCity) {
//             routingControlRef.current = L.Routing.control({
//                 position: "bottomright",
//                 waypoints: [
//                     L.latLng(sourceCity.lat, sourceCity.lng),
//                     L.latLng(destinationCity.lat, destinationCity.lng)
//                 ],
//                 router: new L.Routing.GraphHopper('274e4312-b254-427b-952f-0ecf5bbe80c1',{
//                     urlParameters: {
//                         vehicle: 'car'
//                     }
//                 }
//                     // { serviceUrl: 'https://router.project-osrm.org/route/v1'}
//                 ),
//                 geocoder: L.Control.Geocoder.photon()
//             }).addTo(map)
//         }
//         else{
//             console.log("sourceCity or destinationCity is null!")
//         }

//         return () => {
//             if (routingControlRef.current) {
//                 routingControlRef.current.remove()
//                 routingControlRef.current = null
//             }
//         }
//     }, [sourceCity, destinationCity])

//     return null
// } 

// function SearchBars( {setDataFromSourceCity, setDataFromDestinationCity, setLocateTrigger} ) {
//     return (
//         <div className={styles.searchPosition}>
//             <SourceCity
//                 setDataFromSourceCity={setDataFromSourceCity}
//                 currentLocationClick={() => setLocateTrigger((current) => current + 1)}
//             />
//             <DestinationCity setDataFromDestinationCity={setDataFromDestinationCity}/>
//         </div>
//     );
// }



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
    const polylinesRef = useRef([])

    useEffect(() => {
        if (routesLibrary && map && origin && destination){
            console.log("We have reached the Routing function!");
            const { Route } = routesLibrary;
            async function calculateRoute() {
                const { routes } = await Route.computeRoutes({
                    origin: origin,
                    destination: destination,
                    travelMode: 'DRIVING',
                    fields: ['path', 'distanceMeters', 'durationMillis', 'localizedValues']
                })

                const route = routes[0];

                const polylines = route.createPolylines();
                polylines.forEach(p => p.setMap(map));
                polylinesRef.current = polylines;
            }

            calculateRoute()
        }

    return () => {
        polylinesRef.current.forEach(p => p.setMap(null));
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

function PlacesSearch({onSourceChange, onDestinationChange, getUserLocation}) {
    const placesLibrary = useMapsLibrary('places');
    const sourceRef = useRef(null);
    const destinationRef = useRef(null);

    useEffect(() => {
        if (!placesLibrary) {return}

        const sourceAuto = new placesLibrary.Autocomplete(sourceRef.current);
        sourceAuto.addListener('place_changed', () => {
            const place = sourceAuto.getPlace();
            console.log(place);
            onSourceChange({
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng()
            })
        })

        const destinationAuto = new placesLibrary.Autocomplete(destinationRef.current);
        destinationAuto.addListener('place_changed', () => {
            const place = destinationAuto.getPlace();
            console.log(place);
            onDestinationChange({
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng()
            })
        })

        

    }, [placesLibrary])

    return (
        <div className={styles.searchPosition}>
            <SourceSearchBar sourceRef={sourceRef} getUserLocation={getUserLocation}/>
            <DestinationSearchBar destinationRef={destinationRef} />
        </div>
    )
}

function SourceSearchBar({ sourceRef, getUserLocation }) {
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

    // https://developers.google.com/maps/documentation/javascript/reference/places-widget#Autocomplete.getPlace
    // https://developers.google.com/maps/documentation/javascript/reference/places-service#PlaceResult

    function getUserLocation() {
        if ("geolocation" in navigator) {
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

            }, (error) => {
                console.error("Error getting user location:",error);
            })
        } else {
            console.error("Geolocation is not available: ", error);
        }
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
                    {dataFromSourceCity && dataFromDestinationCity && (
                        <Routing
                            origin={dataFromSourceCity}
                            destination={dataFromDestinationCity}
                        />
                    )}
                    <GoToLocation userLocation={userLocation} />
                </GoogleMap>
                <PlacesSearch
                    onSourceChange={setDataFromSourceCity}
                    onDestinationChange={setDataFromDestinationCity}
                    getUserLocation={getUserLocation}
                />
            </APIProvider>
        </div>
    )
}

export default Map
