import React, { Fragment, useState } from "react";
import logo from "../../admin/img/ANISMART.svg";
import SideNavBar from "./SideNavBar";
import Loader from "../../user/components/Loading/Loader";
import { Menu } from "@headlessui/react";
import { Avatar } from "@mui/material";
import { Link } from "react-router-dom";
import { Navigate, useNavigate } from "react-router-dom";
import { Transition } from "@headlessui/react";
import { createTheme, useMediaQuery } from "@mui/material";

import useMainAdminStore from "../mainAdminStore";
import { axios, IMAGE_HANDLER_MAIN_URL } from "../../config/constants";

import { PowerIcon } from "@heroicons/react/24/outline";
import AniSmartLogo from "../../logo/anismart-logo.jpg";

function Header() {
	const admin = useMainAdminStore((state) => state.admin);
	const reset = useMainAdminStore((state) => state.reset);
	const theme = createTheme({
		breakpoints: {
			values: {
				xs: 0,
				sm: 600,
				md: 898,
				lg: 1024,
				xl: 1280,
			},
		},
	});

	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);

	const handleLogout = async () => {
		setLoading(true);
		const res = await axios.post("/api/auth/admin/logout");
		console.log(res.data);
		reset();
		navigate("/admin/login");
		setLoading(false);
	};

	const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));

	return (
	<nav>
		{loading && <Loader message="Logging out" />}

		<div
			style={{ zIndex: 1000 }}
			className="
				fixed top-0 w-full
				px-3 md:px-5
				py-1.5
				flex items-center justify-between
				bg-white/70
				backdrop-blur-2xl
				border-b border-white/30
				shadow-[0_1px_3px_rgba(15,23,42,0.06)]
			"
		>
			{/* LEFT SIDE */}
			<div className="flex items-center gap-3">
				<SideNavBar isSmallScreen={isSmallScreen} />

				<Link
					to="/"
					className="
						group flex items-center gap-2
						w-fit transition-all duration-300
					"
				>
					<div className="relative overflow-hidden rounded-xl p-[2px]">
						<div className="rounded-xl p-1">
							<img
								src={AniSmartLogo}
								alt="AniSmart Logo"
								className="
									h-8 md:h-9
									w-8 md:w-9
									object-cover
									rounded-lg
								"
							/>
						</div>
					</div>

					<div className="leading-tight">
						<h1 className="text-lg md:text-xl font-black tracking-tight text-gray-900 leading-none">
							Ani
							<span className="text-green-600">
								Smart
							</span>
						</h1>

					   <p
                                    className="
                                        text-[10px]
                                        text-gray-500
                                        leading-none
                                        mt-0.5
                                    "
                                >
							 Barangay Web Information System
						</p>
					</div>
				</Link>
			</div>

			{/* RIGHT SIDE */}
			<div className="flex items-center">
				{!isSmallScreen && (
					<Menu as="div" className="relative">
						<Menu.Button
							className="
								group
								flex items-center gap-2
								rounded-xl
								pl-1.5 pr-3 py-1
								transition-all duration-300
							"
						>
							<Avatar
								alt={admin.first_name}
								src={
									IMAGE_HANDLER_MAIN_URL +
									admin.profile_image_link
								}
								sx={{
									width: 32,
									height: 32,
								}}
							/>
						</Menu.Button>

						<Transition
							as={Fragment}
							enter="transition ease-out duration-100"
							enterFrom="transform opacity-0 scale-95"
							enterTo="transform opacity-100 scale-100"
							leave="transition ease-in duration-75"
							leaveFrom="transform opacity-100 scale-100"
							leaveTo="transform opacity-0 scale-95"
						>
							<Menu.Items
								className="
									absolute right-0 top-10
									mt-2 w-52
									p-1.5
									origin-top-right
									rounded-2xl
									bg-white/90
									backdrop-blur-xl
									border border-white/50
									shadow-xl
									focus:outline-none
								"
							>
								<Menu.Item>
									<div
										className="
											group flex w-full items-center
											rounded-xl py-2 px-3
											text-sm cursor-pointer
											hover:bg-gray-100
											transition
										"
										onClick={handleLogout}
									>
										<PowerIcon className="w-4 h-4" />

										<div className="px-2">
											Logout
										</div>
									</div>
								</Menu.Item>
							</Menu.Items>
						</Transition>
					</Menu>
				)}
			</div>
		</div>
	</nav>
);
}

export default Header;
