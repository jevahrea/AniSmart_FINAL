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
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

import { paymentStatus } from "../Pills/paymentStatus";
import { requestStatus } from "../Pills/requestStatus";

import dayjs from "dayjs";

const DatatableDocumentRequests = () => {
	const [search, setSearch] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [filterRequestStatus, setFilterRequestStatus] = useState("ALL");
	const [filterPaymentStatus, setFilterPaymentStatus] = useState("ALL");
	const [filterDocumentType, setFilterDocumentType] = useState("ALL");

	//DATE FILTER
	const [filterDate, setFilterDate] = useState("ALL");
	const [filterDateFrom, setFilterDateFrom] = useState(null);
	const formattedFilterDateFrom = useRef();
	const [filterDateTo, setFilterDateTo] = useState(null);
	const formattedFilterDateTo = useRef();

	const [tableLoading, setTableLoading] = useState();
	const [openFilterModal, setOpenFilterModal] = useState(false);

	const TableRef = useRef();

	//DEFINE COLUMNS
	const columns = [
		{
			Header: "Ticket #",
			accessor: "ticket_code",
			width: 130,
			minWidth: 130,
			maxWidth: 130,
			disableSortBy: true,
			Cell: (tableProps) => <p className="font-medium">{tableProps.row.original.ticket_code}</p>,
		},
		{
			Header: "Full Name",
			accessor: "full_name",
			width: 120,
			minWidth: 120,
			maxWidth: 120,
			sortDescFirst: true,
			Cell: (tableProps) => <p>{tableProps.row.original.full_name}</p>,
		},
		{
			Header: "Request Status",
			accessor: "request_status",
			width: 100,
			minWidth: 100,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>{requestStatus[tableProps.row.original.request_status]}</p>,
		},
		{
			Header: "Payment Status",
			accessor: "payment_status",
			width: 100,
			minWidth: 100,
			maxWidth: 100,
			sortDescFirst: true,
			Cell: (tableProps) => <p>{paymentStatus[tableProps.row.original.payment_status]}</p>,
		},
		{
			Header: "Document Type",
			accessor: "document_type",
			width: 100,
			minWidth: 50,
			maxWidth: 100,
			disableSortBy: true,
			Cell: (tableProps) => <p>{tableProps.row.original.barangay_document_settings.barangay_document_settings.name}</p>,
		},
		{
			Header: "Created At",
			accessor: "created_at",
			Cell: (tableProps) => (
				<p className="">
					{dayjs(tableProps.row.original.created_at).format("MMM D, YYYY")}
					<br />
					{dayjs(tableProps.row.original.created_at).format("h:mmA")}
				</p>
			),
			sortDescFirst: true,
		},
		{
			Header: "Claim Date",
			accessor: "claim_date",
			Cell: (tableProps) => (
				<p className="">
					{dayjs(tableProps.row.original.claim_date).format("MMM D, YYYY")}
					<br />
					{dayjs(tableProps.row.original.claim_date).format("h:mmA")}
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
											to={"/documentrequests/" + tableProps.row.original.barangay_document_request_id}
											className="flex transition-all hover:bg-gray-500/10 w-full p-3 text-xs md:text-sm items-center space-x-2 border-b"
										>
											<EyeIcon className="h-4" />
											<p>View Request</p>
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
							label="Search Ticket/Full name/Email/OR Number"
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

				{/* FILTER BY DOCUMENT TYPE AND STATUS */}

				{/* Filter Modal */}
				<Dialog open={openFilterModal} keepMounted={true} onClose={() => setOpenFilterModal(false)} maxWidth={"xs"}>
					<DialogTitle>Requests Filters</DialogTitle>
					<DialogContent>
						<div className="space-y-3 mt-2">
							<TextField
								select
								size="small"
								fullWidth
								label="Document Type"
								disabled={tableLoading}
								value={filterDocumentType}
								onChange={(e) => {
									setFilterDocumentType(e.target.value);
									TableRef.current.filter();
								}}
								margin="dense"
								className="col-span-2 md:col-span-1"
								classes={{ root: "text-red-800" }}
							>
								<MenuItem value="ALL" key="allTypes">
									<p>ALL</p>
								</MenuItem>
								<MenuItem value="1">
									<p>Barangay Clearance</p>
								</MenuItem>
								<MenuItem value="2">
									<p>Barangay Business Permit</p>
								</MenuItem>
								<MenuItem value="3">
									<p>Certificate of Indigency</p>
								</MenuItem>
								<MenuItem value="4">
									<p>Cedula</p>
								</MenuItem>
							</TextField>
							<div className="grid grid-cols-2 gap-x-2">
								<TextField
									select
									size="small"
									fullWidth
									label="Request Status"
									disabled={tableLoading}
									value={filterRequestStatus}
									onChange={(e) => {
										setFilterRequestStatus(e.target.value);
										TableRef.current.filter();
									}}
									margin="dense"
									className="w-36"
									classes={{ root: "text-red-800" }}
								>
									<MenuItem value="ALL" key="allStatus">
										<p>ALL</p>
									</MenuItem>
									<MenuItem value="1">
										<p>PENDING</p>
									</MenuItem>
									<MenuItem value="2">
										<p>APPROVED</p>
									</MenuItem>
									<MenuItem value="3">
										<p>ISSUED</p>
									</MenuItem>
									<MenuItem value="4">
										<p>REJECTED</p>
									</MenuItem>
								</TextField>
								<TextField
									select
									size="small"
									fullWidth
									label="Payment Status"
									disabled={tableLoading}
									value={filterPaymentStatus}
									onChange={(e) => {
										setFilterPaymentStatus(e.target.value);
										TableRef.current.filter();
									}}
									margin="dense"
									className="w-36"
									classes={{ root: "text-red-800" }}
								>
									<MenuItem value="ALL" key="allStatus">
										<p>ALL</p>
									</MenuItem>
									<MenuItem value="1">
										<p>PENDING</p>
									</MenuItem>
									<MenuItem value="2">
										<p>UNPAID</p>
									</MenuItem>
									<MenuItem value="3">
										<p>PAID</p>
									</MenuItem>
									<MenuItem value="4">
										<p>FREE</p>
									</MenuItem>
									<MenuItem value="5">
										<p>VOID</p>
									</MenuItem>
								</TextField>
							</div>

							{/* DATE FILTER */}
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
								margin="dense"
								className="col-span-2 md:col-span-1"
								classes={{ root: "text-red-800" }}
							>
								<MenuItem value="ALL" key="allTypes">
									<p>NONE</p>
								</MenuItem>
								<MenuItem value="created_at">
									<p>Created At</p>
								</MenuItem>
								<MenuItem value="updated_at">
									<p>Updated At</p>
								</MenuItem>
								<MenuItem value="claim_date">
									<p>Expected Claim Date</p>
								</MenuItem>
								<MenuItem value="issued_at">
									<p>Date Issued</p>
								</MenuItem>
								<MenuItem value="paid_at">
									<p>Date Paid</p>
								</MenuItem>
							</TextField>
							<div className="grid grid-cols-2 gap-x-2">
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
										renderInput={(params) => <TextField size="small" margin="dense" {...params} />}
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
										renderInput={(params) => <TextField size="small" margin="dense" {...params} />}
									/>
								</LocalizationProvider>
							</div>
						</div>
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setOpenFilterModal(false)}>Close</Button>
					</DialogActions>
				</Dialog>
			</Box>
			<Table
				ref={TableRef}
				columns={columns}
				defaultSort={defaultSort}
				url="/api/barangays/1/documentrequests"
				search={search}
				selectedPageSize={pageSize}
				filter={JSON.stringify({
					request_status: filterRequestStatus,
					payment_status: filterPaymentStatus,
					document_type_id: filterDocumentType,
					filter_date: filterDate,
					date_from: formattedFilterDateFrom.current,
					date_to: formattedFilterDateTo.current,
				})}
				passTableLoading={setTableLoading}
			></Table>
		</>
	);
};

export default DatatableDocumentRequests;
