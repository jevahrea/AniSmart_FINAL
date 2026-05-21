import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
    ChevronRightIcon,
    UserCircleIcon,
    KeyIcon,
} from "@heroicons/react/24/outline";

import ViewAdministratorWrapper from "./ViewAdministratorWrapper";

import useAdministratorStore from "./administratorStore";

const LoggedInAdministratorProfile = () => {
    const setIsLoading = useAdministratorStore(
        (state) => state.setIsLoading
    );

    useEffect(() => {
        setIsLoading(true);
    }, [setIsLoading]);

    return (
        <ViewAdministratorWrapper>
            <div>
                {/* HEADER */}
                <div className="mb-5">
                    <h1
                        className="
                            text-xl
                            font-bold
                            text-gray-900
                        "
                    >
                        Account Settings
                    </h1>

                    <p
                        className="
                            text-sm
                            text-gray-500
                            mt-1
                        "
                    >
                        Manage your account information and
                        security settings.
                    </p>
                </div>

                {/* SETTINGS */}
                <div className="space-y-3">
                    {/* UPDATE PROFILE */}
                    <Link
                        to="/admin/profile/update"
                        className="
                            group
                            flex items-center justify-between
                            rounded-2xl
                            border border-gray-100
                            bg-gray-50/80
                            px-4 py-4
                            hover:bg-green-50
                            transition-all
                        "
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className="
                                    p-2.5
                                    rounded-xl
                                    bg-green-100
                                    text-green-600
                                "
                            >
                                <UserCircleIcon className="w-5 h-5" />
                            </div>

                            <div>
                                <h2
                                    className="
                                        text-sm
                                        font-semibold
                                        text-gray-900
                                    "
                                >
                                    Update Profile
                                </h2>

                                <p
                                    className="
                                        text-xs
                                        text-gray-500
                                    "
                                >
                                    Edit profile information
                                </p>
                            </div>
                        </div>

                        <ChevronRightIcon
                            className="
                                w-4 h-4
                                text-gray-400
                                group-hover:text-green-600
                            "
                        />
                    </Link>

                    {/* CHANGE PASSWORD */}
                    <Link
                        to="/admin/profile/changepassword"
                        className="
                            group
                            flex items-center justify-between
                            rounded-2xl
                            border border-gray-100
                            bg-gray-50/80
                            px-4 py-4
                            hover:bg-blue-50
                            transition-all
                        "
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className="
                                    p-2.5
                                    rounded-xl
                                    bg-blue-100
                                    text-blue-600
                                "
                            >
                                <KeyIcon className="w-5 h-5" />
                            </div>

                            <div>
                                <h2
                                    className="
                                        text-sm
                                        font-semibold
                                        text-gray-900
                                    "
                                >
                                    Change Password
                                </h2>

                                <p
                                    className="
                                        text-xs
                                        text-gray-500
                                    "
                                >
                                    Update account password
                                </p>
                            </div>
                        </div>

                        <ChevronRightIcon
                            className="
                                w-4 h-4
                                text-gray-400
                                group-hover:text-blue-600
                            "
                        />
                    </Link>
                </div>
            </div>
        </ViewAdministratorWrapper>
    );
};

export default LoggedInAdministratorProfile;