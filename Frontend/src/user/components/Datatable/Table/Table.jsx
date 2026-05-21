import { useMemo, useCallback, useState, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import { useTable, usePagination, useSortBy, useAsyncDebounce, useFlexLayout } from "react-table";
import { CircularProgress } from "@mui/material";
import { ChevronDownIcon, ChevronUpIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { axios } from "../../../../config/constants";
import DataPagination from "./Pagination";

const Table = forwardRef(({ columns, defaultSort, selectedPageSize, url, search, filter, passTableLoading }, ref) => {
	const [tableLoading, setTableLoading] = useState(true);
	const [rows, setRows] = useState([]);
	const [pageCount, setPageCount] = useState(0);
	const [totalRows, setTotalRows] = useState(0);
	const fetchIdRef = useRef(0);
	const searchRef = useRef(search);

	const memoizedDefaultSort = useMemo(() => [{ ...defaultSort }], [defaultSort]);
	const memoizedColumns = useMemo(() => columns, [columns]);

	useImperativeHandle(ref, () => ({
		refreshTable: (maintain) => {
			setTableLoading(true);
			if (maintain) {
				delayedFetchData({ pageIndex, pageSize, search, sortBy, filter });
			} else {
				delayedFetchData({ pageIndex: 0, pageSize, search: "", sortBy, filter });
			}
		},
		filter: () => {
			setTableLoading(true);
			delayedFetchData({ pageIndex, pageSize, search, sortBy, filter });
		},
	}));

	const tableInstance = useTable(
		{
			columns: memoizedColumns,
			data: rows,
			manualPagination: true,
			manualSortBy: true,
			disableMultiSort: true,
			defaultCanSort: true,
			pageCount,
			initialState: { pageSize: selectedPageSize, pageIndex: 0, sortBy: memoizedDefaultSort },
		},
		useSortBy,
		usePagination,
		useFlexLayout
	);

	const {
		getTableProps,
		getTableBodyProps,
		headerGroups,
		prepareRow,
		page,
		canPreviousPage,
		canNextPage,
		pageOptions,
		gotoPage,
		nextPage,
		previousPage,
		setPageSize,
		state: { pageIndex, pageSize, sortBy },
	} = tableInstance;

	const fetchData = useCallback(
		async ({ pageIndex, pageSize, search, sortBy }) => {
			const fetchId = ++fetchIdRef.current;
			setTableLoading(true);

			//Only update if this is the latest fetch
			if (fetchId === fetchIdRef.current) {
				//+1 to page index because api's page 0 and 1 are the same
				if (search !== searchRef.current) {
					searchRef.current = search; //compare from previous search
				}
				let sortString = "";
				if (sortBy.length === 0) {
					sortString = "";
				} else {
					sortString = `&sortBy=${sortBy[0].id}&sortOrder=${sortBy[0].desc ? "DESC" : "ASC"}`;
				}

				let filterString = "";
				if (filter) {
					for (let [key, value] of Object.entries(JSON.parse(filter))) {
						filterString += `&${key}=${value}`;
					}
				}

				try {
					const res = await axios.get(`${url}?page=${pageIndex}&size=${pageSize}&search=${search}${sortString}${filterString}`, {
						withCredentials: true,
					});
					setRows(res.data.data ?? []);
					setPageCount(res.data.totalPages);
					setTotalRows(res.data.totalItems);
				} catch (err) {
					console.log(err);
					setRows([]);
					setPageCount(0);
					setTotalRows(0);
				}

				setTableLoading(false);
			}
		},
		[url, filter]
	);

	const delayedFetchData = useAsyncDebounce(fetchData, 250);

	useEffect(() => {
		setTableLoading(true);
		setPageSize(selectedPageSize);
		if (search !== searchRef.current) {
			searchRef.current = search;
			gotoPage(0);
		}
		delayedFetchData({ pageIndex, pageSize, search, sortBy });
	}, [delayedFetchData, pageIndex, pageSize, search, sortBy, setPageSize, selectedPageSize, filter, gotoPage]);

	useEffect(() => {
		if (passTableLoading instanceof Function) {
			passTableLoading(tableLoading);
		}
	}, [tableLoading, passTableLoading]);

	return (
		<>
			<div className="relative w-full ">
				{tableLoading && (
					<div className="absolute bg-gray-50/90 inset-0 w-full h-full z-[100] flex flex-col justify-center rounded-md transition-all duration-1000">
						<div className="flex flex-col justify-center items-center font-bold drop-shadow-xl">
							<CircularProgress color="inherit" size={50} />
							<h2 className="mt-4">Fetching Data</h2>
						</div>
					</div>
				)}
				<div className="my-4 overflow-x-auto drop-shadow-sm rounded-md min-w-full">
					<table {...getTableProps()} className="table-auto overflow-x-auto w-full border rounded-md">
						<thead className="bg-gray-50">
							{headerGroups.map((headerGroup) => (
								<tr {...headerGroup.getHeaderGroupProps()}>
									{headerGroup.headers.map((column) => (
										<th
											className="p-4 text-left text-xs md:text-sm font-medium"
											{...column.getHeaderProps(column.getSortByToggleProps({ title: undefined }))}
										>
											{column.render("Header")}
											{/* Add a sort direction indicator */}
											<span>
												{column.canSort &&
													(column.isSorted ? (
														column.isSortedDesc ? (
															<ChevronDownIcon className="h-3 ml-1  inline"></ChevronDownIcon>
														) : (
															<ChevronUpIcon className="h-3 ml-1 p-0 inline"></ChevronUpIcon>
														)
													) : (
														<ChevronUpDownIcon className="h-3 ml-0 p-0  inline"></ChevronUpDownIcon>
													))}
											</span>
										</th>
									))}
								</tr>
							))}
						</thead>
						<tbody className="bg-white divide-y divide-gray-200 text-xs md:text-sm break-words" {...getTableBodyProps()}>
							{(page.length > 0 &&
								page.map((row) => {
									prepareRow(row);
									return (
										<tr {...row.getRowProps()} className="even:bg-gray-200/20 hover:bg-gray-200/70 odd:bg-white">
											{row.cells.map((cell) => {
												return (
													<td className="p-4" {...cell.getCellProps()}>
														{cell.render("Cell")}
													</td>
												);
											})}
										</tr>
									);
								})) ||
								(!tableLoading ? (
									<tr>
										<td colSpan={30} className="py-10">
											<center>No data available.</center>
										</td>
									</tr>
								) : (
									<tr>
										<td colSpan={30} className="py-10 h-52"></td>
									</tr>
								))}
						</tbody>
					</table>
				</div>
			</div>

			<DataPagination
				canPreviousPage={canPreviousPage}
				previousPage={previousPage}
				canNextPage={canNextPage}
				nextPage={nextPage}
				gotoPage={gotoPage}
				tableLoading={tableLoading}
				pageOptions={pageOptions}
				pageIndex={pageIndex}
				pageCount={pageCount}
				totalRows={totalRows}
			></DataPagination>
		</>
	);
});

export default Table;
