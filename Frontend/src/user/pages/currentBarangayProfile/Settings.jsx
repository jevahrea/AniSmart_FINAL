import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import useResidentProfileWrapperStore from "../../residentStore.js";

const Settings = () => {
	const resident = useResidentProfileWrapperStore((state) => state.resident);

	const navigate = useNavigate();

	useEffect(() => {
		window.scroll(0, 0);
		if (!resident?.role?.barangay_role_permissions?.includes("barangay_profile")) {
			navigate("/profile/barangay", { replace: true });
		}
	}, [resident.role.barangay_role_permissions, navigate]);

	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				<div className=" col-span-full md:col-span-5 lg:col-span-4 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Barangay Profile Settings</h2>
						<p className="text-gray-700 text-sm">Update public barangay profile.</p>
					</div>
				</div>
				<div className="col-span-full md:col-span-7">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Public Profile</h2>
						<p className="text-gray-700 text-sm mb-4">Change barangay profile and cover image, and short bio. </p>
						<Link
							to={`/profile/barangay/settings/updatepublicprofile`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Public Profile
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Barangay Vision, Mission and Goals</h2>
						<p className="text-gray-700 text-sm mb-4">Update the barangay's vision, mission and goals.</p>
						<Link
							to={`/profile/barangay/settings/updatevisionmissiongoals`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Vision, Mission and Goals
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Health Schedule</h2>
						<p className="text-gray-700 text-sm mb-4">Change barangay health schedule.</p>
						<Link
							to={`/profile/barangay/settings/updatehealthschedule`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Schedule
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Location</h2>
						<p className="text-gray-700 text-sm mb-4">Change barangay hall address location.</p>
						<Link
							to={`/profile/barangay/settings/updatelocation`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Location
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default Settings;
