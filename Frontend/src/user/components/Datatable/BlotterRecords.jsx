import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

import Table from "./Table/Table";

import { EyeIcon, PencilIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { MenuItem, TextField, Button } from "@mui/material";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import { useEffect } from "react";
import Box from "@mui/material/Box";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

import { blotterReportStatus } from "../Pills/blotterReportStatus";

import dayjs from "dayjs";

const DatatableBlotterRecords = ({ barangay_id }) => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [caseTypes, setCaseTypes] = useState([]);
	const [filterReportStatus, setFilterReportStatus] = useState("ALL");

	const [filterCaseType, setFilterCaseType] = useState("ALL");

	//DATE FILTER
	const [filterDate, setFilterDate] = useState("ALL");
	const [filterDateFrom, setFilterDateFrom] = useState(null);
	const formattedFilterDateFrom = useRef();
	const [filterDateTo, setFilterDateTo] = useState(null);
	const formattedFilterDateTo = useRef();

	const [tableLoading, setTableLoading] = useState();
	const [openFilterModal, setOpenFilterModal] = useState(false);

	const TableRef = useRef();

	const fetchData = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${barangay_id}/blotter/coveredcases`);
		setCaseTypes(res.data.cases);
	}, [barangay_id]);

	// Get Barangays list
	useEffect(() => {
		if (barangay_id) {
			fetchData();
		}
	}, [fetchData, barangay_id]);

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "Complainants",
			accessor: "complainants",
			width: 240,
			minWidth: 240,
			maxWidth: 240,
			sortDescFirst: true,
			Cell: (tableProps) => <p className="font-semibold">{tableProps.row.original.complainants}</p>,
		},
		{
			Header: "Respondents",
			accessor: "respondents",
			width: 220,
			minWidth: 220,
			maxWidth: 220,
			sortDescFirst: true,
			Cell: (tableProps) => <p className="font-semibold">{tableProps.row.original.respondents}</p>,
		},
		{
			Header: "Incident Date",
			accessor: "incident_date",
			Cell: (tableProps) => (
				<p className="text-xs">
					{dayjs(tableProps.row.original.incident_date).format("MMM D, YYYY")}
					<br />
					{dayjs(tableProps.row.original.incident_date).format("h:mmA")}
				</p>
			),
			sortDescFirst: true,
		},

		{
			Header: "Created At",
			accessor: "created_at",
			Cell: (tableProps) => (
				<p className="text-xs">
					{dayjs(tableProps.row.original.created_at).format("MMM D, YYYY")}
					<br />
					{dayjs(tableProps.row.original.created_at).format("h:mmA")}
				</p>
			),
			sortDescFirst: true,
		},
		{
			Header: "Status",
			accessor: "status",
			width: 120,
			minWidth: 120,
			maxWidth: 120,
			sortDescFirst: true,
			Cell: (tableProps) => <p>{blotterReportStatus[tableProps.row.original.status]}</p>,
		},

		{
			Header: "Last Update",
			accessor: "updated_at",
			Cell: (tableProps) => (
				<p className="text-xs">
					{dayjs(tableProps.row.original.updated_at).format("MMM D, YYYY")}
					<br />
					{dayjs(tableProps.row.original.updated_at).format("h:mmA")}
				</p>
			),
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
							<Menu.Button className="transition-all rounded-md rounded-full hover:bg-gray-400/10 px-2 py-2 text-center flex items-center">
								<Cog6ToothIcon className="h-5 "></Cog6ToothIcon>
							</Menu.Button>
							<Menu.Items className="rounded-md border shadow-sm bg-white focus:outline-none">
								<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
								<div className="relative bg-white rounded-md overflow-hidden">
									<Menu.Item>
										<Link
											to={"/blotterrecords/" + tableProps.row.original.barangay_blotter_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<EyeIcon className="h-4" />
											<p>View Report</p>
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

	const defaultSort = { id: "created_at", desc: true };

	return (
		<>
			<Box sx={{}} className="mt-4">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-x-2">
					<div className="col-span-1 lg:col-span-2">
						<TextField
							variant="outlined"
							name="search"
							type="text"
							label="Search Name/Contact"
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
					<div className="col-span-1 flex justify-between items-center space-x-3">
						<TextField
							select
							size="small"
							label="Showing"
							className="col-span-2"
							fullWidth
							disabled={tableLoading}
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
						{/* <div className="flex flex-col justify-center"> */}
						<div
							className="flex flex-row items-center space-x-2 text-gray-700 cursor-pointer"
							onClick={() => {
								setOpenFilterModal(true);
							}}
						>
							<p className="text-sm">Filter</p>
							<AdjustmentsHorizontalIcon className="w-5 h-5"></AdjustmentsHorizontalIcon>
						</div>
						{/* </div> */}
					</div>
				</div>
			</Box>
			{/* Filter Modal */}
			<Dialog open={openFilterModal} keepMounted={true} onClose={() => setOpenFilterModal(false)} maxWidth={"xs"}>
				<DialogTitle>Record Filters</DialogTitle>
				<DialogContent>
					<div className="space-y-3 mt-2">
						<TextField
							select
							size="small"
							fullWidth
							label="Date Filter"
							disabled={tableLoading}
							value={filterDate}
							onChange={(e) => {
								setFilterDate(e.target.value);
								if (e.target.value === "ALL") {
									setFilterDateFrom(null);
									setFilterDateTo(null);
								}
								TableRef.current.filter();
							}}
						>
							<MenuItem value="ALL" key="allTypes">
								<p>NONE</p>
							</MenuItem>
							<MenuItem value="incident_date">
								<p>Incident Date</p>
							</MenuItem>
							<MenuItem value="created_at">
								<p>Created At</p>
							</MenuItem>
							<MenuItem value="updated_at">
								<p>Updated At</p>
							</MenuItem>
						</TextField>
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-x-2">
							<LocalizationProvider dateAdapter={AdapterDayjs}>
								<DesktopDatePicker
									label="Date From"
									inputFormat="MM/DD/YYYY"
									value={filterDateFrom}
									onChange={(newValue) => {
										setFilterDateFrom(newValue);
										formattedFilterDateFrom.current = dayjs(newValue).format("YYYY-MM-DD");
									}}
									disabled={tableLoading || filterDate === "ALL"}
									renderInput={(params) => <TextField size="small" {...params} />}
								/>
							</LocalizationProvider>
							<LocalizationProvider dateAdapter={AdapterDayjs}>
								<DesktopDatePicker
									label="Date To"
									inputFormat="MM/DD/YYYY"
									value={filterDateTo}
									disabled={tableLoading || filterDate === "ALL"}
									onChange={(newValue) => {
										setFilterDateTo(newValue);
										formattedFilterDateTo.current = dayjs(newValue).format("YYYY-MM-DD");
									}}
									renderInput={(params) => <TextField size="small" {...params} />}
								/>
							</LocalizationProvider>
						</div>
						<TextField
							select
							size="small"
							fullWidth
							label="Report Status"
							disabled={tableLoading}
							value={filterReportStatus}
							className=""
							onChange={(e) => {
								setFilterReportStatus(e.target.value);
								TableRef.current.filter();
							}}
							margin="dense"
						>
							<MenuItem value="ALL" key="allStatus">
								<p>ALL</p>
							</MenuItem>
							<MenuItem value="1">
								<p>PENDING</p>
							</MenuItem>
							<MenuItem value="2">
								<p>VERIFIED</p>
							</MenuItem>
							<MenuItem value="3">
								<p>FALSE REPORT</p>
							</MenuItem>
						</TextField>
						<TextField
							select
							size="small"
							label="Case"
							fullWidth
							value={filterCaseType}
							disabled={tableLoading}
							onChange={(e) => {
								setFilterCaseType(e.target.value);
								TableRef.current.filter();
							}}
							margin="dense"
							className="w-48"
						>
							<MenuItem value="ALL" key="allBarangayRoles">
								<p>ALL</p>
							</MenuItem>
							<MenuItem value="UNLABELED" key="unlabeled">
								<p>UNLABELED (NO CASE TYPE)</p>
							</MenuItem>
							{caseTypes.map((c) => (
								<MenuItem key={c.barangay_case_type_id} value={c.barangay_case_type_id}>
									<p>
										{c.case} {c.details}
									</p>
								</MenuItem>
							))}
						</TextField>
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpenFilterModal(false)}>Close</Button>
				</DialogActions>
			</Dialog>
			<Table
				ref={TableRef}
				columns={columns}
				defaultSort={defaultSort}
				url={`/api/barangays/${barangay_id}/blotter`}
				search={search}
				selectedPageSize={pageSize}
				filter={JSON.stringify({
					barangay_id: barangay_id,
					barangay_case_type_id: filterCaseType,
					status: filterReportStatus,
					filter_date: filterDate,
					date_from: formattedFilterDateFrom.current,
					date_to: formattedFilterDateTo.current,
				})}
				passTableLoading={setTableLoading}
			></Table>
		</>
	);
};

export default DatatableBlotterRecords;
