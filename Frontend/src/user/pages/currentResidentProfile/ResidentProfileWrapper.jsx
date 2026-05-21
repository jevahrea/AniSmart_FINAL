import React, { useEffect } from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { Avatar } from "@mui/material";
import classnames from "classnames";

import { IMAGE_HANDLER_URL } from "../../../config/constants";

import useResidentStore from "../../residentStore";

const ResidentProfile = () => {
	const location = useLocation();

	const resident = useResidentStore((state) => state.resident);
	const refreshResident = useResidentStore((state) => state.refreshResident);

	useEffect(() => {
		refreshResident();
	}, [refreshResident]);

	const cssActiveLink = (url) =>
		location.pathname === url
			? "text-green-700 bg-green-50"
			: "text-gray-600 hover:bg-gray-100";

	return (
		<section className="w-full pb-10">
			<div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
				{/* COVER */}
				<div className="relative">
					<img
						src={
							resident.cover_image_link
								? IMAGE_HANDLER_URL +
								  resident.role.barangay.directory +
								  "/" +
								  resident.directory +
								  "/cover/" +
								  resident.cover_image_link
								: "/static/images/defaultcover.jpg"
						}
						alt="cover"
						className="w-full h-32 md:h-44 object-cover object-center"
					/>

					{/* Dark overlay */}
					<div className="absolute inset-0 bg-black/10"></div>
				</div>

				{/* PROFILE INFO */}
				<div className="relative px-4 md:px-8 pb-4">
					<div className="flex flex-col md:flex-row md:items-end md:justify-between">
						{/* LEFT SIDE */}
						<div className="flex flex-col md:flex-row md:items-end gap-4">
							{/* AVATAR */}
							<div className="-mt-12 md:-mt-14 relative z-10">
								<Avatar
									alt={resident.first_name}
									src={
										resident.profile_image_link &&
										IMAGE_HANDLER_URL +
											resident.role.barangay.directory +
											"/" +
											resident.directory +
											"/profile/" +
											resident.profile_image_link
									}
									sx={{
										width: { xs: 90, md: 120 },
										height: { xs: 90, md: 120 },
										border: "5px solid white",
										backgroundColor: "#d4d4d4",
									}}
								/>
							</div>

							{/* NAME */}
							<div className="pb-2">
								<h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
									{resident.professional_title}{" "}
									{resident.first_name}{" "}
									{resident.middle_initial}{" "}
									{resident.last_name}{" "}
									{resident.suffix}
								</h1>

								<p className="text-sm text-gray-500 mt-1">
									Resident of Barangay {resident?.role?.barangay?.name}
								</p>
							</div>
						</div>
					</div>

					{/* NAVIGATION */}
					<div className="mt-6 border-t border-gray-100 pt-3 ">
						<ul className="flex items-center gap-2 min-w-max">
							<li>
								<Link
									to="/profile/resident"
									className={classnames(
										"px-5 py-2.5 rounded-xl font-medium transition-all duration-200",
										cssActiveLink("/profile/resident")
									)}
								>
									About
								</Link>
							</li>

							<li>
								<Link
									to="/profile/resident/posts"
									className={classnames(
										"px-5 py-2.5 rounded-xl font-medium transition-all duration-200",
										cssActiveLink("/profile/resident/posts")
									)}
								>
									Posts
								</Link>
							</li>

							<li>
								<Link
									to="/profile/resident/likes"
									className={classnames(
										"px-5 py-2.5 rounded-xl font-medium transition-all duration-200",
										cssActiveLink("/profile/resident/likes")
									)}
								>
									Likes
								</Link>
							</li>
						</ul>
					</div>
				</div>
			</div>

			{/* CONTENT */}
			<div className="mt-4">
				<Outlet />
			</div>
		</section>
	);
};

export default ResidentProfile;