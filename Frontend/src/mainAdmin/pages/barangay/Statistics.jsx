import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { Skeleton } from "@mui/material";
import ViewBarangayWrapper from "./ViewBarangayWrapper";
import useAdminBarangayStore from "./barangayStore";
import Tooltip from "@mui/material/Tooltip";
import Officials from "./Officials";
const Statistics = () => {
	// const { param } = useParams();
	const barangay = useAdminBarangayStore((state) => state.barangay);
	const isLoading = useAdminBarangayStore((state) => state.isLoading);
	// console.log(param)
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<ViewBarangayWrapper currentPage="statistics">
			<h2 className="mb-4 text-lg font-semibold">Statistics</h2>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-10">
				<div className="border-2 rounded-md p-4">
					<div className="flex justify-between">
						<p className="mb-2">Registered Residents</p>
						<Link
							to={`/admin/barangays/${barangay.barangay_id}/residents`}
							className=" transition-all font-medium rounded-md hover:bg-blue-600/20 p-1 text-xs md:text-sm  cursor-pointer"
						>
							<Tooltip title="View Residents">
								<EllipsisVerticalIcon className="h-6" />
							</Tooltip>
						</Link>
					</div>
					{isLoading ? (
						<Skeleton variant="rectangular" className="rounded-md w-1/4" height="40px" />
					) : (
						<h3 className="text-4xl font-medium mb-2">{barangay.nameOfResidents}</h3>
					)}
				</div>
				<div className="border-2 rounded-md px-4 py-4">
					<div className="flex justify-between">
						<p className="mb-2">Hotlines</p>
						<Link
							to={`/admin/barangays/${barangay.barangay_id}/hotlines`}
							className="transition-all font-medium rounded-md hover:bg-blue-600/20 p-1 text-xs md:text-sm  cursor-pointer inline-block"
						>
							<Tooltip title="View Hotlines">
								<EllipsisVerticalIcon className="h-6" />
							</Tooltip>
						</Link>
					</div>
					{isLoading ? (
						<Skeleton variant="rectangular" className="rounded-md w-1/4" height="40px" />
					) : (
						<h3 className="text-4xl font-medium mb-2">{barangay.nameOfHotlines}</h3>
					)}
				</div>

				{/* <div className="border-2 rounded-md p-4">
					<div className="flex justify-between">
						<p className="mb-2">Posts</p>
						<Link
							to={`/admin/barangays/${barangay.barangay_id}/posts`}
							className=" transition-all font-medium rounded-md hover:bg-blue-600/20 p-1 text-xs md:text-sm  cursor-pointer"
						>
							<Tooltip title="View Post">
								<EllipsisVerticalIcon className="h-6" />
							</Tooltip>
						</Link>
					</div>
					{isLoading ? (
						<Skeleton variant="rectangular" className="rounded-md w-1/4" height="40px" />
					) : (
						<h3 className="text-4xl font-medium mb-2">{barangay.nameOfResidents}</h3>
					)}

			
				</div> */}
			</div>
			<Officials />
		</ViewBarangayWrapper>
	);
};

export default Statistics;
