import React, { useState, useEffect, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import Loader from "../../components/Loading/Loader";

import { useForm, Controller } from "react-hook-form";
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
	hierarchy: z.any(),
	contact_number: z.string().trim().optional(),
	email: z.string().email().optional().or(z.literal("")),
	resident_account_email: z.string().email().optional().or(z.literal("")),
	barangay_id: z.any(),
	office_schedule: z.any(),
});

const UpdateBarangayOfficial = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		setValue,
		getValues,
		control,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	// const refreshBarangay = useBarangayProfileWrapperStore((state) => state.refresh);
	const { barangay_official_id } = useParams();
	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const navigate = useNavigate();

	const fetchBarangayOfficial = async () => {
		const res = await axios.get(`/api/barangays/${barangay.barangay_id}/officials/${barangay_official_id}`);
		setValue("display_name", res.data.display_name ?? "");
		setValue("position", res.data.position ?? "");
		setValue("hierarchy", res.data.hierarchy ?? "");
		setValue("office_schedule", res.data.office_schedule ?? "");
		setValue("contact_number", res.data.contact_number ?? "");
		setValue("email", res.data.email ?? "");
		setIsLoading(false);
	};
	const debouncedFetch = useDebouncedCallback(fetchBarangayOfficial, 300);

	useEffect(() => {
		window.scrollTo(0, 0);
		debouncedFetch();
	}, [debouncedFetch]);

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/officials/${barangay_official_id}`, formData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			sessionStorage.setItem("update_official", 1);
			navigate("/profile/barangay/officials", { replace: true });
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
		setLoaderMessage("Updating Official");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	return (
		<section className="">
			<div className="grid grid-cols-3 md:space-x-5 pt-2">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Barangay Official</h2>
						<p className="text-gray-700 text-sm ">Update a barangay official's public information.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<div className="space-y-6  mb-7">
							<input type="hidden" {...register("barangay_id")} value={resident.role.barangay.barangay_id} />

							<Controller
								name="display_name"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("display_name")}
										type="text"
										label="Display Name"
										variant="outlined"
										fullWidth
										size="large"
										placeholder="Hon. Juan Dela Cruz"
										required
										value={getValues("display_name") ?? ""}
										error={errors.display_name ? true : false}
										helperText={errors.display_name?.message && errors.display_name?.message}
										onChange={(e) => {
											setValue("display_name", e.target.value);
											clearErrors("display_name");
										}}
									/>
								)}
							/>
							<Controller
								name="position"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("position")}
										type="text"
										label="Position"
										variant="outlined"
										required
										fullWidth
										size="large"
										placeholder="Chairman"
										value={getValues("position") ?? ""}
										error={errors.position ? true : false}
										helperText={errors.position?.message && errors.position?.message}
										onChange={(e) => {
											setValue("position", e.target.value);
											clearErrors("position");
										}}
									/>
								)}
							/>
							<Controller
								name="hierarchy"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("hierarchy")}
										type="number"
										label="Hierarchy of position"
										variant="outlined"
										required
										fullWidth
										size="large"
										placeholder="Number"
										name="hierarchy"
										value={getValues("hierarchy") ?? ""}
										error={errors.hierarchy ? true : false}
										helperText={errors.hierarchy?.message && errors.hierarchy?.message}
										onChange={(e) => {
											setValue("hierarchy", e.target.value);
											clearErrors("hierarchy");
										}}
									/>
								)}
							/>
							<Controller
								name="office_schedule"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("office_schedule")}
										name="office_schedule"
										size="large"
										label="Office Schedule"
										value={getValues("office_schedule") ?? ""}
										required
										error={errors.office_schedule ? true : false}
										helperText={errors.office_schedule?.message && errors.office_schedule?.message}
										onChange={(e) => {
											setValue("office_schedule", e.target.value);
										}}
										fullWidth
									></TextField>
								)}
							/>
							<Controller
								name="contact_number"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										name="contact_number"
										label="Contact Number"
										variant="outlined"
										placeholder="09123456789"
										fullWidth
										{...register("contact_number")}
										size="large"
										value={getValues("contact_number") ?? ""}
										error={errors.contact_number ? true : false}
										helperText={errors.contact_number?.message && errors.contact_number?.message}
										onChange={(e) => {
											clearErrors("contact_number");
											setValue("contact_number", e.target.value);
										}}
									/>
								)}
							/>
							<Controller
								name="email"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("email")}
										label="Email"
										variant="outlined"
										placeholder="juancruz@gmail.com"
										fullWidth
										size="large"
										value={getValues("email") ?? ""}
										error={errors.email ? true : false}
										helperText={errors.email?.message && errors.email?.message}
										onChange={(e) => {
											clearErrors("email");
											setValue("email", e.target.value);
										}}
									/>
								)}
							/>
						</div>
						<hr className="my-5" />
						{/* 
						<h2 className="text-md font-bold mb-2">Availability</h2>
						<p className="text-gray-700 text-sm mb-5">Connect a registered resident account to the barangay official. </p> */}

						{/* BARANGAY ROLE */}
						<div className="space-y-6 mb-7"></div>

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
								Update Official
							</button>
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default UpdateBarangayOfficial;
