import React, { useState, useEffect } from "react";
import Skeleton from "@mui/material/Skeleton";
import {
	UsersIcon,
	DocumentTextIcon,
	NewspaperIcon,
	ShieldExclamationIcon,
	CheckBadgeIcon,
	MapPinIcon,
} from "@heroicons/react/24/outline";

import PageWrapper from "../component/PageWrapper";
import AnislagMap from "../component/Map/AnislagMap";

import { IMAGE_HANDLER_URL, axios } from "../../config/constants";
import { Link } from "react-router-dom";

const MainDashboard = () => {
	let current = new Date();
	let month = current.toLocaleString("default", { month: "long" });
	let day = current.getDate();
	let year = current.getFullYear();

	const [stats, setStats] = useState({});
	const [recentPosts, setRecentPosts] = useState([]);
	const [statsLoading, setStatsLoading] = useState(true);

	useEffect(() => {
		axios.get(`/api/admins/statistics`).then((response) => {
			setStats(response.data ?? {});
			setRecentPosts(response.data.recent_posts ?? []);
			window.scroll(0, 0);
			setStatsLoading(false);
		});
	}, []);

	const statCards = [
		{
			label: "Purok",
			value: stats?.total_barangays?.total_barangays,
			icon: MapPinIcon,
		},
		{
			label: "Posts",
			value: stats?.total_posts?.total_posts,
			icon: NewspaperIcon,
		},
		{
			label: "Accounts",
			value: stats?.total_accounts?.total_accounts,
			icon: UsersIcon,
		},
		{
			label: "Requests",
			value: stats?.total_document_request?.total_document_request,
			icon: DocumentTextIcon,
		},
		{
			label: "Issued",
			value: stats?.total_issued_documents?.total_issued_documents,
			icon: CheckBadgeIcon,
		},
		{
			label: "Incidents",
			value: stats?.total_incident_reports?.total_incident_reports,
			icon: ShieldExclamationIcon,
		},
	];

	return (
		<PageWrapper>
			<div className="space-y-8">
				{/* HEADER */}
				<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
					<div>
						<h1 className="text-2xl font-bold text-gray-900">
							Dashboard
						</h1>

						<p className="text-sm text-gray-500 mt-1">
							Barangay management overview
						</p>
					</div>

					<div className="text-sm text-gray-400">
						{month} {day}, {year}
					</div>
				</div>

				{/* STATISTICS */}
				<div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
					{statCards.map((item, index) => {
						const Icon = item.icon;

						return (
							<div
								key={index}
								className="
									bg-white
									border border-gray-100
									rounded-2xl
									p-5
									shadow-sm
									hover:shadow-md
									transition-all
								"
							>
								<div className="flex items-center justify-between mb-6">
									<div
										className="
											p-2.5
											rounded-xl
											bg-gray-100
										"
									>
										<Icon className="w-5 h-5 text-gray-700" />
									</div>

									<p className="text-xs text-gray-400 uppercase tracking-wide">
										{item.label}
									</p>
								</div>

								{statsLoading ? (
									<Skeleton
										width={60}
										height={40}
									/>
								) : (
									<h2 className="text-3xl font-bold text-gray-900">
										{item.value ?? 0}
									</h2>
								)}
							</div>
						);
					})}
				</div>

				{/* MAIN CONTENT */}
				<div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
					{/* RECENT POSTS */}
					<div
						className="
							xl:col-span-2
							bg-white
							border border-gray-100
							rounded-2xl
							p-5
							shadow-sm
						"
					>
						<div className="flex items-center justify-between mb-5">
							<div>
								<h2 className="text-lg font-semibold text-gray-900">
									Recent Posts
								</h2>

								<p className="text-sm text-gray-500">
									Latest barangay announcements
								</p>
							</div>
						</div>

						<div className="space-y-3">
							{statsLoading && (
								<>
									<Skeleton
										height={70}
										className="rounded-xl"
									/>
									<Skeleton
										height={70}
										className="rounded-xl"
									/>
									<Skeleton
										height={70}
										className="rounded-xl"
									/>
								</>
							)}

							{!statsLoading &&
								recentPosts.map((p) => (
									<Link
										to={"/posts/" + p.post_id}
										target="_blank"
										key={p.post_id}
									>
										<div
											className="
												flex items-start gap-4
												p-4
												border border-gray-100
												rounded-2xl
												hover:border-gray-200
												hover:bg-gray-50
												transition-all
											"
										>
											<img
												className="
													w-12 h-12
													rounded-full
													object-cover
													border
												"
												alt="logo"
												src={
													IMAGE_HANDLER_URL +
													p.directory +
													"/logo/" +
													p.logo
												}
											/>

											<div className="min-w-0">
												<p className="text-xs text-gray-400 mb-1">
													Brgy. {p.name}
												</p>

												<h3 className="font-medium text-gray-900 line-clamp-1">
													{p.title}
												</h3>

												<p className="text-sm text-gray-500 line-clamp-2 mt-1">
													{p.content}
												</p>
											</div>
										</div>
									</Link>
								))}

							{!statsLoading &&
								recentPosts.length === 0 && (
									<div
										className="
											border border-dashed
											rounded-2xl
											p-10
											text-center
										"
									>
										<p className="text-sm text-gray-400">
											No recent posts available.
										</p>
									</div>
								)}
						</div>
					</div>

					{/* MAP */}
					<div
						className="
							bg-white
							border border-gray-100
							rounded-2xl
							p-5
							shadow-sm
							h-fit
						"
					>
						<div className="mb-5">
							<h2 className="text-lg font-semibold text-gray-900">
								Barangay Map
							</h2>

							<p className="text-sm text-gray-500">
								Location overview
							</p>
						</div>

						<div className="overflow-hidden rounded-2xl border border-gray-100">
							<AnislagMap />
						</div>
					</div>
				</div>
			</div>
		</PageWrapper>
	);
};

export default MainDashboard;