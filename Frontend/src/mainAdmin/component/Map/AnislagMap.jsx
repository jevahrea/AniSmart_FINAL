import React from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import { Typography } from "@material-tailwind/react";
import L from "leaflet";
import logo from "./BarangayHall.png";

const icon = L.icon({
	iconSize: [25, 27],
	iconAnchor: [10, 41],
	iconUrl: logo,
});

// Barangay Anislag coordinates
const anislagLocation = {
    lat: 13.0713,
    lng: 123.7037,
};

const AnislagMap = () => {
	return (
		<main className="w-full rounded-lg overflow-hidden">
			<div className="pb-8">
				<Typography className="text-lg font-semibold">Barangay Anislag Map</Typography>
				<p className="text-sm">Barangay Anislag, Daraga, Albay</p>
			</div>

			<div className="rounded-lg overflow-hidden">
				<MapContainer center={[anislagLocation.lat, anislagLocation.lng]} zoom={16} scrollWheelZoom={true} style={{ height: 280 }}>
					<TileLayer
						attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>
					<Marker position={[anislagLocation.lat, anislagLocation.lng]} icon={icon}>
						<Tooltip permanent>Barangay Anislag</Tooltip>
					</Marker>
				</MapContainer>
			</div>
		</main>
	);
};

export default AnislagMap;