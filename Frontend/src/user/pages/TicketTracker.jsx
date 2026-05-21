import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import Loader from "../components/Loading/Loader";

import { axios } from "../../config/constants";
import { FaceFrownIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

import hideText from "hide-text";
import dayjs from "dayjs";
import { requestStatus } from "../components/Pills/requestStatus";

const schema = z.object({
	ticket_code: z.string().min(1, { message: "Ticket Code is requied" }).trim(),
});

const TicketTracker = () => {
	const [submitLoading, setSubmitLoading] = useState(false);
	const navigate = useNavigate();
	const [found, setFound] = useState(false);
	const [searched, setSearched] = useState(false);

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

	const [isLoading, setIsLoading] = useState(false);
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const [request, setRequest] = useState({});

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			console.log(data);

			const resp = await axios.get(`/api/barangays/documentrequests/${data.ticket_code}`);
			setRequest(resp.data);
			setFound(true);
		} catch (error) {
			// alert("Not found");
			setFound(false);
		} finally {
			setIsLoading(false);
		}
	}, 150);

	const submitHandler = async (data) => {
		setIsLoading(true);
		setSearched(true);
		debouncedSubmit(data);
	};

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<section className="grid grid-cols-10 md:gap-x-3 md:mr-5">
			{isLoading && <Loader message="Searching Request"></Loader>}

			<div className="col-span-10 md:col-start-2 md:col-span-6">
				<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
					<h1 className="text-lg font-bold">Ticket Tracker</h1>
					<p className="text-sm text-gray-600 mb-3">Track the status of your request.</p>
					<form className="grid grid-cols-12 gap-3" onSubmit={handleSubmit(submitHandler)}>
						<TextField
							{...register("ticket_code")}
							type="text"
							label="Ticket Code"
							variant="outlined"
							fullWidth
							size="small"
							placeholder="Enter the ticket code"
							name="ticket_code"
							className="col-span-9"
							required
							error={errors.ticket_code ? true : false}
							helperText={errors.ticket_code?.message && errors.ticket_code?.message}
							onChange={(e) => {
								setRequest({});
								// Set did search to false
								setSearched(false);
								setValue("ticket_code", e.target.value);
								clearErrors("ticket_code");
							}}
						/>
						<button
							type="submit"
							variant="filled"
							className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 col-span-3 flex justify-center items-center text-sm text-center  cursor-pointer "
						>
							<MagnifyingGlassIcon strokeWidth={2} className="w-6 h-6"></MagnifyingGlassIcon>
						</button>
					</form>
				</div>
				{request.barangay_document_request_id && (
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
						<div className="space-y-3 divide-y-2">
							<div className="flex justify-between space-x-3">
								<p className="text-sm text-gray-600">Requested by</p>
								<p className="text-sm font-medium text-right">{hideText(request.full_name, { placeholder: "*", showLeft: 3, showRight: 2 })}</p>
							</div>
							<div className="flex justify-between space-x-3 pt-3">
								<p className="text-sm text-gray-600">Document Type</p>
								<p className="text-sm font-medium text-right">{request.barangay_document_settings.barangay_document_settings.name}</p>
							</div>
							{+request.barangay_document_settings.barangay_document_settings.document_type_id !== 2 && (
								<div className="flex justify-between space-x-3 pt-3">
									<p className="text-sm text-gray-600">Purpose</p>
									<p className="text-sm font-medium text-right">{request.purpose}</p>
								</div>
							)}
							<div className="flex justify-between space-x-3 pt-3">
								<p className="text-sm text-gray-600">Expected Claim Date and Time</p>
								<p className="text-sm font-medium text-right">{dayjs(request.claim_date).format("MMMM D, YYYY h:mm A")}</p>
							</div>
							<div className="flex justify-between space-x-3 pt-3">
								<p className="text-sm text-gray-600">Date Requested</p>
								<p className="text-sm font-medium text-right">{dayjs(request.created_at).format("MMMM D, YYYY")}</p>
							</div>
							<div className="flex justify-between space-x-3 pt-3">
								<p className="text-sm text-gray-600">Last Update</p>
								<p className="text-sm font-medium text-right">{dayjs(request.updated_at).format("MMMM D, YYYY")}</p>
							</div>
							<div className="flex justify-between space-x-3 pt-3">
								<p className="text-sm text-gray-600">Request Status</p>
								<p className="text-sm font-medium text-right">{requestStatus[request.request_status]}</p>
							</div>
							{request.request_status === 3 && (
								<>
									<div className="flex justify-between space-x-3 pt-3">
										<p className="text-sm text-gray-600">Date Issued</p>
										<p className="text-sm font-medium text-right">{dayjs(request.issued_at).format("MMMM D, YYYY")}</p>
									</div>
									<div className="flex justify-between space-x-3 pt-3">
										<p className="text-sm text-gray-600">Valid Until</p>
										<p className="text-sm font-medium text-right">
											{dayjs(request.issued_at).add(request.barangay_document_settings.validity, "day").format("MMMM D , YYYY")} (
											{request.barangay_document_settings.validity}) days
										</p>
									</div>
								</>
							)}
							{request.request_status === 4 && (
								<div className="flex justify-between space-x-3 pt-3">
									<p className="text-sm text-gray-600">Remarks</p>
									<p className="text-sm font-medium text-right">{request.remarks}</p>
								</div>
							)}
						</div>
					</div>
				)}

				{!found && searched && (
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
						<div className="flex justify-center items-center my-6">
							<FaceFrownIcon className="w-16 h-16"></FaceFrownIcon>
						</div>
						<h2 className="font-medium text-center mb-1">Request Not Found.</h2>
						<p className="text-xs text-center mb-6">Request does not exist or ticket code is incorrect.</p>
					</div>
				)}
			</div>
		</section>
	);
};

export default TicketTracker;
