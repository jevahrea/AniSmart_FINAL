import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// import dayjs from "dayjs";

import Skeleton from "@mui/material/Skeleton";

// MAP
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, useMap, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";

import PostComponent from "../../components/Post/Post";

import useResidentStore from "../../residentStore";
import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const About = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const pinnedPost = useBarangayProfileWrapperStore((state) => state.pinnedPost);
	const fetchLoading = useBarangayProfileWrapperStore((state) => state.fetchLoading);
	const resident = useResidentStore((state) => state.resident);
	const { barangay_id } = useParams();
	const navigate = useNavigate();

	const [map, setMap] = useState(null);
	const [position, setPosition] = useState({ lat: 13.138338901077008, lng: 123.73456656932832 });
	const centerRef = useRef({});

	useEffect(() => {
		setPosition({ lat: barangay.lat, lng: barangay.lng });
		centerRef.current = { lat: barangay.lat, lng: barangay.lng };
	}, [barangay.lat, barangay.lng]);

	const Recenter = ({ lat, lng }) => {
		const map = useMap();
		useEffect(() => {
			map.setView([lat, lng]);
		}, [lat, lng, map]);
		return null;
	};

	const resetMap = (map) => {
		map.setView(centerRef.current, 16);
	};

	useEffect(() => {
		if (barangay_id) {
			if (resident?.role?.barangay?.barangay_id === +barangay_id) {
				navigate("/profile/barangay", { replace: true });
			}
		}
	}, [resident?.role?.barangay?.barangay_id, barangay_id, navigate]);

	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				<div className="col-span-3 md:col-span-1 space-y-3">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<h2 className="text-md font-bold mb-3">About</h2>
						{fetchLoading && <Skeleton variant="rectangular" className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
						{barangay.bio && <p className=" whitespace-pre-wrap break-words mb-3 font-medium">{!fetchLoading && <>{barangay.bio}</>}</p>}
						<div className="text-sm">
							<div className="mb-3">
								<p className="text-gray-500">Barangay Hall Address</p>
								<p>
									{!fetchLoading && <p>{barangay.address}</p>}
									{fetchLoading && <Skeleton variant="rectangular" className="rounded mt-1 md:w-2/4 md:mx-0" />}
								</p>
							</div>
						</div>
					</div>
					{/* QUICK LINKS */}
					<div className="grid grid-cols-2 gap-3">
						<Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer text-gray-400 hover:text-green-700 hover:transition hover:delay-110 flex flex-col items-center space-y-3"
							to={`/profile/barangay/${barangay_id}/citizencharter`}
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" stroke="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%	" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75"
								/>
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Citizen's Charter</p>
						</Link>
						<Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer text-gray-400 hover:text-green-700 hover:transition hover:delay-110 flex flex-col items-center space-y-3"
							to={`/profile/barangay/${barangay.barangay_id}/officials`}
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" stroke="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
								/>
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Barangay Officials</p>
						</Link>
						<Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg flex flex-col items-center space-y-3 cursor-pointer"
							to={`/profile/barangay/${barangay_id}/hotlines`}
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									fillRule="evenodd"
									d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
									clipRule="evenodd"
								/>
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Barangay Hotlines</p>
						</Link>

						{/* <Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer flex flex-col items-center space-y-3"
							to={`/profile/barangay/${barangay.barangay_id}/ordinances`}
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" stroke="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z"
								/>
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Barangay Ordinance</p>
						</Link> */}

						<Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer flex flex-col items-center space-y-3"
							to="/requestdocument"
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" stroke="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									fillRule="evenodd"
									d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625zM7.5 15a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5A.75.75 0 017.5 15zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H8.25z"
									clipRule="evenodd"
								/>
								<path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Document Issuance</p>
						</Link>
						<Link
							className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer flex flex-col items-center space-y-3 "
							to={`/barangayblotter?barangay_id=${barangay.barangay_id}`}
							// onClick={(e) => navigate(`/profile/barangay/hotlines`)}
						>
							<svg className="w-12 h-12 " fill="url(#grad1)" stroke="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									fillRule="evenodd"
									d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
									clipRule="evenodd"
								/>
							</svg>
							<p className="text-sm font-medium mb-4 w-full text-center text-black">Barangay Blotter</p>
						</Link>
						{resident.resident_account_id && (
							<Link
								className="px-4 py-5 w-full bg-white shadow-sm rounded-lg hover:cursor-pointer flex flex-col items-center space-y-3"
								to={`/profile/barangay/${barangay.barangay_id}/feedback`}
							>
								<svg className="w-12 h-12 " fill="url(#grad1)" stroke="url(#grad1)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
									<defs>
										<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
											<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
											<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
											<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
										</linearGradient>
									</defs>
									<path d="M12 .75a8.25 8.25 0 00-4.135 15.39c.686.398 1.115 1.008 1.134 1.623a.75.75 0 00.577.706c.352.083.71.148 1.074.195.323.041.6-.218.6-.544v-4.661a6.714 6.714 0 01-.937-.171.75.75 0 11.374-1.453 5.261 5.261 0 002.626 0 .75.75 0 11.374 1.452 6.712 6.712 0 01-.937.172v4.66c0 .327.277.586.6.545.364-.047.722-.112 1.074-.195a.75.75 0 00.577-.706c.02-.615.448-1.225 1.134-1.623A8.25 8.25 0 0012 .75z" />
									<path
										fillRule="evenodd"
										d="M9.013 19.9a.75.75 0 01.877-.597 11.319 11.319 0 004.22 0 .75.75 0 11.28 1.473 12.819 12.819 0 01-4.78 0 .75.75 0 01-.597-.876zM9.754 22.344a.75.75 0 01.824-.668 13.682 13.682 0 002.844 0 .75.75 0 11.156 1.492 15.156 15.156 0 01-3.156 0 .75.75 0 01-.668-.824z"
										clipRule="evenodd"
									/>
								</svg>
								<p className="text-sm font-medium mb-4 w-full text-center text-black">Send Feedback</p>
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					{pinnedPost?.post_id && !fetchLoading && (
						<>
							{/* {fetchLoading && <Skeleton variant="rectangular" height={50} className="rounded mt-1 md:w-full md:mx-0 mb-2" />} */}
							<h2 className="text-lg font-medium my-3 mx-3 md:mx-0">Pinned Post</h2>
							<PostComponent item={pinnedPost} isPinnedPost={true}></PostComponent>
						</>
					)}
					{barangay.vision && (
						<div className="p-4 w-full bg-white shadow-sm rounded-lg">
							<h2 className="text-md font-bold mb-3">Vision</h2>
							{fetchLoading && <Skeleton variant="rectangular" height={50} className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
							<p className=" whitespace-pre-wrap break-words mb-3">{barangay.vision}</p>
						</div>
					)}

					{barangay.mission && (
						<div className="p-4 w-full bg-white shadow-sm rounded-lg">
							<h2 className="text-md font-bold mb-3">Mission</h2>
							{fetchLoading && <Skeleton variant="rectangular" height={50} className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
							<p className=" whitespace-pre-wrap break-words mb-3">{barangay.mission}</p>
						</div>
					)}
					{barangay.goals && (
						<div className="p-4 w-full bg-white shadow-sm rounded-lg">
							<h2 className="text-md font-bold mb-3">Goals</h2>
							{fetchLoading && <Skeleton variant="rectangular" height={50} className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
							<p className=" whitespace-pre-wrap break-words mb-3">{barangay.goals}</p>
						</div>
					)}
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold mb-4">Location</h2>
						{fetchLoading && <Skeleton variant="rectangular" height={250} className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
						{barangay.barangay_id && (
							<>
								<div className="button-container mb-4 space-x-3">
									<button
										type="button"
										className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs  cursor-pointer inline-block"
										onClick={(e) => {
											resetMap(map);
										}}
									>
										Reset Map
									</button>
									<Link
										to={`/profile/barangay/${barangay.barangay_id}/directions`}
										className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs  cursor-pointer inline-block"
									>
										Get Directions
									</Link>
								</div>

								<MapContainer
									center={{ lat: position.lat, lng: position.lng }}
									zoom={16}
									ref={setMap}
									scrollWheelZoom={true}
									style={{ height: "350px", borderRadius: "8px" }}
								>
									<TileLayer
										attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
										url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
									/>
									<Recenter lat={position.lat} lng={position.lng} />

									<Marker
										position={position}
										icon={L.icon({
											iconSize: [25, 41],
											iconAnchor: [10, 41],
											popupAnchor: [2, -40],
											iconUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-icon.png",
											shadowUrl: "https://unpkg.com/leaflet@1.6/dist/images/marker-shadow.png",
										})}
									>
										<Tooltip direction="auto" opacity={0.9} permanent="true" className="bg-red-600 text-red-500">
											<p className="font-semibold">
												Brgy {barangay.name} - {barangay.name}
											</p>
										</Tooltip>
									</Marker>
									{/* 
								<Marker
									position={position}
									icon={L.divIcon({
										html: `<p>Brgy ${barangay.name} - ${barangay.name}</p>`,
										className: "min-w-[200px] font-bold text-center",
										iconAnchor: [100, -5],
									})}
								></Marker> */}
								</MapContainer>
							</>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default About;
