import React, { useState, useEffect, useCallback } from "react";
// import { Link } from "react-router-dom";

import { axios } from "../../../../../config/constants";
import { Skeleton } from "@mui/material";

import useResidentStore from "../../../../residentStore";
import DatatableBlotterRecords from "../../../../components/Datatable/BlotterRecords";

const BlotterRecords = () => {
	const resident = useResidentStore((state) => state.resident);

	const [stats, setStats] = useState({});
	const [statsLoading, setStatsLoading] = useState(true);
	const [age, setAge] = useState(0);

	useEffect(() => {
		axios.get(`/api/barangays/${resident.role.barangay.barangay_id}/blotter/statistics`).then((response) => {
			setStats(response.data ?? {});
			window.scroll(0, 0);
			setStatsLoading(false);
		});
	}, [resident.role.barangay.barangay_id]);

	// const resident = {
	// 	role: { barangay: 234 },
	// };

	return (
			<section className="lg:mr-8">
			<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm">
				<h1 className="text-lg md:text-2xl font-bold">Blotter Records</h1>
				<p className="text-sm text-gray-600 pb-2">
					Manage incident reports of Barangay Anislag - {resident.role.barangay.name}.
				</p>
				<div
					className="my-4 "
					onClick={() => {
						setAge((prev) => prev + 1);
					}}
				>
					{/* <p className="font-medium mb-2">Statistics</p> */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
						<div className="flex justify-between items-center border rounded-lg p-2">
							<p className="text-gray-600 text-xs">Total Records</p>

							<p className="font-medium text-lg">{stats?.total_barangay_blotter?.total_barangay_blotter}</p>
							{statsLoading && (
								<>
									<Skeleton className="w-16 " height={30} />
								</>
							)}
						</div>
						<div className="flex justify-between items-center border rounded-lg p-2">
							<p className="text-gray-600 text-xs">Pending</p>
							<p className="font-medium text-lg">{stats?.total_pending_barangay_blotter?.total_pending_barangay_blotter}</p>
							{statsLoading && (
								<>
									<Skeleton className="w-16 " height={30} />
								</>
							)}
						</div>
						<div className="flex justify-between items-center border rounded-lg p-2">
							<p className="text-gray-600 text-xs">Verified</p>
							<p className="font-medium text-lg">{stats?.total_verified_barangay_blotter?.total_verified_barangay_blotter}</p>
							{statsLoading && (
								<>
									<Skeleton className="w-16 " height={30} />
								</>
							)}
						</div>
					</div>
				</div>

				<DatatableBlotterRecords barangay_id={resident.role.barangay.barangay_id}></DatatableBlotterRecords>
			</div>
		</section>
	);
};

export default BlotterRecords;
