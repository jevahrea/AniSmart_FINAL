import { useState, useRef } from "react";
import { Link } from "react-router-dom";

import Table from "./Table";

import { EyeIcon, PencilIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import { useEffect } from "react";
import Box from "@mui/material/Box";
import axios from "axios";

import { IMAGE_HANDLER_URL, NODE_API } from "../../../config/constants";

const DatatableHotlines = () => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [barangays, setBarangays] = useState([]);
	const [filterBarangay, setFilterBarangay] = useState("ALL");
	const [hotlinesTableLoading, setHotlinesTableLoading] = useState();

	const TableRef = useRef();

	const fetchBarangays = async () => {
		const res = await axios.get(`/api/barangays`);
		setBarangays(res.data);
	};
	// Get Barangays list
	useEffect(() => {
		fetchBarangays();
	}, []);

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "ID",
			accessor: "barangay_hotline_id",
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>BH0{tableProps.row.original.barangay_hotline_id}</p>,
		},
		{
			Header: "Barangay",
			accessor: "barangay_id",
			width: 200,
			minWidth: 150,
			maxWidth: 200,
			disableSortBy: true,
			Cell: (tableProps) => (
				<div className="flex items-center">
					<div className="rounded-full h-12  mr-5  shrink-0">
						{/* <img
							alt=""
							className="object-cover object-center w-12 h-12  rounded-full"
							src={IMAGE_HANDLER_URL + tableProps.row.original.barangay.logo}
						/> */}
						<img
							alt=""
							className="object-cover object-center w-12 h-12 md:w-16 md:h-16 rounded-full"
							src={IMAGE_HANDLER_URL + tableProps.row.original.barangay.directory + "/logo/" + tableProps.row.original.barangay.logo}
						/>
					</div>
					<div className="flex flex-col">
						<p>Brgy. {tableProps.row.original.barangay.name}</p>
						<p>{tableProps.row.original.barangay.name}</p>
					</div>
				</div>
			),
		},
		{
			Header: "Name",
			accessor: "name",
			sortDescFirst: true,
		},
		// {
		// 	Header: (empty)
		// 	accessor: (empty)
		// 	disableSortBy: true,
		// },
		{
			Header: "Updated At",
			accessor: "updated_at",
			sortDescFirst: true,
		},
		// {
		// 	Header: "Action",
		// 	accessor: "actions",
		// 	width: 80,
		// 	minWidth: 80,
		// 	maxWidth: 80,
		// 	disableSortBy: true,
		// 	Cell: (tableProps) => {
		// 		return (
		// 			<Menu as="div" className="relative">
		// 				<Float
		// 					offset={8}
		// 					portal
		// 					placement="bottom-end"
		// 					enter="transition ease-out duration-100"
		// 					enterFrom="transform opacity-0 scale-95"
		// 					enterTo="transform opacity-100 scale-100"
		// 					leave="transition ease-in duration-75"
		// 					leaveFrom="transform opacity-100 scale-100"
		// 					leaveTo="transform opacity-0 scale-95"
		// 					arrow
		// 				>
		// 					<Menu.Button className="transition-all rounded-md bg-gray-400/10 hover:bg-gray-600/20 px-3 py-2 text-center flex items-center">
		// 						<Cog6ToothIcon className="h-5 "></Cog6ToothIcon>
		// 					</Menu.Button>
		// 					<Menu.Items className="rounded-md border shadow-sm bg-white focus:outline-none">
		// 						<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
		// 						<div className="relative bg-white rounded-md overflow-hidden">
		// 							<Menu.Item>
		// 								<Link
		// 									to={"/profile/barangay/" + tableProps.row.original.barangay_id}
		// 									className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
		// 								>
		// 									<EyeIcon className="h-4" />
		// 									<p>View Barangay</p>
		// 								</Link>
		// 							</Menu.Item>
		// 							<Menu.Item>
		// 								<Link
		// 									to={
		// 										"/admin/barangays/" +
		// 										tableProps.row.original.barangay_id +
		// 										"/residents/" +
		// 										tableProps.row.original.barangay_id +
		// 										"/edit"
		// 									}
		// 									className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm  items-center  space-x-2"
		// 								>
		// 									<PencilIcon className="h-4" />
		// 									<p>Edit Resident</p>
		// 								</Link>
		// 							</Menu.Item>
		// 						</div>
		// 					</Menu.Items>
		// 				</Float>
		// 			</Menu>
		// 		);
		// 	},
		// },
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
							label="Search Hotline"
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
							disabled={hotlinesTableLoading}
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

				{/* FILTER BY BARANGAY */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-x-2">
					<TextField
						id="barangay"
						select
						size="small"
						label="Barangay"
						fullWidth
						value={filterBarangay}
						disabled={hotlinesTableLoading}
						onChange={(e) => {
							setFilterBarangay(e.target.value);
							TableRef.current.filter();
						}}
						margin="dense"
						className="w-48"
					>
						<MenuItem value="ALL" key="allBarangays">
							<p>ALL</p>
						</MenuItem>
						{barangays.map((barangay) => (
							<MenuItem key={barangay.barangay_id} value={barangay.barangay_id}>
								<p>
									{barangay.name} - {barangay.name}
								</p>
							</MenuItem>
						))}
					</TextField>
				</div>
			</Box>
			<Table
				ref={TableRef}
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/barangays/hotlines`}
				search={search}
				selectedPageSize={pageSize}
				filter={JSON.stringify({ barangay_id: filterBarangay })}
				passTableLoading={setHotlinesTableLoading}
			></Table>
		</>
	);
};

export default DatatableHotlines;
