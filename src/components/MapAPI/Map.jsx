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

function LocationMarker() {
    const [position, setPosition] = useState(null)
    const map = useMapEvents({
    click() {
        map.locate()
    },
    locationfound(e) {
        setPosition(e.latlng)
        map.flyTo(e.latlng, map.getZoom())
    },
    })

    return position === null ? null : (
        <Marker position={position}>
            <Popup>You are here</Popup>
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

function SourceCity({setDataFromSourceCity}) {
    const [sourceCity, setSourceCity] = useState([]);

    return (
        <div className={styles.sourceCity} id="source-city-container">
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
                style={{ width: 300, paddingBottom: '5%' }}
                renderInput={(params) => <TextField {...params} color="secondary" label="Source" variant="outlined" InputLabelProps={{style: { color: 'white' }}} />}
            />
        </div>
    )
}

function DestinationCity({setDataFromDestinationCity}) {
    const [destinationCity, setDestinationCity] = useState({})

    return (
        <div className={styles.destinationCity} id="destination-city-container">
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
                style={{ width: 300, paddingBottom: '5%' }}
                renderInput={(params) => <TextField {...params} color="secondary" label="Destination" variant="outlined" InputLabelProps={{style: { color: 'white' }}} />}
            />
        </div>
    )
}

function Routing({ sourceCity, destinationCity }) {
    const map = useMap();
    const routingControlRef = useRef(null);
    console.log(sourceCity, destinationCity);

    useEffect(() => {
        if (sourceCity && destinationCity) {
            routingControlRef.current = L.Routing.control({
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

function Search() {
    const map = useMap();

    useEffect(() => {
        L.Control.geocoder.addTo(map);
    })
}

function Map() {
    const [dataFromSourceCity, setDataFromSourceCity] = useState({})
    const [dataFromDestinationCity, setDataFromDestinationCity] = useState({})

    return (
        <div className={styles.map} id="map">
            <MapContainer center={[51.505, -0.09]} zoom={20} scrollWheelZoom={false} zoomControl={false} style={{ height: "100%", width: "100%"}}>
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
                <LocationMarker />

                <SourceCity setDataFromSourceCity={setDataFromSourceCity}/>
                <DestinationCity setDataFromDestinationCity={setDataFromDestinationCity}/>
                <Routing sourceCity={dataFromSourceCity} destinationCity={dataFromDestinationCity} />
                { /*<Search /> */ }
            </MapContainer>
        </div>
    )
}

export default Map