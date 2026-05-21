import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { axios, IMAGE_HANDLER_URL } from "../../../config/constants";
import Loader from "../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

import ViewPDF from "../../components/ViewPDF";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

const ViewOrdinance = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const { barangay_ordinance_id } = useParams();

	const [ordinance, setOrdinance] = useState([]);

	const [fetchLoading, setFetchLoading] = useState(true);

	const fetchPrimaryData = useCallback(async () => {
		if (barangay.barangay_id) {
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/ordinances/${barangay_ordinance_id}`);
			setOrdinance(resp.data);
			setFetchLoading(false);
		}
	}, [barangay.barangay_id, barangay_ordinance_id]);

	useEffect(() => {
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
						<div className="flex items-center space-x-2">
							<Link to={`/profile/barangay/${barangay.barangay_id}/ordinances`}>
								<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
							</Link>
							<h2 className="text-md font-bold ">View Barangay Ordinance</h2>
						</div>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 viewpdfcontainer ">
						<p className="font-medium mb-1 ">{ordinance.title}</p>
						<p>{ordinance.description}</p>
						{ordinance.ordinance_link && (
							<ViewPDF url={`${IMAGE_HANDLER_URL}${barangay.directory}/ordinances/${ordinance.ordinance_link}`}></ViewPDF>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default ViewOrdinance;
