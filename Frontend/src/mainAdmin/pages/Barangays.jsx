import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import DatatableBarangays from "../component/DataTable/Barangays";
import PageWrapper from "../component/PageWrapper";

import { Skeleton, Breadcrumbs } from "@mui/material";

import { ChevronRightIcon, PlusIcon } from "@heroicons/react/24/outline";
import { BuildingOfficeIcon as BuildingOfficeIconSolid } from "@heroicons/react/24/solid";

import useAdminBarangayStore from "./barangay/barangayStore";

function Barangays() {
	const resetBarangayStore = useAdminBarangayStore((state) => state.reset);
	useEffect(() => {
		resetBarangayStore();
	}, [resetBarangayStore]);

	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<PageWrapper>
			{/* BREADCRUMBS */}
			<div className="mb-4">
				<Breadcrumbs maxItems={2} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} aria-label="breadcrumb">
					<Link
						to="/admin/barangays"
						className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
					>
						<BuildingOfficeIconSolid className="w-3 h-3 inline-block" /> <span>Barangays</span>
					</Link>
					{/* <p to="/admin/barangays" className=" text-gray-600 font-medium text-xs flex items-center">
						<span>New Barangay</span>
					</p> */}
				</Breadcrumbs>
			</div>
			<div className="flex justify-between">
				<div className=" mb-8">
					<div className="flex items-center mb-1">
						<h1 className=" text-xl md:text-2xl font-bold">Barangays</h1>
					</div>
					<p className="text-sm text-gray-600 pb-2">Manage barangays' information</p>
				</div>
				<div className="mt-4">
					<Link
						to="/admin/barangays/new"
						className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer inline-block"
					>
						<p className="flex gap-2 items-center">
							<PlusIcon className="h-3 font-bold"/>
							 <p className=" hidden sm:block">Add Barangay</p>
						</p>
					</Link>
				</div>
			</div>
			<DatatableBarangays />
		</PageWrapper>
	);
}

export default Barangays;
