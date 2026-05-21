import React, { useEffect, useState } from "react";
import { IMAGE_HANDLER_URL, axios } from "../../../../../../config/constants";
import useResidentStore from "../../../../../residentStore";

import dayjs from "dayjs";

const CollectionReport = ({ details = {} }) => {
	const [barangay, setBarangay] = useState("");
	const resident = useResidentStore((state) => state.resident);

	useEffect(() => {
		const fetchBarangay = async () => {
			const response = await axios.get(`/api/barangays/${resident.role.barangay.barangay_id}`);
			console.log("RES", response.data);
			setBarangay(response.data.barangay);
		};
		fetchBarangay();
	}, [resident.role.barangay.barangay_id]);

	function weeklyDateRange() {
		let curr = new Date(details?.selectedDate); // get current date
		let first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week
		let last = first + 6; // last day is the first day + 6
		let firstday = new Date(curr.setDate(first)); // 06-Jul-2014
		let lastday = new Date(curr.setDate(last)); //12-Jul-2014

		return `${dayjs(firstday).format("MMMM D, YYYY")} - ${dayjs(lastday).format("MMMM D, YYYY")}`;
	}

	return (
		<div className="flex justify-center w-[410px]   mt-6 mx-6 px-5 ">
			<div className="w-full">
				<div className="flex justify-between mx-6 items-center space-x-3 text-center text-[7px] pb-2 ">
					<div>
						<img
							src={IMAGE_HANDLER_URL + resident.role.barangay.directory + "/logo/" + resident.role.barangay.logo}
							alt="logo"
							className=" w-16 h-16"
						/>
					</div>
					<div className="tracking-wide">
						<p>Republic of the Philippines</p>
						<p>Province of Albay</p>
						<p>City of Legazpi</p>
						<p>
							Barangay Anislag - {resident.role.barangay.name}
						</p>
					</div>
					<div>
						{/* Legazpi Logo */}
						<img src="/legazpiLogo.png" alt="legazpi logo" className=" w-16 h-16" />
					</div>
				</div>
				<div className="tracking-widest text-center text-[9px]">
					<p>OFFICE OF THE PUNONG BARANGAY</p>
				</div>
				<hr className="my-4" />

				<div className="tracking-wide font-bold text-center text-[16px] ">
					<p>COLLECTION REPORT</p>
				</div>
				{details.reportType === "DAILY" && <p className="text-center pb-7 text-[12px]">{dayjs(details.selectedDate).format("MMMM D, YYYY")}</p>}
				{details.reportType === "WEEKLY" && <p className="text-center pb-7 text-[12px]">{weeklyDateRange()}</p>}
				{details.reportType === "MONTHLY" && <p className="text-center pb-7 text-[12px]">{dayjs(details.selectedDate).format("MMMM YYYY")}</p>}
				{details.reportType === "YEARLY" && (
					<p className="text-center pb-7 text-[12px]">YEAR&nbsp;&nbsp;{dayjs(details.selectedDate).format("YYYY")}</p>
				)}
				<div className=" text-[9px] px-5 text-justify">
					<table className="table-auto w-full">
						<thead className="table-header-group">
							<tr className="table-row text-left  text-[10px]">
								<th>Document</th>
								<th>Collection</th>
								<th>Issued</th>
							</tr>
						</thead>
						<tbody className=" text-[10px]">
							{details.rep.map((r, index) => (
								<tr className=" " key={index}>
									<td className="py-2">
										<p className="">{r.name}</p>
									</td>
									<td className="py-2">
										<p className="font-medium">PHP &nbsp;&nbsp;{r.total}</p>
									</td>
									<td className="py-2">
										<p className="font-medium">{r.total_issued}</p>
									</td>
								</tr>
							))}
							<tr>
								<td className="py-2 text-right">
									<p className="text-[10px] pr-6  font-medium">TOTAL</p>
								</td>
								<td className="font-medium">PHP&nbsp;&nbsp;{details.finalTotalCollection.toFixed(2)}</td>
								<td className="font-medium">{details.finalTotalIssued}</td>
							</tr>
						</tbody>
					</table>
					{/* <p className="pt-4 pb-7">Issued on {dayjs(details?.issued_at).format("MMMM D , YYYY")}.</p> */}
					<div className=" pt-4">
						<p className="">Issued on {dayjs().format("MMMM D , YYYY")}.</p>
						<p className="mt-2 mb-2">Prepared by:</p>
						<p className="font-bold text-[9px] tracking-widest text-uppercase uppercase">
							{resident.first_name}&nbsp;
							{resident.middle_initial}&nbsp;
							{resident.last_name}&nbsp;
							{resident.suffix}
						</p>
						<p className="text-[7px]">OFFICER&nbsp;&nbsp;IN CHARGE</p>
					</div>
				</div>

				<div className="flex justify-end m-8">
					<div>
						<p className="font-bold text-[9px] tracking-widest">{barangay?.officials?.[0]?.display_name}</p>
						<p className="text-[7px]">PUNONG BARANGAY</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CollectionReport;
