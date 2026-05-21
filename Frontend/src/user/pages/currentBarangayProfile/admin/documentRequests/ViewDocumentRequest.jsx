import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import TextField from "@mui/material/TextField";
import { MenuItem, Button, Checkbox, FormControlLabel } from "@mui/material";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";

import * as z from "zod";

import Loader from "../../../../components/Loading/Loader";
import SuccessModal from "../../../../components/Modal/SuccessModal";

import useResidentStore from "../../../../residentStore";
import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";
import { axios } from "../../../../../config/constants";
import { ChevronLeftIcon, EllipsisVerticalIcon, PencilSquareIcon } from "@heroicons/react/24/outline";

import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

import { paymentStatus } from "../../../../components/Pills/paymentStatus";
import { requestStatus } from "../../../../components/Pills/requestStatus";

import GeneratePDF from "./GeneratePDF";

const ViewDocumentRequest = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const { barangay_document_request_id } = useParams();

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(false);
	const [openModal, setOpenModal] = useState("");
	const [successTitle, setSuccessTitle] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const [documentRequest, setDocumentRequest] = useState({});
	const documentRequestRef = useRef(null);
	const [whateverPurpose, setWhateverPurpose] = useState(false);
	const [hasDerogatory, setHasDerogatory] = useState(false);

	// DIALOGS
	const [openPaymentStatusModal, setOpenPaymentStatusModal] = useState(false);
	const [openRequestStatusModal, setOpenRequestStatusModal] = useState(false);
	const [openPersonalInformationModal, setOpenPersonalInformationModal] = useState(false);
	const [openDocumentInformationModal, setOpenDocumentInformationModal] = useState(false);

	const paymentStatusFieldRef = useRef(null);
	const [willPay, setWillPay] = useState(false);
	const [currentPayDate, setCurrentPayDate] = useState();
	const orNumberRef = useRef(null);

	const updatePaymentStatus = async () => {
		try {
			let data = { payment_status: +paymentStatusFieldRef.current.value };
			handleClosePaymentStatusModal();

			if (+data.payment_status === 3) {
				data.paid_at = dayjs(currentPayDate).format("YYYY-MM-DD");
				data.or_number = orNumberRef.current.value;
			}

			await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/${documentRequest.barangay_document_request_id}/paymentstatus`,
				data,
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
					},
				}
			);
			setDocumentRequest((prev) => ({ ...prev, ...data }));
			setSuccessTitle("Payment Status Updated");
			setSuccessMessage("Successfully updated payment status");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			alert("An error occured. Please try again later.");
			console.log(responseError);
			setIsLoading(false);
		}
	};

	const handleClosePaymentStatusModal = () => {
		setOpenPaymentStatusModal(false);
	};

	//REQUEST STATUS
	const requestStatusFieldRef = useRef(null);
	const remarksFieldRef = useRef(null);

	const [currentIssueDate, setCurrentIssueDate] = useState();
	const [willDisapprove, setWillDisapprove] = useState(false);
	const [willIssue, setWillIssue] = useState(false);
	const updateRequestStatus = async () => {
		try {
			let data = { request_status: +requestStatusFieldRef.current.value };
			handleCloseRequestStatusModal();

			if (+data.request_status === 3) {
				data.issued_at = dayjs(currentIssueDate).format("YYYY-MM-DD");
			}

			if (+data.request_status === 4) {
				data.remarks = remarksFieldRef.current.value;
			}

			await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/${documentRequest.barangay_document_request_id}/requeststatus`,
				data,
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
					},
				}
			);
			setDocumentRequest((prev) => ({ ...prev, request_status: data.request_status, remarks: data.remarks }));
			if (+data.request_status === 3) {
				setDocumentRequest((prev) => ({ ...prev, issued_at: dayjs(currentIssueDate).format("YYYY-MM-DD") }));
			}
			setSuccessTitle("Request Status Updated");
			setSuccessMessage("Successfully updated request status");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			// const responseError = error.response.data.error.msg ?? error.response.data;
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setIsLoading(false);
		}
	};

	const handleCloseRequestStatusModal = () => {
		setOpenRequestStatusModal(false);
	};

	// PERSONAL INFORMATION
	const fullNameFieldRef = useRef(null);
	const homeAddressFieldRef = useRef(null);
	const [currentBirthdate, setCurrentBirthdate] = useState();
	const ageFieldRef = useRef(null);
	const civilStatusFieldRef = useRef(null);
	const genderFieldRef = useRef(null);
	const contactNumberFieldRef = useRef(null);

	const updatePersonalInformation = async () => {
		try {
			const data = {
				full_name: fullNameFieldRef.current.value,
				home_address: homeAddressFieldRef.current.value,
				age: ageFieldRef.current.value,
				birthdate: dayjs(currentBirthdate).format("YYYY-MM-DD"),
				civil_status: civilStatusFieldRef.current.value,
				gender: genderFieldRef.current.value,
				contact_number: contactNumberFieldRef.current.value,
			};
			console.log(data);
			setOpenPersonalInformationModal(false);

			await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/${documentRequest.barangay_document_request_id}/personalinformation`,
				data,
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
					},
				}
			);
			setDocumentRequest((prev) => ({ ...prev, ...data }));
			setSuccessTitle("Personal Information Updated");
			setSuccessMessage("Successfully updated personal information");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			alert("An error occured. Please try again later.");
			console.log(responseError);
			setIsLoading(false);
		}
	};

	// DOCUMENT INFORMATION
	const purposeFieldRef = useRef(null);
	const natureOfBusinessFieldRef = useRef(null);
	const businessNameFieldRef = useRef(null);
	const businessAddressFieldRef = useRef(null);
	const capturedFeeFieldRef = useRef(null);

	const updateDocumentInformation = async () => {
		try {
			let finalizedPurpose = "";

			//If business permit
			if (documentRequest?.barangay_document_settings?.barangay_document_settings?.document_type_id === 2) {
				finalizedPurpose = `${natureOfBusinessFieldRef.current.value}|${businessNameFieldRef.current.value}|${businessAddressFieldRef.current.value}`;
			} else {
				finalizedPurpose = purposeFieldRef.current.value;
			}

			const data = {
				purpose: finalizedPurpose,
				captured_fee: +capturedFeeFieldRef.current.value,
			};
			console.log(data);
			setOpenDocumentInformationModal(false);

			await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/${documentRequest.barangay_document_request_id}/documentinformation`,
				data,
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
					},
				}
			);
			setDocumentRequest((prev) => ({ ...prev, ...data }));
			setSuccessTitle("Document Information Updated");
			setSuccessMessage("Successfully updated document information");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			alert("An error occured. Please try again later.");
			console.log(responseError);
			setIsLoading(false);
		}
	};

	const fetchBarangayDocumentRequest = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/${barangay_document_request_id}`);
		setDocumentRequest(res.data);
		setCurrentBirthdate(dayjs(res.data.birthdate));
		setCurrentIssueDate(!res.data.issued_at ? dayjs() : res.data.issued_at);
		documentRequestRef.current = res.data;
		window.scroll(0, 0);
		setFetchLoading(false);
	}, [resident.role.barangay.barangay_id, barangay_document_request_id]);

	// Get Document Request
	useEffect(() => {
		if (barangay_document_request_id) {
			fetchBarangayDocumentRequest();
		}
	}, [fetchBarangayDocumentRequest, barangay_document_request_id]);

	return (
		<section className="lg:mr-4 gap-3 grid grid-cols-1 lg:grid-cols-4">
			{isLoading && <Loader message="Updating Document Settings"></Loader>}
			{fetchLoading && <Loader message="Initializing"></Loader>}
			<div className="col-span-1 lg:col-span-2 space-y-3">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="flex justify-between items-center pb-2 mb-2">
						<div className="flex items-center space-x-3 ">
							<Link to="/documentrequests">
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<div>
								<h1 className="text-lg font-bold">View Document Request</h1>
							</div>
						</div>
						<Menu as="div" className="relative">
							<Float
								offset={8}
								placement="left-start"
								enter="transition ease-out duration-100"
								enterFrom="transform opacity-0 scale-95"
								enterTo="transform opacity-100 scale-100"
								leave="transition ease-in duration-75"
								leaveFrom="transform opacity-100 scale-100"
								leaveTo="transform opacity-0 scale-95"
								arrow
							>
								<Menu.Button className="transition-all p-2 rounded-full hover:bg-gray-400/10 text-gray-700 text-center flex items-center">
									<EllipsisVerticalIcon className="h-5 w-5"></EllipsisVerticalIcon>
								</Menu.Button>
								<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none w-[210px]">
									<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
									<div className="relative bg-white rounded-md  overflow-hidden">
										<Menu.Item>
											<button
												onClick={() => {
													//Initialize request status
													if (+documentRequest.request_status !== 3) {
														setWillIssue(false);
													} else {
														setWillIssue(true);
													}
													if (+documentRequest.request_status !== 4) {
														setWillDisapprove(false);
													} else {
														setWillDisapprove(true);
													}
													setOpenRequestStatusModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Request Status</p>
											</button>
										</Menu.Item>
										<Menu.Item>
											<button
												onClick={() => {
													// Initialize payment request
													if (+documentRequest.payment_status !== 3) {
														setWillPay(false);
													} else {
														setWillPay(true);
													}
													setOpenPaymentStatusModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Payment Status</p>
											</button>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Float>
						</Menu>
					</div>
					<div className="space-y-3 divide-y-2">
						<div className="flex justify-between">
							<p className="text-sm text-gray-600 ">Document Request ID </p>
							<p className="text-sm font-medium">DR0{documentRequest.barangay_document_request_id} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Ticket Code </p>
							<p className="text-sm font-medium">{documentRequest.ticket_code} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Document Type </p>
							<p className="text-sm font-semibold">{documentRequest?.barangay_document_settings?.barangay_document_settings?.name} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Request Date </p>
							<p className="text-sm font-medium">{dayjs(documentRequest.created_at).format("MMMM D, YYYY h:mm A")} </p>
						</div>

						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Expected Claim Date </p>
							<p className="text-sm font-medium">{dayjs(documentRequest.claim_date).format("MMMM D, YYYY h:mm A")} </p>
						</div>

						<div className="pt-3">
							<div className="flex justify-between mb-2 ">
								<p className="text-sm text-gray-600 ">Request Status </p>
								<p className="text-sm font-medium">{requestStatus[documentRequest.request_status]} </p>
							</div>
						</div>
						<div className="pt-3">
							<div className="flex justify-between mb-2">
								<p className="text-sm text-gray-600 ">Payment Status </p>
								<p className="text-sm font-medium">{paymentStatus[documentRequest.payment_status]} </p>
							</div>
						</div>
						{+documentRequest.payment_status === 3 && (
							<div className="pt-3">
								<div className="flex justify-between mb-2">
									<p className="text-sm text-gray-600 ">Official Receipt (OR) Number </p>
									<p className="text-sm font-medium">
										{documentRequest.or_number === 0 || !documentRequest.or_number ? "---" : documentRequest.or_number}{" "}
									</p>
								</div>
							</div>
						)}

						<div className="pt-3">
							<div className="flex justify-between mb-2 ">
								<p className="text-sm text-gray-600 ">Date Issued </p>
								<p className="text-sm font-medium">
									{documentRequest.issued_at ? dayjs(documentRequest.issued_at).format("MMMM D, YYYY") : "NOT ISSUED"}
								</p>
							</div>
						</div>
						<div className="pt-3">
							<div className="flex justify-between mb-2 ">
								<p className="text-sm text-gray-600 ">Date Paid </p>
								<p className="text-sm font-medium">{documentRequest.paid_at ? dayjs(documentRequest.paid_at).format("MMMM D, YYYY") : "---"}</p>
							</div>
						</div>
						{+documentRequest.request_status === 4 && (
							<div className="pt-3">
								<div className="flex justify-between mb-2 ">
									<p className="text-sm text-gray-600 ">Remarks </p>
									<p className="text-sm font-medium">{!documentRequest.remarks ? "NO REMARKS" : documentRequest.remarks} </p>
								</div>
							</div>
						)}
					</div>
				</div>
				<div className="bg-white px-2 py-5 md:px-5 rounded-lg shadow-sm">
					<div className="mb-4 flex justify-between items-center">
						<h2 className="text-lg font-bold">Personal Information</h2>
						<Menu as="div" className="relative">
							<Float
								offset={8}
								placement="left-start"
								enter="transition ease-out duration-100"
								enterFrom="transform opacity-0 scale-95"
								enterTo="transform opacity-100 scale-100"
								leave="transition ease-in duration-75"
								leaveFrom="transform opacity-100 scale-100"
								leaveTo="transform opacity-0 scale-95"
								arrow
							>
								<Menu.Button className="transition-all p-2 rounded-full hover:bg-gray-400/10 text-gray-700 text-center flex items-center">
									<EllipsisVerticalIcon className="h-5 w-5"></EllipsisVerticalIcon>
								</Menu.Button>
								<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none w-[190px]">
									<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
									<div className="relative bg-white rounded-md  overflow-hidden">
										<Menu.Item>
											<button
												onClick={() => {
													setOpenPersonalInformationModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Personal Info</p>
											</button>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Float>
						</Menu>
					</div>
					<div className="space-y-3 divide-y-2">
						<div className="flex justify-between">
							<p className="text-sm text-gray-600 ">Full Name </p>
							<p className="text-sm font-medium">{documentRequest.full_name} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Home Address </p>
							<p className="text-sm font-medium">{documentRequest.home_address} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Birthdate </p>
							<p className="text-sm font-medium">{dayjs(documentRequest?.birthdate).format("MMMM D, YYYY")} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Age </p>
							<p className="text-sm font-medium">{documentRequest?.age} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Gender </p>
							<p className="text-sm font-medium">{documentRequest?.gender === "M" ? "Male" : "Female"} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Civil Status </p>
							<p className="text-sm font-medium">
								{documentRequest?.civil_status === "S" ? "Single" : documentRequest?.civil_status === "M" ? "Married" : "Widowed"}
							</p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Contact Number/s </p>
							<p className="text-sm font-medium">{documentRequest.contact_number} </p>
						</div>
						{documentRequest.email && (
							<div className="flex justify-between pt-3">
								<p className="text-sm text-gray-600 ">Email </p>
								<p className="text-sm font-medium">{documentRequest.email} </p>
							</div>
						)}
					</div>
				</div>
			</div>
			<div className="col-span-1 lg:col-span-2 space-y-3">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="mb-4 flex justify-between items-center">
						<h2 className="text-lg font-bold">Document Information</h2>
						<Menu as="div" className="relative">
							<Float
								offset={8}
								placement="left-start"
								enter="transition ease-out duration-100"
								enterFrom="transform opacity-0 scale-95"
								enterTo="transform opacity-100 scale-100"
								leave="transition ease-in duration-75"
								leaveFrom="transform opacity-100 scale-100"
								leaveTo="transform opacity-0 scale-95"
								arrow
							>
								<Menu.Button className="transition-all p-2 rounded-full hover:bg-gray-400/10 text-gray-700 text-center flex items-center">
									<EllipsisVerticalIcon className="h-5 w-5"></EllipsisVerticalIcon>
								</Menu.Button>
								<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none w-[210px]">
									<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
									<div className="relative bg-white rounded-md  overflow-hidden">
										<Menu.Item>
											<button
												onClick={() => {
													setOpenDocumentInformationModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Document Info</p>
											</button>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Float>
						</Menu>
					</div>
					<div className="space-y-3 divide-y-2">
						{documentRequest?.barangay_document_settings?.barangay_document_settings?.document_type_id !== 2 && (
							<div className="flex justify-between">
								<p className="text-sm text-gray-600 ">Purpose </p>
								<p className="text-sm font-medium">{documentRequest.purpose} </p>
							</div>
						)}

						{documentRequest?.barangay_document_settings?.barangay_document_settings?.document_type_id === 2 && (
							<>
								<div className="flex justify-between ">
									<p className="text-sm text-gray-600 ">Nature of Business </p>
									<p className="text-sm font-medium">{documentRequest.purpose.split("|")[0]} </p>
								</div>
								<div className="flex justify-between pt-3">
									<p className="text-sm text-gray-600 ">Business Name </p>
									<p className="text-sm font-medium">{documentRequest.purpose.split("|")[1]} </p>
								</div>
								<div className="flex justify-between pt-3">
									<p className="text-sm text-gray-600 ">Business Address </p>
									<p className="text-sm font-medium">{documentRequest.purpose.split("|")[2]} </p>
								</div>
							</>
						)}

						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Captured Fee </p>
							<p className="text-sm font-medium">₱ {documentRequest.captured_fee} </p>
						</div>
					</div>
				</div>
				{+documentRequest?.barangay_document_settings?.document_type_id !== 4 && (
					<div className="bg-white px-2 py-5 md:px-5 rounded-lg shadow-sm">
						<div className="mb-4">
							<h2 className="text-lg font-bold">Document Preview</h2>
						</div>
						<div className="mb-4 ">
							{documentRequest?.barangay_document_settings?.document_type_id !== 2 && (
								<FormControlLabel
									control={
										<Checkbox
											value={false}
											onChange={(e) => {
												setWhateverPurpose((checked) => !checked);
											}}
										></Checkbox>
									}
									labelPlacement="end"
									label={`Set purpose to whatever legal purpose.`}
								/>
							)}
							{/* If barangay clearance */}
							{documentRequest?.barangay_document_settings?.document_type_id === 1 && (
								<div className="mb-4 ">
									<FormControlLabel
										control={
											<Checkbox
												value={false}
												onChange={(e) => {
													setHasDerogatory((checked) => !checked);
												}}
											></Checkbox>
										}
										labelPlacement="end"
										label={`Has derogatory record.`}
									/>
								</div>
							)}
						</div>

						<GeneratePDF details={documentRequest} barangay={barangay} whateverPurpose={whateverPurpose} hasDerogatory={hasDerogatory} />
					</div>
				)}

				<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
			</div>
			{/* Update Payment Status */}
			<Dialog open={openPaymentStatusModal} onClose={handleClosePaymentStatusModal} maxWidth={"xs"}>
				<DialogTitle>Update Payment Status</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the document's payment status.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							select
							name="payment_status"
							size="large"
							inputProps={{ ref: paymentStatusFieldRef }}
							label="Payment Status"
							defaultValue={documentRequest.payment_status}
							onChange={(e) => {
								if (e.target.value === "3") {
									setWillPay(true);
								} else {
									setWillPay(false);
								}
								paymentStatusFieldRef.current.value = e.target.value;
							}}
							fullWidth
						>
							<MenuItem value="1">
								<p>PENDING</p>
							</MenuItem>
							<MenuItem value="2">
								<p>UNPAID</p>
							</MenuItem>
							<MenuItem value="3">
								<p>PAID</p>
							</MenuItem>
							<MenuItem value="4">
								<p>FREE</p>
							</MenuItem>
							<MenuItem value="5">
								<p>VOID</p>
							</MenuItem>
						</TextField>
						{willPay && (
							<>
								<LocalizationProvider dateAdapter={AdapterDayjs}>
									<DesktopDatePicker
										label="Date of Payment"
										inputFormat="MM/DD/YYYY"
										value={currentPayDate}
										onChange={(newValue) => {
											setCurrentPayDate(newValue);
										}}
										renderInput={(params) => <TextField fullWidth className="col-span-1" {...params} />}
									/>
								</LocalizationProvider>

								<TextField
									name="or_number"
									size="large"
									type="number"
									inputProps={{ ref: orNumberRef }}
									label="Official Receipt (OR) Number"
									defaultValue={documentRequest.or_number}
									onChange={(e) => {
										orNumberRef.current.value = e.target.value;
									}}
									fullWidth
								></TextField>
							</>
						)}
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleClosePaymentStatusModal}>Cancel</Button>
					<Button className="font-medium" onClick={updatePaymentStatus}>
						Update
					</Button>
				</DialogActions>
			</Dialog>
			{/* Update Request Status */}
			<Dialog open={openRequestStatusModal} onClose={handleCloseRequestStatusModal} maxWidth={"xs"}>
				<DialogTitle>Update Request Status</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the document's request status.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							select
							name="request_status"
							size="large"
							inputProps={{ ref: requestStatusFieldRef }}
							label="Request Status"
							defaultValue={documentRequest.request_status}
							onChange={(e) => {
								if (e.target.value === "3") {
									setWillIssue(true);
								} else {
									setWillIssue(false);
								}

								if (e.target.value === "4") {
									setWillDisapprove(true);
								} else {
									setWillDisapprove(false);
								}
								requestStatusFieldRef.current.value = e.target.value;
							}}
							fullWidth
						>
							<MenuItem value="1">
								<p>PENDING</p>
							</MenuItem>
							<MenuItem value="2">
								<p>APPROVED</p>
							</MenuItem>
							<MenuItem value="3">
								<p>ISSUED</p>
							</MenuItem>
							<MenuItem value="4">
								<p>DISAPPROVED</p>
							</MenuItem>
						</TextField>
						{willDisapprove && (
							<TextField
								name="remarks"
								size="large"
								inputProps={{ ref: remarksFieldRef }}
								label="Reason"
								defaultValue={documentRequest.remarks}
								placeholder="State the reason"
								onChange={(e) => {
									remarksFieldRef.current.value = e.target.value;
								}}
								fullWidth
							></TextField>
						)}
						{willIssue && (
							<>
								<LocalizationProvider dateAdapter={AdapterDayjs}>
									<DesktopDatePicker
										label="Date of Issuance"
										inputFormat="MM/DD/YYYY"
										value={currentIssueDate}
										onChange={(newValue) => {
											setCurrentIssueDate(newValue);
										}}
										renderInput={(params) => <TextField fullWidth className="col-span-1" {...params} />}
									/>
								</LocalizationProvider>
							</>
						)}
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseRequestStatusModal}>Cancel</Button>
					<Button className="font-medium" onClick={updateRequestStatus}>
						Update
					</Button>
				</DialogActions>
			</Dialog>
			{/* Update Personal Information Modal */}
			<Dialog
				open={openPersonalInformationModal}
				onClose={() => {
					setOpenPersonalInformationModal(false);
				}}
				maxWidth={"xs"}
			>
				<DialogTitle>Update Personal Information</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the document's personal information.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							name="full_name"
							size="large"
							inputProps={{ ref: fullNameFieldRef }}
							label="Full Name"
							defaultValue={documentRequest.full_name}
							onChange={(e) => {
								fullNameFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
						<TextField
							name="home_address"
							size="large"
							inputProps={{ ref: homeAddressFieldRef }}
							label="Home Address"
							defaultValue={documentRequest.home_address}
							onChange={(e) => {
								homeAddressFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
						<div className="grid grid-cols-2 gap-3">
							<LocalizationProvider dateAdapter={AdapterDayjs}>
								<DesktopDatePicker
									label="Birthdate"
									inputFormat="MM/DD/YYYY"
									value={currentBirthdate}
									onChange={(newValue) => {
										setCurrentBirthdate(newValue);
									}}
									renderInput={(params) => <TextField fullWidth className="col-span-1" {...params} />}
								/>
							</LocalizationProvider>
							<TextField
								name="age"
								size="large"
								inputProps={{ ref: ageFieldRef }}
								label="Age"
								defaultValue={documentRequest.age}
								onChange={(e) => {
									ageFieldRef.current.value = e.target.value;
								}}
								fullWidth
							></TextField>
						</div>
						<div className="grid grid-cols-2 gap-3">
							<TextField
								select
								name="gender"
								size="large"
								label="Gender"
								className="col-span-1"
								inputProps={{ ref: genderFieldRef }}
								defaultValue={documentRequest.gender}
								onChange={(e) => {
									genderFieldRef.current.value = e.target.value;
								}}
								fullWidth
							>
								<MenuItem value="M">
									<p>Male</p>
								</MenuItem>
								<MenuItem value="F">
									<p>Female</p>
								</MenuItem>
							</TextField>
							<TextField
								select
								name="civil_status"
								size="large"
								label="Civil Status"
								className="col-span-1"
								inputProps={{ ref: civilStatusFieldRef }}
								defaultValue={documentRequest.civil_status}
								onChange={(e) => {
									civilStatusFieldRef.current.value = e.target.value;
								}}
								fullWidth
							>
								<MenuItem value="S">
									<p>Single</p>
								</MenuItem>
								<MenuItem value="M">
									<p>Married</p>
								</MenuItem>
								<MenuItem value="W">
									<p>Widowed</p>
								</MenuItem>
							</TextField>
						</div>
						<TextField
							name="contact_number"
							size="large"
							inputProps={{ ref: contactNumberFieldRef }}
							label="Contact Number/s"
							defaultValue={documentRequest.contact_number}
							onChange={(e) => {
								contactNumberFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
					</div>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setOpenPersonalInformationModal(false);
						}}
					>
						Cancel
					</Button>
					<Button className="font-medium" onClick={updatePersonalInformation}>
						Update
					</Button>
				</DialogActions>
			</Dialog>
			{/* Update Document Information */}
			<Dialog
				open={openDocumentInformationModal}
				onClose={() => {
					setOpenDocumentInformationModal(false);
				}}
				maxWidth={"xs"}
			>
				<DialogTitle>Update Document Information</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the document's personal information.
					</DialogContentText>
					<div className="space-y-5">
						{documentRequest?.barangay_document_settings?.barangay_document_settings?.document_type_id === 2 && (
							<>
								<TextField
									name="nature_of_business"
									size="large"
									inputProps={{ ref: natureOfBusinessFieldRef }}
									label="Nature of Business"
									defaultValue={documentRequest.purpose.split("|")[0]}
									onChange={(e) => {
										natureOfBusinessFieldRef.current.value = e.target.value;
									}}
									fullWidth
								></TextField>
								<TextField
									name="business_name"
									size="large"
									inputProps={{ ref: businessNameFieldRef }}
									label="Business Name"
									defaultValue={documentRequest.purpose.split("|")[1]}
									onChange={(e) => {
										businessNameFieldRef.current.value = e.target.value;
									}}
									fullWidth
								></TextField>
								<TextField
									name="business_address"
									size="large"
									inputProps={{ ref: businessAddressFieldRef }}
									label="Business Address"
									defaultValue={documentRequest.purpose.split("|")[2]}
									onChange={(e) => {
										businessAddressFieldRef.current.value = e.target.value;
									}}
									fullWidth
								></TextField>
							</>
						)}

						{documentRequest?.barangay_document_settings?.barangay_document_settings?.document_type_id !== 2 && (
							<>
								<TextField
									name="purpose"
									size="large"
									inputProps={{ ref: purposeFieldRef }}
									label="Purpose"
									defaultValue={documentRequest.purpose}
									onChange={(e) => {
										purposeFieldRef.current.value = e.target.value;
									}}
									fullWidth
								></TextField>
								{/* <button onClick={}>Set to "whatever legal purpose"</button> */}
							</>
						)}

						<TextField
							name="captured_fee"
							size="large"
							type="number"
							inputProps={{ ref: capturedFeeFieldRef }}
							label="Captured Fee"
							defaultValue={documentRequest.captured_fee}
							onChange={(e) => {
								capturedFeeFieldRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
					</div>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setOpenDocumentInformationModal(false);
						}}
					>
						Cancel
					</Button>
					<Button className="font-medium" onClick={updateDocumentInformation}>
						Update
					</Button>
				</DialogActions>
			</Dialog>
		</section>
	);
};

export default ViewDocumentRequest;
