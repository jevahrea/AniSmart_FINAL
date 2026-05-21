import React, { useEffect } from "react";
import { Outlet, useLocation, Link, useParams } from "react-router-dom";
import { Avatar } from "@mui/material";
import classnames from "classnames";
import { IMAGE_HANDLER_URL } from "../../../config/constants";

import useResidentProfileWrapperStore from "./residentProfileWrapperStore";

import { Skeleton } from "@mui/material";

const ResidentProfile = () => {
	const location = useLocation();
	let resident = useResidentProfileWrapperStore((state) => state.resident);
	const refreshResident = useResidentProfileWrapperStore((state) => state.refreshResident);
	const fetchLoading = useResidentProfileWrapperStore((state) => state.fetchLoading);
	const { resident_account_id } = useParams();

	useEffect(() => {
		refreshResident(resident_account_id);
		console.log("Resdient wrapper");
	}, [resident_account_id, refreshResident]);

	// const theme = createTheme({
	// 	breakpoints: {
	// 		values: {
	// 			xs: 0,
	// 			sm: 600,
	// 			md: 898,
	// 			lg: 1024,
	// 			xl: 1280,
	// 		},
	// 	},
	// });

	// const matches = useMediaQuery(theme.breakpoints.down("sm"));

	const cssActiveLink = (url) =>
		location.pathname === url ? "text-green-700 " : "mb-[4px] hover:bg-gray-300/60 hover:transition hover:delay-110 hover:rounded-lg";

	const checkActiveLink = (url) => location.pathname === url;

	return (
		<>
			<section className="grid grid-cols-10 lg:gap-x-10 lg:mr-4">
				<div className="col-span-10">
					<div className="shadow-sm rounded-lg overflow-hidden">
						<div className="relative w-full">
							{fetchLoading && (
								<div className="w-full h-48 md:h-80">
									<Skeleton variant="rectangular" sx={{ height: { xs: "420px" } }} className="rounded-md" />
								</div>
							)}
							{!fetchLoading && (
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
									className="w-full h-48 md:h-64 md:h-80 object-cover object-center rounded-t-lg"
									alt="cover"
								/>
							)}
						</div>

						<div className="relative bg-white px-2 md:px-5 pt-5 ">
							{/* Top Area */}
							<div className="flex flex-col md:space-x-5 pb-0 md:pb-8 ">
								<div className="absolute left-2/4 w-90 -translate-x-2/4 -translate-y-2/4 md:transform-none md:left-5 top-[-5px] md:top-[-35px]  rounded-full">
									{fetchLoading && (
										<div className="bg-[#FBFBFB] rounded-full ">
											<Skeleton
												variant="circular"
												sx={{
													width: { xs: 130, sm: 130, md: 160 },
													height: { xs: 130, sm: 130, md: 160 },
													border: "8px solid #FBFBFB",
												}}
											></Skeleton>
										</div>
									)}
									{!fetchLoading && (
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
												width: { xs: 130, sm: 130, md: 160 },
												height: { xs: 130, sm: 130, md: 160 },
												border: "8px solid #FBFBFB",
											}}
										></Avatar>
									)}
								</div>
								<div className="text-center md:text-start h-[50px] md:h-[85px] md:pl-[160px] mt-14 md:mt-0">
									{fetchLoading && (
										<>
											<Skeleton variant="rectangular" height={22} className="rounded-md md:w-1/4 mb-4 mx-8 md:mx-0" />
										</>
									)}
									{!fetchLoading && (
										<h1 className="text-lg md:text-2xl font-bold mb-1">
											{resident.first_name} {resident.middle_initial} {resident.last_name} {resident.suffix}
										</h1>
									)}
								</div>
							</div>
							<hr />
							<div className="text-sm w-full items-center overflow-x-scroll md:overflow-hidden mt-2">
								<ul className="flex items-center  justify-start space-x-2 px-2">
									<li>
										<Link
											to={`/profile/resident/${resident_account_id}`}
											className={classnames(
												"flex px-4 py-2 rounded-lg font-medium",
												cssActiveLink(`/profile/resident/${resident_account_id}`)
											)}
										>
											About
										</Link>
										{checkActiveLink(`/profile/resident/${resident_account_id}`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/resident/${resident_account_id}/posts`}
											className={classnames(
												"flex px-4 py-2 rounded-lg font-medium",
												cssActiveLink(`/profile/resident/${resident_account_id}/posts`)
											)}
										>
											Posts
										</Link>
										{checkActiveLink(`/profile/resident/${resident_account_id}/posts`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/resident/${resident_account_id}/likes`}
											className={classnames(
												"flex px-4 py-2 rounded-lg font-medium",
												cssActiveLink(`/profile/resident/${resident_account_id}/likes`)
											)}
										>
											Likes
										</Link>
										{checkActiveLink(`/profile/resident/${resident_account_id}/likes`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
								</ul>
							</div>
						</div>
					</div>

					<div className=" mt-3 pb-8">
						<Outlet />
					</div>
				</div>
			</section>
		</>
	);
};

export default ResidentProfile;
