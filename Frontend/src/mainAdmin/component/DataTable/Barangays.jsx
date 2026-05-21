import { useState } from "react";
import { Link } from "react-router-dom";

import Table from "./Table";

import { EyeIcon, PencilIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import Box from "@mui/material/Box";

import { IMAGE_HANDLER_URL, NODE_API } from "../../../config/constants";

const DatatableBarangays = () => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(5);
	const [barangaysTableLoading, setBarangaysTableLoading] = useState();

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "ID",
			accessor: "barangay_id",
			sortDescFirst: true,
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			Cell: (tableProps) => <p>LEG0{tableProps.row.original.barangay_id}</p>,
		},
		{
			Header: "Barangay",
			width: 200,
			minWidth: 150,
			maxWidth: 200,
			sortDescFirst: true,
			Cell: (tableProps) => (
				<div className="flex items-center">
					<div className="rounded-full w-12 h-12 md:w-16 md:h-16 mr-5">
						<img
							alt=""
							className="object-cover object-center w-12 h-12 md:w-16 md:h-16 rounded-full"
							src={IMAGE_HANDLER_URL + tableProps.row.original.directory + "/logo/" + tableProps.row.original.logo}
						/>
					</div>
					<div className="flex flex-col">
						<p>Brgy. {tableProps.row.original.name}</p>
					</div>
				</div>
			),
		},
		{
			Header: "Created At",
			accessor: "created_at",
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
											to={"/admin/barangays/" + tableProps.row.original.barangay_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<EyeIcon className="h-4" />
											<p>View Barangay</p>
										</Link>
									</Menu.Item>
									{/* <Menu.Item>
										<Link
											to={"/admin/barangays/" + tableProps.row.original.barangay_id + "/edit"}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm  items-center  space-x-2"
										>
											<PencilIcon className="h-4" />
											<p>Edit Barangay</p>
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
							fullWidth
							label="Search"
							size="small"
							margin="dense"
							className="mr-12"
							value={search}
							onChange={(e) => {
								setSearch(e.target.value);
							}}
						/>
					</div>
					<div>
						<TextField
							id="page-size"
							select
							fullWidth
							size="small"
							label="Showing"
							disabled={barangaysTableLoading}
							value={pageSize}
							onChange={(e) => {
								setPageSize(Number(e.target.value));
							}}
							margin="dense"
						>
							{[5, 10, 20, 50].map((pageSize) => (
								<MenuItem key={pageSize} value={pageSize}>
									<p>{pageSize} Rows</p>
								</MenuItem>
							))}
						</TextField>
					</div>
				</div>
			</Box>
			<Table
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/barangays/paginated`}
				search={search}
				selectedPageSize={pageSize}
				passTableLoading={setBarangaysTableLoading}
			></Table>
		</>
	);
};

export default DatatableBarangays;
