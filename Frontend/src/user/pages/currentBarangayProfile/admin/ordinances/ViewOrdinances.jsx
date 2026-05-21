import React, { useState, useEffect, useCallback, useRef } from "react";

import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios } from "../../../../../config/constants";
import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import SuccessModal from "../../../../components/Modal/SuccessModal";

const ViewOrdinances = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);

	const [ordinances, setOrdinances] = useState([]);

	const [openModal, setOpenModal] = useState(null);
	const [fetchLoading, setFetchLoading] = useState(true);

	const fetchPrimaryData = useCallback(async () => {
		if (barangay.barangay_id) {
			setOrdinances((prev) => []);
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/ordinances`);
			setOrdinances((prev) => [...resp.data.rows]);
			setFetchLoading(false);
		}
	}, [barangay.barangay_id]);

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
				{fetchLoading && <Loader message={"Fetching Barangay Ordinances"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold mb-4">Barangay Ordinances</h2>
						{resident?.role?.barangay_role_permissions?.includes("barangay_profile") && (
							<Link
								to={"/profile/barangay/ordinances/create"}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
							>
								Add Barangay Ordinance
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2 space-y-3">
					{ordinances.length > 0 &&
						ordinances.map((o, index) => (
							<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 viewpdfcontainer " key={index}>
								<p className="font-medium mb-1">{o.title}</p>
								<p>{o.description}</p>
								<div className="flex justify-end">
									<Link
										to={`/profile/barangay/ordinances/${o.barangay_ordinance_id}`}
										className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-green-700 bg-green-600/10 rounded-lg  focus:ring-4 focus:outline-none focus:ring-green-300/10 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 mt-4"
									>
										Read more
										<svg
											aria-hidden="true"
											className="w-4 h-4 ml-2 -mr-1"
											fill="currentColor"
											viewBox="0 0 20 20"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												fillRule="evenodd"
												d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
												clipRule="evenodd"
											></path>
										</svg>
									</Link>
								</div>
							</div>
						))}
					{ordinances.length === 0 && <p className="text-gray-800 text-center p-4">No ordinances to show.</p>}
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

export default ViewOrdinances;
