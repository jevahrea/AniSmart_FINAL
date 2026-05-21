import React, { useState, useEffect, useCallback, useRef } from "react";

import { Link } from "react-router-dom";
import { axios } from "../../../config/constants";
import Loader from "../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const ViewOrdinances = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [ordinances, setOrdinances] = useState([]);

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
		if (barangay.barangay_id) {
			fetchPrimaryData();
		}
	}, [barangay.barangay_id, fetchPrimaryData]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				{fetchLoading && <Loader message={"Fetching Barangay Ordinances"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<h2 className="text-md font-bold">Barangay Ordinances</h2>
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
										to={`/profile/barangay/${barangay.barangay_id}/ordinances/${o.barangay_ordinance_id}`}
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
		</>
	);
};

export default ViewOrdinances;
