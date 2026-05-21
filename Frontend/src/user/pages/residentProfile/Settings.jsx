import React, { useState } from "react";
import useResidentStore from "../../residentStore";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import useResidentProfileWrapperStore from "./residentProfileWrapperStore";
import { useEffect } from "react";

const Settings = () => {
	const resident = useResidentProfileWrapperStore((state) => state.resident);

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Account Settings</h2>
						<p className="text-gray-700 text-sm">Update resident's account</p>
					</div>
				</div>
				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Profile</h2>
						<p className="text-gray-700 text-sm mb-4">Update resident's profile.</p>
						<Link
							to={`/profile/resident/${resident.resident_account_id}/settings/updateprofile`}
							replace={true}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Profile
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Change Password</h2>
						<p className="text-gray-700 text-sm mb-4">Change resident account's password.</p>
						<Link
							to={`/profile/resident/${resident.resident_account_id}/settings/changepassword`}
							replace={true}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Change Password
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Status</h2>
						<p className="text-gray-700 text-sm mb-4">Update resident account's status.</p>
						<Link
							to={`/profile/resident/${resident.resident_account_id}/settings/updatestatus`}
							replace={true}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Status
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default Settings;
