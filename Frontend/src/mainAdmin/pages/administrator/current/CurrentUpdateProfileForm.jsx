import React, { useState, Fragment, useRef, useEffect } from "react";
// import axios from "axios";
import PageWrapper from "../../../component/PageWrapper";

import { TextField } from "@mui/material";
import { Avatar } from "@mui/material";
import { IMAGE_HANDLER_MAIN_URL, axios } from "../../../../config/constants";

import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../../component/Modal/ErrorModal";
import Loader from "../../../component/Loading/Loader";
import { Skeleton, Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";

import useMainAdminStore from "../../../mainAdminStore";
import ReferenceSet from "yup/lib/util/ReferenceSet";

const schema = z.object({
	first_name: z.string().min(1, { message: "First name is required" }).trim(),
	middle_initial: z.any(),
	last_name: z.string().min(1, { message: "Last name is required" }).trim(),
	suffix: z.any(),
	email: z.string().min(1, { message: "Email is required" }).trim(),
	contact_number: z.any(),
});

const UpdateAdministratorForm = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		reset,
	} = useForm({
		resolver: zodResolver(schema),
	});
	const admin = useRef({});
	// const { admin_id } = useParams();
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");
	const navigate = useNavigate();
	const [file, setFile] = useState();
	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const refreshAdmin = useMainAdminStore((state) => state.refreshAdmin);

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
			form.append("image_file", file);
			const resp = await axios.post(`/api/admins/current/updateaccount`, form, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "multipart/form-data",
				},
			});

			console.log("RESPONSE:");
			console.log(resp.data);
			setIsLoading(false);
			sessionStorage.setItem("update_admin", resp.data.admin_id);
			refreshAdmin();
			navigate("/admin/profile");
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;

			switch (responseError) {
				case "missing_barangay_logo":
					setServerErrorMessage("Barangay logo is required");
					break;
				// case "existing_barangay_number":
				// 	setServerErrorMessage("Barangay number already exists");
				// 	setError((empty) { type: "custom", message: "Barangay number already exists" }, { shouldFocus: true });
				// 	break;
				case "existing_resident_account":
					setServerErrorMessage(
						<>
							Resident account already exists. <br />
							<br /> Create a new representative account and transfer existing resident account to a newly created barangay
						</>
					);
					setError("email", { type: "custom", message: "Account already exists" }, { shouldFocus: true });
					break;
				default:
					setServerErrorMessage("Please try again later");
			}

			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 250);

	const submitForm = async (data) => {
		setLoaderMessage("Updating Account");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const [firstName, setFirstName] = useState("");
	const [middleInitial, setMiddleInitial] = useState("");
	const [lastName, setLastName] = useState("");
	const [suffix, setSuffix] = useState("");
	const [email, setEmail] = useState("");
	const [contactNumber, setContactNumber] = useState("");
	const [oldFile, setOldFile] = useState("");
	const handleFile = (event) => {
		setFile(event.target.files[0]);
	};

	useEffect(() => {
		window.scrollTo(0, 0);
		const fetchAdmin = async () => {
			const res = await axios.get(`/api/auth/admin/getaccount`);
			admin.current = res.data.admin;
			reset(res.data.admin);
			setFirstName(res.data.admin.first_name ?? "");
			setMiddleInitial(res.data.admin.middle_initial ?? "");
			setLastName(res.data.admin.last_name ?? "");
			setSuffix(res.data.admin.suffix ?? "");
			setContactNumber(res.data.admin.contact_number ?? "");
			setEmail(res.data.admin.email ?? "");
			setOldFile(res.data.admin.profile_image_link ?? "");
			setIsLoading(false);
		};
		fetchAdmin();
	}, [reset]);

	return (
		<PageWrapper>
			{!isLoading ? (
				<div className="mb-4">
					<Breadcrumbs maxItems={2} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} className="text-xs" aria-label="breadcrumb">
						<Link
							to="/admin/profile"
							className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
						>
							<IdentificationIconSolid className="w-3 h-3 inline-block" /> <span>Profile</span>
						</Link>
						<Link to="#" className=" text-gray-600 font-medium text-xs flex items-center">
							<span>Update Account</span>
						</Link>
					</Breadcrumbs>
				</div>
			) : (
				<Skeleton variant="rectangular" className="rounded-md w-4/12 md:w-3/12 h-14 mb-4" />
			)}

			{isLoading && <Loader message={loaderMessage}></Loader>}

			<form
				className="grid grid-rows-1 grid-cols-1 md:grid-cols-4 md:gap-x-2 mb-6 md:ml-14"
				onSubmit={handleSubmit(submitForm)}
				onKeyDown={(e) => {
					if (e.code === "Enter") e.preventDefault();
				}}
			>
				{/* UPLOAD IMAGE */}
				<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
					<div className="flex flex-col justify-center  item-center">
						<div className="w-full flex text-center justify-center h-32">
							<div className="w-32">
								<Avatar
									alt={firstName}
									src={(file && URL.createObjectURL(file)) ?? (oldFile ? `${IMAGE_HANDLER_MAIN_URL}${oldFile}` : null)}
									classes={{ root: "flex justify-center" }}
									sx={{ width: "9rem", height: "9rem", fontSize: "4.5rem" }}
								>
									{admin.current.first_name && admin.current.first_name[0]}
								</Avatar>
							</div>
						</div>

						<label htmlFor="file" className="hover:cursor-pointer flex justify-center mt-6">
							<input style={{ display: "none" }} type="file" id="file" name="image_file" accept="image/*" onChange={handleFile}></input>
							<p className="bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-lg py-2 text-center font-medium text-sm">
								Choose Profile Picture
							</p>
						</label>
					</div>
					{/* UNCOMMENT IF THE PHOTO IS NOT REQUIRED */}
					{/* <div>
							{file && (
								<button onClick={() => setFile()} className="flex  hover:bg-green-600/10  justify-center hover:rounded-lg  py-1  w-full">
									<p className=" text-gray-600/80 text-[13px]">Cancel</p>
								</button>
							)}
						</div> */}
				</div>

				<div className="col-span-2 divide-y-2">
					<div>
						<h1 className="font-bold text-xl md:text-2xl mb-1">Update Account</h1>
						<p className="text-gray-600 mb-5 md:mb-10 text-sm">Update your account</p>
						<p className="text-gray-900 font-medium mb-7">Administrator Details</p>
						{/* RESIDENT DETAILS */}
						<div className="space-y-6 mb-7">
							<div className="grid grid-cols-5 gap-x-2">
								<div className="col-span-4">
									<TextField
										type="text"
										id="firstName"
										label="First Name"
										variant="outlined"
										fullWidth
										required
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
									id="contact"
									name="contact_number"
									label="Contact Number"
									variant="outlined"
									placeholder="09123456781"
									fullWidth
									value={contactNumber}
									{...register("contact_number")}
									size="large"
									onChange={(e) => {
										setContactNumber(e.target.value);
									}}
								/>
							</div>
						</div>
					</div>
					<div>
						<p className="text-gray-900 font-medium  mt-4 mb-6">Account Information</p>

						<div className="space-y-6 mb-12">
							<div>
								<TextField
									id="email"
									variant="outlined"
									label="Email"
									fullWidth
									type="email"
									placeholder="Enter Email"
									size="large"
									name="email"
									required
									value={email}
									{...register("email")}
									error={errors.email ? true : false}
									helperText={errors.email?.message && errors.email?.message}
									onChange={(e) => {
										setEmail(e.target.value);
										clearErrors("email");
									}}
								/>
							</div>
						</div>
					</div>
					<div className="flex justify-end">
						<button
							type="submit"
							variant="filled"
							className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2  cursor-pointer mt-8"
						>
							Update Account
						</button>
					</div>
				</div>
			</form>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</PageWrapper>
	);
};

export default UpdateAdministratorForm;
