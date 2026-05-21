import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import { axios } from "../../config/constants";
import { useSearchParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import dayjs from "dayjs";

import { useDebouncedCallback } from "use-debounce";
import { nanoid } from "nanoid";

import { MenuItem } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { MobileDateTimePicker } from "@mui/x-date-pickers/MobileDateTimePicker";
import Loader from "../components/Loading/Loader";

import ErrorModal from "../components/Modal/ErrorModal";

import ConfirmModal from "../components/Modal/ConfirmModal";
import SuccessModal from "../components/Modal/SuccessModal";

const schema = z.object({
	first_name: z.string().min(1, { message: "First name is required" }).trim(),
	last_name: z.string().min(1, { message: "Last name is required" }).trim(),
	home_address: z.string().min(1, { message: "Home address is required" }).trim(),
	birthdate: z.any(),
	formatted_birthdate: z.any(),
	claim_date: z.any(),
	formatted_claim_date: z.any(),
	age: z.any(),
	gender: z.any(),
	civil_status: z.any(),
	contact_number: z.any(),
	barangay_document_setting_id: z.any(),
	nature_of_business: z.any(),
	business_location: z.any(),
	business_name: z.any(),
	purpose: z.any(),
	// purpose: z.string().min(1, { message: "Purpose is required" }).trim(),
	email: z.string().email().optional().or(z.literal("")),
	ticket_code: z.any(),
});

const RequestDocument = () => {
	// const [barangayOnly, setBarangayOnly] = useState(false);
	const [searchParam] = useSearchParams();
	const [isFetchLoading, setIsFetchLoading] = useState(true);
	const [barangays, setBarangays] = useState([]);
	const [birthdateValue, setBirthdateValue] = useState(null);
	const [claimDateValue, setClaimDateValue] = useState(dayjs().set("minute", 0).set("hour", 13).add(1, "days"));
	const [documentSettings, setDocumentSettings] = useState([]);
	const [documentSetting, setDocumentSetting] = useState({});

	const [dataToSubmit, setDataToSubmit] = useState({});

	const [fee, setFee] = useState(0.0);
	const [otherRequirements, setOtherRequirements] = useState("");
	const [ticketCode] = useState(nanoid(12));

	// const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);

	const [openModal, setOpenModal] = useState("");
	const [errorMessage] = useState("You must be at least 16 years old to be issued a document.");
	const [successfulSubmission, setSuccessfulSubmission] = useState(false);


	const {
		register,
		handleSubmit,
		clearErrors,
		setValue,
		getValues,
		control,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const [submitLoading, setSubmitLoading] = useState(false);

	// MAIN ONLOAD
	useEffect(() => {
		const fetchPostTypes = async () => {
			const res = await axios.get("/api/barangays/documentsettings");

			setBarangays(res.data);
			// Hardcode to ANISLAG barangay (assuming id 1)
			const anislagId = 1;
			setValue("barangay_id", anislagId);
			const anislagData = res.data.find((b) => b.barangay_id === anislagId);
			if (anislagData) {
				setDocumentSettings(anislagData.barangay_document_settings);
			}
			setIsFetchLoading(false);
			window.scrollTo(0, 0);
		};

		fetchPostTypes();
	}, [setValue, getValues, searchParam]);

	const calculateAge = (dateString) => {
		var today = new Date();
		var birthDate = new Date(dateString);
		var age = today.getFullYear() - birthDate.getFullYear();
		var m = today.getMonth() - birthDate.getMonth();
		if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
			age--;
		}
		return age;
	};

	//MAIN FORM SUBMISSION
	const debouncedSubmitHandler = useDebouncedCallback(async (filteredData) => {
		try {
			const resp = await axios.post(`/api/barangays/1/requestdocument`, filteredData, {
				headers: { "Content-Type": "application/json" },
			});
			setSuccessfulSubmission(true);
			window.scrollTo(0, 0);
			setSubmitLoading(false);
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			setSubmitLoading(false);
			alert("An error occured while processing your request. Please try again later.");
		}
	}, 150);

	// const triggerSubmit = () => {
	// 	// form ref submit:
	// 	// formRef.current.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
	// 	submitButtonRef?.current?.click();
	// };

	const submitHandler = (data) => {
		// Combine first and last name into full_name
		data.full_name = `${data.first_name} ${data.last_name}`;
		data.claim_date = dayjs(data.claim_date).format("YYYY-MM-DD HH:mm:00");
		data.birthdate = dayjs(data.birthdate).format("YYYY-MM-DD");
		data.captured_fee = fee;
		data.ticket_code = ticketCode;
		console.log(data);
		//If document is a business permit
		if (documentSetting?.document_type_id === 2) {
			data.purpose = `${data.nature_of_business}|${data.business_name}|${data.business_location}`;
		}

		console.log("DATA TO SUBMIT:");
		console.log(data);

		if (+data.age < 16) {
			setOpenModal("error");
		} else {
			setDataToSubmit(data);
			setOpenModal("confirm");
		}
	};

	const submitCallback = () => {
		setSubmitLoading(true);
		debouncedSubmitHandler(dataToSubmit);
	};

	return (
		<section className="w-full max-w-screen-xl mx-auto">
		{submitLoading && (
			<Loader message={"Sending request"} />
		)}

		{isFetchLoading && (
			<Loader message={"Initializing"} />
		)}

		{/* ================= FORM ================= */}
		{!successfulSubmission && (
			<div className="w-full max-w-[1600px] mx-auto">
				{/* HEADER */}
				<div
					className="
						bg-white
						border border-gray-200
						rounded-lg 
						p-6
						mb-4
						shadow-sm
					"
				>
					<h1 className="text-2xl font-bold text-gray-900">
						Document Issuance
					</h1>

					<p className="text-sm text-gray-500 mt-1">
						Request documents from Barangay
						Anislag.
					</p>
				</div>

				{/* FORM */}
				<form
					onSubmit={handleSubmit(
						submitHandler
					)}
					className="
						bg-white
						border border-gray-200
						rounded-lg 
						shadow-sm
						p-6 md:p-8
					"
				>
					<div className="space-y-10">
						{/* ================= PERSONAL INFO ================= */}
						<div>
							<div className="mb-5">
								<h2 className="text-lg font-semibold text-gray-900">
									Personal Information
								</h2>

								<p className="text-sm text-gray-500 mt-1">
									Provide your personal
									details accurately.
								</p>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
								<TextField
									{...register(
										"first_name"
									)}
									label="First Name"
									fullWidth
									error={
										errors.first_name
											? true
											: false
									}
									helperText={
										errors
											.first_name
											?.message
									}
									onChange={() =>
										clearErrors(
											"first_name"
										)
									}
								/>

								<TextField
									{...register(
										"middle_name"
									)}
									label="Middle Name"
									fullWidth
								/>

								<TextField
									{...register(
										"last_name"
									)}
									label="Last Name"
									fullWidth
									error={
										errors.last_name
											? true
											: false
									}
									helperText={
										errors
											.last_name
											?.message
									}
									onChange={() =>
										clearErrors(
											"last_name"
										)
									}
								/>

								<TextField
									{...register(
										"prefix"
									)}
									label="Prefix"
									placeholder="Jr., Sr."
									fullWidth
								/>
							</div>

							<div className="mt-4">
								<TextField
									{...register(
										"home_address"
									)}
									label="Home Address"
									fullWidth
									multiline
									rows={3}
									error={
										errors.home_address
											? true
											: false
									}
									helperText={
										errors
											.home_address
											?.message
									}
									onChange={() =>
										clearErrors(
											"home_address"
										)
									}
								/>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
								<div>
									<input
										type="hidden"
										{...register(
											"birthdate"
										)}
										value={
											birthdateValue
										}
									/>

									<input
										type="hidden"
										{...register(
											"age"
										)}
										value={
											getValues(
												"age"
											) ?? 0
										}
									/>

									<LocalizationProvider
										dateAdapter={
											AdapterDayjs
										}
									>
										<MobileDatePicker
											label="Birthdate"
											value={
												birthdateValue
											}
											onChange={(
												newValue
											) => {
												setBirthdateValue(
													newValue
												);

												setValue(
													"birthdate",
													newValue
												);

												setValue(
													"age",
													calculateAge(
														`${newValue.$y}-${
															newValue.$M +
															1
														}-${
															newValue.$D
														}`
													)
												);
											}}
											renderInput={(
												params
											) => (
												<TextField
													fullWidth
													{...params}
												/>
											)}
										/>
									</LocalizationProvider>
								</div>

								<Controller
									name="gender"
									control={control}
									render={() => (
										<TextField
											{...register(
												"gender"
											)}
											select
											label="Gender"
											fullWidth
											value={
												getValues(
													"gender"
												) ??
												""
											}
											onChange={(
												e
											) =>
												setValue(
													"gender",
													e
														.target
														.value
												)
											}
										>
											<MenuItem value="M">
												Male
											</MenuItem>

											<MenuItem value="F">
												Female
											</MenuItem>
										</TextField>
									)}
								/>

								<Controller
									name="civil_status"
									control={control}
									render={() => (
										<TextField
											{...register(
												"civil_status"
											)}
											select
											label="Civil Status"
											fullWidth
											value={
												getValues(
													"civil_status"
												) ??
												""
											}
											onChange={(
												e
											) =>
												setValue(
													"civil_status",
													e
														.target
														.value
												)
											}
										>
											<MenuItem value="S">
												Single
											</MenuItem>

											<MenuItem value="M">
												Married
											</MenuItem>

											<MenuItem value="W">
												Widowed
											</MenuItem>
										</TextField>
									)}
								/>
							</div>
						</div>

						{/* ================= DOCUMENT SERVICE ================= */}
						<div className="border-t border-gray-200 pt-8">
							<div className="mb-5">
								<h2 className="text-lg font-semibold text-gray-900">
									Document Service
								</h2>

								<p className="text-sm text-gray-500 mt-1">
									Select the document you
									want to request.
								</p>
							</div>

							<div className="space-y-4">
								<Controller
									name="barangay_document_setting_id"
									control={control}
									render={() => (
										<TextField
											{...register(
												"barangay_document_setting_id"
											)}
											select
											label="Document Type"
											fullWidth
											value={
												getValues(
													"barangay_document_setting_id"
												) ??
												""
											}
											onChange={(
												e
											) => {
												setValue(
													"barangay_document_setting_id",
													e
														.target
														.value
												);

												setValue(
													"purpose",
													""
												);

												const ds =
													documentSettings.filter(
														(
															d
														) =>
															d.barangay_document_setting_id ===
															e
																.target
																.value
													)[0];

												setDocumentSetting(
													ds
												);

												setFee(
													ds.fee
												);

												setOtherRequirements(
													ds.other_requirements
												);
											}}
										>
											{documentSettings.map(
												(
													document
												) => (
													<MenuItem
														key={
															document.barangay_document_setting_id
														}
														value={
															document.barangay_document_setting_id
														}
													>
														{
															document
																.barangay_document_settings
																.name
														}
													</MenuItem>
												)
											)}
										</TextField>
									)}
								/>

								{/* BUSINESS */}
								{documentSetting?.document_type_id ===
									2 && (
									<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
										<TextField
											{...register(
												"nature_of_business"
											)}
											label="Nature of Business"
											fullWidth
										/>

										<TextField
											{...register(
												"business_name"
											)}
											label="Business Name"
											fullWidth
										/>

										<TextField
											{...register(
												"business_location"
											)}
											label="Business Location"
											fullWidth
										/>
									</div>
								)}

								{/* PURPOSE */}
								{documentSetting?.document_type_id !==
									2 && (
									<TextField
										{...register(
											"purpose"
										)}
										label="Purpose"
										fullWidth
										placeholder="Enter your purpose"
									/>
								)}

								{/* CLAIM DATE */}
								<div>
									<input
										type="hidden"
										{...register(
											"claim_date"
										)}
										value={
											claimDateValue
										}
									/>

									<LocalizationProvider
										dateAdapter={
											AdapterDayjs
										}
									>
										<MobileDateTimePicker
											label="Expected Claim Date and Time"
											value={
												claimDateValue
											}
											onChange={(
												newValue
											) => {
												setClaimDateValue(
													newValue
												);

												setValue(
													"claim_date",
													newValue
												);
											}}
											renderInput={(
												params
											) => (
												<TextField
													fullWidth
													{...params}
												/>
											)}
										/>
									</LocalizationProvider>
								</div>
							</div>
						</div>

						{/* ================= REQUIREMENTS ================= */}
						<div className="border-t border-gray-200 pt-8">
							<div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
								<div>
									<h2 className="text-lg font-semibold text-gray-900">
										Requirements
									</h2>

									<p className="text-sm text-gray-500 mt-1">
										Additional documents
										or requirements.
									</p>
								</div>

								<div className="flex-1 lg:max-w-xl">
									{!otherRequirements && (
										<div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500">
											No additional
											requirements.
										</div>
									)}

									{otherRequirements && (
										<div className="space-y-2">
											{otherRequirements
												.split(",")
												.map(
													(
														req
													) => (
														<div
															key={
																req
															}
															className="
																bg-gray-50
																border border-gray-200
																rounded-xl
																px-4 py-3
																text-sm
															"
														>
															{
																req
															}
														</div>
													)
												)}
										</div>
									)}
								</div>
							</div>
						</div>

						{/* ================= FEE ================= */}
						<div className="border-t border-gray-200 pt-8">
							<div
								className="
									bg-green-50
									border border-green-200
									rounded-2xl
									p-6
									flex items-center justify-between
								"
							>
								<div>
									<p className="text-sm text-green-700 font-medium">
										Document Fee
									</p>

									<p className="text-xs text-green-600 mt-1">
										Pay upon claiming
										your document.
									</p>
								</div>

								<input
									type="hidden"
									{...register(
										"fee"
									)}
									value={fee}
								/>

								<p className="text-3xl font-bold text-green-800">
									₱ {fee}
								</p>
							</div>
						</div>

						{/* ================= CONTACT ================= */}
						<div className="border-t border-gray-200 pt-8">
							<div className="mb-5">
								<h2 className="text-lg font-semibold text-gray-900">
									Contact Information
								</h2>

								<p className="text-sm text-gray-500 mt-1">
									Administrators may
									contact you regarding
									your request.
								</p>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<TextField
									{...register(
										"contact_number"
									)}
									label="Contact Number"
									fullWidth
									error={
										errors.contact_number
											? true
											: false
									}
									helperText={
										errors
											.contact_number
											?.message
									}
								/>

								<TextField
									{...register(
										"email"
									)}
									label="Email"
									type="email"
									fullWidth
									error={
										errors.email
											? true
											: false
									}
									helperText={
										errors.email
											?.message
									}
								/>
							</div>
						</div>

						{/* ================= ACTIONS ================= */}
						<div className="border-t border-gray-200 pt-8 flex justify-end">
							<button
								type="submit"
								disabled={
									!getValues(
										"barangay_document_setting_id"
									)
								}
								className={`
									px-6 py-3
									rounded-xl
									font-semibold
									transition-all duration-200
									${
										!getValues(
											"barangay_document_setting_id"
										)
											? "bg-gray-100 text-gray-400 cursor-not-allowed"
											: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
									}
								`}
							>
								Send Request
							</button>
						</div>
					</div>
				</form>
			</div>
		)}

		{/* ================= SUCCESS ================= */}
		{successfulSubmission && (
			<div className="w-full max-w-3xl mx-auto">
				<div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
					<p className="font-semibold text-green-700 text-lg">
						Document Request Sent
						Successfully
					</p>

					<p className="text-sm text-gray-500 mt-5">
						Your Ticket Code
					</p>

					<p className="text-4xl font-bold mt-2 tracking-wide">
						{ticketCode}
					</p>

					<div className="flex justify-center mt-5">
						<button
							type="button"
							onClick={() => {
								navigator.clipboard.writeText(
									ticketCode
								);

								setOpenModal(
									"success"
								);
							}}
							className="
								bg-blue-600
								text-white
								hover:bg-blue-700
								rounded-xl
								px-5 py-3
								font-medium
								transition-all duration-200
							"
						>
							Copy Code
						</button>
					</div>

					<p className="text-sm text-gray-500 mt-6">
						Use this code to track your
						request in the ticket tracker.
					</p>
				</div>

				<div className="flex justify-end mt-4">
					<button
						type="button"
						onClick={() =>
							window.location.reload()
						}
						className="
							bg-gray-900
							text-white
							hover:bg-black
							rounded-xl
							px-5 py-3
							font-medium
							transition-all duration-200
						"
					>
						Request Another Document
					</button>
				</div>
			</div>
		)}

		<ConfirmModal
			isOpen={openModal === "confirm"}
			closeModal={setOpenModal}
			title={"Confirm Send Request"}
			message={
				"Make sure to review your form before sending your request. Confirm send request?"
			}
			callback={submitCallback}
		/>

		<SuccessModal
			isOpen={openModal === "success"}
			closeModal={setOpenModal}
			title={"Ticket Code Copied"}
			message="Ticket code has been copied to clipboard"
		/>

		<ErrorModal
			isOpen={openModal === "error"}
			closeModal={setOpenModal}
			title="Submission Error"
			message={errorMessage}
		/>
	</section>
);
};

export default RequestDocument;
