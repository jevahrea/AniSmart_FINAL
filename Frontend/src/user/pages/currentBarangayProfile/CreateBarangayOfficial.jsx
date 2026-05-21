import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import Loader from "../../components/Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../components/Modal/ErrorModal";

import { axios } from "../../../config/constants";

import useResidentStore from "../../residentStore";
import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const schema = z.object({
	display_name: z.string().min(1, { message: "Display name is required" }).trim(),
	position: z.string().min(1, { message: "Display name is required" }).trim(),
	hierarchy: z.string().min(1, { message: "Display name is required" }).trim(),
	contact_number: z.string().trim().optional(),
	email: z.string().email().optional().or(z.literal("")),
	resident_account_email: z.string().email().optional().or(z.literal("")),
	barangay_id: z.any(),
});

const CreateBarangayOfficial = () => {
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
	const [loaderMessage] = useState("Creating Official");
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

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/officials`, formData);

			// console.log("RESPONSE:");
			// console.log(resp.data);
			refreshBarangay(resident.role.barangay.barangay_id);
			sessionStorage.setItem("create_official", 1);
			navigate("/profile/barangay", { replace: true });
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
	}, 1000);

	const submitHandler = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
	};

	return (
		<section className="">
			<div className="grid grid-cols-3 md:space-x-5 pt-2">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Add Barangay Official</h2>
						<p className="text-gray-700 text-sm ">Create a barangay official.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Personal Information</h2>
						<p className="text-gray-700 text-sm mb-5">Barangay official's public personal information.</p>

						<div className="space-y-6  mb-7">
							<input type="hidden" {...register("barangay_id")} value={resident.role.barangay.barangay_id} />

							<TextField
								{...register("display_name")}
								type="text"
								label="Display Name"
								variant="outlined"
								fullWidth
								size="large"
								placeholder="Hon. Juan Dela Cruz"
								name="display_name"
								required
								error={errors.display_name ? true : false}
								helperText={errors.display_name?.message && errors.display_name?.message}
								onChange={(e) => {
									setValue("display_name", e.target.value);
									clearErrors("display_name");
								}}
							/>
							<TextField
								{...register("position")}
								type="text"
								label="Position"
								variant="outlined"
								required
								fullWidth
								size="large"
								placeholder="Chairman"
								name="position"
								error={errors.position ? true : false}
								helperText={errors.position?.message && errors.position?.message}
								onChange={(e) => {
									setValue("position", e.target.value);
									clearErrors("position");
								}}
							/>
							<TextField
								{...register("hierarchy")}
								type="number"
								label="Hierarchy"
								variant="outlined"
								required
								fullWidth
								size="large"
								placeholder="Number"
								name="hierarchy"
								error={errors.hierarchy ? true : false}
								helperText={errors.hierarchy?.message && errors.hierarchy?.message}
								onChange={(e) => {
									setValue("hierarchy", e.target.value);
									clearErrors("hierarchy");
								}}
							/>
							<TextField
								name="contact_number"
								label="Contact Number"
								variant="outlined"
								placeholder="09123456789"
								fullWidth
								{...register("contact_number")}
								size="large"
								error={errors.contact_number ? true : false}
								helperText={errors.contact_number?.message && errors.contact_number?.message}
								onChange={(e) => {
									clearErrors("contact_number");
									setValue("contact_number", e.target.value);
								}}
							/>

							<TextField
								{...register("email")}
								name="email"
								label="Email"
								variant="outlined"
								placeholder="juancruz@gmail.com"
								fullWidth
								size="large"
								error={errors.email ? true : false}
								helperText={errors.email?.message && errors.email?.message}
								onChange={(e) => {
									clearErrors("email");
									setValue("email", e.target.value);
								}}
							/>
						</div>

						<hr className="my-5" />

						{/* <h2 className="text-md font-bold mb-2">Connect to Resident Account</h2>
						<p className="text-gray-700 text-sm mb-5">Connect a registered resident account to the barangay official. </p> */}

						{/* BARANGAY ROLE */}
						{/* <div className="space-y-6 mb-7">
							<TextField
								{...register("resident_account_email")}
								name="resident_account_email"
								label="Resident Account Email"
								variant="outlined"
								placeholder="juancruz@gmail.com"
								fullWidth
								size="large"
								error={errors.resident_account_email ? true : false}
								helperText={errors.resident_account_email?.message && errors.resident_account_email?.message}
								onChange={(e) => {
									clearErrors("resident_account_email");
									setValue("resident_account_email", e.target.value);
								}}
							/>
						</div> */}

						<div className="flex justify-between items-center mt-4">
							<Link
								to={`/profile/barangay`}
								className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
							>
								Cancel
							</Link>
							<button
								type="submit"
								variant="filled"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
							>
								Add Official
							</button>
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default CreateBarangayOfficial;
