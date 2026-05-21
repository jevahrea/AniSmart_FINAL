import React, { useState, useEffect } from "react";
// import useResidentStore from "../../residentStore";
import { Link } from "react-router-dom";
// import dayjs from "dayjs";

const Settings = () => {
	// const resident = useResidentStore((state) => state.resident);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);
	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				<div className=" col-span-full md:col-span-5 lg:col-span-4">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Account Settings</h2>
						<p className="text-gray-700 text-sm">Update your account settings anytime.</p>
					</div>
				</div>
				<div className="col-span-full md:col-span-7">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Update Profile</h2>
						<p className="text-gray-700 text-sm mb-4">Update your profile information.</p>
						<Link
							to={`/profile/resident/settings/updateprofile`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Update Profile
						</Link>
					</div>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Change Password</h2>
						<p className="text-gray-700 text-sm mb-4">Change your account's password.</p>
						<Link
							to={`/profile/resident/settings/changepassword`}
							className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
						>
							Change Password
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default Settings;
