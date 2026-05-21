import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

import Table from "./Table/Table";

import { EyeIcon, PencilIcon, Cog6ToothIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import { useEffect } from "react";
import Box from "@mui/material/Box";

import { Avatar } from "@mui/material";

import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";

const DatatableAccountRoles = ({ barangay_id }) => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	// const [barangayRoles, setBarangayRoles] = useState([]);
	// const [filterBarangayRole, setFilterBarangayRole] = useState("ALL");
	// const [filterAccountStatus, setFilterAccountStatus] = useState("ALL");
	const [residentsTableLoading, setResidentsTableLoading] = useState();

	const TableRef = useRef();

	// const fetchBarangayRoles = useCallback(async () => {
	// 	const res = await axios.get(`/api/barangays/${barangay_id}/roles`);
	// 	setBarangayRoles(res.data.data);
	// }, [barangay_id]);

	// Get Barangays list
	// useEffect(() => {
	// 	if (barangay_id) {
	// 		fetchBarangayRoles();
	// 	}
	// }, [fetchBarangayRoles, barangay_id]);

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "ID",
			accessor: "barangay_role_id",
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>R0{tableProps.row.original.barangay_role_id}</p>,
		},
		{
			Header: "Name",
			accessor: "name",
			width: 220,
			minWidth: 150,
			maxWidth: 220,
			disableSortBy: true,
			Cell: (tableProps) => <p className="font-medium">{tableProps.row.original.name}</p>,
			sortDescFirst: true,
		},
		{
			Header: "Number of Accounts",
			accessor: "number_of_accounts",
			width: 220,
			minWidth: 150,
			maxWidth: 220,
			disableSortBy: true,
			Cell: (tableProps) => <p>{tableProps.row.original.number_of_accounts}</p>,
			sortDescFirst: true,
		},
		{
			Header: "Action",
			accessor: "actions",
			width: 80,
			minWidth: 80,
			maxWidth: 80,
			disableSortBy: true,
			Cell: (tableProps) => {
				return (
					<Menu as="div" className="relative">
						<Float
							offset={8}
							portal
							placement="bottom-end"
							enter="transition ease-out duration-100"
							enterFrom="transform opacity-0 scale-95"
							enterTo="transform opacity-100 scale-100"
							leave="transition ease-in duration-75"
							leaveFrom="transform opacity-100 scale-100"
							leaveTo="transform opacity-0 scale-95"
							arrow
						>
							<Menu.Button className="transition-all rounded-md bg-gray-400/10 hover:bg-gray-600/20 px-3 py-2 text-center flex items-center">
								<Cog6ToothIcon className="h-5 "></Cog6ToothIcon>
							</Menu.Button>
							<Menu.Items className="rounded-md border shadow-sm bg-white focus:outline-none">
								<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
								<div className="relative bg-white rounded-md overflow-hidden">
									<Menu.Item>
										<Link
											to={"/accountroles/" + tableProps.row.original.barangay_role_id + "/update"}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<PencilSquareIcon className="h-4"></PencilSquareIcon>
											{/* <EyeIcon className="h-4" /> */}
											<p>Update Permissions</p>
										</Link>
									</Menu.Item>
								</div>
							</Menu.Items>
						</Float>
					</Menu>
				);
			},
		},
	];

	const defaultSort = { id: "updated_at", desc: true };

	return (
		<>
			<Box sx={{}} className="mt-4">
				<div className="grid grid-cols-3 gap-x-2">
					<div className="col-span-2">
						<TextField
							variant="outlined"
							name="search"
							type="text"
							label="Search Name"
							size="small"
							margin="dense"
							className="mr-12"
							value={search}
							fullWidth
							onChange={(e) => {
								setSearch(e.target.value);
							}}
						/>
					</div>
					<div>
						<TextField
							id="page-size"
							select
							size="small"
							label="Showing"
							fullWidth
							disabled={residentsTableLoading}
							value={pageSize}
							onChange={(e) => {
								setPageSize(Number(e.target.value));
							}}
							margin="dense"
						>
							{[10, 20, 50].map((pageSize) => (
								<MenuItem key={pageSize} value={pageSize}>
									<p>{pageSize} Rows</p>
								</MenuItem>
							))}
						</TextField>
					</div>
				</div>
			</Box>
			<Table
				ref={TableRef}
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/barangays/${barangay_id}/roles/paginated`}
				search={search}
				selectedPageSize={pageSize}
				filter={JSON.stringify({ barangay_id: barangay_id })}
				passTableLoading={setResidentsTableLoading}
			></Table>
		</>
	);
};

export default DatatableAccountRoles;
