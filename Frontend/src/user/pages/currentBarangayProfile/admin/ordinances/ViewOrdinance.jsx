import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../../../config/constants";
import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../../../components/Modal/ConfirmModal";
import SuccessModal from "../../../../components/Modal/SuccessModal";
import ViewPDF from "../../../../components/ViewPDF";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

const ViewOrdinance = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);
	const { barangay_ordinance_id } = useParams();

	const [ordinance, setOrdinance] = useState([]);

	const [openModal, setOpenModal] = useState(null);
	const [submitLoading, setSubmitLoading] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const fileRef = useRef(null);

	const fetchPrimaryData = useCallback(async () => {
		if (barangay.barangay_id) {
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/ordinances/${barangay_ordinance_id}`);
			setOrdinance(resp.data);
			setFetchLoading(false);
		}
	}, [barangay.barangay_id, barangay_ordinance_id]);

	useEffect(() => {
		if (sessionStorage.getItem("create_ordinance")) {
			setOpenModal("success");
			sessionStorage.removeItem("create_ordinance");
		}
		if (barangay.barangay_id) {
			fetchPrimaryData();
		}
	}, [barangay.barangay_id, fetchPrimaryData]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				{fetchLoading && <Loader message={"Fetching Barangay Ordinance"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<div className="flex items-center mb-4 space-x-2">
							<Link to={"/profile/barangay/ordinances"}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold ">View Barangay Ordinance</h2>
						</div>
						{resident?.role?.barangay_role_permissions?.includes("barangay_profile") && (
							<Link
								to={`/profile/barangay/ordinances/${barangay_ordinance_id}/update`}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
							>
								Update Barangay Ordinance
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 viewpdfcontainer ">
						<p className="font-medium mb-1 ">{ordinance.title}</p>
						<p>{ordinance.description}</p>
						{ordinance.ordinance_link && (
							<ViewPDF url={`${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/ordinances/${ordinance.ordinance_link}`}></ViewPDF>
						)}
					</div>
				</div>
			</div>

			<SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title={"New Ordinance Added"}
				message={"Successfully created a new barangay ordinance."}
			></SuccessModal>
		</>
	);
};

export default ViewOrdinance;
