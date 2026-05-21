import { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";

import PageWrapper from "../../component/PageWrapper";
import SuccessModal from "../../component/Modal/SuccessModal";

import { IMAGE_HANDLER_MAIN_URL } from "../../../config/constants";

import { useDebouncedCallback } from "use-debounce";

import {
    Skeleton,
    Breadcrumbs,
    Avatar,
} from "@mui/material";

import {
    ChevronRightIcon,
    EnvelopeIcon,
    PhoneIcon,
} from "@heroicons/react/24/outline";

import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";

import useAdministratorStore from "./administratorStore";

const ViewAdministratorWrapper = ({
    children,
}) => {
    const { admin_id } = useParams();
    const location = useLocation();

    const [isSuccessModalOpen, setIsSuccessModalOpen] =
        useState(false);

    const [successModalTitle, setSuccessModalTitle] =
        useState("");

    const [successModalMessage, setSuccessModalMessage] =
        useState("");

    const fetchAdmin = useAdministratorStore(
        (state) => state.fetchData
    );

    const admin = useAdministratorStore(
        (state) => state.admin
    );

    const isLoading = useAdministratorStore(
        (state) => state.isLoading
    );

    const setIsLoading = useAdministratorStore(
        (state) => state.setIsLoading
    );

    const debouncedFetch = useDebouncedCallback(
        fetchAdmin,
        0
    );

    useEffect(() => {
        window.scrollTo(0, 0);

        debouncedFetch(
            admin_id,
            location.pathname === "/admin/profile"
        );

        if (sessionStorage.getItem("update_admin")) {
            setIsLoading();

            setSuccessModalTitle("Profile Updated");

            setSuccessModalMessage(
                "Administrator profile updated successfully."
            );

            setIsSuccessModalOpen(true);

            sessionStorage.removeItem("update_admin");
        }

        if (
            sessionStorage.getItem("change_password")
        ) {
            setIsLoading();

            setSuccessModalTitle("Password Updated");

            setSuccessModalMessage(
                "Password changed successfully."
            );

            setIsSuccessModalOpen(true);

            sessionStorage.removeItem(
                "change_password"
            );
        }
    }, [
        debouncedFetch,
        admin_id,
        setIsLoading,
        location.pathname,
    ]);

    return (
        <PageWrapper>
            {/* BREADCRUMB */}
            {!isLoading ? (
                <div className="mb-4">
                    <Breadcrumbs
                        separator={
                            <ChevronRightIcon className="w-3 h-3" />
                        }
                    >
                        <Link
                            to="/admin/profile"
                            className="
                                flex items-center gap-1
                                text-xs text-green-700
                                font-medium
                            "
                        >
                            <IdentificationIconSolid className="w-3.5 h-3.5" />
                            Profile
                        </Link>

                        {location.pathname !==
                            "/admin/profile" && (
                            <span className="text-xs text-gray-500">
                                Settings
                            </span>
                        )}
                    </Breadcrumbs>
                </div>
            ) : (
                <Skeleton
                    variant="rounded"
                    width={120}
                    height={24}
                    className="mb-4"
                />
            )}

            {/* MAIN */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* PROFILE CARD */}
                <div className="lg:col-span-4">
                    <div
                        className="
                            rounded-2xl
                            border border-gray-100
                            bg-white
                            p-5
                            shadow-sm
                        "
                    >
                        {/* PROFILE */}
                        <div className="flex items-center gap-3">
                            {isLoading ? (
                                <Skeleton
                                    variant="circular"
                                    width={60}
                                    height={60}
                                />
                            ) : (
                                <Avatar
                                    alt={
                                        admin.first_name
                                    }
                                    src={
                                        admin.profile_image_link &&
                                        `${IMAGE_HANDLER_MAIN_URL}${admin.profile_image_link}`
                                    }
                                    sx={{
                                        width: 60,
                                        height: 60,
                                    }}
                                >
                                    {
                                        admin?.first_name?.[0]
                                    }
                                </Avatar>
                            )}

                            <div className="min-w-0">
                                {isLoading ? (
                                    <>
                                        <Skeleton
                                            width={140}
                                            height={24}
                                        />

                                        <Skeleton
                                            width={100}
                                            height={18}
                                        />
                                    </>
                                ) : (
                                    <>
                                        <h2
                                            className="
                                                text-base
                                                font-bold
                                                text-gray-900
                                                truncate
                                            "
                                        >
                                            {
                                                admin.first_name
                                            }{" "}
                                            {
                                                admin.last_name
                                            }
                                        </h2>

                                        <p
                                            className="
                                                text-xs
                                                text-green-600
                                                font-medium
                                            "
                                        >
                                            Super Administrator
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* INFO */}
                        <div className="mt-5 space-y-3">
                            {/* EMAIL */}
                            <div className="flex items-start gap-3">
                                <div
                                    className="
                                        p-2
                                        rounded-lg
                                        bg-green-50
                                        text-green-600
                                    "
                                >
                                    <EnvelopeIcon className="w-4 h-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[11px] text-gray-400 uppercase">
                                        Email
                                    </p>

                                    {isLoading ? (
                                        <Skeleton width={140} />
                                    ) : (
                                        <p className="text-sm text-gray-700 break-all">
                                            {
                                                admin.email
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* CONTACT */}
                            {admin.contact_number && (
                                <div className="flex items-start gap-3">
                                    <div
                                        className="
                                            p-2
                                            rounded-lg
                                            bg-blue-50
                                            text-blue-600
                                        "
                                    >
                                        <PhoneIcon className="w-4 h-4" />
                                    </div>

                                    <div>
                                        <p className="text-[11px] text-gray-400 uppercase">
                                            Contact
                                        </p>

                                        {isLoading ? (
                                            <Skeleton width={100} />
                                        ) : (
                                            <p className="text-sm text-gray-700">
                                                {
                                                    admin.contact_number
                                                }
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="lg:col-span-8">
                    <div
                        className="
                            rounded-2xl
                            border border-gray-100
                            bg-white
                            p-5
                            shadow-sm
                        "
                    >
                        {children}
                    </div>
                </div>
            </div>

            <SuccessModal
                isOpen={isSuccessModalOpen}
                closeModal={setIsSuccessModalOpen}
                title={successModalTitle}
                message={successModalMessage}
            />
        </PageWrapper>
    );
};

export default ViewAdministratorWrapper;