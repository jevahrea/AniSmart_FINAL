import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

import useResidentStore from "../../../residentStore";
import DatatableResidents from "../../../components/Datatable/Residents.jsx";

const Residents = () => {
	const resident = useResidentStore((state) => state.resident);

	return (
		<section className="lg:mr-8">
			<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm">
				<h1 className="text-lg md:text-2xl font-bold">Residents</h1>
				<p className="text-sm text-gray-600 pb-2">
					Residents of Barangay Anislag - {resident.role.barangay.name}.
				</p>
				<div className="space-x-2 my-2">
					<Link
						to={`/registerresident`}
						className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-xs  cursor-pointer inline-block"
					>
						Add Resident
					</Link>
				</div>
				<DatatableResidents barangay_id={resident.role.barangay.barangay_id}></DatatableResidents>
			</div>
		</section>
	);
};

export default Residents;
