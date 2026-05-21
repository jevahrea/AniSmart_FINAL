import React, { useState, useRef, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer } from "react-leaflet";
// import L from "leaflet";
import axios from "axios";
import Routing from "../../components/Map/MapRoutingControl";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const Directions = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const [map, setMap] = useState(null);

	const [start, setStart] = useState({
		lat: "",
		lng: "",
	});

	const getUserLocation = () => {
		navigator.geolocation.getCurrentPosition((location) => {
			setStart({ lat: location.coords.latitude, lng: location.coords.longitude });
			console.log(location.coords.latitude, location.coords.longitude);
		});
	};

	useEffect(() => {
		if (barangay.barangay_id) {
			getUserLocation();
		}
	}, [barangay.barangay_id]);

	return (
		<section className="grid grid-cols-3 gap-3">
			<div className="col-span-3 md:col-span-1">
				<div className="p-4 w-full bg-white shadow-sm rounded-lg md:sticky md:top-20 mb-2">
					<h2 className="text-md font-bold ">Directions</h2>
				</div>
			</div>
			<div className="col-span-3 md:col-span-2">
				<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
					{barangay.barangay_id && start.lat && start.lng && barangay.lat && barangay.lng && (
						<>
							<MapContainer
								center={[start.lat, start.lng]}
								zoom={16}
								ref={setMap}
								style={{ height: "350px", borderRadius: "8px" }}
								scrollWheelZoom={true}
							>
								<TileLayer
									attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
									url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
								/>

								{/* Map Routing */}
								<Routing start={start} end={{ lat: barangay.lat, lng: barangay.lng }} />
							</MapContainer>
						</>
					)}
				</div>
			</div>
		</section>
	);
};

export default Directions;
