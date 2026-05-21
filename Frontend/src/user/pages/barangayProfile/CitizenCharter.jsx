import React, { useState, useEffect, useCallback, useRef } from "react";

import { IMAGE_HANDLER_URL } from "../../../config/constants";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import ViewPDF from "../../components/ViewPDF";

const CitizenCharter = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold">Barangay Citizen's Charter</h2>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 viewpdfcontainer">
						{barangay.citizen_charter && (
							<ViewPDF url={`${IMAGE_HANDLER_URL}${barangay.directory}/citizen_charter/${barangay.citizen_charter}`}></ViewPDF>
						)}
						{!barangay.citizen_charter && (
							<div className="p-4 w-full text-center rounded text-sm text-gray-600">
								<p>Citizen Charter is not available.</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default CitizenCharter;
