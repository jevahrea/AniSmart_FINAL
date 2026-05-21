import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { TextField, MenuItem, Box } from "@mui/material";
import { EyeIcon, PencilIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import Table from "./Table";

import { IMAGE_HANDLER_MAIN_URL } from "../../../config/constants";
import { Avatar } from "@mui/material";

const DatatableAdministrators = () => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(5);
	const [administratorsTableLoading, setAdministratorsTableLoading] = useState();
	const TableRef = useRef();

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "ID",
			accessor: "admin_id",
			width: 70,
			minWidth: 50,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>OB0{tableProps.row.original.admin_id}</p>,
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
					<Avatar
						alt={tableProps.row.original.full_name}
						src={tableProps.row.original.profile_image_link && `${IMAGE_HANDLER_MAIN_URL}${tableProps.row.original.profile_image_link}`}
						sx={{ width: "3rem", height: "3rem", fontSize: "1rem" }}
						classes={{ root: "mr-5" }}
					>
						{tableProps.row.original.full_name[0]}
					</Avatar>
					<div className="flex flex-col">
						<p className="font-medium">{tableProps.row.original.full_name.split("|").join(" ")}</p>
					</div>
				</div>
			),
			sortDescFirst: true,
		},
		{ Header: "Email", accessor: "email", width: 150, minWidth: 150, maxWidth: 200, sortDescFirst: true },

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
			Header: "Actions",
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
											to={"/admin/administrators/" + tableProps.row.original.admin_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<EyeIcon className="h-4" />
											<p>View Admin</p>
										</Link>
									</Menu.Item>
									{/* <Menu.Item>
										<Link
											to={"/admin/administrators/" + tableProps.row.original.admin_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm  items-center  space-x-2"
										>
											<PencilIcon className="h-4" />
											<p>Edit Admin</p>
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
			{/* TOP TABLE */}
			<p>
				{/* <button
					className="p-2 rounded-lg bg-cyan-600/10 hover:bg-cyan-600/20 transition text-cyan-700 font-medium text-sm"
					onClick={() => {
						TableRef.current.refreshTable(false);
					}}
				>
					Refresh Table(for testing)
				</button> */}
			</p>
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
							size="small"
							label="Showing"
							disabled={administratorsTableLoading}
							fullWidth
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
				ref={TableRef}
				passTableLoading={setAdministratorsTableLoading}
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/admins/paginated`}
				search={search}
				selectedPageSize={pageSize}
			></Table>
		</>
	);
};

export default DatatableAdministrators;
