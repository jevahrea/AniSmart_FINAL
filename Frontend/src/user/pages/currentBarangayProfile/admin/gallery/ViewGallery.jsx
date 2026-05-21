import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { Skeleton, Button, TextField } from "@mui/material";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../../../config/constants";
import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../../../components/Modal/ConfirmModal";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import classnames from "classnames";
import SuccessModal from "../../../../components/Modal/SuccessModal";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";

import FsLightbox from "fslightbox-react";

const ViewGallery = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);
	const { barangay_gallery_id } = useParams();

	const [gallery, setGallery] = useState({});
	const [imageLinks, setImageLinks] = useState([]);

	const [openModal, setOpenModal] = useState("");
	const [successTitle, setSuccessTitle] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(true);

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

	// Update details
	const [openGalleryDetails, setOpenGalleryDetails] = useState(false);
	const nameFieldRef = useRef(null);
	const descriptionFieldRef = useRef(null);

	const updateGalleryDetails = async () => {
		try {
			const data = {
				name: nameFieldRef.current.value,
				description: descriptionFieldRef.current.value,
			};
			console.log(data);
			setOpenGalleryDetails(false);

			await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/gallery/${gallery.barangay_gallery_id}/details`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});
			setGallery((prev) => ({ ...prev, ...data }));
			setSuccessTitle("Gallery Details Updated");
			setSuccessMessage("Successfully updated gallery information");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			alert("An error occured. Please try again later.");
			console.log(responseError);
			setIsLoading(false);
		}
	};

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				{fetchLoading && <Loader message={"Fetching Gallery"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<div className="flex items-center mb-4 space-x-2">
							<Link to={"/profile/barangay/gallery"}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold ">Gallery</h2>
						</div>
						{resident?.role?.barangay_role_permissions?.includes("barangay_gallery") && (
							<div className="grid grid-cols-1 gap-3">
								<button
									onClick={() => setOpenGalleryDetails(true)}
									className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
								>
									Update Description
								</button>
								<Link
									to={`/profile/barangay/gallery/${barangay_gallery_id}/update`}
									className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
								>
									Manage Images
								</Link>
							</div>
						)}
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
											className={classnames("h-36 md:h-48 w-full object-cover object-center rounded-lg cursor-pointer")}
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
			<Dialog
				open={openGalleryDetails}
				onClose={() => {
					setOpenGalleryDetails(false);
				}}
				maxWidth={"xs"}
			>
				<DialogTitle>Update Gallery Description</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the gallery's details.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							name="name"
							size="large"
							inputProps={{ ref: nameFieldRef }}
							label="Name"
							defaultValue={gallery.name}
							onChange={(e) => {
								nameFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
						<TextField
							name="description"
							size="large"
							inputProps={{ ref: descriptionFieldRef }}
							label="Description"
							multiline
							defaultValue={gallery.description}
							onChange={(e) => {
								descriptionFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
					</div>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setOpenGalleryDetails(false);
						}}
					>
						Cancel
					</Button>
					<Button className="font-medium" onClick={updateGalleryDetails}>
						Update
					</Button>
				</DialogActions>
			</Dialog>

			<FsLightbox toggler={lightboxController.toggler} sources={imageSources} sourceIndex={lightboxController.sourceIndex} />
			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
		</>
	);
};

export default ViewGallery;
