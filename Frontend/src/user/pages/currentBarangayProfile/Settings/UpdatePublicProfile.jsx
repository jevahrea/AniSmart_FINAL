import React, { useState, useEffect, useRef } from "react";
// import useResidentStore from "../../residentStore";

import { TextField } from "@mui/material";
import { Avatar } from "@mui/material";
import { IMAGE_HANDLER_URL, axios } from "../../../../config/constants";

import Loader from "../../../components/Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import { Link } from "react-router-dom";

import ErrorModal from "../../../components/Modal/ErrorModal";

// import useResidentProfileWrapperStore from "../../residentProfile/residentProfileWrapperStore";
import useResidentStore from "../../../residentStore";

const schema = z.object({
	bio: z.string().max(250, { message: "Exceeded character count (250)" }).trim().optional(),
});

const UpdatePublicProfile = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		reset,
		getValues,
		setValue,
	} = useForm({
		resolver: zodResolver(schema),
	});

	// const resident = useRef({});
	const navigate = useNavigate();
	const resident = useResidentStore((state) => state.resident);
	const refreshResident = useResidentStore((state) => state.refreshResident);

	const [file, setFile] = useState();
	const [coverFile, setCoverFile] = useState();
	const [oldFile, setOldFile] = useState("");
	const [oldCoverFile, setOldCoverFile] = useState("");

	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const submitHandler = async (data) => {
		console.log(data);

		setLoaderMessage("Updating Barangay Profile");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let form = new FormData();

			Object.keys(data).forEach((key) => {
				if (data[key] === "" || data[key] == null) {
					delete data[key];
				}
			});

			for (let [key, value] of Object.entries(data)) {
				form.append(key, value);
			}

			if (file) {
				form.append("image_file", file);
			}
			if (coverFile) {
				form.append("image_cover_file", coverFile);
			}

			for (const value of form.values()) {
				console.log(value);
			}

			console.table(form);

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/publicprofile`, form, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "multipart/form-data",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("update_barangay_profile", 1);
			refreshResident();
			navigate("/profile/barangay", { replace: true });
		} catch (error) {
			// const responseError = error.response.data.error.msg ?? error.response.data;
			setServerErrorMessage("Unable to process request. Please try again later");
			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 250);

	useEffect(() => {
		window.scrollTo(0, 0);
		const fetchData = async () => {
			const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}`);
			// console.log(res.data);
			// console.log("Help");
			// reset(res.data);
			setValue("bio", res.data.barangay.bio ?? "");
			setOldFile(res.data.barangay.logo ?? "");
			setOldCoverFile(res.data.barangay.cover_image_link ?? "");
			setIsLoading(false);
		};

		fetchData();
	}, [reset, resident.role.barangay.barangay_id, setValue]);

	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-full md:col-span-4 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Public Profile</h2>
						<p className="text-gray-700 text-sm">Change barangay profile and cover image, and short bio.</p>
					</div>
				</div>
				<form className="col-span-full md:col-span-7" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="">
							<h2 className="text-md font-bold mb-2">Barangay Profile Customization</h2>
							<p className="text-gray-700 text-sm mb-4">Personalize barangay profile</p>
							{/* UPDATE PROFILE PHOTO */}
							<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
								<div className="flex flex-col justify-center  item-center">
									<div className="w-full flex text-center justify-center h-32">
										<img
											alt="cover"
											src={
												(coverFile && URL.createObjectURL(coverFile)) ??
												(oldCoverFile
													? `${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/cover/${oldCoverFile}`
													: "/static/images/defaultcover.jpg")
											}
											className="w-full object-cover object-center rounded"
										/>
									</div>

									<label htmlFor="coverFile" className="hover:cursor-pointer flex justify-center mt-4">
										<input
											style={{ display: "none" }}
											type="file"
											id="coverFile"
											name="image_cover_file"
											accept="image/*"
											onChange={(e) => {
												setCoverFile(e.target.files[0]);
											}}
										></input>
										<p className="bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-lg py-2 text-center font-medium text-xs">
											Choose Cover Photo
										</p>
									</label>
								</div>
							</div>
							{/* UPDATE COVER PHOTO */}
							<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
								<div className="flex flex-col justify-center  item-center">
									<div className="w-full flex text-center justify-center h-32">
										<div className="w-32">
											<Avatar
												alt="Barangay Logo"
												src={
													(file && URL.createObjectURL(file)) ??
													(oldFile ? `${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/logo/${oldFile}` : null)
												}
												classes={{ root: "flex justify-center" }}
												sx={{ width: "100%", height: "100%" }}
											></Avatar>
										</div>
									</div>

									<label htmlFor="file" className="hover:cursor-pointer flex justify-center mt-4">
										<input
											style={{ display: "none" }}
											type="file"
											id="file"
											name="image_file"
											accept="image/*"
											onChange={(e) => {
												setFile(e.target.files[0]);
											}}
										></input>
										<p className="bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-lg py-2 text-center font-medium text-xs">
											Choose Profile Picture
										</p>
									</label>
								</div>
							</div>
							<div className="mb-4">
								<TextField
									{...register("bio")}
									label="Bio"
									placeholder="Describe yourself"
									multiline
									fullWidth
									error={errors.bio ? true : false}
									helperText={errors.bio?.message && errors.bio?.message}
									value={getValues("bio") ?? ""}
									onChange={(e) => {
										setValue("bio", e.target.value);
										clearErrors("bio");
									}}
								/>
							</div>
						</div>

						<hr className="my-5" />

						<div className="space-y-6 mb-7">
							<div className="flex justify-between items-center mt-4">
								<Link
									to={`/profile/barangay/settings`}
									replace={true}
									className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
								>
									Cancel
								</Link>
								<button
									type="submit"
									variant="filled"
									className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
								>
									Update Public Profile
								</button>
							</div>
						</div>
					</div>
				</form>
				<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
			</div>
		</>
	);
};

export default UpdatePublicProfile;
