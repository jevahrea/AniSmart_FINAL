import React, { useState, useEffect, useRef, useMemo } from "react";
// import useResidentStore from "../../residentStore";

import { TextField } from "@mui/material";
import { axios } from "../../../../config/constants";

import Loader from "../../../components/Loading/Loader";

import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import { Link } from "react-router-dom";

import ErrorModal from "../../../components/Modal/ErrorModal";

import useResidentStore from "../../../residentStore";

const schema = z.object({
	health_schedule: z.any(),
	mission: z.any(),
	goals: z.any(),
});

const UpdateVisionMissionGoals = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		reset,
		getValues,
		setValue,
		control,
	} = useForm({
		resolver: zodResolver(schema),
	});

	// const resident = useRef({});
	const navigate = useNavigate();
	const resident = useResidentStore((state) => state.resident);
	const refreshResident = useResidentStore((state) => state.refreshResident);

	const [isLoading, setIsLoading] = useState(true);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const submitHandler = async (data) => {
		console.log(data);

		setLoaderMessage("Updating Barangay Health Schedule");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/healthschedule`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "application/json",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("update_schedule", 1);
			refreshResident();
			navigate("/profile/barangay/health", { replace: true });
		} catch (error) {
			setServerErrorMessage("Unable to process request. Please try again later");
			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 150);

	useEffect(() => {
		window.scrollTo(0, 0);
		const fetchData = async () => {
			const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}`);

			setValue("health_schedule", res.data.barangay.health_schedule ?? "");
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
						<h2 className="text-md font-bold mb-2">Update Barangay Health Schedule</h2>
						<p className="text-gray-700 text-sm">Update the barangay's health schedule</p>
					</div>
				</div>
				<form className="col-span-full md:col-span-7" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="mb-4">
							<TextField
								{...register("health_schedule")}
								label="Schedule"
								placeholder="Enter barangay health schedule"
								multiline
								fullWidth
								error={errors.health_schedule ? true : false}
								helperText={errors.health_schedule?.message && errors.health_schedule?.message}
								value={getValues("health_schedule") ?? ""}
								onChange={(e) => {
									setValue("health_schedule", e.target.value);
									clearErrors("health_schedule");
								}}
							/>
						</div>
						<hr className="my-5" />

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
								Update
							</button>
						</div>
					</div>
				</form>
				<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
			</div>
		</>
	);
};

export default UpdateVisionMissionGoals;
