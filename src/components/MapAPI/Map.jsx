import { useState, useRef, useEffect} from "react"
import styles from "./Map.module.css"

// Other Imports:
import {Autocomplete, TextField} from "@mui/material"

// Leaflet Imports Below:
import {MapContainer, TileLayer, useMap, Marker, Popup, useMapEvents} from 'react-leaflet'
import L from "leaflet"

// Leaflet Routing Machine Imports:
import "leaflet-routing-machine"
import "leaflet-routing-machine/dist/leaflet-routing-machine.css"


// Geocoding Imports Below:
import "leaflet-control-geocoder/dist/Control.Geocoder.css"
// import "leaflet-control-geocoder/dist/Control.Geocoder.js"
import * as LCG from "leaflet-control-geocoder"

function LocationMarker({ locateTrigger }) {
    const [position, setPosition] = useState(null)
    const map = useMapEvents({
        locationfound(e) {
            setPosition(e.latlng)
            map.flyTo(e.latlng, map.getZoom())
        },
    })

    useEffect(() => {
        if (!locateTrigger) {
            return
        }

        map.locate()
    }, [locateTrigger, map])

    return position === null ? null : (
        <Marker position={position}>
            <Popup>You are here!</Popup>
        </Marker>
    )
}

async function FetchCity(value) {
    if (value === ""){
        return
    }

    const response = await fetch(`https://photon.komoot.io/api/?q=${value}&limit=5`);
    
    if (response.status === 400) {
        console.log("Bad request from the server (Only for developers): https://photon.komoot.io/api/?q=&limit=5");
        return;
    }
    
    const data = await response.json();
    const cities = data.features.map(f => {
        if (f.properties.osm_id && f.properties.name && f.properties.type && f.properties.country) {
            return {
                osm_id: f.properties.osm_id,
                lat: f.geometry.coordinates[0],
                lng: f.geometry.coordinates[1],
                city: f.properties.name,
                type: f.properties.type,
                country: f.properties.country
            }
        }
    }).filter(f => f !== undefined)

    // console.log(cities)   

    return cities
}

function FetchCityCoordinates(value) {
    console.log(value)

    const cityCoordinates = {
        lat : value.lat,
        lng : value.lng
    }
    console.log(cityCoordinates);

    return cityCoordinates
}

function SearchBar({ inputProps, InputProps, placeholder, ...params }) {
  return (
    <div className={styles.searchBarContainer} ref={InputProps?.ref}>
        <div className={styles.searchBar}>
            <input className={styles.searchInput} {...inputProps} {...params} placeholder={placeholder} />
        </div>
    </div>
  );
}

function threeLineIcon() {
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

function magnifyingIcon() {
    return (
        <div className={styles.magnifyingIconContainer}>
            <div className={styles.magnifyingIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32" fill="none">
                    <path d="M26.1333 28L17.7333 19.6C17.0667 20.1333 16.3 20.5556 15.4333 20.8667C14.5667 21.1778 13.6444 21.3333 12.6667 21.3333C10.2444 21.3333 8.19444 20.4944 6.51667 18.8167C4.83889 17.1389 4 15.0889 4 12.6667C4 10.2444 4.83889 8.19444 6.51667 6.51667C8.19444 4.83889 10.2444 4 12.6667 4C15.0889 4 17.1389 4.83889 18.8167 6.51667C20.4944 8.19444 21.3333 10.2444 21.3333 12.6667C21.3333 13.6444 21.1778 14.5667 20.8667 15.4333C20.5556 16.3 20.1333 17.0667 19.6 17.7333L28 26.1333L26.1333 28ZM12.6667 18.6667C14.3333 18.6667 15.75 18.0833 16.9167 16.9167C18.0833 15.75 18.6667 14.3333 18.6667 12.6667C18.6667 11 18.0833 9.58333 16.9167 8.41667C15.75 7.25 14.3333 6.66667 12.6667 6.66667C11 6.66667 9.58333 7.25 8.41667 8.41667C7.25 9.58333 6.66667 11 6.66667 12.6667C6.66667 14.3333 7.25 15.75 8.41667 16.9167C9.58333 18.0833 11 18.6667 12.6667 18.6667Z" fill="#606060"/>
                </svg>
            </div>
        </div>
    );
}

function PinPointIcon({ currentLocationClick }) {
    return (
        <button type="button" className={styles.pinPointIconContainer} onClick={currentLocationClick}>
            <div className={styles.pinPointIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#606060"/>
                </svg>
            </div>
        </button>
    );
}

function SourceCity({ setDataFromSourceCity, currentLocationClick }) {
    const [sourceCity, setSourceCity] = useState([]);

    return (
        <div className={styles.sourceSearchBarContainer} id="source-city-container">
            {threeLineIcon()}
            <Autocomplete
                id="source-city"
                onInputChange={async (event, value) => {
                    const result = await FetchCity(value);
                    if (result !== ""){
                        setSourceCity(result)
                    }
                }}
                onChange={(event, value) => {
                    console.log(value)
                    if (value && typeof value === "object"){
                        const result = FetchCityCoordinates(value);
                        setDataFromSourceCity(result)
                    }
                }}
                options={Array.isArray(sourceCity) ? sourceCity: []}
                // classes={classes}
                getOptionKey={(options) => options.osm_id}
                getOptionLabel={(option) => `${option.city}, ${option.country}`}
                renderInput={(params) => <SearchBar {...params} placeholder="Enter starting point..."/>}
            />
            <PinPointIcon onClick={currentLocationClick} />
            {magnifyingIcon()}
        </div>
    )
}

function DestinationCity({setDataFromDestinationCity}) {
    const [destinationCity, setDestinationCity] = useState({})

    return (
        <div className={styles.destinationSearchBarContainer} id="destination-city-container">
            {threeLineIcon()}
            <Autocomplete
                id="destination-city"
                onInputChange={async (event, value) => {
                    const result = await FetchCity(value);
                    if (result !== ""){
                        setDestinationCity(result)
                    }
                }}
                onChange={(event, value) => {
                    console.log(value)
                    if (value && typeof value === "object") {
                        const result = FetchCityCoordinates(value);
                        setDataFromDestinationCity(result)                       
                    }

                }}
                options={Array.isArray(destinationCity) ? destinationCity: []}
                // classes={classes}
                getOptionKey={(options) => options.osm_id}
                getOptionLabel={(option) => `${option.city}, ${option.country}`}
                renderInput={(params) => <SearchBar {...params} placeholder="Enter destination..."/>}
            />
            {magnifyingIcon()}
        </div>
    )
}

/*
function Routing({ sourceCity, destinationCity }) {
    const map = useMap();
    const routingControlRef = useRef(null);
    console.log(sourceCity, destinationCity);

    useEffect(() => {
        if (sourceCity && destinationCity) {
            routingControlRef.current = L.Routing.control({
                position: "bottomright",
                waypoints: [
                    L.latLng(sourceCity.lat, sourceCity.lng),
                    L.latLng(destinationCity.lat, destinationCity.lng)
                ],
                router: L.Routing.osrmv1({
                    serviceUrl: 'https://router.project-osrm.org/route/v1'
                }),
                geocoder: L.Control.Geocoder.photon()
            }).addTo(map)
        }
        else{
            console.log("sourceCity or destinationCity is null!")
        }

        return () => {
            if (routingControlRef.current) {
                routingControlRef.current.remove()
                routingControlRef.current = null
            }
        }
    }, [sourceCity, destinationCity])

    return null
} 
*/

function Search() {
    const map = useMap();

    useEffect(() => {
        L.Control.geocoder.addTo(map);
    })
}

function SearchBars(setDataFromSourceCity, setDataFromDestinationCity, setLocateTrigger) {
    return (
        <div className={styles.searchPosition}>
            <SourceCity
                setDataFromSourceCity={setDataFromSourceCity}
                currentLocationClick={() => setLocateTrigger((current) => current + 1)}
            />
            <DestinationCity setDataFromDestinationCity={setDataFromDestinationCity}/>
        </div>
    );
}

function Map() {
    const [dataFromSourceCity, setDataFromSourceCity] = useState({})
    const [dataFromDestinationCity, setDataFromDestinationCity] = useState({})
    const [locateTrigger, setLocateTrigger] = useState(0)

    return (
        <div className={styles.map} id="map">
            <MapContainer center={[51.505, -0.09]} zoom={20} scrollWheelZoom={true} zoomControl={true} style={{ height: "100%", width: "100%"}}>
                {/* Less detailed version of the map. */}
                <TileLayer
                    url="https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://cartodb.com/attributions">CartoDB</a>'
                />
                {/* More detailed version of the map. */}
                {/* <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                /> */}
                
                <SearchBars setDataFromSourceCity={setDataFromSourceCity} setDataFromDestinationCity={setDataFromDestinationCity} setLocateTrigger={setLocateTrigger} />

                <LocationMarker locateTrigger={locateTrigger} />
                { /*<Routing sourceCity={dataFromSourceCity} destinationCity={dataFromDestinationCity} />*/ }
                { /*<Search /> */ }
            </MapContainer>
        </div>
    )
}

export default Map
