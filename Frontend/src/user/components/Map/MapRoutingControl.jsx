import { useEffect } from "react";
import L from "leaflet";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { useMap } from "react-leaflet";

export default function Routing({ start, end }) {
	const map = useMap();

	useEffect(() => {
		if (!map) return;

		const routingControl = L.Routing.control({
			waypoints: [L.latLng(start), L.latLng(end)],

			createMarker: function (i, waypoints, n) {
				var marker_icon;

				// users Location icon
				var startIcon = L.icon({
					iconSize: [20, 31],
					iconAnchor: [5, 30],
					iconUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-icon.png",
					shadowUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-shadow.png",
				});

				// users destination (barangay hall icon)
				var endIcon = L.icon({
					iconSize: [30, 30],
					iconAnchor: [10, 10],
					iconUrl: "/static/icons/BarangayHall.png",
				});
				if (i == 0) {
					marker_icon = startIcon;
					let tooltip = L.tooltip(waypoints.latLng, { permanent: true, direction: "auto" })
						.setContent('<p class="font-semibold">Your Location</p>')
						.addTo(map);
				} else if (i == n - 1) {
					marker_icon = endIcon;
					let tooltip = L.tooltip(waypoints.latLng, { permanent: true, direction: "auto" })
						.setContent('<p class="font-semibold">Target Location</p>')
						.addTo(map);
				}

				var marker = L.marker(waypoints.latLng, {
					draggable: false,
					icon: marker_icon,
				});
				return marker;
			},

			lineOptions: {
				styles: [
					{
						color: "blue",
						opacity: 0.6,
						weight: 4,
					},
				],
			},
			fitSelectedRoutes: false,
			showAlternatives: false,
			collapsible: true,
		}).addTo(map);

		return () => map.removeControl(routingControl);
	}, [map, end, start]);

	return null;
}
