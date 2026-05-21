import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import PageWrapper from "../../component/PageWrapper";

import { IMAGE_HANDLER_URL } from "../../../config/constants";
import { useDebouncedCallback } from "use-debounce";
import { Skeleton, Breadcrumbs } from "@mui/material";

import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { BuildingOfficeIcon as BuildingOfficeIconSolid } from "@heroicons/react/24/solid";

import SuccessModal from "../../component/Modal/SuccessModal";
import useAdminBarangayStore from "./barangayStore";
import classnames from "classnames";

const ViewWrapper = ({ children, currentPage }) => {
	const { barangay_id } = useParams();
	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

	const barangay = useAdminBarangayStore((state) => state.barangay);
	const fetchBarangay = useAdminBarangayStore((state) => state.fetchBarangay);
	const debouncedFetch = useDebouncedCallback(fetchBarangay, 150);

	const isLoading = useAdminBarangayStore((state) => state.isLoading);
	const setIsLoading = useAdminBarangayStore((state) => state.setIsLoading);

	const isCurrentPage = (page) => {
		return page === currentPage;
	};

	useEffect(() => {
		if (sessionStorage.getItem("new_barangay") === barangay_id) {
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("new_barangay");
		}
	}, [barangay_id]);

	useEffect(() => {
		window.scrollTo(0, 0);
		if (barangay.barangay_id !== +barangay_id) {
			setIsLoading();
			debouncedFetch(barangay_id);
		}
	}, [debouncedFetch, barangay_id, setIsLoading, barangay.barangay_id]);

	return (
		<PageWrapper>
			{/* BreadCrumb */}
			{!isLoading ? (
				<div className="mb-4">
					<Breadcrumbs maxItems={3} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} className="text-xs" aria-label="breadcrumb">
						<Link
							to="/admin/barangays"
							className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
						>
							<BuildingOfficeIconSolid className="w-3 h-3 inline-block" /> <span>Barangays</span>
						</Link>
						<Link
							to={isCurrentPage("statistics") ? "#" : `/admin/barangays/${barangay.barangay_id}`}
							className={classnames(
								"text-gray-600 font-medium text-xs flex items-center",
								!isCurrentPage("statistics") && "bg-gray-600/10 rounded-md px-2 py-1 hover:bg-gray-600/20"
							)}
						>
							<span>
								{barangay.name} {barangay.name}
							</span>
						</Link>
						{(isCurrentPage("residents") || isCurrentPage("resident")) && (
							<Link to={`/admin/barangays/${barangay.barangay_id}/residents`} className="text-gray-600 font-medium text-xs flex items-center">
								<span>Residents</span>
							</Link>
						)}
						{isCurrentPage("hotlines") && (
							<Link to={`/admin/barangays/${barangay.barangay_id}/hotlines`} className="text-gray-600 font-medium text-xs flex items-center">
								<span>Hotlines</span>
							</Link>
						)}
					</Breadcrumbs>
				</div>
			) : (
				<Skeleton variant="rectangular" className="rounded-md w-2/12 h-14 mb-8" />
			)}

			<div className="mb-8 grid grid-cols-1 gap-x-0 md:gap-x-5 md:grid-cols-8 divide-y-2 md:divide-y-0 ">
				<div className="col-span-2">
					<div className="divide-y-2">
						<div>
							<div className="flex justify-center mb-4">
								<div className="w-32 h-32">
									{isLoading ? (
										<Skeleton variant="rectangular" width="100%" height="100%" className="rounded-full"></Skeleton>
									) : (
										<img
											src={`${IMAGE_HANDLER_URL}${barangay.directory}/logo/${barangay.logo}`}
											className="rounded-full object-cover object-center h-full w-full"
											alt="barangay logo"
										/>
									)}
								</div>
							</div>
							<div className="flex justify-center flex-col align-center items-center mb-6">
								{isLoading ? (
									<>
										<Skeleton variant="rectangular" className="rounded-md w-2/3 h-14 mb-2" />
										<Skeleton variant="rectangular" className="rounded-md w-2/3 h-14" />
									</>
								) : (
									<h2 className="text-xl font-extrabold text-center uppercase ">
										<p className="text-sm mb-0 pb-0">Barangay Anislag</p>
										<p className="">{barangay.name}</p>
									</h2>
								)}
							</div>
						</div>

						{/* INFO */}
						<div className="mx-4">
							<h2 className="my-4 text-base font-semibold">About</h2>
							<Link
								to={`/profile/barangay/${barangay.barangay_id}`}
								className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs mb-4  cursor-pointer inline-block"
							>
								View Barangay Profile
							</Link>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:grid-cols-1">
								{barangay.bio && (
									<div className="mb-4">
										<p className="text-gray-500 text-sm mb-1">Bio</p>
										{isLoading ? (
											<Skeleton variant="rectangular" className="rounded-md w-full h-14" />
										) : (
											<p className="text-sm">{barangay.bio}</p>
										)}
									</div>
								)}
								<div className="mb-4">
									<p className="text-gray-500 text-sm mb-1">Address</p>
									{isLoading ? (
										<Skeleton variant="rectangular" className="rounded-md w-full h-14" />
									) : (
										<p className="text-sm">{barangay.address}</p>
									)}
								</div>
								<div className="mb-4">
									<p className="text-gray-500 text-sm mb-1">Created At</p>
									{isLoading ? (
										<Skeleton variant="rectangular" className="rounded-md w-1/2 h-14" />
									) : (
										<p className="text-sm">{barangay.created_at}</p>
									)}
								</div>
								<div className="mb-4">
									<p className="text-gray-500 text-sm mb-1">Updated At</p>
									{isLoading ? (
										<Skeleton variant="rectangular" className="rounded-md w-1/2 h-14" />
									) : (
										<p className="text-sm">{barangay.updated_at}</p>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* RIGHT */}
				<div className="col-span-6 pt-4 md:pt-0 ">{children}</div>
			</div>
			<SuccessModal
				isOpen={isSuccessModalOpen}
				closeModal={setIsSuccessModalOpen}
				title="New barangay added"
				message={"A new barangay and its associated resident account has been successfully created. "}
			></SuccessModal>
		</PageWrapper>
	);
};

export default ViewWrapper;
