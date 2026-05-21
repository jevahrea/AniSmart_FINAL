import React, { useState, useEffect } from "react";
import { Outlet, useLocation, Link, useNavigate, useParams } from "react-router-dom";
import { Avatar, Skeleton } from "@mui/material";
import classnames from "classnames";
import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

import Loader from "../../components/Loading/Loader";

import { useDebouncedCallback } from "use-debounce";

const BarangayProfileWrapper = () => {
	const location = useLocation();
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);
	// const navigate = useNavigate();
	const { barangay_id } = useParams();
	const [fetchLoading, setFetchLoading] = useState(true);

	useEffect(() => {
		refresh(barangay_id, () => {
			setFetchLoading(false);
		});
	}, [barangay_id, refresh]);

	const cssActiveLink = (url) =>
		location.pathname === url ? "text-green-700 " : "mb-[4px] hover:bg-gray-300/60 hover:transition hover:delay-110 hover:rounded-lg";

	const checkActiveLink = (url) => location.pathname === url;

	return (
		<>
			{/* {fetchLoading && <Loader message={"Barangay Profile Loading"}></Loader>} */}
			<section className="grid grid-cols-10 lg:gap-x-10 lg:mr-4">
				<div className="col-span-10">
					<div className="shadow-sm rounded-lg overflow-hidden">
						<div className="relative w-full rounded-t-lg">
							{fetchLoading && (
								<div className="w-full h-48 md:h-80">
									<Skeleton variant="rectangular" sx={{ height: { xs: "420px" } }} className="rounded-md" />
								</div>
							)}
							{!fetchLoading && (
								<img
									src={
										barangay.cover_image_link
											? IMAGE_HANDLER_URL + barangay.directory + "/cover/" + barangay.cover_image_link
											: "/static/images/defaultcover.jpg"
									}
									className="w-full h-48 md:h-64 md:h-80 object-cover object-center rounded-t-lg"
									alt="cover"
								/>
							)}
						</div>

						<div className="relative bg-white px-2 md:px-5 lg:pt-5 ">
							{/* Top Area */}
							<div className="flex flex-col md:space-x-5 pb-0 md:pb-8 ">
								<div className="absolute left-2/4 w-90 -translate-x-2/4 -translate-y-2/4 md:transform-none md:left-5 top-[-5px] md:top-[-35px] ">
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
											alt={barangay.name}
											src={barangay.logo && IMAGE_HANDLER_URL + barangay.directory + "/logo/" + barangay.logo}
											sx={{
												width: { xs: 130, sm: 130, md: 160 },
												height: { xs: 130, sm: 130, md: 160 },
												border: "8px solid #FBFBFB",
											}}
										></Avatar>
									)}
								</div>

								<div className="text-center md:text-start h-[50px] md:h-[85px] md:pl-[160px] mt-14 md:mt-0">
									<h1 className="text-lg md:text-2xl font-bold mb-1">
										{!fetchLoading && (
											<>
												<span className="text-sm lg:text-lg">Barangay Anislag</span>
												<br />
												{barangay.name}
											</>
										)}
										{fetchLoading && (
											<>
												<Skeleton
													variant="rectangular"
													height={22}
													className="rounded-md md:w-1/4 mb-4 mx-8 md:mx-0 mt-4 mb-4 lg:mt-0 lg:mb-0"
												/>
											</>
										)}
									</h1>
								</div>
							</div>
							<hr className="mt-6 lg:mt-0" />
							<div className="text-sm w-full items-center overflow-x-scroll md:overflow-hidden mt-2">
								<ul className="flex items-center  justify-start space-x-2 px-2">
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}`}
											replace={true}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}`)
											)}
										>
											About
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}/posts`}
											replace={true}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}/posts`)
											)}
										>
											Posts
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}/posts`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}/announcements`}
											replace={true}
											// onClick={(e) => e.target.scrollIntoView()}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}/announcements`)
											)}
										>
											Announcements
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}/announcements`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}/health`}
											replace={true}
											// onClick={(e) => e.target.scrollIntoView()}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}/health`)
											)}
										>
											Health
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}/health`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}/ordinances`}
											replace={true}
											// onClick={(e) => e.target.scrollIntoView()}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}/ordinances`)
											)}
										>
											Ordinances
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}/ordinances`) && (
											<div className="pt-[4px] bg-green-700 rounded-t-sm"></div>
										)}
									</li>
									<li>
										<Link
											to={`/profile/barangay/${barangay.barangay_id}/gallery`}
											replace={true}
											// onClick={(e) => e.target.scrollIntoView()}
											className={classnames(
												"flex px-2 md:px-4 py-2 font-medium",
												cssActiveLink(`/profile/barangay/${barangay.barangay_id}/gallery`)
											)}
										>
											Gallery
										</Link>
										{checkActiveLink(`/profile/barangay/${barangay.barangay_id}/gallery`) && (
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

export default BarangayProfileWrapper;
