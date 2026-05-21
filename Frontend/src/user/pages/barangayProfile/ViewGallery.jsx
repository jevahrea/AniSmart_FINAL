import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../config/constants";
import Loader from "../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
// import useResidentStore from "../../../../residentStore";

// import { Menu } from "@headlessui/react";
// import { Float } from "@headlessui-float/react";
// import ConfirmModal from "../../../../components/Modal/ConfirmModal";
import classnames from "classnames";
import SuccessModal from "../../components/Modal/SuccessModal";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

import FsLightbox from "fslightbox-react";

import dayjs from "dayjs";

const ViewGallery = () => {
	// const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);
	const { barangay_gallery_id } = useParams();

	const [gallery, setGallery] = useState({});
	const [imageLinks, setImageLinks] = useState([]);

	const [openModal, setOpenModal] = useState(null);
	const [fetchLoading, setFetchLoading] = useState(true);

	const [imageSources, setImageSources] = useState([]);

	const fetchPrimaryData = useCallback(async () => {
		setFetchLoading(true);
		if (barangay.barangay_id) {
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/gallery/${barangay_gallery_id}`);
			setGallery(resp.data ?? {});
			setImageLinks(resp.data.main_gallery.map((obj) => obj.link));
			console.log("MAPPED:");
			console.log(resp.data.main_gallery.map((obj) => obj.link));

			setImageSources(
				resp.data.main_gallery.map((img) => {
					return IMAGE_HANDLER_URL + barangay.directory + "/gallery/" + resp.data.directory + "/" + img.link;
				})
			);

			setFetchLoading(false);
		}
	}, [barangay.barangay_id, barangay_gallery_id, barangay.directory]);

	useEffect(() => {
		if (sessionStorage.getItem("create_ordinance")) {
			setOpenModal("success");
			sessionStorage.removeItem("create_ordinance");
		}
		if (barangay.barangay_id) {
			fetchPrimaryData();
		}
	}, [barangay.barangay_id, fetchPrimaryData]);

	const [lightboxController, setLightboxController] = useState({
		toggler: false,
		sourceIndex: 1,
	});

	const openLightboxOnSlide = (number) => {
		setLightboxController({
			toggler: !lightboxController.toggler,
			sourceIndex: number,
		});
	};

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				{fetchLoading && <Loader message={"Fetching Gallery"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<div className="flex items-center space-x-2">
							<Link to={`/profile/barangay/${barangay.barangay_id}/gallery`}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold ">Gallery</h2>
						</div>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 ">
						<h2 className="text-lg font-bold mb-1">{gallery.name}</h2>
						<p className="text-gray-600 text-sm mb-4">Uploaded last {dayjs(gallery.created_at).format("MMM MM, YYYY")}</p>
						<p className="mb-5">{gallery.description}</p>
						<div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
							{imageLinks.length > 0 &&
								imageLinks.map((a, index) => (
									<div key={index}>
										<img
											src={`${IMAGE_HANDLER_URL}${barangay.directory}/gallery/${gallery.directory}/${a}`}
											alt="album"
											className={classnames("h-36 md:h-48 cursor-pointer w-full object-cover object-center rounded-lg")}
											onClick={(e) => {
												openLightboxOnSlide(index);
											}}
										/>
									</div>
								))}
						</div>
					</div>
				</div>
			</div>

			{/* <ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete barangay official"}
				message={"Are you sure you want to delete this barangay official?"}
				callback={handleDeleteOfficial}
			></ConfirmModal> */}
			<FsLightbox toggler={lightboxController.toggler} sources={imageSources} sourceIndex={lightboxController.sourceIndex} />
			<SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title={"New Ordinance Added"}
				message={"Successfully created a new barangay gallery."}
			></SuccessModal>
		</>
	);
};

export default ViewGallery;
