import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import TextField from "@mui/material/TextField";
import { MenuItem, Button, Checkbox, FormControlLabel } from "@mui/material";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.core.css";
import "react-quill/dist/quill.snow.css";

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
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { IMAGE_HANDLER_URL } from "../../../../../config/constants";

import { blotterReportStatus } from "../../../../components/Pills/blotterReportStatus";
import GeneratePDF2 from "./GeneratePDF2";

const ReportGenerator = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [report, setReport] = useState([]);
	const [reportType, setReportType] = useState("DAILY");
	const [filterDate, setFilterDate] = useState(dayjs());
	const formattedFilterDate = useRef(null);

	const [fetchLoading, setFetchLoading] = useState(true);
	const [isLoading, setIsLoading] = useState(false);
	const [openModal, setOpenModal] = useState("");
	const [successTitle, setSuccessTitle] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const [finalTotalCollection, setFinalTotalCollection] = useState(0.0);
	const [finalTotalIssued, setFinalTotalIssued] = useState(0);

	const fetchResults = useCallback(async () => {
		setFetchLoading(true);
		setFinalTotalCollection(0.0);
		setFinalTotalIssued(0);
		// setReport((prev) => {
		// 	return prev.map((obj) => (obj.total = 0.0));
		// });

		try {
			const res = await axios.get(
				`/api/barangays/${resident.role.barangay.barangay_id}/documentrequests/reports?report=${reportType}&date=${formattedFilterDate.current}`
			);

			setReport(res.data);
			for (let i in res.data) {
				setFinalTotalCollection((prev) => (prev += +res.data[i].total));
			}

			for (let i in res.data) {
				setFinalTotalIssued((prev) => (prev += +res.data[i].total_issued));
			}

			setFetchLoading(false);
		} catch (error) {
			alert("Error generating report. please try again later.");
			console.log(error);
			console.log(error.stack);
		}
	}, [reportType, resident.role.barangay.barangay_id, setFetchLoading]);

	// Get Barangays list
	useEffect(() => {
		formattedFilterDate.current = dayjs().format("YYYY-MM-DD");
		fetchResults();
	}, [fetchResults]);

	return (
		<section className="lg:mr-4 gap-3 grid grid-cols-1 lg:grid-cols-4">
			{/* {fetchLoading && <Loader message="Initializing"></Loader>} */}
			<div className="col-span-1 lg:col-span-2 space-y-3">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="flex justify-between items-center pb-2 mb-2">
						<div className="flex items-center space-x-3 ">
							<Link to={`/documentrequests`}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<div>
								<h1 className="text-lg font-bold">Generate Report </h1>
							</div>
						</div>
					</div>
					<div className="space-y-3 divide-y-2">
						<TextField
							select
							fullWidth
							label="Report Type"
							value={reportType}
							onChange={(e) => {
								setReportType(e.target.value);
							}}
							margin="dense"
							classes={{ root: "text-red-800" }}
						>
							<MenuItem value="DAILY">
								<p>DAILY</p>
							</MenuItem>
							<MenuItem value="WEEKLY">
								<p>WEEKLY</p>
							</MenuItem>
							<MenuItem value="MONTHLY">
								<p>MONTHLY</p>
							</MenuItem>
							<MenuItem value="YEARLY">
								<p>YEARLY</p>
							</MenuItem>
						</TextField>
						<LocalizationProvider dateAdapter={AdapterDayjs}>
							{reportType === "DAILY" && (
								<DatePicker
									label="Specific Date"
									// inputFormat="MM/DD/YYYY"
									views={["year", "month", "day"]}
									value={filterDate}
									className="w-full"
									onChange={(newValue) => {
										setFilterDate(newValue);
										if (newValue) {
											formattedFilterDate.current = dayjs(newValue).format("YYYY-MM-DD");
										}
										fetchResults();
									}}
									renderInput={(params) => <TextField margin="dense" {...params} />}
								/>
							)}
							{reportType === "WEEKLY" && (
								<DatePicker
									label="Week"
									// inputFormat="MM/DD/YYYY"
									views={["year", "month", "day"]}
									value={filterDate}
									className="w-full"
									onChange={(newValue) => {
										setFilterDate(newValue);
										if (newValue) {
											formattedFilterDate.current = dayjs(newValue).format("YYYY-MM-DD");
										}
										fetchResults();
									}}
									renderInput={(params) => <TextField margin="dense" {...params} />}
								/>
							)}
							{reportType === "MONTHLY" && (
								<DatePicker
									label="Month and Year"
									// inputFormat="MM/DD/YYYY"
									views={["year", "month"]}
									value={filterDate}
									className="w-full"
									onChange={(newValue) => {
										setFilterDate(newValue);
										if (newValue) {
											formattedFilterDate.current = dayjs(newValue).format("YYYY-MM-DD");
										}
										fetchResults();
									}}
									renderInput={(params) => <TextField margin="dense" {...params} />}
								/>
							)}
							{reportType === "YEARLY" && (
								<DatePicker
									label="Year"
									// inputFormat="MM/DD/YYYY"
									views={["year"]}
									value={filterDate}
									className="w-full"
									onChange={(newValue) => {
										setFilterDate(newValue);
										if (newValue) {
											formattedFilterDate.current = dayjs(newValue).format("YYYY-MM-DD");
										}
										fetchResults();
									}}
									renderInput={(params) => <TextField margin="dense" {...params} />}
								/>
							)}
						</LocalizationProvider>
					</div>
					<div className="flex justify-end space-x-2 my-5">
						{!fetchLoading && (
							<button
								type="button"
								onClick={() => {
									fetchResults();
								}}
								className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs  cursor-pointer inline-block"
							>
								Refresh
							</button>
						)}

						{fetchLoading && <p className="rounded-lg font-medium text-center text-xs px-4 py-2 bg-gray-600/10 text-gray-900">Generating Report</p>}
					</div>
					{report.length > 0 && (
						<table className="table-auto w-full">
							<thead className="table-header-group">
								<tr className="table-row text-left text-sm">
									<th className="table-cell">Document</th>
									<th>Collection</th>
									<th>Issued</th>
								</tr>
							</thead>
							<tbody>
								{report.map((r, index) => (
									<tr className="" key={index}>
										<td className="py-2">
											<p className="text-sm">{r.name}</p>
										</td>
										<td className="py-2">
											<p className="font-medium">₱ {!fetchLoading ? r.total : "0.00"}</p>
										</td>
										<td className="py-2">
											<p className="font-medium">{!fetchLoading ? r.total_issued : 0}</p>
										</td>
									</tr>
								))}
								<tr>
									<td className="py-2 text-right">
										<p className="text-sm pr-6">TOTAL</p>
									</td>
									<td className="font-medium">₱ {finalTotalCollection.toFixed(2)}</td>
									<td className="font-medium">{finalTotalIssued}</td>
								</tr>
							</tbody>
						</table>
					)}
				</div>
			</div>
			<div className="col-span-1 lg:col-span-2 bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm w-full">
				<div className="mb-4">
					<h2 className="text-lg font-bold">Document Preview</h2>
				</div>
				<GeneratePDF2
					details={{ rep: [...report], finalTotalCollection, finalTotalIssued, reportType, selectedDate: formattedFilterDate.current }}
				></GeneratePDF2>
			</div>

			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
		</section>
	);
};

export default ReportGenerator;
