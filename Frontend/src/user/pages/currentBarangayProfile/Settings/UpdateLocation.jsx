import React, { useState, useEffect, useRef, useMemo } from "react";
// import useResidentStore from "../../residentStore";

import { TextField } from "@mui/material";
import { axios } from "../../../../config/constants";

import Loader from "../../../components/Loading/Loader";

import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import { Link } from "react-router-dom";

import ErrorModal from "../../../components/Modal/ErrorModal";

//MAP
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import { useMap, useMapEvents } from "react-leaflet/hooks";
import L from "leaflet";

import useResidentStore from "../../../residentStore";

const schema = z.object({
	address: z.string().min(1, { message: "Barangay address is required" }).trim(),
	lat: z.any(),
	lng: z.any(),
});

const center = {
	lat: 13.138338901077008,
	lng: 123.73456656932832,
};

const icon = L.icon({
	iconSize: [25, 41],
	iconAnchor: [10, 41],
	popupAnchor: [2, -40],
	iconUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-icon.png",
	shadowUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-shadow.png",
});

//create component to access component instance.
const MapComponent = ({ setPosition, setValue }) => {
	const map = useMapEvents({
		move: () => {
			const { lat, lng } = map.getCenter();
			setPosition({ lat, lng });
			setValue("lng", lng);
			setValue("lat", lat);
		},
	});
	return null;
};

const UpdateLocation = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		reset,
		getValues,
		setValue,
		control,
	} = useForm({
		resolver: zodResolver(schema),
	});

	// const resident = useRef({});
	const navigate = useNavigate();
	const resident = useResidentStore((state) => state.resident);
	const refreshResident = useResidentStore((state) => state.refreshResident);

	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	//MAP
	const [position, setPosition] = useState({
		lat: 13.138338901077008,
		lng: 123.73456656932832,
	});

	const markerRef = useRef(null);

	const eventHandlers = useMemo(() => ({}), []);

	const submitHandler = async (data) => {
		console.log(data);

		setLoaderMessage("Updating Barangay Location");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/location`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "application/json",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("update_barangay_profile", 1);
			refreshResident();
			navigate("/profile/barangay", { replace: true });
		} catch (error) {
			// const responseError = error.response.data.error.msg ?? error.response.data;
			setServerErrorMessage("Unable to process request. Please try again later");
			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 250);

	useEffect(() => {
		window.scrollTo(0, 0);
		const fetchData = async () => {
			const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}`);

			setValue("address", res.data.barangay.address ?? "");
			setValue("lat", res.data.barangay.lat);
			setValue("lng", res.data.barangay.lng);
			setPosition({ lat: res.data.barangay.lat, lng: res.data.barangay.lng });
			setIsLoading(false);
		};

		fetchData();
	}, [reset, resident.role.barangay.barangay_id, setValue]);

	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-full md:col-span-4 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update location</h2>
						<p className="text-gray-700 text-sm">Change barangay hall address location.</p>
					</div>
				</div>
				<form className="col-span-full md:col-span-7" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="mb-4">
							<TextField
								{...register("address")}
								label="Full Address"
								placeholder="Enter barangay hall address"
								multiline
								fullWidth
								error={errors.address ? true : false}
								helperText={errors.address?.message && errors.address?.message}
								value={getValues("address") ?? ""}
								onChange={(e) => {
									setValue("address", e.target.value);
									clearErrors("address");
								}}
							/>

							<div className=" py-6 grid grid-cols-6 gap-3">
								<div className=" col-span-3">
									<Controller
										name="lat"
										control={control}
										render={({ field: { onChange, value } }) => (
											<TextField
												{...register("lat")}
												variant="outlined"
												className="pointer-events-none"
												fullWidth
												name="latitude"
												// defaultValue={center.lat}
												value={getValues("lat") ?? ""}
												label="Latitude"
												onChange={(e) => {
													setValue("lat", e.target.value);
												}}
												// onChange={updateCoordinates}
											/>
										)}
									/>
								</div>
								<div className=" col-span-3">
									<Controller
										name="lng"
										control={control}
										render={({ field: { onChange, value } }) => (
											<TextField
												{...register("lng")}
												variant="outlined"
												className="pointer-events-none"
												fullWidth
												name="longitude"
												label="Longitude"
												value={getValues("lng") ?? ""}
												// defaultValue={center.lng}
												onChange={(e) => {
													setValue("lng", e.target.value);
												}}
												// onChange={updateCoordinates}
											/>
										)}
									/>
								</div>
							</div>

							{getValues("lat") && getValues("lng") && (
								<MapContainer center={position} zoom={24} scrollWheelZoom={true} style={{ height: "350px", borderRadius: "8px" }}>
									<MapComponent setPosition={setPosition} setValue={setValue} />
									<TileLayer
										attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
										url="https://api.maptiler.com/maps/openstreetmap/256/{z}/{x}/{y}.jpg?key=rgJiGx3Z2w1xkT6Tv5eW"
									/>

									{/* draggable */}
									<Marker eventHandlers={eventHandlers} position={position} ref={markerRef} icon={icon}></Marker>
								</MapContainer>
							)}
						</div>

						<hr className="my-5" />

						<div className="space-y-6 mb-7">
							<div className="flex justify-between items-center mt-4">
								<Link
									to={`/profile/barangay/settings`}
									replace={true}
									className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
								>
									Cancel
								</Link>
								<button
									type="submit"
									variant="filled"
									className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
								>
									Update Location
								</button>
							</div>
						</div>
					</div>
				</form>
				<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
			</div>
		</>
	);
};

export default UpdateLocation;
