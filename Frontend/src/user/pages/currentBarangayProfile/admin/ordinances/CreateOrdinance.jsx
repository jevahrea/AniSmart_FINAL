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

import useResidentStore from "../../../../residentStore";
import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";

const schema = z.object({
	title: z.string().min(1, { message: "Name is required" }).trim(),
	details: z.any(),
});

const CreateOrdinance = () => {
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
	const [loaderMessage] = useState("Creating Ordinance");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const navigate = useNavigate();

	const [submitLoading, setSubmitLoading] = useState(false);
	const fileRef = useRef(null);
	const debouncedSubmit = useDebouncedCallback(async (filteredData) => {
		try {
			let form = new FormData();

			//Check if evidence exist
			if (fileRef.current) {
				form.append("image_file", fileRef.current);
			}

			//object entries
			for (const [key, value] of Object.entries(filteredData)) {
				form.append(key, value);
			}
			//Log values
			console.log("FORM VALUES:");
			for (const value of form.values()) {
				console.log(value);
			}

			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/ordinances`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			sessionStorage.setItem("create_ordinance", 1);
			navigate("/profile/barangay/ordinances");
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

	return (
		<section className="">
			{isLoading && <Loader message={loaderMessage}></Loader>}
			<div className="grid grid-cols-3 gap-3">
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Add Barangay Ordinance</h2>
						<p className="text-gray-700 text-sm ">Create a barangay ordinance.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Ordinance Information</h2>

						<div className="space-y-6  mb-7">
							<TextField
								{...register("title")}
								type="text"
								label="Title"
								variant="outlined"
								fullWidth
								size="large"
								placeholder="Name of the ordinance"
								name="title"
								required
								error={errors.title ? true : false}
								helperText={errors.title?.message && errors.title?.message}
								onChange={(e) => {
									setValue("title", e.target.value);
									clearErrors("title");
								}}
							/>
							<TextField
								{...register("details")}
								label="Details"
								variant="outlined"
								required
								fullWidth
								size="large"
								placeholder="Short description of the ordinance"
								name="details"
								multiline
								error={errors.details ? true : false}
								helperText={errors.details?.message && errors.details?.message}
								onChange={(e) => {
									setValue("details", e.target.value);
									clearErrors("details");
								}}
							/>
							<div>
								<p className="mb-2">Upload the full ordinance in a pdf document.</p>
								<div className="flex justify-left">
									<input
										type="file"
										accept="application/pdf"
										ref={fileRef}
										onChange={(e) => {
											fileRef.current = e.target.files[0];
										}}
										multiple={false}
									/>
								</div>
							</div>
						</div>
						<div className="flex justify-between items-center mt-4">
							<Link
								to={`/profile/barangay/ordinances`}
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
								Add Ordinance
							</button>
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default CreateOrdinance;
