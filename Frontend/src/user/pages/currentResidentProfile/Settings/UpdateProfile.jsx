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
import { InformationCircleIcon } from "@heroicons/react/24/outline";

const schema = z.object({
	first_name: z.string().min(1, { message: "First name is required" }).trim(),
	middle_initial: z.any(),
	last_name: z.string().min(1, { message: "Last name is required" }).trim(),
	suffix: z.any(),
	bio: z.string().max(250, { message: "Exceeded character count (250)" }).trim().optional(),
	email: z.string().min(1, { message: "Email is required" }).trim(),
	contact_number: z.any(),
});

const UpdateProfile = () => {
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

	const resident = useRef({});
	const navigate = useNavigate();
	const refreshResident = useResidentStore((state) => state.refreshResident);
	const currentResident = useResidentStore((state) => state.resident);

	const [firstName, setFirstName] = useState("");
	const [middleInitial, setMiddleInitial] = useState("");
	const [lastName, setLastName] = useState("");
	const [suffix, setSuffix] = useState("");
	const [email, setEmail] = useState("");

	const [file, setFile] = useState();
	const [coverFile, setCoverFile] = useState();
	const [oldFile, setOldFile] = useState("");
	const [oldCoverFile, setOldCoverFile] = useState("");

	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const fetchResident = async () => {
		const res = await axios.get("/api/auth/getaccount");
		resident.current = res.data;
		console.log(resident.current);
		reset(res.data);

		setFirstName(res.data.first_name ?? "");
		setMiddleInitial(res.data.middle_initial ?? "");
		setLastName(res.data.last_name ?? "");
		setSuffix(res.data.suffix ?? "");
		// setBio(res.data.bio ?? "");
		setValue("bio", res.data.bio ?? "");
		setEmail(res.data.email ?? "");
		setOldFile(res.data.profile_image_link ?? "");
		setOldCoverFile(res.data.cover_image_link ?? "");
		setIsLoading(false);
	};
	const debouncedFetch = useDebouncedCallback(fetchResident, 300);

	const submitHandler = async (data) => {
		console.log(data);

		setLoaderMessage("Updating Account");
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

			const resp = await axios.post(`/api/residents/${resident.current.resident_account_id}`, form, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "multipart/form-data",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("update_resident", resident.current.resident_account_id);
			refreshResident();
			navigate("/profile/resident");
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;

			switch (responseError) {
				case "existing_resident_account":
					setServerErrorMessage(<p>A resident account already exists with the given email.</p>);
					setError("email", { type: "custom", message: "Account already exists" }, { shouldFocus: true });
					break;
				default:
					setServerErrorMessage("Please try again later");
			}

			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 1000);

	useEffect(() => {
		window.scrollTo(0, 0);
		debouncedFetch();
	}, [debouncedFetch]);

	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-full md:col-span-4 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Profile</h2>
						<p className="text-gray-700 text-sm">Update your profile information.</p>
					</div>
				</div>
				<form className="col-span-full md:col-span-7" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="">
							<h2 className="text-md font-bold mb-2">User Customization</h2>
							<p className="text-gray-700 text-sm mb-4">Personalize your profile</p>
							{/* UPDATE PROFILE PHOTO */}
							<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
								<div className="flex flex-col justify-center  item-center">
									<div className="w-full flex text-center justify-center h-32">
										<img
											alt="cover"
											src={
												(coverFile && URL.createObjectURL(coverFile)) ??
												(oldCoverFile
													? `${IMAGE_HANDLER_URL}${resident.current.role.barangay.directory}/${resident.current.directory}/cover/${oldCoverFile}`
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
												alt={resident.current?.first_name}
												src={
													(file && URL.createObjectURL(file)) ??
													(oldFile
														? `${IMAGE_HANDLER_URL}${resident.current.role.barangay.directory}/${resident.current.directory}/profile/${oldFile}`
														: null)
												}
												classes={{ root: "flex justify-center" }}
												sx={{ width: "100%", height: "100%" }}
											>
												{resident.current.first_name && resident.current.first_name[0]}
											</Avatar>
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

						<h2 className="text-md font-bold mb-2">Personal Information</h2>
						<p className="text-gray-700 text-sm mb-5">Update your public personal information.</p>

						<div className="space-y-6 mb-7">
							{!currentResident?.role?.barangay_role_permissions?.includes("update_barangay_resident_profile") && (
								<div className="text-sm bg-blue-50/50 rounded-lg p-4 space-x-4  flex items-center text-blue-800">
									<InformationCircleIcon className="w-6 h-6"></InformationCircleIcon>
									<p>Ask for assistance from your nearest barangay administrator to update your full name.</p>
								</div>
							)}

							<div className="grid grid-cols-5 gap-x-2">
								<div className="col-span-4">
									<TextField
										type="text"
										label="First Name"
										variant="outlined"
										fullWidth
										required
										disabled={!currentResident?.role?.barangay_role_permissions?.includes("update_barangay_resident_profile")}
										size="large"
										placeholder="Juan"
										name="first_name"
										value={firstName}
										{...register("first_name")}
										error={errors.first_name ? true : false}
										helperText={errors.first_name?.message && errors.first_name?.message}
										onChange={(e) => {
											setFirstName(e.target.value);
											clearErrors("first_name");
										}}
									/>
								</div>
								<div>
									<TextField
										type="text"
										label="M.I."
										id="middleInitial"
										name="middle_initial"
										variant="outlined"
										disabled={!currentResident?.role?.barangay_role_permissions?.includes("update_barangay_resident_profile")}
										placeholder="A."
										size="large"
										{...register("middle_initial")}
										value={middleInitial}
										onChange={(e) => {
											setMiddleInitial(e.target.value);
										}}
									/>
								</div>
							</div>

							<div className="grid grid-cols-5 gap-x-2">
								<div className="col-span-4">
									<TextField
										id="lastName"
										label="Last Name"
										placeholder="Dela Cruz"
										variant="outlined"
										fullWidth
										required
										disabled={!currentResident?.role?.barangay_role_permissions?.includes("update_barangay_resident_profile")}
										value={lastName}
										size="large"
										name="last_name"
										{...register("last_name")}
										error={errors.last_name ? true : false}
										helperText={errors.last_name?.message && errors.last_name?.message}
										onChange={(e) => {
											setLastName(e.target.value);
											clearErrors("last_name");
										}}
									/>
								</div>
								<div>
									<TextField
										id="suffix"
										name="suffix"
										label="Suffix"
										variant="outlined"
										disabled={!currentResident?.role?.barangay_role_permissions?.includes("update_barangay_resident_profile")}
										placeholder="Jr."
										value={suffix}
										{...register("suffix")}
										size="large"
										onChange={(e) => {
											setSuffix(e.target.value);
										}}
									/>
								</div>
							</div>

							<div>
								<TextField
									id="email"
									name="email"
									label="Email"
									variant="outlined"
									placeholder="juancruz@gmail.com"
									fullWidth
									value={email}
									{...register("email")}
									size="large"
									onChange={(e) => {
										setEmail(e.target.value);
									}}
								/>
							</div>

							<div className="flex justify-between items-center mt-4">
								<Link
									to={`/profile/resident`}
									className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
								>
									Cancel
								</Link>
								<button
									type="submit"
									variant="filled"
									className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
								>
									Update Account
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

export default UpdateProfile;
