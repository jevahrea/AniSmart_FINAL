import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "@mui/material";

import Table from "./Table";

import { EyeIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import { useEffect } from "react";
import Box from "@mui/material/Box";

import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";

const DatatableResidents = () => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [puroks, setPuroks] = useState([]);
	const [filterPurok, setFilterPurok] = useState("ALL");
	const [filterAccountStatus, setFilterAccountStatus] = useState("ALL");
	const [residentsTableLoading, setResidentsTableLoading] = useState();

	const TableRef = useRef();

	const fetchPuroks = async () => {
		try {
			const res = await axios.get(`/api/puroks`);
			setPuroks(res.data);
		} catch (error) {
			console.log("Error fetching puroks:", error);
		}
	};

	useEffect(() => {
		fetchPuroks();
	}, []);

	useEffect(() => {}, [residentsTableLoading]);

	const columns = [
		{
			Header: "ID",
			accessor: "resident_account_id",
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>ANI0{tableProps.row.original.resident_account_id}</p>,
		},
		{
			Header: "Purok",
			accessor: "purok",
			width: 150,
			minWidth: 150,
			maxWidth: 200,
			disableSortBy: true,
			Cell: (tableProps) => (
				<div className="flex items-center">
					<p>{tableProps.row.original.purok?.name ?? "N/A"}</p>
				</div>
			),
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
								IMAGE_HANDLER_URL + tableProps.row.original.directory + "/profile/" + tableProps.row.original.profile_image_link
							}
							sx={{ width: 48, height: 48 }}
						></Avatar>
					</div>
					<div className="flex flex-col">
						<p className="font-medium">{tableProps.row.original.full_name.split("|").join(" ")}</p>
						<p className="text-xs text-gray-600">{tableProps.row.original.email}</p>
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
								<Cog6ToothIcon className="h-5"></Cog6ToothIcon>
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
			<Box className="mt-4">
				<div className="grid grid-cols-3 gap-x-2">
					<div className="col-span-2">
						<TextField
							variant="outlined"
							name="search"
							type="text"
							label="Search Resident"
							size="small"
							margin="dense"
							value={search}
							fullWidth
							onChange={(e) => setSearch(e.target.value)}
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
							onChange={(e) => setPageSize(Number(e.target.value))}
							margin="dense"
						>
							{[10, 20, 50].map((size) => (
								<MenuItem key={size} value={size}>
									<p>{size} Rows</p>
								</MenuItem>
							))}
						</TextField>
					</div>
				</div>

				{/* FILTER BY PUROK */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-x-2">
					<TextField
						id="purok"
						select
						size="small"
						label="Purok"
						fullWidth
						value={filterPurok}
						disabled={residentsTableLoading}
						onChange={(e) => {
							setFilterPurok(e.target.value);
							TableRef.current.filter();
						}}
						margin="dense"
					>
						<MenuItem value="ALL" key="allPuroks">
							<p>ALL</p>
						</MenuItem>
						{puroks.map((purok) => (
							<MenuItem key={purok.purok_id} value={purok.purok_id}>
								<p>{purok.name}</p>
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
					>
						<MenuItem value="ALL" key="allStatus">
							<p>ALL</p>
						</MenuItem>
						<MenuItem value="1" key="activated">
							<p className="rounded-full bg-green-500/10 inline-block text-green-500 px-3 text-xs font-medium">Activated</p>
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
				filter={JSON.stringify({ purok_id: filterPurok, status: filterAccountStatus })}
				passTableLoading={setResidentsTableLoading}
			></Table>
		</>
	);
};

export default DatatableResidents;