import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import TextField from "@mui/material/TextField";
import { MenuItem, Button, Checkbox, FormControlLabel } from "@mui/material";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import ViewPDF from "../../../../components/ViewPDF";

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

import { IMAGE_HANDLER_URL } from "../../../../../config/constants";

import { blotterReportStatus } from "../../../../components/Pills/blotterReportStatus";

// import GeneratePDF from "./GeneratePDF";
const ViewBlotterRecord = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const { barangay_blotter_id } = useParams();
	const [blotterReport, setBlotterReport] = useState({});
	const [caseTypes, setCaseTypes] = useState({});

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(false);
	const [openModal, setOpenModal] = useState("");
	const [successTitle, setSuccessTitle] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const fetchPrimaryData = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/${barangay_blotter_id}`);
		const res2 = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/coveredcases`);
		setCaseTypes(res2.data.cases);
		setBlotterReport(res.data);
		// setCurrentBirthdate(dayjs(res.data.birthdate));
		// setCurrentIssueDate(!res.data.issued_at ? dayjs() : res.data.issued_at);
		// documentRequestRef.current = res.data;
		window.scroll(0, 0);

		setFetchLoading(false);
	}, [resident.role.barangay.barangay_id, barangay_blotter_id]);

	// Get Barangays list
	useEffect(() => {
		if (barangay_blotter_id) {
			fetchPrimaryData();
		}
	}, [fetchPrimaryData, barangay_blotter_id]);

	// MODALS
	const [openRequestStatusModal, setOpenRequestStatusModal] = useState(false);
	const [openCaseTypesModal, setOpenCaseTypesModal] = useState(false);
	const [openBookReferenceModal, setOpenBookReferenceModal] = useState(false);

	const caseTypeFieldRef = useRef(null);

	const updateCaseType = async () => {
		try {
			let data = { barangay_case_type_id: +caseTypeFieldRef.current.value };
			handleCloseCaseTypesModal();
			await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/${barangay_blotter_id}/casetype`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			if (data.barangay_case_type_id === "UNLABELED") {
				setBlotterReport((prev) => ({ ...prev, barangay_case_type_id: null }));
			} else {
				setBlotterReport((prev) => ({ ...prev, barangay_case_type_id: data.barangay_case_type_id }));
			}
			setSuccessTitle("Case Type Updated");
			setSuccessMessage("Successfully updated case type");
			setOpenModal("success");
			setIsLoading(false);
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setIsLoading(false);
		}
	};

	const handleCloseCaseTypesModal = () => {
		setOpenCaseTypesModal(false);
	};

	//REQUEST STATUS
	const requestStatusFieldRef = useRef(null);
	const remarksFieldRef = useRef(null);
	const [willDisapprove, setWillDisapprove] = useState(false);
	const updateRequestStatus = async () => {
		try {
			let data = { status: +requestStatusFieldRef.current.value };
			handleCloseRequestStatusModal();

			if (+data.status === 3) {
				data.remarks = remarksFieldRef.current.value;
			}

			await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/${barangay_blotter_id}/status`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});
			setBlotterReport((prev) => ({ ...prev, status: data.status, remarks: data.remarks }));
			setSuccessTitle("Report Status Updated");
			setSuccessMessage("Successfully updated report status");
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

	const bookNumberRef = useRef(null);
	const pageNumberRef = useRef(null);

	const updateBookReference = async () => {
		try {
			let data = { book_number: +bookNumberRef.current.value, page_number: +pageNumberRef.current.value };
			handleCloseBookReferenceModal();

			await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/${barangay_blotter_id}/bookreference`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});
			setBlotterReport((prev) => ({ ...prev, page_number: data.page_number, book_number: data.book_number }));
			setSuccessTitle("Book Reference Updated");
			setSuccessMessage("Successfully updated book reference");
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

	const handleCloseBookReferenceModal = () => {
		setOpenBookReferenceModal(false);
	};

	return (
		<section className="lg:mr-4 gap-3 grid grid-cols-1 lg:grid-cols-4">
			{/* {isLoading && <Loader message="Updating Document Settings"></Loader>} */}
			{fetchLoading && <Loader message="Initializing"></Loader>}
			<div className="col-span-1 lg:col-span-2 space-y-3">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="flex justify-between items-center pb-2 mb-2">
						<div className="flex items-center space-x-3 ">
							<Link to="/blotterrecords">
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<div>
								<h1 className="text-lg font-bold">View Blotter Report </h1>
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
													setOpenCaseTypesModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Case Type</p>
											</button>
										</Menu.Item>
										<Menu.Item>
											<button
												onClick={() => {
													// Initialize request status
													if (+blotterReport.status !== 3) {
														setWillDisapprove(false);
													} else {
														setWillDisapprove(true);
													}
													setOpenRequestStatusModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Report Status</p>
											</button>
										</Menu.Item>
										<Menu.Item>
											<button
												onClick={() => {
													setOpenBookReferenceModal(true);
												}}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Update Book Reference</p>
											</button>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Float>
						</Menu>
					</div>
					<div className="space-y-3 divide-y-2">
						<div className="flex justify-between">
							<p className="text-sm text-gray-600 ">Blotter Record ID </p>
							<p className="text-sm font-medium">BB{blotterReport.barangay_blotter_id} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Date Submitted </p>
							<p className="text-sm font-medium">{dayjs(blotterReport.created_at).format("MMMM D, YYYY h:mm A")} </p>
						</div>
						<div className="pt-3">
							<div className="grid grid-cols-6 mb-2 space-x-5">
								<p className="text-sm text-gray-600 col-span-1">Case Type </p>
								<p className="text-sm font-medium col-span-5 text-right">
									{blotterReport.barangay_case_type_id
										? caseTypes.find((obj) => obj.barangay_case_type_id === blotterReport.barangay_case_type_id).case +
										  " " +
										  caseTypes.find((obj) => obj.barangay_case_type_id === blotterReport.barangay_case_type_id).details
										: "UNLABELED"}{" "}
								</p>
							</div>
						</div>
						<div className="pt-3">
							<div className="flex justify-between mb-2 ">
								<p className="text-sm text-gray-600 ">Report Status </p>
								<p className="text-sm font-medium">{blotterReportStatus[blotterReport.status]} </p>
							</div>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Last Update</p>
							<p className="text-sm font-medium">{dayjs(blotterReport.updated_at).format("MMMM D, YYYY h:mm A")} </p>
						</div>

						{+blotterReport.book_number !== 0 && (
							<>
								{blotterReport.book_number && blotterReport.book_number !== 0 && (
									<div className="flex justify-between pt-3">
										<p className="text-sm text-gray-600 ">Book Reference No.</p>
										<p className="text-sm font-medium">{blotterReport.book_number} </p>
									</div>
								)}
								{blotterReport.book_number && blotterReport.book_number !== 0 && (
									<div className="flex justify-between pt-3">
										<p className="text-sm text-gray-600 ">Page Reference No.</p>
										<p className="text-sm font-medium">{blotterReport.page_number} </p>
									</div>
								)}
							</>
						)}

						{blotterReport.remarks && +blotterReport.status === 3 && (
							<div className="pt-3">
								<div className="flex justify-between mb-2 ">
									<p className="text-sm text-gray-600 ">Remarks</p>
									<p className="text-sm font-medium">{blotterReport.remarks} </p>
								</div>
							</div>
						)}
					</div>
				</div>
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="mb-4 flex justify-between items-center">
						<h2 className="text-lg font-bold">Incident Details</h2>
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
											<Link
												to={`/blotterrecords/${barangay_blotter_id}/narrative`}
												className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
											>
												<PencilSquareIcon className="h-4"></PencilSquareIcon>
												<p className="text-sm">Generate Narrative</p>
											</Link>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Float>
						</Menu>
					</div>
					<div className="space-y-3 divide-y-2">
						<div className="flex justify-between">
							<p className="text-sm text-gray-600 ">Complainants </p>
							<p className="text-sm font-medium">{blotterReport.complainants} </p>
						</div>
						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Respondents </p>
							<p className="text-sm font-medium">{blotterReport.respondents} </p>
						</div>

						{blotterReport.witnesses && (
							<div className="flex justify-between pt-3">
								<p className="text-sm text-gray-600 ">Witnesses </p>
								<p className="text-sm font-medium">{blotterReport.witnesses} </p>
							</div>
						)}

						<div className="flex justify-between pt-3">
							<p className="text-sm text-gray-600 ">Incident Information</p>
							<p className="text-sm font-medium">{dayjs(blotterReport.incident_date).format("MMMM D, YYYY h:mm A")} </p>
						</div>
						<div className=" pt-3">
							<p className="text-sm text-gray-600 ">Incident Details </p>
							<p className="text-sm font-medium">{blotterReport.incident_details} </p>
						</div>
						<div className=" pt-3">
							<p className="text-sm text-gray-600 ">Incident Location </p>
							<p className="text-sm font-medium">{blotterReport.incident_location} </p>
						</div>
					</div>
				</div>
			</div>
			{blotterReport.evidence_link && (
				<div className="col-span-1 lg:col-span-2 bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm w-full">
					<div className="mb-4">
						<h2 className="text-lg font-bold">Uploaded Evidence</h2>
					</div>
					<div className="w-full viewpdfcontainer">
						<ViewPDF url={`${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/blotter/${blotterReport.evidence_link}`}></ViewPDF>
						<div className="mt-2 justify-center flex">
							<a
								target={"_blank"}
								rel="noreferrer"
								download={true}
								href={`${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/blotter/${blotterReport.evidence_link}`}
								className="m-6 transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 cursor-pointer"
							>
								Download PDF
							</a>
						</div>
					</div>
				</div>
			)}

			{/* Update Case Type */}
			<Dialog open={openCaseTypesModal} onClose={handleCloseCaseTypesModal} maxWidth={"xs"}>
				<DialogTitle>Update Case Type</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the blotter report's case type.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							select
							name="request_status"
							size="large"
							inputProps={{ ref: caseTypeFieldRef }}
							label="Report Status"
							defaultValue={blotterReport.barangay_case_type_id ? blotterReport.barangay_case_type_id : "UNLABELED"}
							onChange={(e) => {
								caseTypeFieldRef.current.value = e.target.value;
							}}
							fullWidth
						>
							<MenuItem value="UNLABELED">
								<p>UNLABELED</p>
							</MenuItem>
							{caseTypes.length > 0 &&
								caseTypes.map((c) => (
									<MenuItem key={c.barangay_case_type_id} value={c.barangay_case_type_id}>
										<p>
											{c.case} {c.details}
										</p>
									</MenuItem>
								))}
						</TextField>
						{willDisapprove && (
							<TextField
								name="remarks"
								size="large"
								inputProps={{ ref: remarksFieldRef }}
								label="Reason"
								defaultValue={blotterReport.remarks}
								placeholder="State the reason"
								onChange={(e) => {
									remarksFieldRef.current.value = e.target.value;
								}}
								fullWidth
							></TextField>
						)}
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseCaseTypesModal}>Cancel</Button>
					<Button className="font-medium" onClick={updateCaseType}>
						Update
					</Button>
				</DialogActions>
			</Dialog>

			{/* Update Request Status */}
			<Dialog open={openRequestStatusModal} onClose={handleCloseRequestStatusModal} maxWidth={"xs"}>
				<DialogTitle>Update Report Status</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the report's status.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							select
							name="request_status"
							size="large"
							inputProps={{ ref: requestStatusFieldRef }}
							label="Report Status"
							defaultValue={blotterReport.status}
							onChange={(e) => {
								if (e.target.value === "3") {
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
								<p>VERIFIED</p>
							</MenuItem>
							<MenuItem value="3">
								<p>FALSE REPORT</p>
							</MenuItem>
						</TextField>
						{willDisapprove && (
							<TextField
								name="remarks"
								size="large"
								inputProps={{ ref: remarksFieldRef }}
								label="Reason"
								defaultValue={blotterReport.remarks}
								placeholder="State the reason"
								onChange={(e) => {
									remarksFieldRef.current.value = e.target.value;
								}}
								fullWidth
							></TextField>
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

			{/* Update Book Reference */}
			<Dialog open={openBookReferenceModal} onClose={handleCloseBookReferenceModal} maxWidth={"xs"}>
				<DialogTitle>Update Book Reference</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update the record's book reference.
					</DialogContentText>
					<div className="space-y-5">
						<TextField
							name="Book No."
							size="large"
							type="number"
							inputProps={{ ref: bookNumberRef }}
							label="Book No."
							defaultValue={blotterReport.book_number}
							onChange={(e) => {
								bookNumberRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
						<TextField
							name="Page No."
							size="large"
							type="number"
							inputProps={{ ref: pageNumberRef }}
							label="Page No."
							defaultValue={blotterReport.page_number}
							onChange={(e) => {
								pageNumberRef.current.value = e.target.value;
							}}
							fullWidth
						></TextField>
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseBookReferenceModal}>Cancel</Button>
					<Button className="font-medium" onClick={updateBookReference}>
						Update
					</Button>
				</DialogActions>
			</Dialog>

			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
		</section>
	);
};

export default ViewBlotterRecord;
