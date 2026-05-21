import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import Loader from "../../../../components/Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../../../components/Modal/ErrorModal";

import { IMAGE_HANDLER_URL, axios } from "../../../../../config/constants";

import { XCircleIcon } from "@heroicons/react/24/solid";
import { AddPhotoAlternateOutlined } from "@mui/icons-material";

import classnames from "classnames";

import useResidentStore from "../../../../residentStore";
import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

const schema = z.object({
	name: z.string().min(1, { message: "Name is required" }).trim(),
	description: z.any(),
});

const CreateGallery = () => {
	// const resident = useResidentStore((state) => state.resident);
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		setValue,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const resident = useResidentStore((state) => state.resident);
	const refreshBarangay = useBarangayProfileWrapperStore((state) => state.refresh);

	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage] = useState("Creating Gallery");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const [files, setFiles] = useState([]);

	const navigate = useNavigate();
	const [submitLoading, setSubmitLoading] = useState(false);

	const debouncedSubmit = useDebouncedCallback(async (filteredData) => {
		try {
			let form = new FormData();

			if (files.length > 0) {
				files.forEach((f) => {
					form.append("image_files", f);
				});
			}

			//pas
			for (const [key, value] of Object.entries(filteredData)) {
				form.append(key, value);
			}
			//Log values
			console.log("FORM VALUES:");
			for (const value of form.values()) {
				console.log(value);
			}

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/gallery`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			sessionStorage.setItem("create_gallery", 1);
			navigate(`/profile/barangay/gallery/${resp.data.barangay_gallery_id}`, { replace: true });
			setIsLoading(false);
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setIsLoading(false);
		}
	}, 150);

	const submitHandler = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
	};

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

	return (
		<section className="">
			{isLoading && <Loader message={loaderMessage}></Loader>}
			<div className="grid grid-cols-3 gap-3">
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="flex items-center space-x-3 mb-2">
							<Link to={`/profile/barangay/gallery`} replace={true}>
								<ChevronLeftIcon className="w-4 h-4"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold">Add Barangay Gallery</h2>
						</div>
						<p className="text-gray-700 text-sm ">Create a barangay photo album.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Album Information</h2>

						<div className="space-y-6  mb-7">
							<TextField
								{...register("name")}
								type="text"
								label="Name"
								variant="outlined"
								fullWidth
								size="large"
								placeholder="Name of the album"
								name="name"
								required
								error={errors.name ? true : false}
								helperText={errors.name?.message && errors.name?.message}
								onChange={(e) => {
									setValue("name", e.target.value);
									clearErrors("name");
								}}
							/>
							<TextField
								{...register("description")}
								label="Description"
								variant="outlined"
								// required
								fullWidth
								size="large"
								placeholder="Short description of the album"
								name="description"
								multiline
								error={errors.description ? true : false}
								helperText={errors.description?.message && errors.description?.message}
								onChange={(e) => {
									setValue("description", e.target.value);
									clearErrors("description");
								}}
							/>
							<div className="flex justify-center items-center mt-4">
								<label htmlFor="file" className=" cursor-pointer ">
									<div className="flex items-center space-x-3 bg-gray-500/10 rounded-md py-[6px] px-2">
										<AddPhotoAlternateOutlined className="h-4 w-2" />
										<input
											required
											style={{ display: "none" }}
											multiple
											type="file"
											id="file"
											accept="image/*"
											onChange={imageChange}
										></input>
										<p className=" text-gray-800 text-[12px] font-medium items-center">Add Images</p>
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
							</div>
						</div>
						<div className="flex justify-between items-center mt-4">
							<Link
								to={`/profile/barangay/gallery`}
								replace={true}
								className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
							>
								Cancel
							</Link>
							{files.length > 0 && (
								<button
									type="submit"
									variant="filled"
									className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
								>
									Add Album
								</button>
							)}
							{files.length === 0 && (
								<button
									type="button"
									variant="filled"
									disabled
									className="transition-all w-auto font-medium rounded-md  px-4 py-2 text-sm  text-gray-600"
								>
									Create Album
								</button>
							)}
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default CreateGallery;
