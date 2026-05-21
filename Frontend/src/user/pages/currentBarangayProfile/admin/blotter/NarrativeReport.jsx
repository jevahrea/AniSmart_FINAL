import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import TextField from "@mui/material/TextField";
import { MenuItem, Button, Checkbox, FormControlLabel } from "@mui/material";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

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

import { IMAGE_HANDLER_URL } from "../../../../../config/constants";

import { blotterReportStatus } from "../../../../components/Pills/blotterReportStatus";
import GeneratePDF from "./GeneratePDF";

// import GeneratePDF from "./GeneratePDF";
const NarrativeReport = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const { barangay_blotter_id } = useParams();
	const [blotterReport, setBlotterReport] = useState({});
	const [caseTypes, setCaseTypes] = useState({});
	const [caseType, setCaseType] = useState("");
	const [narrative, setNarrative] = useState("");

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
		setNarrative(res.data.narrative);

		if (res.data.barangay_case_type_id) {
			setCaseType(
				res2.data.cases.find((obj) => obj.barangay_case_type_id === res.data.barangay_case_type_id).case +
					" " +
					res2.data.cases.find((obj) => obj.barangay_case_type_id === res.data.barangay_case_type_id).details
			);
		}
		window.scroll(0, 0);

		setFetchLoading(false);
	}, [resident.role.barangay.barangay_id, barangay_blotter_id]);

	// Get Barangays list
	useEffect(() => {
		if (barangay_blotter_id) {
			fetchPrimaryData();
		}
	}, [fetchPrimaryData, barangay_blotter_id]);

	const updateNarrative = async () => {
		try {
			let data = { narrative: narrative };

			await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/${barangay_blotter_id}/narrative`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});
			setBlotterReport((prev) => ({ ...prev, narrative }));
			setSuccessTitle("Narrative Saved");
			setSuccessMessage("Successfully saved the narrative");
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

	return (
		<section className="lg:mr-8 gap-3 grid grid-cols-1 lg:grid-cols-4">
			{isLoading && <Loader message="Saving Narrative"></Loader>}
			{fetchLoading && <Loader message="Initializing"></Loader>}
			<div className="col-span-1 lg:col-span-2 space-y-3">
				<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm ">
					<div className="flex justify-between items-center pb-2 mb-2">
						<div className="flex items-center space-x-3 ">
							<Link to={`/blotterrecords/${barangay_blotter_id}`}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<div>
								<h1 className="text-lg font-bold">Generate Narrative Report </h1>
							</div>
						</div>
					</div>
					<div className="space-y-3 divide-y-2">
						<div>
							<ReactQuill theme="snow" value={narrative} onChange={(content) => setNarrative(content)} />
						</div>
						<div className="flex justify-end items-center pt-4">
							<button
								type="button"
								onClick={() => {
									setIsLoading(true);
									updateNarrative();
								}}
								variant="filled"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
							>
								Save Narrative
							</button>
						</div>
					</div>
				</div>
			</div>
			<div className="col-span-1 lg:col-span-2 bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm w-full">
				<div className="mb-4">
					<h2 className="text-lg font-bold">Document Preview</h2>
				</div>
				<GeneratePDF details={blotterReport} caseType={caseType}></GeneratePDF>
			</div>

			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successTitle} message={successMessage}></SuccessModal>
		</section>
	);
};

export default NarrativeReport;
