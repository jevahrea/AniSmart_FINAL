import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Skeleton, Button, TextField } from "@mui/material";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../../../config/constants";
import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../../../components/Modal/ConfirmModal";

import { XCircleIcon } from "@heroicons/react/24/solid";
import { AddPhotoAlternateOutlined } from "@mui/icons-material";

import { useDebouncedCallback } from "use-debounce";

import classnames from "classnames";
import SuccessModal from "../../../../components/Modal/SuccessModal";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";

// import FsLightbox from "fslightbox-react";

const UpdateImages = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);
	const { barangay_gallery_id } = useParams();
	const navigate = useNavigate();

	const [gallery, setGallery] = useState({});
	const [imageLinks, setImageLinks] = useState([]);
	const [selectedImage, setSelectedImage] = useState(null);

	const [openModal, setOpenModal] = useState("");
	const [successTitle, setSuccessTitle] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(false);

	const [files, setFiles] = useState([]);

	const fetchPrimaryData = useCallback(async () => {
		setFetchLoading(true);
		if (barangay.barangay_id) {
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/gallery/${barangay_gallery_id}`);
			setGallery(resp.data ?? {});
			setImageLinks(
				resp.data.main_gallery.map((obj) => {
					return { barangay_gallery_image_id: obj.barangay_gallery_image_id, link: obj.link };
				})
			);

			setFetchLoading(false);
		}
	}, [barangay.barangay_id, barangay_gallery_id]);

	useEffect(() => {
		if (barangay.barangay_id) {
			fetchPrimaryData();
		}
	}, [barangay.barangay_id, fetchPrimaryData]);

	const debouncedSubmit = useDebouncedCallback(async () => {
		setIsLoading(true);
		try {
			let form = new FormData();

			if (files.length > 0) {
				files.forEach((f) => {
					form.append("image_files", f);
				});
			}

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/gallery/${barangay_gallery_id}`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			console.log(resp.data.newImages);

			setGallery((prev) => ({ ...prev, main_gallery: [...resp.data.newImages, ...prev.main_gallery] }));

			setImageLinks((prev) => [
				...resp.data.newImages.map((obj) => {
					return { barangay_gallery_image_id: obj.barangay_gallery_image_id, link: obj.link };
				}),
				...prev,
			]);

			setFiles([]);

			setSuccessTitle("Successfully uploaded images.");
			setSuccessMessage("Images have been successfully uploaded.");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setIsLoading(false);
		}
	}, 150);

	const imageChange = (e) => {
		if (e.target.files) {
			//Convert FileList Object to array
			const targetFilesArray = Array.from(e.target.files);
			if (10 - targetFilesArray.length - files.length < 0) {
				alert("10 Images can only be uploaded at a time.");
				// Disable the image button
			} else {
				targetFilesArray.forEach((elm) => {
					setFiles((current) => [...current, elm]);
				});
			}
		}
	};

	const handleDelete = async () => {
		setOpenModal(null);
		try {
			const resp = await axios.delete(`/api/barangays/${resident.role.barangay.barangay_id}/gallery/${barangay_gallery_id}/${selectedImage}`);

			setGallery((prev) => ({ ...prev, main_gallery: gallery.main_gallery.filter((obj) => obj.barangay_gallery_image_id !== selectedImage) }));

			setImageLinks((prev) => [
				...gallery.main_gallery
					.filter((obj) => obj.barangay_gallery_image_id !== selectedImage)
					.map((obj) => {
						return { barangay_gallery_image_id: obj.barangay_gallery_image_id, link: obj.link };
					}),
			]);

			// sessionStorage.setItem("delete_ordinance", 1);
			// navigate("/profile/barangay/ordinances", { replace: true });
			// }
			//Filter
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured while processing your request. Please try again later.");
			// setOpenModal(null);
		}
	};

	const handleDeleteGallery = async () => {
		setOpenModal(null);
		try {
			const resp = await axios.delete(`/api/barangays/${resident.role.barangay.barangay_id}/gallery/${barangay_gallery_id}`);
			if (resp) {
				sessionStorage.setItem("delete_gallery", 1);
				navigate("/profile/barangay/gallery", { replace: true });
			}
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			// setOpenModal(null);
		}
	};

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				{fetchLoading && <Loader message={"Fetching Gallery"} />}
				{isLoading && <Loader message={"Uploading Images"}></Loader>}

				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<div className="flex items-center  space-x-2">
							<Link to={`/profile/barangay/gallery/${barangay_gallery_id}`} replace={true}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold ">Go back</h2>
						</div>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 ">
						<p className="mb-5">
							Manage images of <b>{gallery.name}</b>
						</p>
						<div className="flex justify-center items-center mt-4">
							<label htmlFor="file" className=" cursor-pointer ">
								<div className="flex items-center space-x-3 bg-gray-500/10 my-2 rounded-md py-[6px] px-2">
									<AddPhotoAlternateOutlined className="h-4 w-2" />
									<input required style={{ display: "none" }} multiple type="file" id="file" accept="image/*" onChange={imageChange}></input>
									<p className=" text-gray-800 text-[12px] font-medium  items-center">Add Images</p>
								</div>
							</label>
						</div>
						<div>
							<div className="grid grid-cols-2 md:grid-cols-4 w-full gap-3">
								{files &&
									files.map((img, index) => {
										return (
											<div key={index} className={classnames(files.length === 3 && "", "relative")}>
												<button
													onClick={() => {
														const oldFiles = files;
														oldFiles.splice(index, 1);
														setFiles([...oldFiles]);
													}}
													className="h-6 ml-3 mt-3 absolute rounded-full text-gray-800 hover:text-gray-300"
													type="button"
												>
													<XCircleIcon className="h-6 text-white opacity-50 hover:opacity-100 hover:text-red-300 transition transition-all" />
												</button>
												<img
													src={URL.createObjectURL(img)}
													alt="post"
													className={classnames("h-36 md:h-48 w-full object-cover object-center rounded-lg")}
												/>
											</div>
										);
									})}
							</div>

							{files.length > 0 && (
								<div className="flex justify-end items-center mt-4">
									<button
										type="button"
										onClick={() => debouncedSubmit()}
										variant="filled"
										className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
									>
										Upload images
									</button>
								</div>
							)}
						</div>
						<hr className="mt-4 mb-2" />
						<h2 className="text-md font-bold  mb-4">Album Content</h2>

						<div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
							{imageLinks.length > 0 &&
								imageLinks.map((a, index) => (
									<div key={index} className="relative">
										<button
											onClick={() => {
												setSelectedImage(a.barangay_gallery_image_id);
												setOpenModal("confirm");
											}}
											className="h-6 ml-3 mt-3 absolute rounded-full text-gray-800 hover:text-gray-300 bg-black overflow-hidden"
											type="button"
										>
											<XCircleIcon className="h-6 text-white hover:opacity-100 text-red-300 transition transition-all" />
										</button>
										<img
											src={`${IMAGE_HANDLER_URL}${barangay.directory}/gallery/${gallery.directory}/${a.link}`}
											alt="album"
											className={classnames("h-36 md:h-48 w-full object-cover object-center rounded-lg")}
										/>
									</div>
								))}
						</div>
						<hr className="mt-4 mb-2" />

						<div className="flex justify-end">
							<button
								type="button"
								variant="filled"
								className="transition-all w-auto  text-red-900 font-medium rounded-md hover:bg-red-600/10 px-4 py-2 text-sm  cursor-pointer "
								onClick={() => {
									setOpenModal("confirm_delete_gallery");
								}}
							>
								Delete Gallery
							</button>
						</div>
					</div>
				</div>
			</div>

			<ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete Image"}
				message={"Are you sure you want to delete this image?"}
				callback={handleDelete}
			></ConfirmModal>

			<ConfirmModal
				isOpen={openModal === "confirm_delete_gallery"}
				closeModal={setOpenModal}
				title={"Delete Gallery"}
				message={"Are you sure you want to delete this gallery?"}
				callback={handleDeleteGallery}
			></ConfirmModal>

			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
		</>
	);
};

export default UpdateImages;
