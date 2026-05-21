import React, { useEffect, useState, useRef } from "react";
import jsPdf from "jspdf";
import { IMAGE_HANDLER_URL, axios } from "../../../../../config/constants";
// import BarangayClearance from "./BarangayClearance";
import Indigency from "./templates/Indigency";
import Clearance from "./templates/Clearance";
import BusinessPermit from "./templates/BusinessPermit";

const GeneratePDF = ({ details, barangay, whateverPurpose, hasDerogatory }) => {
	const reportTemplateRef = useRef(null);

	const jsPdfGenerator = () => {
		const doc = new jsPdf({
			format: "a4",
			unit: "px",
		});

		doc.margins = {
			top: 40,
			bottom: 60,
			left: 40,
			width: 522,
		};

		let fileName =
			details?.barangay_document_settings?.document_type_id === 1
				? "BrgyClearance"
				: details?.barangay_document_settings?.document_type_id === 2
				? "BrgyBusinessPermit"
				: "CertOfIndigency";

		doc.html(reportTemplateRef.current, {
			async callback(doc) {
				await doc.save(fileName);
			},
		});
	};

	return (
		<div className=" flex flex-col justify-center items-center">
			<div className="px-3 lg:px-0" ref={reportTemplateRef}>
				{details?.barangay_document_settings?.document_type_id === 1 && (
					<Clearance details={details} barangay={barangay} whateverPurpose={whateverPurpose} hasDerogatory={hasDerogatory} />
				)}
				{details?.barangay_document_settings?.document_type_id === 2 && (
					<BusinessPermit details={details} barangay={barangay} whateverPurpose={whateverPurpose} />
				)}
				{details?.barangay_document_settings?.document_type_id === 3 && (
					<Indigency details={details} barangay={barangay} whateverPurpose={whateverPurpose} />
				)}
			</div>

			<button
				id="print"
				onClick={jsPdfGenerator}
				className="m-6 transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 cursor-pointer "
			>
				Download PDF
			</button>
		</div>
	);
};

export default GeneratePDF;
