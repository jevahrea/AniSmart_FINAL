import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import Loader from "../../../../components/Loading/Loader";
import SuccessModal from "../../../../components/Modal/SuccessModal";

import useResidentStore from "../../../../residentStore";
import { axios } from "../../../../../config/constants";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

const schema = z.object({
	barangay_document_setting_id: z.any(),
	fee: z.any(),
	validity: z.any(),
	other_requirements: z.any(),
});

const DocumentSettings = () => {
	const resident = useResidentStore((state) => state.resident);

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(false);
	const [openModal, setOpenModal] = useState("");
	const [documentSettings, setDocumentSettings] = useState([]);

	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		control,
		setValue,
		getValues,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			console.log(formData);

			const resp = await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentsettings/${getValues("barangay_document_setting_id")}`,
				formData,
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
					},
				}
			);

			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			alert("An error occured. Please try again later.");
			console.log(responseError);
			setIsLoading(false);
		}
	}, 250);

	const submitHandler = async (data) => {
		setIsLoading(true);
		console.log(data);
		debouncedSubmit(data);
	};

	const fetchBarangayDocumentSettings = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/documentsettings/`);
		console.log(res.data);
		setDocumentSettings(res.data.data);
		setFetchLoading(false);
	}, [resident.role.barangay.barangay_id]);

	// Get Barangays list
	useEffect(() => {
		fetchBarangayDocumentSettings();
	}, [fetchBarangayDocumentSettings]);

	const changeSetting = () => {
		// console.log(selectedSetting);
		console.log("GETVALUES", getValues("barangay_document_setting_id"));
		const selectedSetting = documentSettings.find((obj) => obj.barangay_document_setting_id === getValues("barangay_document_setting_id"));
		setValue("fee", selectedSetting.fee);
		setValue("validity", selectedSetting.validity);
		setValue("other_requirements", selectedSetting.other_requirements);
	};

	return (
		<section className="lg:mr-4 gap-3 grid grid-cols-1 lg:grid-cols-3">
			{isLoading && <Loader message="Updating Document Settings"></Loader>}
			{fetchLoading && <Loader message="Initializing"></Loader>}
			<div className="col-span-1">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="flex items-center space-x-3 pb-2">
						<Link to="/documentrequests">
							<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
						</Link>
						<div>
							<h1 className="text-lg font-bold">Document Settings</h1>
							<p className="text-sm text-gray-600 ">Update requirements and fee of documents.</p>
						</div>
					</div>
				</div>
			</div>
			<form className="bg-white px-2 py-6 md:px-5 rounded-lg shadow-sm col-span-1 lg:col-span-2" onSubmit={handleSubmit(submitHandler)}>
				<div className="space-y-6 ">
					<Controller
						name="barangay_document_setting_id"
						control={control}
						render={({ field: { onChange, value } }) => (
							<TextField
								{...register("barangay_document_setting_id")}
								select
								name="barangay_document_setting_id"
								size="large"
								label="Document Type"
								value={getValues("barangay_document_setting_id") ?? ""}
								required
								error={errors.barangay_document_setting_id ? true : false}
								helperText={errors.barangay_document_setting_id?.message && errors.barangay_document_setting_id?.message}
								onChange={(e) => {
									setValue("barangay_document_setting_id", e.target.value);
									changeSetting();
								}}
								fullWidth
							>
								{documentSettings.map((document) => (
									<MenuItem key={document.barangay_document_setting_id} value={document.barangay_document_setting_id}>
										<p>{document.barangay_document_settings.name}</p>
									</MenuItem>
								))}
							</TextField>
						)}
					/>

					<Controller
						name="fee"
						control={control}
						render={({ field: { onChange, value } }) => (
							<TextField
								{...register("fee")}
								name="fee"
								size="large"
								label="Fee"
								type="number"
								value={getValues("fee") ?? ""}
								required
								error={errors.fee ? true : false}
								helperText={errors.fee?.message && errors.fee?.message}
								onChange={(e) => {
									setValue("fee", e.target.value);
								}}
								fullWidth
							></TextField>
						)}
					/>

					<Controller
						name="validity"
						control={control}
						render={({ field: { onChange, value } }) => (
							<TextField
								{...register("validity")}
								name="validity"
								size="large"
								label="Validity (in days)"
								type="number"
								value={getValues("validity") ?? ""}
								required
								error={errors.validity ? true : false}
								helperText={errors.validity?.message && errors.validity?.message}
								onChange={(e) => {
									setValue("validity", e.target.value);
								}}
								fullWidth
							></TextField>
						)}
					/>

					<div>
						<Controller
							name="other_requirements"
							control={control}
							render={({ field: { onChange, value } }) => (
								<TextField
									{...register("other_requirements")}
									name="other_requirements"
									size="large"
									multiline
									label="Other Requirements"
									value={getValues("other_requirements") ?? ""}
									error={errors.other_requirements ? true : false}
									helperText={errors.other_requirements?.message && errors.other_requirements?.message}
									onChange={(e) => {
										setValue("other_requirements", e.target.value);
									}}
									fullWidth
								></TextField>
							)}
						/>
						<p className="text-xs mt-1 text-gray-600">Separate requirements with comma (,)</p>
					</div>
				</div>
				<div className="flex justify-between items-center mt-4">
					<Link
						to={`/documentrequests`}
						className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
					>
						Cancel
					</Link>
					<button
						type="submit"
						variant="filled"
						className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer"
					>
						Save Changes
					</button>
				</div>
			</form>
			<SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title="Document Setting Updated"
				message="Successfully updated document settings"
			></SuccessModal>
		</section>
	);
};

export default DocumentSettings;
