import React, { useEffect, useState } from "react";
import { IMAGE_HANDLER_URL, axios } from "../../../../../../config/constants";
import useResidentStore from "../../../../../residentStore";

import dayjs from "dayjs";

const Clearance = ({ details, whateverPurpose, hasDerogatory }) => {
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
		<div className="flex justify-center">
			<div className="flex justify-center w-[410px] h-[570px] bg-[#fff] m-6 px-5 py-3 shadow-md">
				<div>
					<div className="flex justify-between mx-5 items-center space-x-3 text-center text-[7px] pb-2">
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

					<div className="grid grid-cols-6 ">
						<div className="col-span-2 content-between">
							<p className="text-[9px]   font-bold text-green-900/80 pb-4 text-center">
								{" "}
								SANGGUINANG
								<br />
								BARANGAY
							</p>

							<div className="text-start text-[9px] space-y-2 pb-6">
								{barangay.officials?.map((officials, index) => (
									<div key={index}>
										<p className="text-[8px] tracking-widest">{officials.display_name}</p>
										<p className="text-[7px] text-green-800/80">{officials.position}</p>
									</div>
								))}
							</div>
							<div>
								<p className="text-[7px] font-bold">OR Number: {details.or_number || details.or_number !== 0 ? details.or_number : "_____"}</p>
							</div>
							<div>
								<p className="text-[7px] font-bold">
									Date Issued: {details.issued_at ? dayjs(details?.issued_at).format("MMMM D , YYYY") : "---"}
								</p>
							</div>
							<div>
								<p className="text-[7px] font-bold">Amount Paid: PHP {details.captured_fee} </p>
							</div>
							<div>
								<p className="text-[7px] font-bold">Validity: {details?.barangay_document_settings.validity} days</p>
							</div>
							<div>
								<p className="text-[7px] font-bold">NOT VALID WITHOUT DRY SEAL</p>
							</div>
						</div>
						<div className="col-span-4 pl-3">
							<div className="tracking-widest font-bold text-center text-[16px] pb-7">
								<p>BARANGAY CLEARANCE</p>
							</div>
							<p className="text-[9px] font-semibold pb-2">TO WHOM IT MAY CONCERN:</p>
							<p className="text-[9px] pb-2 indent-8 text-justify">
								This is to certify that as per record, the person whose name and signature appearing herein has requested a clearance from this
								office with the following details
							</p>

							{/* Resident information */}

							<div className="text-[9px] w-[200px] space-y-1">
								<p>
									Full Name: <b> {details?.full_name}</b>{" "}
								</p>
								<p>
									Sex: <b> {details?.gender === "M" ? "Male" : "Female"} </b>
								</p>
								<p>
									Birthdate: <b> {dayjs(details.birthdate).format("MMMM D , YYYY")}</b>{" "}
								</p>
								<p>
									Age: <b> {details?.age}</b>{" "}
								</p>
								<p>
									Civil Status: <b>{details?.civil_status === "S" ? "Single" : details?.civil_status === "M" ? "Married" : "Widowed"}</b>{" "}
								</p>
								<p>
									Address: <b> {details?.home_address} </b>
								</p>

								{!whateverPurpose && (
									<p>
										Purpose: <b> {details.purpose}</b>{" "}
									</p>
								)}
								{hasDerogatory && <p className="text-justify">Remarks: Has derogatory record attached to this file.</p>}
								{!hasDerogatory && <p>Remarks: No Derogatory Record.</p>}
							</div>

							<div className="text-[9px] py-2 indent-8">
								<p className="text-justify">
									This certificate is issued upon the request of the above subject for{" "}
									{whateverPurpose ? " whatever legal purpose it may serve him" : " the purpose stated"}.
								</p>
							</div>

							<div className=" flex justify-end items-center mx-8 mt-16 font-semibold text-center">
								<div>
									<p className="font-bold text-[9px] tracking-widest">{barangay?.officials?.[0]?.display_name}</p>
									<p className="text-[7px]">PUNONG BARANGAY</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Clearance;
