import React, { useState, useEffect, useCallback, useRef } from "react";

import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../../../config/constants";
import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import SuccessModal from "../../../../components/Modal/SuccessModal";

const Galleries = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);

	const [gallery, setGallery] = useState([]);

	const [openModal, setOpenModal] = useState(null);
	const [fetchLoading, setFetchLoading] = useState(true);

	const fetchPrimaryData = useCallback(async () => {
		if (barangay.barangay_id) {
			// setGallery((prev) => []);
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/gallery`);
			setGallery([...resp.data]);
			setFetchLoading(false);
		}
	}, [barangay.barangay_id]);

	useEffect(() => {
		if (sessionStorage.getItem("create_ordinance")) {
			setOpenModal("success");
			sessionStorage.removeItem("create_ordinance");
		}
		if (barangay.barangay_id) {
			fetchPrimaryData();
		}
	}, [barangay.barangay_id, fetchPrimaryData]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				{/* {fetchLoading && <Loader message={"Fetching Barangay Ordinances"} />} */}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold mb-4">Barangay Gallery</h2>
						{resident?.role?.barangay_role_permissions?.includes("barangay_gallery") && (
							<Link
								to={"/profile/barangay/gallery/create"}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
							>
								Create Album
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 lg:col-span-2">
					<div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
						{gallery.length > 0 &&
							gallery.map((o, index) => (
								<Link
									to={`/profile/barangay/gallery/${o.barangay_gallery_id}`}
									// hover:scale-105
									className="p-4 w-full bg-white shadow-sm rounded-lg mb-3  transition hover:shadow-md"
									key={index}
								>
									<img
										src={`${IMAGE_HANDLER_URL}${barangay.directory}/gallery/${o.directory}/${o.link}`}
										className="h-36 md:h-48 w-full object-cover object-center rounded-lg mb-3"
										alt="album cover"
									/>
									<p className="font-medium  text-sm md:text-base mb-1">{o.name}</p>
									<p className="text-gray-600 mb-1 text-sm">{o.total} Photos</p>
								</Link>
							))}

						{fetchLoading && (
							<>
								<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3  transition">
									<div className="h-48 rounded-lg overflow-hidden mb-3">
										<Skeleton variant="rectangular" sx={{ height: { xs: "420px" } }} />
									</div>
									<Skeleton variant="rectangular" className="w-full rounded-lg" />
								</div>
								<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3  transition">
									<div className="h-48 rounded-lg overflow-hidden mb-3">
										<Skeleton variant="rectangular" sx={{ height: { xs: "420px" } }} />
									</div>
									<Skeleton variant="rectangular" className="w-full rounded-lg" />
								</div>
								<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3  transition">
									<div className="h-48 rounded-lg overflow-hidden mb-3">
										<Skeleton variant="rectangular" sx={{ height: { xs: "420px" } }} />
									</div>
									<Skeleton variant="rectangular" className="w-full rounded-lg" />
								</div>
							</>
						)}

						{!fetchLoading && gallery.length === 0 && <p className="text-gray-800 col-span-full text-center p-4">No gallery to show.</p>}
					</div>
				</div>
			</div>

			<SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title={"New Ordinance Added"}
				message={"Successfully created a new barangay ordinance."}
			></SuccessModal>
		</>
	);
};

export default Galleries;
