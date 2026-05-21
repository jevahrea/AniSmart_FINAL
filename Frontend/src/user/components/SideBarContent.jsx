import { Link, useLocation, useNavigate } from "react-router-dom";
import Avatar from "@mui/material/Avatar";

import {
	BookOpenIcon,
	DocumentTextIcon,
	EyeIcon,
	HomeIcon,
	ShieldCheckIcon,
	TicketIcon,
	UserGroupIcon,
	FaceSmileIcon,
	PowerIcon,
} from "@heroicons/react/24/outline";

import {
	BookOpenIcon as BookOpenIconSolid,
	DocumentTextIcon as DocumentTextIconSolid,
	EyeIcon as EyeIconSolid,
	HomeIcon as HomeIconSolid,
	ShieldCheckIcon as ShieldCheckIconSolid,
	TicketIcon as TicketIconSolid,
	UserGroupIcon as UserGroupIconSolid,
	FaceSmileIcon as FaceSmileIconSolid,
} from "@heroicons/react/24/solid";

import { Scrollbars } from "react-custom-scrollbars-2";
import classnames from "classnames";

import {
	IMAGE_HANDLER_URL,
	axios,
} from "../../config/constants";

import useResidentStore from "../residentStore";

const SideBarContent = ({ isSmallScreen }) => {
	const location = useLocation();
	const navigate = useNavigate();

	const reset = useResidentStore((state) => state.reset);
	const resident = useResidentStore((state) => state.resident);

	const isLoggedIn = !!resident.resident_account_id;

	const role = resident?.role?.name;

	const isStaff =
		role === "STAFF" ||
		role === "SUPERADMIN";

	const isSuperAdmin =
		role === "SUPERADMIN";

	const isActiveLink = (url) =>
		location.pathname === url;

	const checkActiveLink = (url) =>
		isActiveLink(url)
			? "bg-green-600/10 text-green-700 font-semibold"
			: "text-gray-700 hover:bg-gray-200/70 font-medium";

	const navItemClass = (url) =>
		classnames(
			`
				flex items-center gap-4
				px-3 py-2.5
				rounded-xl
				transition-all duration-150
				text-sm
			`,
			checkActiveLink(url)
		);

	const handleLogout = async () => {
		await axios.post("/api/auth/logout");

		reset();

		navigate("/login");
	};

	const Content = () => {
		return (
			<div className="flex flex-col h-full text-sm px-1 lg:pr-2">
				{/* MAIN NAVIGATION */}
				<div className="space-y-1">
					{/* HOME */}
						{/* PROFILE */}
					{isLoggedIn && (
						<Link
							to="/profile/resident"
							replace={true}
							className={classnames(
								`
									flex items-center gap-3
									px-3 py-2.5
									rounded-xl
									transition-all duration-150
								`,
								checkActiveLink(
									"/profile/resident"
								)
							)}
						>
							<Avatar
								alt={
									resident.first_name
								}
								src={
									resident.profile_image_link &&
									IMAGE_HANDLER_URL +
										resident.directory +
										"/profile/" +
										resident.profile_image_link
								}
								sx={{
									width: 30,
									height: 30,
									backgroundColor:
										"#D4D4D4",
								}}
							/>

							<div className="min-w-0">
								<p className="truncate text-sm font-semibold">
									{
										resident.first_name
									}{" "}
									{
										resident.last_name
									}
								</p>

								<p className="text-[11px] text-gray-500">
									Resident Account
								</p>
							</div>
						</Link>
					)}
					<Link
						to="/"
						replace={true}
						className={navItemClass("/")}
					>
						{isActiveLink("/") ? (
							<HomeIconSolid className="w-5 h-5" />
						) : (
							<HomeIcon className="w-5 h-5" />
						)}

						<span>Home</span>
					</Link>

				

					{/* CREATE POST */}
					{/* {isLoggedIn && (
						<Link
							to="/createpost"
							replace={true}
							className={navItemClass(
								"/createpost"
							)}
						>
							{isActiveLink(
								"/createpost"
							) ? (
								<PencilSquareIconSolid className="w-5 h-5" />
							) : (
								<PencilSquareIcon className="w-5 h-5" />
							)}

							<span>
								Create Post
							</span>
						</Link>
					)} */}

					{/* REQUEST DOCUMENT */}
					<Link
						to="/requestdocument"
						replace={true}
						className={navItemClass(
							"/requestdocument"
						)}
					>
						{isActiveLink(
							"/requestdocument"
						) ? (
							<DocumentTextIconSolid className="w-5 h-5" />
						) : (
							<DocumentTextIcon className="w-5 h-5" />
						)}

						<span>
							Request Document
						</span>
					</Link>

					{/* BARANGAY BLOTTER */}
					<Link
						to="/barangayblotter"
						replace={true}
						className={navItemClass(
							"/barangayblotter"
						)}
					>
						{isActiveLink(
							"/barangayblotter"
						) ? (
							<ShieldCheckIconSolid className="w-5 h-5" />
						) : (
							<ShieldCheckIcon className="w-5 h-5" />
						)}

						<span>
							Barangay Blotter
						</span>
					</Link>

					{/* TICKET TRACKER */}
					<Link
						to="/tickettracker"
						replace={true}
						className={navItemClass(
							"/tickettracker"
						)}
					>
						{isActiveLink(
							"/tickettracker"
						) ? (
							<TicketIconSolid className="w-5 h-5" />
						) : (
							<TicketIcon className="w-5 h-5" />
						)}

						<span>
							Ticket Tracker
						</span>
					</Link>
				</div>

				{/* BARANGAY MANAGEMENT */}
				{isLoggedIn && isStaff && (
					<div className="mt-4 pt-4 border-t border-gray-200">
						<p
							className="
								px-3 mb-2
								text-[11px]
								font-semibold
								uppercase
								tracking-wide
								text-gray-500
							"
						>
							Barangay Management
						</p>

						<div className="space-y-1">
							{/* RESIDENTS */}
							<Link
								to="/residents"
								replace={true}
								className={navItemClass(
									"/residents"
								)}
							>
								{isActiveLink(
									"/residents"
								) ? (
									<UserGroupIconSolid className="w-5 h-5" />
								) : (
									<UserGroupIcon className="w-5 h-5" />
								)}

								<span>
									Residents
								</span>
							</Link>

							{/* DOCUMENT REQUESTS */}
							<Link
								to="/documentrequests"
								replace={true}
								className={navItemClass(
									"/documentrequests"
								)}
							>
								{isActiveLink(
									"/documentrequests"
								) ? (
									<DocumentTextIconSolid className="w-5 h-5" />
								) : (
									<DocumentTextIcon className="w-5 h-5" />
								)}

								<span>
									Document
									Requests
								</span>
							</Link>

							{/* BLOTTER RECORDS */}
							<Link
								to="/blotterrecords"
								replace={true}
								className={navItemClass(
									"/blotterrecords"
								)}
							>
								{isActiveLink(
									"/blotterrecords"
								) ? (
									<BookOpenIconSolid className="w-5 h-5" />
								) : (
									<BookOpenIcon className="w-5 h-5" />
								)}

								<span>
									Blotter
									Records
								</span>
							</Link>


							{/* AUDIT LOGS */}
							{isSuperAdmin && (
								<Link
									to="/auditlogs"
									replace={true}
									className={navItemClass(
										"/auditlogs"
									)}
								>
									{isActiveLink(
										"/auditlogs"
									) ? (
										<EyeIconSolid className="w-5 h-5" />
									) : (
										<EyeIcon className="w-5 h-5" />
									)}

									<span>
										Audit
										Logs
									</span>
								</Link>
							)}
						</div>
					</div>
				)}

				{/* LOGIN */}
				{!isLoggedIn && (
					<div className="mt-4 pt-4 border-t border-gray-200">
						<p className="px-2 text-xs text-gray-500 mb-3 leading-relaxed">
							Log in to like content,
							view comments and share
							something with the
							community.
						</p>

						<Link
							to="/login"
							replace={true}
							className="
								w-full
								flex items-center justify-center
								bg-green-600 hover:bg-green-700
								text-white font-semibold
								rounded-xl py-3
								transition-all duration-150
							"
						>
							LOG IN
						</Link>
					</div>
				)}

				{/* LOGOUT */}
				{isSmallScreen && isLoggedIn && (
					<div className="mt-4 pt-4 border-t border-gray-200">
						<div
							onClick={
								handleLogout
							}
							className="
								flex items-center gap-4
								px-3 py-2.5
								rounded-xl
								text-red-500
								font-medium
								cursor-pointer
								hover:bg-red-50
								transition-all duration-150
							"
						>
							<PowerIcon className="w-5 h-5" />

							<p>Logout</p>
						</div>
					</div>
				)}

				{/* FOOTER */}
				<div className="mt-auto px-3 pt-6 pb-2">
					<p className="text-xs text-gray-500">
						© 2026 Barangay Anislag
					</p>

					<p className="text-[11px] text-gray-400 mt-1">
						MIS FINAL PROJECT
					</p>
				</div>
			</div>
		);
	};

	if (isSmallScreen) {
		return <Content />;
	}

	return (
		<Scrollbars
			universal
			autoHide
			autoHideTimeout={500}
			autoHideDuration={200}
		>
			<Content />
		</Scrollbars>
	);
};

export default SideBarContent;