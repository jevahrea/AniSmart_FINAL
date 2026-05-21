import React from "react";
import useResidentStore from "../../../residentStore";
import DatatableResidents from "../../../components/Datatable/ResidentAccounts.jsx";

const RegisteredAccounts = () => {
	const resident = useResidentStore((state) => state.resident);

	return (
		<section className="lg:mr-8">
			<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm">
				<h1 className="text-lg md:text-2xl font-bold">Registered Accounts</h1>
				<p className="text-sm text-gray-600 pb-2">
					Registered accounts of Barangay Anislag - {resident.role.barangay.name}.
				</p>
				<DatatableResidents barangay_id={resident.role.barangay.barangay_id}></DatatableResidents>
			</div>
		</section>
	);
};

export default RegisteredAccounts;