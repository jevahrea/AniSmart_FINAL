import React, { useEffect, useState } from "react";
import { IMAGE_HANDLER_URL, axios } from "../../../../../../config/constants";
import useResidentStore from "../../../../../residentStore";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.core.css";
import "react-quill/dist/quill.snow.css";

import parse from "html-react-parser";
import dayjs from "dayjs";

const NarrativeReport = ({ details = {}, caseType = "" }) => {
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

	return (
		<div className="flex justify-center w-[410px]   mt-6 mx-6 px-5 ">
			<div className="w-full">
				<div className="flex justify-between mx-6 items-center space-x-3 text-center text-[7px]  ">
					<div>
						<img
							src={IMAGE_HANDLER_URL + resident.role.barangay.directory + "/logo/" + resident.role.barangay.logo}
							alt="logo"
							className=" w-14 h-14"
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
						<img src="/legazpiLogo.png" alt="legazpi logo" className=" w-14 h-14" />
					</div>
				</div>
				<div className="tracking-widest text-center text-[9px]">
					<p>OFFICE OF THE PUNONG BARANGAY</p>
				</div>
				<div className="tracking-wide font-bold text-center text-[16px] pb-2">
					<p>BLOTTER REPORT</p>
				</div>
				<div className="">
					<div className="grid grid-cols-2">
						<div>
							<p className="font-medium text-[9px]">COMPLAINANTS</p>
						</div>
						<div>
							<p className=" text-[9px]">{details.complainants}</p>
						</div>
					</div>
					<div className="grid grid-cols-2">
						<div>
							<p className="font-medium text-[9px]">RESPONDENTS</p>
						</div>
						<div>
							<p className=" text-[9px]">{details.respondents}</p>
						</div>
					</div>
					{details.witnesses && (
						<div className="grid grid-cols-2">
							<div>
								<p className="font-medium text-[9px]">WITNESSES</p>
							</div>
							<div>
								<p className=" text-[9px]">{details.witnesses}</p>
							</div>
						</div>
					)}
					{caseType && (
						<div className="grid grid-cols-2">
							<div>
								<p className="font-medium text-[9px]">NATURE &nbsp;&nbsp;OF COMPLAINT</p>
							</div>
							<div>
								<p className=" text-[9px] tracking-wide">{caseType}</p>
							</div>
						</div>
					)}
				</div>
				<div className=" text-[9px] mt-4  ">
					<div>{parse(details.narrative ?? "")}</div>
					{/* <div className="narrative-container"> */}
					{/* <ReactQuill value={details.narrative} readOnly={true} theme={"bubble"} /> */}
					{/* </div> */}

					{/* <p className="indent-10 pb-5">
						I further certify that this Certification is a requirement for{" "}
						{whateverPurpose ? " Whatever legal purpose it may serve him." : details.purpose}.
					</p> */}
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

export default NarrativeReport;
