import React, { useEffect, useState } from "react";
import { IMAGE_HANDLER_URL, axios } from "../../../../../../config/constants";
import useResidentStore from "../../../../../residentStore";

import dayjs from "dayjs";

const BusinessPermit = ({ details }) => {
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
			<div className="flex justify-center w-[410px] h-[520px] bg-[#fff] m-6 px-5 py-3 shadow-md">
				<div className="w-full">
					<div className="flex justify-between mx-7 items-center space-x-3 text-center text-[7px] pb-2 ">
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

					<div className="tracking-widest font-bold text-center text-[16px] pb-7">
						<p>BARANGAY BUSINESS PERMIT</p>
					</div>
					<div className=" text-[9px] px-5 text-justify">
						<p className="uppercase pb-5">To whom it may concern:</p>

						<p className="indent-10 pb-4">
							Pursuant to existing ordinance of this barangay, Clearance is granted to <b> {details.full_name} </b> and owner of{" "}
							<b>
								{" "}
								{details.purpose.split("|")[1]} ({details.purpose.split("|")[0]}){" "}
							</b>{" "}
							located at <b> {details.purpose.split("|")[2]}</b>.
						</p>

						<p className=" indent-10 pb-4">
							Applicant is hereby advised to follow strictly existing ordinance in relation with the conduct of his/her business. Violation of the
							same is a ground for the revocation of this clearance.
						</p>

						<p className="indent-10">
							Clearance is valid up to{" "}
							<b>
								{" "}
								{details.issued_at
									? dayjs(details.issued_at).add(details.barangay_document_settings.validity, "day").format("MMMM D , YYYY")
									: "---"}{" "}
							</b>{" "}
							unless revoked due to a valid cause. Issued at{" "}
							<b> {details.issued_at ? dayjs(details.issued_at).format("MMMM D , YYYY") : "---"} </b> at the punong barangay office.
						</p>
					</div>

					<div className="flex justify-between p-5 ">
						<div>
							<p className=" text-[8px] font-bold">{details.full_name}</p>
							<p className="text-[7px] mb-5">Name and Signature of Applicant</p>
							<div>
								<p className="text-[7px] font-bold">OR Number: {details.or_number || details.or_number !== 0 ? details.or_number : ""}</p>
								<p className="text-[7px] font-bold">Amount Paid: PHP {details.captured_fee} </p>
							</div>
							<div>
								<p className="text-[7px] font-bold">Validity: {details?.barangay_document_settings.validity} days</p>
							</div>
						</div>
						<div>
							{barangay.officials?.map((officials, index) => (
								<div key={index}>
									{officials.position == "Punong Barangay" && (
										<div className="pt-7">
											<p className=" tracking-wide font-bold text-[9px]">{officials.display_name}</p>

											<p className="text-[7px]">Punong Barangay</p>
										</div>
									)}
								</div>
							))}
						</div>
					</div>
					<div className="text-center">
						<p className="text-[6px] uppercase tracking-wide">"To be posted inside the Premises of the business establishment"</p>
						<p className="text-[6px] font-semibold uppercase">Important</p>
						<p className="text-[5px] font-semibold uppercase">
							This Barangay Clearance is not valid without official seal. <br />
							Any erasures and alternations invalidates the same.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BusinessPermit;
