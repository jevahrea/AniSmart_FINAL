import React, { useState, useMemo, useRef } from "react";
// import axios from "axios";
import PageWrapper from "../../component/PageWrapper";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { BuildingOfficeIcon as BuildingOfficeIconSolid } from "@heroicons/react/24/solid";
import { TextField, CircularProgress, Breadcrumbs } from "@mui/material";
import { Avatar } from "@material-tailwind/react";

import { axios } from "../../../config/constants";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";
import { nanoid } from "nanoid";
import { useDebouncedCallback } from "use-debounce";

//MAP
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import { useMap, useMapEvents } from "react-leaflet/hooks";
import L from "leaflet";

import ErrorModal from "../../component/Modal/ErrorModal";

const barangaySchema = z.object({
	name: z.string().min(1, { message: "Barangay name is required" }).trim(),
	address: z.string().min(1, { message: "Barangay address is required" }).trim(),
	bio: z.any(),
	// professional_title: z.any(),
	first_name: z.string().min(1, { message: "First name is required" }).trim(),
	middle_initial: z.any(),
	last_name: z.string().min(1, { message: "Last name is required" }).trim(),
	suffix: z.any(),
	email: z.string().min(1, { message: "Email is required" }).email().trim(),
	password: z.any(),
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

const NewBarangayForm = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setValue,
		setError,
		control,
	} = useForm({
		resolver: zodResolver(barangaySchema),
	});

	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");
	const navigate = useNavigate();

	const [position, setPosition] = useState(center);

	const markerRef = useRef(null);

	const eventHandlers = useMemo(
		() => ({
			// dragend() {
			// 	const marker = markerRef.current;
			// 	if (marker != null) {
			// 		setPosition(marker.getLatLng());
			// 	}
			// },
		}),
		[]
	);

	// update value of latitude and longitude in textbox
	const updateCoordinates = (e) => {
		const coordinates = e.target.name;
		setPosition((value) => ({ ...value, [coordinates]: e.target.value }));
	};

	const [file, setFile] = useState();
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	//generate password
	useEffect(() => {
		setValue("password", nanoid(8));
	}, [setValue]);

	const handleFile = (event) => {
		setFile(event.target.files[0]);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let form = new FormData();

			for (let [key, value] of Object.entries(data)) {
				form.append(key, value);
			}
			form.append("image_file", file);
			const resp = await axios.post(`/api/barangays`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("new_barangay", resp.data.message.barangay.barangay_id);
			navigate("/admin/barangays/" + resp.data.message.barangay.barangay_id);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;

			switch (responseError) {
				case "missing_barangay_logo":
					setServerErrorMessage("Barangay logo is required");
					break;
				// case "existing_barangay_number":
				// 	setServerErrorMessage("Barangay number already exists");
				// 	setError((empty) { type: "custom", message: "Barangay number already exists" }, { shouldFocus: true });
				// 	break;
				case "existing_resident_account":
					setServerErrorMessage(
						<>
							Resident account already exists. <br />
							<br /> Create a new representative account and transfer existing resident account to a newly created barangay
						</>
					);
					setError("email", { type: "custom", message: "Account already exists" }, { shouldFocus: true });
					break;
				default:
					setServerErrorMessage("Please try again later");
			}

			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 250);

	const submitForm = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
		console.table(data);
	};

	return (
		<PageWrapper>
			{/* BREADCRUMBS */}
			<div className="mb-4">
				<Breadcrumbs maxItems={2} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} aria-label="breadcrumb">
					<Link
						to="/admin/barangays"
						className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
					>
						<BuildingOfficeIconSolid className="w-3 h-3 inline-block" /> <span>Barangays</span>
					</Link>
					<p to="/admin/barangays" className=" text-gray-600 font-medium text-xs flex items-center">
						<span>New</span>
					</p>
				</Breadcrumbs>
			</div>
			{isLoading && (
				<div className="fixed bg-gray-50/70 inset-0 w-full h-full z-[10000000] flex flex-col justify-center transition-all duration-1000">
					<div className="flex flex-col justify-center items-center font-bold drop-shadow-xl">
						<CircularProgress color="inherit" size={50} />
						<h2 className="mt-4">Creating Barangay</h2>
					</div>
				</div>
			)}
			<form onSubmit={handleSubmit(submitForm)} className="mb-8 w-full">
				<h1 className="font-bold md:text-3xl text-xl mb-1">New Barangay</h1>
				<p className="text-gray-600 mb-10 text-sm">Add New Barangay Information</p>

				<section className="grid grid-rows-1 grid-cols-1 md:grid-cols-3 md:gap-x-6">
					{/* UPLOADING IMAGE */}
					<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
						<div className="flex flex-col justify-center">
							<div className="flex justify-center shrink-0 rounded-full overflow-hidden">
								{file ? (
									<img
										alt=""
										src={URL.createObjectURL(file)}
										className=" w-[180px] h-[180px] shrink-0 object-cover object-center rounded-full"
									/>
								) : (
									<Avatar
										src="/static/images/defaultprofile.jpg"
										className="opacity-50 w-[180px] shrink-0 h-[180px] object-cover object-center rounded-full "
									/>
								)}
							</div>
							<label htmlFor="file" className="hover:cursor-pointer flex justify-center mt-4">
								<input style={{ display: "none" }} type="file" id="file" name="image_file" accept="image/*" onChange={handleFile}></input>
								<p className="bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-lg py-2 text-center font-medium text-sm">
									Choose Barangay Logo
								</p>
							</label>
						</div>
						{/* UNCOMMENT IF THE PHOTO IS NOT REQUIRED */}
						{/* <div>
												{file && (
													<button
														onClick={() => setFile()}
														className="flex  hover:bg-green-600/10  justify-center hover:rounded-lg  py-1  w-full"
													>
														<p className=" text-gray-600/80 text-[13px]">Cancel</p>
													</button>
												)}
											</div> */}
					</div>

					<div className="col-span-2 divide-y-2">
						{/* BARANGAY DETAILS */}
						<div>
							<p className="text-gray-900 font-medium mb-4">Barangay Details</p>
							<div className="space-y-4 mb-7">
								<TextField
									variant="outlined"
									type="text"
									fullWidth
									key="barangayName"
									label={<span> Barangay Name</span>}
									placeholder="Enter barangay name"
									size="large"
									name="name"
									{...register("name")}
									error={errors.name ? true : false}
									helperText={errors.name?.message && errors.name?.message}
									onChange={(e) => {
										clearErrors("name");
									}}
								/>



								<TextField
									variant="outlined"
									label="Short Bio"
									placeholder="Short Description"
									fullWidth
									size="large"
									{...register("bio")}
									onChange={(e) => {}}
								/>
							</div>
						</div>

						<div>
							<p className="text-gray-900 font-medium mb-4 mt-4">Barangay Location</p>
							<div className="space-y-4 mb-7">
								<TextField
									variant="outlined"
									type="text"
									label="Barangay Hall Address"
									fullWidth
									placeholder="Enter complete address"
									size="large"
									name="address"
									{...register("address")}
									error={errors.address ? true : false}
									helperText={errors.address?.message && errors.address?.message}
									onChange={(e) => {
										clearErrors("address");
									}}
								/>

								<div className="w-full rounded-md ">
									<MapContainer center={center} zoom={24} scrollWheelZoom={true} style={{ height: "350px", borderRadius: "8px" }}>
										<MapComponent setPosition={setPosition} setValue={setValue} />
										<TileLayer
											attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
											url="https://api.maptiler.com/maps/openstreetmap/256/{z}/{x}/{y}.jpg?key=rgJiGx3Z2w1xkT6Tv5eW"
										/>

										{/* draggable */}
										<Marker eventHandlers={eventHandlers} position={position} ref={markerRef} icon={icon}>
											{position === center ? <Tooltip> Legazpi City Hall</Tooltip> : <Tooltip> Is this your location? </Tooltip>}
										</Marker>
									</MapContainer>

									<div className=" py-6 grid grid-cols-6 gap-3">
										<div className="space-y-2 col-span-3">
											<p>Latitude</p>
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
														size="small"
														// value={position.lat}
														defaultValue={center.lat}
														onChange={(e) => {
															setValue("lat", e.target.value);
														}}
														// onChange={updateCoordinates}
													/>
												)}
											/>
										</div>
										<div className="space-y-2 col-span-3">
											<p>Longitude</p>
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
														size="small"
														defaultValue={center.lng}
														onChange={(e) => {
															setValue("lng", e.target.value);
														}}
														// onChange={updateCoordinates}
													/>
												)}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div>
							<p className="text-gray-900 font-medium mb-7 mt-4">Resident Details</p>
							{/* RESIDENT DETAILS */}
							<div className="space-y-6 mb-7">
								<div className="grid grid-cols-5 gap-x-2">
									<div className="col-span-4">
										<TextField
											{...register("first_name")}
											type="text"
											label="First Name"
											variant="outlined"
											fullWidth
											size="large"
											placeholder="Juan"
											name="first_name"
											error={errors.first_name ? true : false}
											helperText={errors.first_name?.message && errors.first_name?.message}
											onChange={(e) => {
												clearErrors("first_name");
											}}
										/>
									</div>
									<div>
										<TextField
											{...register("middle_initial")}
											type="text"
											label="M.I."
											name="middle_initial"
											variant="outlined"
											placeholder="A."
											size="large"
											onChange={(e) => {}}
										/>
									</div>
								</div>

								<div className="grid grid-cols-5 gap-x-2">
									<div className="col-span-4">
										<TextField
											label="Last Name"
											placeholder="Dela Cruz"
											variant="outlined"
											fullWidth
											size="large"
											name="last_name"
											{...register("last_name")}
											error={errors.last_name ? true : false}
											helperText={errors.last_name?.message && errors.last_name?.message}
											onChange={(e) => {
												clearErrors("last_name");
											}}
										/>
									</div>
									<div>
										<TextField
											name="suffix"
											label="Suffix"
											variant="outlined"
											placeholder="Jr."
											{...register("suffix")}
											size="large"
											onChange={(e) => {}}
										/>
									</div>
								</div>
							</div>
						</div>
						<div>
							<p className="text-gray-900 font-medium  mt-4 mb-6">Resident Account (SUPERADMIN)</p>

							<div className="space-y-6 mb-12">
								<div>
									<TextField
										variant="outlined"
										label="Email"
										fullWidth
										type="email"
										placeholder="Enter Email"
										size="large"
										name="email"
										{...register("email")}
										error={errors.email ? true : false}
										helperText={errors.email?.message && errors.email?.message}
										onChange={(e) => {
											clearErrors("email");
										}}
									/>
								</div>
								<div className="grid grid-cols-5 gap-x-2">
									<div className="col-span-3">
										<Controller
											name="password"
											control={control}
											render={({ field: { onChange, value } }) => (
												<TextField
													{...register("password")}
													inputProps={{ readOnly: true }}
													type="text"
													name="password"
													variant="outlined"
													label="Password"
													// value={password}
													fullWidth
													size="large"
													onChange={(e) => {
														setValue("password", e.target.value);
													}}
												/>
											)}
										/>
									</div>
									<button
										type="button"
										className="col-span-2 bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-md py-2 text-center font-medium text-sm"
										onClick={(e) => setValue("password", nanoid(8))}
									>
										Regenerate
									</button>
								</div>
							</div>
						</div>
						<div className="flex justify-end">
							<button
								type="submit"
								variant="filled"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2  cursor-pointer mt-8"
							>
								Submit
							</button>
						</div>
					</div>
				</section>
			</form>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</PageWrapper>
	);
};

export default NewBarangayForm;
