import React, { useEffect, useState, useRef } from "react";
import jsPdf from "jspdf";
import { IMAGE_HANDLER_URL, axios } from "../../../../../config/constants";

import CollectionReport from "./templates/CollectionReport";

const GeneratePDF2 = ({ details }) => {
	const reportTemplateRef = useRef(null);

	const jsPdfGenerator = () => {
		const doc = new jsPdf({
			format: "a4",
			unit: "px",
			precision: 10,
			compress: true,
		});

		doc.margins = {
			top: 40,
			bottom: 60,
			left: 40,
			width: 700,
		};

		let fileName = "CollectionReport";

		doc.html(reportTemplateRef.current, {
			async callback(doc) {
				await doc.save(fileName);
			},
		});
	};

	return (
		<div className=" flex flex-col justify-center items-center">
			<div className="px-3 lg:px-0" ref={reportTemplateRef}>
				<CollectionReport details={details}></CollectionReport>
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

export default GeneratePDF2;
