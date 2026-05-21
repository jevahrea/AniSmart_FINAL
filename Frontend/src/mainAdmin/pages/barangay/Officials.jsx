import React from "react";
import useAdminBarangayStore from "./barangayStore";

const Officials = () => {
	const barangay = useAdminBarangayStore((state) => state.barangay);

	return (
		<div>
			<h2 className="text-lg font-semibold">Barangay Officials</h2>
			<div className="col-span-3 md:col-span-2">
				<div className="w-full bg-white  rounded-lg mb-3">
					{barangay.officials?.length > 0 && (
						<div className="flex flex-col divide-y-2">
							{barangay.officials.map((official, index) => (
								<div key={index}>
									<div className="py-5 px-0 flex space-x-4">
										<div className="">
											<div>
												<p className="uppercase font-semibold leading-0">{official.display_name}</p>
												<p className="text-sm mb-2 uppercase">{official.position}</p>
											</div>
											<p className="text-xs ">Office Schedule: {official.office_schedule}</p>
											<p className="text-xs">Email: {official.email ?? <span className="text-gray-500">None</span>}</p>
											<p className="text-xs">Contact No.: {official.contact_number ?? <span className="text-gray-500">None</span>}</p>
										</div>
									</div>
								</div>
							))}
						</div>
					)}

					{(barangay.barangayOfficials?.length === 0 || !barangay.barangayOfficials) && (
						<div className="p-4 w-full text-center rounded text-sm text-gray-600">
							<p>No officials to show.</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Officials;
