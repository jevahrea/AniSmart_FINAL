import { useState, useRef } from "react";
import { Link } from "react-router-dom";

import Table from "../Table";

import { IMAGE_HANDLER_URL, axios } from "../../../../config/constants";

import { EyeIcon, PencilIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import { useEffect } from "react";
import Box from "@mui/material/Box";

import { Avatar } from "@mui/material";

// import axios from "axios";
import { useCallback } from "react";

const DatatableResidents = ({ barangay_id }) => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [barangayRoles, setBarangayRoles] = useState([]);
	const [filterBarangayRole, setFilterBarangayRole] = useState("ALL");
	const [filterAccountStatus, setFilterAccountStatus] = useState("ALL");
	const [residentsTableLoading, setResidentsTableLoading] = useState();

	const TableRef = useRef();

	const fetchBarangayRoles = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${barangay_id}/roles`);
		setBarangayRoles(res.data.data);
	}, [barangay_id]);

	// Get Barangays list
	useEffect(() => {
		if (barangay_id) {
			fetchBarangayRoles();
		}
	}, [fetchBarangayRoles, barangay_id]);

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "ID",
			accessor: "resident_account_id",
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>BR0{tableProps.row.original.resident_account_id}</p>,
		},
		{
			Header: "Name",
			accessor: "full_name",
			width: 220,
			minWidth: 150,
			maxWidth: 220,
			disableSortBy: true,
			Cell: (tableProps) => (
				<div className="flex items-center">
					<div className="rounded-full w-12 h-12 mr-5 shrink-0">
						<Avatar
							alt={tableProps.row.original.full_name.split("|").join(" ")}
							src={
								tableProps.row.original.profile_image_link &&
								IMAGE_HANDLER_URL +
									tableProps.row.original.role.barangay.directory +
									"/" +
									tableProps.row.original.directory +
									"/profile/" +
									tableProps.row.original.profile_image_link
							}
							sx={{
								width: 48,
								height: 48,
							}}
						></Avatar>
					</div>
					<div className="flex flex-col">
						<p className="font-medium">{tableProps.row.original.full_name.split("|").join(" ")}</p>
						<p className="text-xs text-gray-600">{tableProps.row.original.role.name}</p>
					</div>
				</div>
			),
			sortDescFirst: true,
		},
		{
			Header: "Account Status",
			accessor: "status",
			width: 160,
			minWidth: 100,
			maxWidth: 160,
			Cell: (tableProps) => (
				<div className="flex">
					{tableProps.row.original.status ? (
						<span className="rounded-full bg-green-500/10 py-2 text-green-500 px-3 text-xs font-medium">Activated</span>
					) : (
						<span className="rounded-full bg-red-500/10 py-2 text-red-500 px-3 text-xs font-medium">Deactivated</span>
					)}
				</div>
			),
			sortDescFirst: true,
		},
		{
			Header: "Updated At",
			accessor: "updated_at",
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
											to={"/profile/resident/" + tableProps.row.original.resident_account_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<EyeIcon className="h-4" />
											<p>View Resident</p>
										</Link>
									</Menu.Item>
									{/* <Menu.Item>
										<Link
											to={
												"/admin/barangays/" +
												tableProps.row.original.role.barangay.barangay_id +
												"/residents/" +
												tableProps.row.original.resident_account_id +
												"/edit"
											}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm  items-center  space-x-2"
										>
											<PencilIcon className="h-4" />
											<p>Edit Resident</p>
										</Link>
									</Menu.Item> */}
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
							label="Search Resident"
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

				{/* FILTER BY BARANGAY ROLE */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-x-2">
					<TextField
						id="barangay"
						select
						size="small"
						label="Role"
						fullWidth
						value={filterBarangayRole}
						disabled={residentsTableLoading}
						onChange={(e) => {
							setFilterBarangayRole(e.target.value);
							TableRef.current.filter();
						}}
						margin="dense"
						className="w-48"
					>
						<MenuItem value="ALL" key="allBarangayRoles">
							<p>ALL</p>
						</MenuItem>
						{barangayRoles.map((role) => (
							<MenuItem key={role.barangay_role_id} value={role.barangay_role_id}>
								<p>{role.name}</p>
							</MenuItem>
						))}
					</TextField>
					<TextField
						id="status"
						select
						size="small"
						fullWidth
						label="Account Status"
						disabled={residentsTableLoading}
						value={filterAccountStatus}
						onChange={(e) => {
							setFilterAccountStatus(e.target.value);
							TableRef.current.filter();
						}}
						margin="dense"
						className="w-36"
						classes={{ root: "text-red-800" }}
					>
						<MenuItem value="ALL" key="allStatus">
							<p>ALL</p>
						</MenuItem>
						<MenuItem value="1" key="activated">
							<p className="rounded-full bg-green-500/10 inline-block  text-green-500 px-3 text-xs font-medium">Activated</p>
						</MenuItem>
						<MenuItem value="0" key="deactivated">
							<p className="rounded-full bg-red-500/10 inline-block text-red-500 px-3 text-xs font-medium">Deactivated</p>
						</MenuItem>
					</TextField>
				</div>
			</Box>
			<Table
				ref={TableRef}
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/residents`}
				search={search}
				selectedPageSize={pageSize}
				filter={JSON.stringify({ barangay_id: barangay_id, status: filterAccountStatus, barangay_role_id: filterBarangayRole })}
				passTableLoading={setResidentsTableLoading}
			></Table>
		</>
	);
};

export default DatatableResidents;
