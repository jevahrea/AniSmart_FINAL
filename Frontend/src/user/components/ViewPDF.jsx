import React, { useState } from "react";
import { Document, Page } from "react-pdf";
import { ChevronRightIcon, ChevronLeftIcon, ChevronDoubleRightIcon, ChevronDoubleLeftIcon } from "@heroicons/react/24/outline";
import { pdfjs } from "react-pdf";
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const ViewPDF = ({ url }) => {
	const [numPages, setNumPages] = useState(null);
	const [pageNumber, setPageNumber] = useState(1);

	const firstPage = pageNumber === 1;
	const lastPage = pageNumber === numPages;

	const onDocumentLoadSuccess = ({ numPages }) => {
		setNumPages(numPages);
	};

	const goToFirstPage = () => {
		if (!firstPage) setPageNumber(1);
	};
	const goToPreviousPage = () => {
		if (!firstPage) setPageNumber(pageNumber - 1);
	};
	const goToNextPage = () => {
		if (!lastPage) setPageNumber(pageNumber + 1);
	};
	const goToLastPage = () => {
		if (!lastPage) setPageNumber(numPages);
	};

	const onPageChange = (e) => {
		const { value } = e.target;
		setPageNumber(Number(value));
	};

	return (
		<div className="flex justify-center">
			<div>
				{/* Page Controller */}
				<div className="flex flex-row items-center justify-center">
					<ChevronDoubleLeftIcon className={`h-6 ${firstPage ? "cursor-default text-gray-500" : "cursor-pointer"}`} onClick={goToFirstPage} />

					<ChevronLeftIcon className={`h-6 ${firstPage ? "cursor-default text-gray-500" : "cursor-pointer"}`} onClick={goToPreviousPage} />

					<p className="text-center p-5 text-[14px] items-center">
						Page{" "}
						<input
							name="pageNumber"
							min={1}
							max={numPages || 1}
							value={pageNumber}
							onChange={onPageChange}
							type="number"
							className=" rounded-md w-[40px] text-center shadow-md"
						/>
						of {numPages}
					</p>
					<ChevronRightIcon className={`h-6 ${lastPage ? "cursor-default text-gray-500" : "cursor-pointer"}`} onClick={goToNextPage} />

					<ChevronDoubleRightIcon className={`h-6 ${lastPage ? "cursor-default text-gray-500" : "cursor-pointer"}`} onClick={goToLastPage} />
				</div>

				{/* Display PDF Document */}
				<Document file={url} onLoadSuccess={onDocumentLoadSuccess} className="text-center">
					{/* change url on file*/}
					<Page width={document.getElementsByClassName("viewpdfcontainer")[0]?.clientWidth * 0.8 ?? 150} pageNumber={pageNumber} />
				</Document>
			</div>
		</div>
	);
};

export default ViewPDF;
