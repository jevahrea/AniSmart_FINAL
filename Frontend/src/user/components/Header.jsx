import React, { Fragment } from "react";
import Avatar from "@mui/material/Avatar";
import { Menu, Transition } from "@headlessui/react";
import { Link, useNavigate } from "react-router-dom";
import { createTheme, useMediaQuery } from "@mui/material";

import {
    Cog6ToothIcon,
    PowerIcon,
    UserCircleIcon,
} from "@heroicons/react/24/outline";

import {
    IMAGE_HANDLER_URL,
    axios,
} from "../../config/constants";

import SearchBar from "./SearchBar";
import useResidentStore from "../residentStore";
import SideBarContent from "./SideBarContent";
import CustomSwipeableDrawer from "./CustomSwipeableDrawer";

import AniSmartLogo from "../../logo/anismart-logo.jpg";

function Header() {
    const resident = useResidentStore((state) => state.resident);

    const reset = useResidentStore((state) => state.reset);

    const navigate = useNavigate();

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

    const isSmallScreen = useMediaQuery(
        theme.breakpoints.down("lg")
    );

    const handleLogout = async () => {
        try {
            await axios.post("/api/auth/admin/logout");

            reset();

            navigate("/login");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <nav className="relative">
            {/* ================= HEADER ================= */}
            <header
                className="
                    fixed top-0 left-0 right-0 z-[1000]
                    px-3 md:px-5
                    py-1.5
                    bg-white/70
                    backdrop-blur-2xl
                    border-b border-white/30
                    shadow-[0_1px_3px_rgba(0,0,0,0.06)]
                "
            >
                <div className="grid grid-cols-12 items-center gap-2">
                    {/* ================= BRAND ================= */}
                    <div className="col-span-6 lg:col-span-3">
                        <Link
                            to="/"
                            className="
                                group flex items-center gap-2
                                w-fit transition-all duration-300
                            "
                        >
                            <div className="relative overflow-hidden rounded-xl">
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

                            <div className="leading-tight">
                                <h1
                                    className="
                                        text-lg md:text-xl
                                        font-black
                                        tracking-tight
                                        text-gray-900
                                        leading-none
                                    "
                                >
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

                    {/* ================= SEARCH ================= */}
                    {!isSmallScreen && (
                        <div className="col-span-5">
                            <div className="max-w-xl mx-auto">
                                <SearchBar />
                            </div>
                        </div>
                    )}

                    {/* ================= ACTIONS ================= */}
                    <div
                        className="
                            col-span-6 lg:col-span-4
                            flex items-center justify-end gap-2
                        "
                    >
                        {/* DESKTOP PROFILE */}
                        {resident.resident_account_id &&
                            !isSmallScreen && (
                                <Menu
                                    as="div"
                                    className="relative"
                                >
                                    <Menu.Button
                                        className="
                                            group
                                            flex items-center gap-2
                                            rounded-xl
                                            pl-1.5 pr-2.5 py-1
                                            transition-all duration-300
                                        "
                                    >
                                        <Avatar
                                            alt={
                                                resident.first_name
                                            }
                                            src={
                                                resident.profile_image_link &&
                                                IMAGE_HANDLER_URL +
                                                    resident.role
                                                        .barangay
                                                        .directory +
                                                    "/" +
                                                    resident.directory +
                                                    "/profile/" +
                                                    resident.profile_image_link
                                            }
                                            sx={{
                                                width: 32,
                                                height: 32,
                                            }}
                                        />
                                    </Menu.Button>

                                    <Transition
                                        as={Fragment}
                                        enter="transition ease-out duration-200"
                                        enterFrom="opacity-0 scale-95 translate-y-1"
                                        enterTo="opacity-100 scale-100 translate-y-0"
                                        leave="transition ease-in duration-150"
                                        leaveFrom="opacity-100 scale-100"
                                        leaveTo="opacity-0 scale-95"
                                    >
                                        <Menu.Items
                                            className="
                                                absolute right-0 mt-3 w-56
                                                origin-top-right
                                                rounded-2xl
                                                bg-white/90
                                                backdrop-blur-xl
                                                border border-white/50
                                                shadow-xl
                                                overflow-hidden
                                                p-1.5
                                                focus:outline-none
                                            "
                                        >
                                            {/* USER INFO */}
                                            <div className="px-3 py-2 border-b border-gray-100">
                                                <p className="font-bold text-sm text-gray-900">
                                                    {
                                                        resident.first_name
                                                    }
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    Resident Account
                                                </p>
                                            </div>

                                            {/* MENU ITEMS */}
                                            <div className="py-1">
                                                <Menu.Item>
                                                    {({
                                                        active,
                                                    }) => (
                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    "/profile/resident"
                                                                )
                                                            }
                                                            className={`
                                                                ${
                                                                    active
                                                                        ? "bg-green-50 text-green-700"
                                                                        : "text-gray-700"
                                                                }
                                                                flex items-center gap-3
                                                                w-full px-3 py-2.5
                                                                rounded-xl
                                                                transition-all
                                                                text-sm font-medium
                                                            `}
                                                        >
                                                            <UserCircleIcon className="h-4 w-4" />

                                                            Your
                                                            Profile
                                                        </button>
                                                    )}
                                                </Menu.Item>

                                                <Menu.Item>
                                                    {({
                                                        active,
                                                    }) => (
                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    "/profile/resident/settings"
                                                                )
                                                            }
                                                            className={`
                                                                ${
                                                                    active
                                                                        ? "bg-green-50 text-green-700"
                                                                        : "text-gray-700"
                                                                }
                                                                flex items-center gap-3
                                                                w-full px-3 py-2.5
                                                                rounded-xl
                                                                transition-all
                                                                text-sm font-medium
                                                            `}
                                                        >
                                                            <Cog6ToothIcon className="h-4 w-4" />

                                                            Settings
                                                        </button>
                                                    )}
                                                </Menu.Item>
                                            </div>

                                            {/* LOGOUT */}
                                            <div className="border-t border-gray-100 pt-1">
                                                <Menu.Item>
                                                    {({
                                                        active,
                                                    }) => (
                                                        <button
                                                            onClick={
                                                                handleLogout
                                                            }
                                                            className={`
                                                                ${
                                                                    active
                                                                        ? "bg-red-50 text-red-600"
                                                                        : "text-red-500"
                                                                }
                                                                flex items-center gap-3
                                                                w-full px-3 py-2.5
                                                                rounded-xl
                                                                transition-all
                                                                text-sm font-medium
                                                            `}
                                                        >
                                                            <PowerIcon className="h-4 w-4" />

                                                            Logout
                                                        </button>
                                                    )}
                                                </Menu.Item>
                                            </div>
                                        </Menu.Items>
                                    </Transition>
                                </Menu>
                            )}

                        {/* MOBILE MENU */}
                        {isSmallScreen && (
                            <div
                                className="
                                    bg-white/80
                                    border border-gray-200
                                    rounded-xl
                                    shadow-sm
                                    p-1
                                "
                            >
                                <CustomSwipeableDrawer />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* ================= SIDEBAR ================= */}
            {!isSmallScreen && (
                <aside
                    className="
                        fixed left-0 top-0
                        pt-16 px-3 pb-3
                        w-[290px] h-screen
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
                        <SideBarContent
                            isSmallScreen={isSmallScreen}
                        />
                    </div>
                </aside>
            )}
        </nav>
    );
}

export default Header;