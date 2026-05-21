import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import useMediaQuery from "@mui/material/useMediaQuery";
import { createTheme } from "@mui/material";

import AnislagMap from "../../mainAdmin/component/Map/AnislagMap";

import { axios, NODE_API, IMAGE_HANDLER_URL } from "../../config/constants";
import useAdminBarangayStore from "../../mainAdmin/pages/barangay/barangayStore";

import useResidentStore from "../residentStore";

const Community = () => {
	const [barangays, setBarangays] = useState(null);
	const resident = useResidentStore((state) => state.resident);

	//Retrieve post
	useEffect(() => {
		axios.get(`/api/barangays?with_images=1`).then((response) => {
			setBarangays(response.data ?? []);
			window.scroll(0, 0);
		});
	}, []);

	const theme = createTheme({
		breakpoints: {
			values: {
				xs: 0,
				sm: 600,
				md: 768,
				lg: 1025,
				xl: 1536,
			},
		},
	});
	const matches = useMediaQuery(theme.breakpoints.down("sm"));

	return (
		<section className="p-3 lg:p-0 lg:mr-4 space-y-3">
			<div className="shadow-sm rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 mb-8">
				<img src="/static/images/mayon.png" className="w-full h-full object-cover md:col-span-1 object-center" alt="logo" />
				<div className="bg-white p-5 md:p-8">
					<div className=" mb-3">
						<h1 className="text-lg font-bold">LEGAZPI CITY</h1>
						<h2 className="text-gray-600 font-medium">BICOL REGION, REGION V</h2>
					</div>
					<Link
						to={`/hotlines`}
						className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs mb-4  cursor-pointer inline-block"
					>
						View all hotlines
					</Link>
					<p className="text-sm">
						Legazpi City is home to the world-famous, majestic Mayon Volcano, and other tourist attractions. It is the capital of Albay Province and
						Bicol region’s hub for commerce , trade and industry, and social services.
					</p>
					<br />
					<p className="text-sm mb-3">
						Renowned worldwide, the City of Legazpi embraces the transition from once a humble city to the ever-developing largest city in Bicol
						region. It is an embodiment of a mother who continues to cultivate its children– the natural wonders confined within its boundaries and
						yet, it aspires to be more.
					</p>
					<a
						href="https://legazpi.gov.ph/about-us/"
						className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-green-700 bg-green-600/10 rounded-lg  focus:ring-4 focus:outline-none focus:ring-green-300/10 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
					>
						Read more
						<svg aria-hidden="true" className="w-4 h-4 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
							<path
								fillRule="evenodd"
								d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
								clipRule="evenodd"
							></path>
						</svg>
					</a>
				</div>
			</div>

			<AnislagMap></AnislagMap>

			<div className="lg:p-0">
				<h2 className="text-lg font-medium mb-3">Barangays</h2>
				<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 ">
					{barangays &&
						barangays.map((item) => (
							<Link
								to={resident?.role?.barangay.barangay_id === item.barangay_id ? `/profile/barangay` : `/profile/barangay/${item.barangay_id}`}
								key={item.barangay_id}
								className="bg-white px-2 md:px-5 py-5 shadow-sm rounded-lg"
							>
								<div className="pb-3 rounded-full ">
									<div className="flex justify-center">
										<Avatar
											src={IMAGE_HANDLER_URL + "/" + item.directory + "/logo/" + item.logo}
											alt={item.name}
											sx={matches ? { width: 120, height: 120 } : { width: 130, height: 130 }}
											className="text-center "
										>
											{item.name}
										</Avatar>
									</div>
								</div>

								<div className="text-center">
									<p className="font-bold text-[15px]">{item.name.toUpperCase()}</p>
									<p className="text-[10px] text-gray-600">Brgy. {item.name}</p>
								</div>
							</Link>
						))}
				</div>
			</div>
		</section>
	);
};

export default Community;
