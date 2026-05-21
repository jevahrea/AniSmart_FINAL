import React, { useState } from "react";
import axios from "axios";
import PageWrapper from "../../component/PageWrapper";
import { MenuItem } from "@mui/material";

import { TextField, CircularProgress } from "@mui/material";
import { Avatar } from "@material-tailwind/react";
import { NODE_API } from "../../../config/constants";

import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../component/Modal/ErrorModal";
import { Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";

const barangaySchema = z
	.object({
		first_name: z.string().min(1, { message: "First name is required" }).trim(),
		middle_initial: z.any(),
		last_name: z.string().min(1, { message: "Last name is required" }).trim(),
		password: z.string({ required_error: "Password is required" }).min(5, { message: "Password is too short" }).trim(),
		confirm_password: z.string().min(1, { message: "Confirm your password" }).trim(),
		suffix: z.any(),
		email: z.string().min(1, { message: "Email is required" }).trim(),
		contact_number: z.any(),
		role: z.any(),
	})
	.refine((data) => data.password === data.confirm_password, {
		message: "Passwords don't match",
		path: ["confirm_password"],
	});

const NewAdministratorForm = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		getValues,
		setValue,
		control,
		formState: { errors },
		setError,
	} = useForm({
		resolver: zodResolver(barangaySchema),
	});

	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");
	const navigate = useNavigate();

	const [file, setFile] = useState();
	const [isLoading, setIsLoading] = useState(false);

	const handleFile = (event) => {
		setFile(event.target.files[0]);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let form = new FormData();

			for (let [key, value] of Object.entries(data)) {
				form.append(key, value);
			}
			form.append("image_file", file);
			const resp = await axios.post(`${NODE_API}/api/admins`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			console.log("RESPONSE:");
			console.log(resp.data);
			setIsLoading(false);
			// sessionStorage.setItem("new_admin", resp.data.message.barangay.barangay_id);
			navigate("/admin/administrators");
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
		setIsLoading(true);
		console.log(data);
		debouncedSubmit(data);
	};

	return (
		<PageWrapper>
			<div className="mb-4">
				<Breadcrumbs maxItems={2} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} aria-label="breadcrumb">
					<Link
						to="/admin/administrators"
						className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
					>
						<IdentificationIconSolid className="w-3 h-3 inline-block" /> <span>Administrators</span>
					</Link>
					<Link to="#" className=" text-gray-600 font-medium text-xs flex items-center">
						<span>New</span>
					</Link>
				</Breadcrumbs>
			</div>
			{isLoading && (
				<div className="fixed bg-gray-50/70 inset-0 w-full h-full z-[10000000] flex flex-col justify-center transition-all duration-1000">
					<div className="flex flex-col justify-center items-center font-bold drop-shadow-xl">
						<CircularProgress color="inherit" size={50} />
						<h2 className="mt-4">Creating Administrator</h2>
					</div>
				</div>
			)}
			<form onSubmit={handleSubmit(submitForm)} className="mb-8 w-full">
				<h1 className="font-bold text-2xl mb-1">New Administrator</h1>
				<p className="text-gray-600 mb-5 md:mb-10 text-sm">Add new administrator </p>

				<section className="grid grid-rows-1 grid-cols-1 md:grid-cols-3 md:gap-x-6">
					{/* UPLOADING IMAGE */}
					<div className="rounded-lg mx-auto space-y-4 mb-10 col-span-0 md:col-span-1">
						<div className="flex flex-col justify-center">
							{file ? (
								<div className=" justify-center shrink-0 rounded-full overflow-hidden">
									<img
										alt=""
										src={URL.createObjectURL(file)}
										className=" w-[180px] h-[180px] shrink-0 object-cover object-center rounded-full"
									/>
								</div>
							) : (
								<div className=" justify-center shrink-0 rounded-full overflow-hidden">
									<Avatar
										src="/static/images/defaultprofile.jpg"
										className="opacity-50 w-[180px] shrink-0 h-[180px] object-cover object-center rounded-full "
									/>
								</div>
							)}
							<label htmlFor="file" className="hover:cursor-pointer flex justify-center mt-4">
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
											{...register("first_name")}
											error={errors.first_name ? true : false}
											helperText={errors.first_name?.message && errors.first_name?.message}
											onChange={(e) => {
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
											onChange={(e) => {}}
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
											size="large"
											name="last_name"
											{...register("last_name")}
											error={errors.last_name ? true : false}
											helperText={errors.last_name?.message && errors.last_name?.message}
											onChange={(e) => {
												clearErrors("last_name");
											}}
										/>
									</div>
									<div>
										<TextField
											name="suffix"
											label="Suffix"
											variant="outlined"
											placeholder="Jr."
											{...register("suffix")}
											size="large"
											onChange={(e) => {}}
										/>
									</div>
								</div>

								<div>
									<TextField
										name="contact_number"
										label="Contact Number"
										variant="outlined"
										placeholder="09123456781"
										fullWidth
										{...register("contact_number")}
										size="large"
										onChange={(e) => {}}
									/>
								</div>

								<div>
									<Controller
										name="role"
										control={control}
										render={({ field: { onChange, value } }) => (
											<TextField
												{...register("role")}
												select
												size="large"
												value={getValues("role") ?? ""}
												fullWidth
												required
												onChange={(e) => setValue("role", e.target.value)}
												label="Administrator Role"
											>
												<MenuItem value="SUPERADMIN">
													<p>SUPERADMIN</p>
												</MenuItem>
												<MenuItem value="ADMIN">
													<p>ADMIN</p>
												</MenuItem>
											</TextField>
										)}
									/>
								</div>
							</div>
						</div>
						<div>
							<p className="text-gray-900 font-medium  mt-4 mb-6">Account Information</p>

							<div className="space-y-6 mb-12">
								<div>
									<TextField
										variant="outlined"
										label="Email"
										fullWidth
										type="email"
										placeholder="Enter Email"
										size="large"
										name="email"
										required
										{...register("email")}
										error={errors.email ? true : false}
										helperText={errors.email?.message && errors.email?.message}
										onChange={(e) => {
											clearErrors("email");
										}}
									/>
								</div>
								<div className="">
									<TextField
										id="password"
										type="password"
										name="password"
										variant="outlined"
										label="Password"
										error={errors.password ? true : false}
										fullWidth
										required
										helperText={errors.password?.message && errors.password?.message}
										size="large"
										{...register("password")}
										onChange={(e) => {
											clearErrors("password");
										}}
									/>
								</div>
								<div className="">
									<TextField
										id="confirm_password"
										type="password"
										name="confirm_password"
										variant="outlined"
										label="Confirm Password"
										required
										error={errors.confirm_password ? true : false}
										fullWidth
										helperText={errors.confirm_password?.message && errors.confirm_password?.message}
										size="large"
										{...register("confirm_password")}
										onChange={(e) => {
											clearErrors("confirm_password");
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
								Submit
							</button>
						</div>
					</div>
				</section>
			</form>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</PageWrapper>
	);
};

export default NewAdministratorForm;
