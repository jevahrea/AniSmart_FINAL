import classnames from "classnames";
import { ChevronDoubleLeftIcon, ChevronLeftIcon, ChevronDoubleRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const Pagination = ({ canPreviousPage, previousPage, canNextPage, nextPage, tableLoading, pageOptions, pageIndex, totalRows, gotoPage, pageCount }) => {
	return (
		<>
			<div className="flex-1 flex justify-between md:hidden mb-2">
				<button
					onClick={() => previousPage()}
					disabled={!canPreviousPage}
					className={classnames(
						!canPreviousPage ? "text-gray-300" : "text-black-800 hover:bg-gray-50",
						"p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm rounded-md"
					)}
				>
					Previous
				</button>
				<button
					onClick={() => nextPage()}
					disabled={!canNextPage}
					className={classnames(
						!canNextPage ? "text-gray-300" : "text-black-800 hover:bg-gray-50",
						"p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm rounded-md"
					)}
				>
					Next
				</button>
			</div>
			<div className="pagination rounded-b-md flex justify-between items-center mb-4 ">
				<p className="text-sm text-gray-500">
					{tableLoading ? (
						"Fetching Data..."
					) : (
						<>
							Page &nbsp;{pageOptions.length ? pageIndex + 1 : 0} of {pageOptions.length} &nbsp;&nbsp;&nbsp; Total Results: {totalRows}
						</>
					)}
				</p>
				<div className="hidden md:block">
					<button
						onClick={() => gotoPage(0)}
						className={[
							!canPreviousPage ? "text-gray-300 " : "text-black-800 hover:bg-gray-50 ",
							" p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm rounded-l-md",
						]}
						disabled={!canPreviousPage}
					>
						<ChevronDoubleLeftIcon className="h-5 w-5" />
					</button>
					<button
						onClick={() => previousPage()}
						className={classnames(
							!canPreviousPage ? "text-gray-300" : "text-black-800 hover:bg-gray-50",
							"p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm"
						)}
						disabled={!canPreviousPage}
					>
						<ChevronLeftIcon className="h-5 w-5" />
					</button>
					<button
						onClick={() => nextPage()}
						className={classnames(
							!canNextPage ? "text-gray-300" : "text-black-800 hover:bg-gray-50",
							"p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm"
						)}
						disabled={!canNextPage}
					>
						<ChevronRightIcon className="h-5 w-5" />
					</button>
					<button
						onClick={() => gotoPage(pageCount - 1)}
						className={classnames(
							!canNextPage ? "text-gray-300" : "text-black-800 hover:bg-gray-50",
							"p-2 relative inline-flex items-center border border-gray-300 bg-white text-sm rounded-r-md"
						)}
						disabled={!canNextPage}
					>
						<ChevronDoubleRightIcon className="h-5 w-5" aria-hidden="true" />
					</button>
				</div>
			</div>
		</>
	);
};

export default Pagination;
