import React, { useState, useEffect, useCallback, useRef } from "react";

import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios } from "../../../config/constants";
import dayjs from "dayjs";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../residentStore";

const Officials = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	// const resident = useResidentStore((state) => state.resident);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold ">Barangay Officials</h2>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						{barangay.officials?.length > 0 && (
							<div className="flex flex-col divide-y-2">
								{barangay.officials.map((official, index) => (
									<div key={index}>
										<div className="py-5 px-0 md:px-4 flex space-x-4">
											<div className="">
												<div>
													<p className="uppercase font-semibold leading-0">{official.display_name}</p>
													<p className="text-sm mb-2 uppercase">{official.position}</p>
												</div>
												<p className="text-xs ">
													Office Schedule: &nbsp;
													{official.office_schedule ?? <span className="text-gray-500">None</span>}
												</p>
												<p className="text-xs">Email: {official.email ?? <span className="text-gray-500">None</span>}</p>
												<p className="text-xs">Contact No.: {official.contact_number ?? <span className="text-gray-500">None</span>}</p>
											</div>
										</div>
									</div>
								))}
							</div>
						)}

						{barangay.barangayOfficials?.length === 0 && (
							<div className="p-4 w-full text-center rounded text-sm text-gray-600">
								<p>No officials to show.</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default Officials;
