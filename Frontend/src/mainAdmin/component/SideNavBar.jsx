import React, { useState } from "react";

import Avatar from "@mui/material/Avatar";

import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    Box,
    SwipeableDrawer,
} from "@mui/material";

import classnames from "classnames";

import {
    IMAGE_HANDLER_MAIN_URL,
    axios,
} from "../../config/constants";

import useMainAdminStore from "../mainAdminStore";

import {
    PowerIcon,
    UserGroupIcon,
    IdentificationIcon,
    HomeIcon,
    Bars3Icon,
    DevicePhoneMobileIcon,
    BuildingOfficeIcon,
} from "@heroicons/react/24/outline";

import {
    UserGroupIcon as UserGroupIconSolid,
    IdentificationIcon as IdentificationIconSolid,
    HomeIcon as HomeIconSolid,
    DevicePhoneMobileIcon as DevicePhoneMobileIconSolid,
    BuildingOfficeIcon as BuildingOfficeIconSolid,
} from "@heroicons/react/24/solid";

const SideNavBar = ({ isSmallScreen }) => {
    const location = useLocation();

    const navigate = useNavigate();

    const admin = useMainAdminStore(
        (state) => state.admin
    );

    const reset = useMainAdminStore(
        (state) => state.reset
    );

    const [state, setState] = useState({
        right: false,
    });

    const toggleDrawer =
        (anchor, open) => () => {
            setState({
                ...state,
                [anchor]: open,
            });
        };

    const isActiveLink = (url) =>
        location.pathname === url;

    const checkActiveLink = (url) =>
        classnames(
            `
                flex items-center gap-3
                px-3 py-2.5
                rounded-2xl
                transition-all duration-200
                text-sm
            `,
            isActiveLink(url)
                ? `
                    bg-green-600/10
                    text-green-700
                    font-semibold
                    shadow-sm
                `
                : `
                    text-gray-700
                    hover:bg-gray-100
                    hover:text-gray-900
                `
        );

    const handleLogout = async () => {
        try {
            await axios.post(
                "/api/auth/admin/logout"
            );

            reset();

            navigate("/admin/login");
        } catch (error) {
            console.error(error);
        }
    };

    const navItems = [
    {
        to: "/admin/dashboard",
        label: "Dashboard",
        icon: HomeIcon,
        activeIcon: HomeIconSolid,
    },
    {
        to: "/admin/residents",
        label: "Residents",
        icon: UserGroupIcon,
        activeIcon: UserGroupIconSolid,
    },
    {
        to: "/admin/hotlines",
        label: "Hotlines",
        icon: DevicePhoneMobileIcon,
        activeIcon: DevicePhoneMobileIconSolid,
    },
    {
        to: "/admin/administrators",
        label: "Administrators",
        icon: IdentificationIcon,
        activeIcon: IdentificationIconSolid,
    },
    {
        to: "/admin/barangay-settings",
        label: "Barangay Settings",
        icon: BuildingOfficeIcon,
        activeIcon: BuildingOfficeIconSolid,
    },
    ];

    const renderLinks = (
        <div className="flex flex-col h-full">
            {/* PROFILE */}
            <div className="pb-3 mb-3 border-b border-gray-100">
                <Link
                    to="/admin/profile"
                    className="
                        flex items-center gap-3
                        rounded-2xl
                        p-3
                        transition-all duration-200
                        hover:bg-gray-100
                    "
                >
                    <Avatar
                        alt={admin.first_name}
                        src={
                            IMAGE_HANDLER_MAIN_URL +
                            admin.profile_image_link
                        }
                        sx={{
                            width: 40,
                            height: 40,
                        }}
                    />

                    <div className="min-w-0">
                        <p
                            className="
                                text-sm font-semibold
                                text-gray-900
                                truncate
                            "
                        >
                            {admin.first_name}{" "}
                            {admin.last_name}
                        </p>

                        <p
                            className="
                                text-xs text-gray-500
                            "
                        >
                            Super Administrator
                        </p>
                    </div>
                </Link>
            </div>

            {/* NAVIGATION */}
            <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                    const Icon = isActiveLink(
                        item.to
                    )
                        ? item.activeIcon
                        : item.icon;

                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={checkActiveLink(
                                item.to
                            )}
                        >
                            <Icon className="w-5 h-5" />

                            <span>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
			{/* FOOTER */}
				<div className="mt-auto px-3 pt-6 pb-2">
					<p className="text-xs text-gray-500">
						© 2026 Barangay Anislag
					</p>

					<p className="text-[11px] text-gray-400 mt-1">
						MIS FINAL PROJECT
					</p>
				</div>

            {/* LOGOUT */}
            {isSmallScreen &&
                admin.admin_id && (
                    <div className="mt-auto pt-4">
                        <button
                            onClick={
                                handleLogout
                            }
                            className="
                                flex items-center gap-3
                                w-full
                                px-3 py-2.5
                                rounded-2xl
                                text-sm font-medium
                                text-red-500
                                transition-all duration-200
                                hover:bg-red-50
                            "
                        >
                            <PowerIcon className="w-5 h-5" />

                            Logout
                        </button>
                    </div>
                )}
        </div>
    );

    return (
        <>
            {/* MOBILE */}
            {isSmallScreen ? (
                <div>
                    <button
                        onClick={toggleDrawer(
                            "right",
                            true
                        )}
                        className="
                            flex items-center justify-center
                            rounded-xl
                            p-2
                            transition-all duration-200
                            hover:bg-gray-100
                        "
                    >
                        <Bars3Icon
                            className="
                                w-6 h-6
                                text-gray-800
                            "
                        />
                    </button>

                    <SwipeableDrawer
                        anchor="right"
                        open={state.right}
                        onClose={toggleDrawer(
                            "right",
                            false
                        )}
                        onOpen={toggleDrawer(
                            "right",
                            true
                        )}
                    >
                        <Box
                            sx={{
                                width: 290,
                            }}
                        >
                            <div
                                className="
                                    h-screen
                                    bg-white
                                    p-4
                                "
                            >
                                {renderLinks}
                            </div>
                        </Box>
                    </SwipeableDrawer>
                </div>
            ) : (
                /* DESKTOP */
             <aside
	className="
		fixed left-0 top-[57px]
		px-3 pb-3
		w-[290px]
		h-[calc(100vh-57px)]
		bg-white/70
		backdrop-blur-2xl
		border-r border-gray-200/50
	"
>
	<div
		className="
			h-full overflow-y-auto
			rounded-2xl
			bg-white/60
			border border-white/50
			shadow-inner
			p-2
			scrollbar-hide
		"
	>
		{renderLinks}
	</div>
</aside>
            )}
        </>
    );
};

export default SideNavBar;