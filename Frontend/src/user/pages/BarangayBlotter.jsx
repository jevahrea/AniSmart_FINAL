import React, { useState, useEffect, useRef } from "react";
import TextField from "@mui/material/TextField";
import { axios } from "../../config/constants";
import { useSearchParams } from "react-router-dom";
import { useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import dayjs from "dayjs";


import { useDebouncedCallback } from "use-debounce";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileDateTimePicker } from "@mui/x-date-pickers/MobileDateTimePicker";
import Loader from "../components/Loading/Loader";

import ConfirmModal from "../components/Modal/ConfirmModal";

const schema = z.object({
	barangay_id: z.any(),
	complainants: z.string().min(1, { message: "Full name is required" }).trim(),
	respondents: z.string().min(1, { message: "Full name is required" }).trim(),
	witnesses: z.string().min(1, { message: "Full name is required" }).trim(),
	incident_date: z.any(),
	incident_details: z.any(),
	incident_location: z.any(),
	contact_number: z.any(),
	email: z.string().email().optional().or(z.literal("")),
});

const BarangayBlotter = () => {
	// const [barangayOnly, setBarangayOnly] = useState(false);
	const [searchParam] = useSearchParams();
	const [isFetchLoading, setIsFetchLoading] = useState(true);
	const [incidentDateValue, setIncidentDateValue] = useState(null);

	const fileRef = useRef(null);
	const [dataToSubmit, setDataToSubmit] = useState({});

	const [openModal, setOpenModal] = useState("");
	const [successfulSubmission, setSuccessfulSubmission] = useState(false);

	// const resident = useResidentStore((state) => state.resident);

	const {
		register,
		handleSubmit,
		clearErrors,
		setValue,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const [submitLoading, setSubmitLoading] = useState(false);

	// MAIN ONLOAD
	useEffect(() => {
		const fetchBarangay = async () => {
			const res = await axios.get("/api/barangays");
			if (res.data.length > 0) {
				setValue("barangay_id", res.data[0].barangay_id);
			}
			setIsFetchLoading(false);
			window.scrollTo(0, 0);
		};

	fetchBarangay();
	}, [setValue, searchParam]);

	//MAIN FORM SUBMISSION
	const debouncedSubmitHandler = useDebouncedCallback(async (filteredData) => {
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
			for (const value of form.values()) {
				console.log(value);
			}

			const resp = await axios.post(`/api/barangays/${filteredData.barangay_id}/blotter`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			console.log(resp.data);
			setSuccessfulSubmission(true);
			window.scrollTo(0, 0);
			setSubmitLoading(false);
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setSubmitLoading(false);
		}
	}, 150);

	const submitHandler = (data) => {
		data.incident_date = dayjs(data.incident_date).format("YYYY-MM-DD HH:mm:00");
		setDataToSubmit(data);
		setOpenModal("confirm");
	};

	const submitCallback = () => {
		setSubmitLoading(true);
		debouncedSubmitHandler(dataToSubmit);
	};

	return (
		<section className="w-full max-w-screen-xl mx-auto">
			{submitLoading && <Loader message={"Sending report"} />}
			{isFetchLoading && <Loader message={"Initializing"} />}
			{!successfulSubmission && (
				<div className="col-span-10 md:col-start-2 md:col-span-6">
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
						<h1 className="text-lg font-bold">Barangay Blotter Report</h1>
						<p className="text-sm text-gray-600 mb-3">
							For settlement purposes, kindly visit the barangay premises to settle the report.
						</p>
					</div>
					<form className="relative col-span-3 p-4 bg-white  md:shadow-sm rounded-lg space-y-4" onSubmit={handleSubmit(submitHandler)}>
						<div className="space-y-6 divide-y">
							{/* Barangay */}

							<input type="hidden" {...register("barangay_id")} />

							<div>
								<p className="font-medium mt-3 mb-1">Complainants and Respondents</p>
								<p className="text-xs text-gray-800 mb-3">Separate names with a comma.</p>
								<div className="space-y-6">
									<TextField
										{...register("complainants")}
										variant="outlined"
										type="text"
										label="Complainant/s"
										fullWidth
										placeholder="Enter name/s"
										size="large"
										name="complainants"
										error={errors.complainants ? true : false}
										helperText={errors.complainants?.message && errors.complainants?.message}
										multiline
										required
										onChange={(e) => {
											clearErrors("complainants");
										}}
									/>

									<TextField
										{...register("respondents")}
										variant="outlined"
										type="text"
										label="Respondent/s"
										fullWidth
										multiline
										placeholder="Enter name/s"
										size="large"
										name="respondents"
										error={errors.respondents ? true : false}
										helperText={errors.respondents?.message && errors.respondents?.message}
										required
										onChange={(e) => {
											clearErrors("respondents");
										}}
									/>

									<TextField
										{...register("witnesses")}
										variant="outlined"
										type="text"
										label="Witnesses"
										fullWidth
										multiline
										placeholder="Enter name/s"
										size="large"
										name="witnesses"
										error={errors.witnesses ? true : false}
										helperText={errors.witnesses?.message && errors.witnesses?.message}
										onChange={(e) => {
											clearErrors("witnesses");
										}}
									/>
								</div>
							</div>

							{/* Requested Document */}
							<div>
								<p className="font-medium mt-3 mb-1">Incident Details</p>
								<p className="text-xs text-gray-800 mb-3">Tell us about the incident.</p>
								<div className="space-y-6">
									<div>
										<input type="hidden" {...register("incident_date")} value={incidentDateValue} />
										<LocalizationProvider dateAdapter={AdapterDayjs}>
											<MobileDateTimePicker
												label="When did it happened?"
												// inputFormat="MM/DD/YYYY"
												className="w-full"
												value={incidentDateValue}
												onChange={(newValue) => {
													setIncidentDateValue(newValue);
													setValue("incident_date", newValue);
												}}
												renderInput={(params) => <TextField required {...params} />}
											/>
										</LocalizationProvider>
									</div>
									<TextField
										{...register("incident_location")}
										variant="outlined"
										type="text"
										label="Where did it happened?"
										fullWidth
										multiline
										placeholder="Enter incident location"
										size="large"
										name="incident_location"
										required
										error={errors.incident_location ? true : false}
										helperText={errors.incident_location?.message && errors.incident_location?.message}
										onChange={(e) => {
											clearErrors("incident_location");
										}}
									/>
									<TextField
										{...register("incident_details")}
										variant="outlined"
										type="text"
										label="Describe the incident"
										fullWidth
										multiline
										required
										placeholder="Describe the incident thoroughly."
										size="large"
										name="incident_details"
										error={errors.incident_details ? true : false}
										helperText={errors.incident_details?.message && errors.incident_details?.message}
										onChange={(e) => {
											clearErrors("incident_details");
										}}
									/>
								</div>
							</div>
							<div>
								<p className="font-medium mt-3 mb-1">Upload Evidence</p>
								<p className="text-xs text-gray-800 mb-3">
									Evidences will strengthen your claim. Compile and upload evidences in one pdf document.
								</p>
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
							<div>
								<div className="my-3">
									<p className="font-medium mb-1">Complainant Contact Information</p>
									<p className="text-xs text-gray-800">Barangay may contact you about your report.</p>
								</div>
								<div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
									<TextField
										{...register("contact_number")}
										variant="outlined"
										type="text"
										label="Contact Number/s"
										fullWidth
										placeholder="Enter your contact number/s"
										size="large"
										name="contact_number"
										error={errors.contact_number ? true : false}
										helperText={errors.contact_number?.message && errors.contact_number?.message}
										required
										onChange={(e) => {
											clearErrors("contact_number");
										}}
									/>

									<TextField
										{...register("email")}
										type="email"
										label="Email"
										placeholder="Enter your email"
										multiline
										fullWidth
										error={errors.email ? true : false}
										helperText={errors.email?.message && errors.email?.message}
										onChange={(e) => {
											clearErrors("email");
										}}
									/>
								</div>
							</div>
						</div>

						<div className="flex justify-end  pt-4">
							<button
								variant="text"
								type="submit"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer inline-block"
							>
								<p>Send Report</p>
							</button>
						</div>
					</form>
				</div>
			)}
			{successfulSubmission && (
				<div className="col-span-10 md:col-start-2 md:col-span-6">
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3 text-center">
						<p className="font-medium mt-3 mb-1 text-gray-800">Incident Report Sent Successfully</p>
						<div className="flex justify-center">
							<svg className="w-20 h-20 " fill="url(#grad1)" stroke="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<defs>
									<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" style={{ stopColor: "#9ECA59", stopOpacity: 1 }} />
										<stop offset="25%" style={{ stopColor: "#61B378", stopOpacity: 1 }} />
										<stop offset="75%" style={{ stopColor: "#4F9A92", stopOpacity: 1 }} />
										<stop offset="100%" style={{ stopColor: "#3D81AC", stopOpacity: 1 }} />
									</linearGradient>
								</defs>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12"
								/>
							</svg>
						</div>

						<p className="text-sm text-gray-800 my-3">Barangay may contact you about your report.</p>
					</div>
				</div>
			)}

			<ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Confirm Send Report"}
				message={"Make sure to review your form before sending your report. Confirm send report request?"}
				callback={submitCallback}
			></ConfirmModal>
			{/* <SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title={"Ticket Code Copied"}
				message="Ticket code has been copied to clipboard"
			></SuccessModal> */}
		</section>
	);
};

export default BarangayBlotter;
