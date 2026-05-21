import React, { useEffect, useState } from "react";
import { IMAGE_HANDLER_URL, axios } from "../../../../../../config/constants";
import useResidentStore from "../../../../../residentStore";

import dayjs from "dayjs";

const Indigency = ({ details, whateverPurpose }) => {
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

				<div className="tracking-wide font-bold text-center text-[16px] pb-7">
					<p>Certificate of Indigency</p>
				</div>
				<div className=" text-[9px] px-5 text-justify">
					<p className="uppercase pb-5">To whom it may concern :</p>

					<p className="indent-10 pb-5">
						{" "}
						This is to certify that <b>{details.full_name}</b>, {details?.gender === "M" ? "Male" : "Female"},{" "}
						{details?.civil_status === "S" ? "Single" : details?.civil_status === "M" ? "Married" : "Widowed"}, {details.age} years old, member of
						Indigent person in this barangay.
					</p>

					<p className="indent-10 pb-5">
						{" "}
						This Certification is issued to <b>{details.full_name}</b>, and duly certified by the Punong Barangay, that their family is a member of
						the Indigent Families in our barangay.
					</p>

					<p className="indent-10 pb-5">
						I further certify that this Certification is a requirement for{" "}
						{whateverPurpose ? " Whatever legal purpose it may serve him." : details.purpose}.
					</p>
					<p className=" indent-10 pb-7">Issued on {dayjs(details?.issued_at).format("MMMM D , YYYY")}.</p>
					<p className="font-bold">OR Number: {details.or_number || details.or_number !== 0 ? details.or_number : ""}</p>
					<p className="font-bold">NOT VALID WITHOUT DRY SEAL</p>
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

export default Indigency;
