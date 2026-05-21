import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import Loader from "../components/Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../components/Modal/ErrorModal";

import { axios } from "../../config/constants";
import { nanoid } from "nanoid";

import useResidentStore from "../residentStore";
import { ArrowPathIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";

const schema = z.object({
	// professional_title: z.any(),
	first_name: z.string().min(1, { message: "First name is required" }).trim(),
	middle_initial: z.any(),
	last_name: z.string().min(1, { message: "Last name is required" }).trim(),
	suffix: z.any(),
	email: z.string().min(1, { message: "Email is required" }).email().trim(),
	barangay_role_id: z.any(),
	password: z.any(),
});

const RegisterResident = () => {
	// const resident = useResidentStore((state) => state.resident);
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		setValue,
		getValues,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const resident = useResidentStore((state) => state.resident);

	const [barangayRoles, setBarangayRoles] = useState([]);

	const [professionalTitle, setProfessionalTitle] = useState("");
	const [firstName, setFirstName] = useState("");
	const [middleInitial, setMiddleInitial] = useState("");
	const [lastName, setLastName] = useState("");
	const [suffix, setSuffix] = useState("");
	const [email, setEmail] = useState("");

	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage] = useState("Creating Resident");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const navigate = useNavigate();

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			console.log(data);

			const resp = await axios.post(`/api/residents`, formData);

			// console.log("RESPONSE:");
			// console.log(resp.data);
			sessionStorage.setItem("create_resident", 1);
			navigate("/profile/resident/" + resp.data.resident_account_id);
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;

			switch (responseError) {
				case "existing_resident_account":
					setServerErrorMessage(<>Resident account already exists with the given email.</>);
					setError("email", { type: "custom", message: "Account already exists" }, { shouldFocus: true });
					break;
				default:
					setServerErrorMessage("Please try again later");
			}

			setIsErrorModalOpen(true);
			console.log(responseError);
			setIsLoading(false);
		}
	}, 250);

	const submitHandler = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const fetchBarangayRoles = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/roles`);
		setBarangayRoles(res.data.data);
	}, [resident.role.barangay.barangay_id]);

	// Get Barangays list
	useEffect(() => {
		fetchBarangayRoles();
	}, [fetchBarangayRoles]);

	//generate password
	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
			<section className="lg:mr-8">
			<div className="grid grid-cols-3 gap-3 pt-2">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Register Account</h2>
						<p className="text-gray-700 text-sm ">Create an account.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Personal Information</h2>
						<p className="text-gray-700 text-sm mb-5">Resident's public personal information.</p>

						<div className="space-y-6  mb-7">
							<div className="grid grid-cols-5 gap-x-2">
								<div className="col-span-4">
									<TextField
										type="text"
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
						</div>

						<hr className="my-5" />

						<h2 className="text-md font-bold mb-2">Account Information</h2>
						<p className="text-gray-700 text-sm mb-5">Resident account's credentials.</p>

						{/* BARANGAY ROLE */}
						<div className="space-y-6 mb-7">
							<TextField
								{...register("barangay_role_id")}
								select
								name="barangay_role_id"
								size="large"
								label="Barangay role"
								defaultValue={getValues("barangay_role_id") ?? ""}
								required
								error={errors.barangay_role_id ? true : false}
								helperText={errors.barangay_role_id?.message && errors.barangay_role_id?.message}
								onChange={(e) => {
									setValue("barangay_role_id", e.target.value);
								}}
								fullWidth
							>
								{barangayRoles.map((role) => (
									<MenuItem key={role.barangay_role_id} value={role.barangay_role_id}>
										<p>{role.name}</p>
									</MenuItem>
								))}
							</TextField>
							<TextField
								name="email"
								label="Email"
								variant="outlined"
								placeholder="juancruz@gmail.com"
								fullWidth
								value={email}
								{...register("email")}
								size="large"
								error={errors.email ? true : false}
								helperText={errors.email?.message && errors.email?.message}
								onChange={(e) => {
									clearErrors("email");
									setEmail(e.target.value);
								}}
							/>
							<div className="grid grid-cols-11 gap-x-2">
								<div className="col-span-7">
									<TextField
										{...register("password")}
										inputProps={{ readOnly: true }}
										name="password"
										variant="outlined"
										label="Password"
										defaultValue={nanoid(8)}
										fullWidth
										size="large"
										onChange={(e) => {
											setValue("password", e.target.value);
										}}
									/>
								</div>

								<button
									type="button"
									className="col-span-2 bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-md py-2 text-center w-full font-medium text-sm flex flex-row justify-center items-center"
									onClick={(e) => setValue("password", nanoid(8))}
								>
									<ArrowPathIcon className="h-5" />
								</button>
								<button
									type="button"
									className="col-span-2 bg-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 px-4 rounded-md py-2 text-center font-medium text-sm flex flex-row justify-center items-center"
									onClick={(e) => navigator.clipboard.writeText(getValues("password"))}
								>
									<ClipboardDocumentIcon className="h-5" />
								</button>
							</div>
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
								Register Account
							</button>
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default RegisterResident;
