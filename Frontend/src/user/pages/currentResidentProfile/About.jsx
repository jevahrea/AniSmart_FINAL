import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import useResidentStore from "../../residentStore";

import dayjs from "dayjs";

import SuccessModal from "../../components/Modal/SuccessModal";

const About = () => {
	const resident = useResidentStore((state) => state.resident);

	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

	const [successModalTitle, setSuccessModalTitle] = useState("");
	const [successModalMessage, setSuccessModalMessage] = useState("");

	useEffect(() => {
		window.scrollTo(0, 0);

		if (sessionStorage.getItem("update_resident")) {
			setSuccessModalTitle("Profile Updated");
			setSuccessModalMessage(
				"Your profile has been successfully updated."
			);

			setIsSuccessModalOpen(true);

			sessionStorage.removeItem("update_resident");
		} else if (sessionStorage.getItem("update_password")) {
			setSuccessModalTitle("Password Updated");

			setSuccessModalMessage(
				"Successfully changed your account password."
			);

			setIsSuccessModalOpen(true);

			sessionStorage.removeItem("update_password");
		}
	}, []);

	return (
		<>
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
				{/* LEFT SIDE */}
				<div className="lg:col-span-2 space-y-4">
					{/* ABOUT CARD */}
					<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
						<div className="flex items-center justify-between mb-5">
							<div>
								<h2 className="text-xl font-bold text-gray-900">
									About
								</h2>

								<p className="text-sm text-gray-500 mt-1">
									Resident profile information
								</p>
							</div>

							<Link
								to={`/profile/resident/settings/updateprofile`}
								className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-900 text-sm font-medium px-4 py-2 rounded-xl transition-all"
							>
								Edit Profile
							</Link>
						</div>

						{/* BIO */}
						{resident.bio ? (
							<div className="mb-6">
								<p className="text-gray-700 whitespace-pre-wrap break-words leading-relaxed">
									{resident.bio}
								</p>
							</div>
						) : (
							<div className="mb-6 bg-gray-50 border border-dashed border-gray-200 rounded-xl p-4 text-sm text-gray-500">
								No bio added yet.
							</div>
						)}

						{/* INFO GRID */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
							<div className="bg-gray-50 rounded-xl p-4">
								<p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
									Email
								</p>

								<p className="font-medium text-gray-900 break-all">
									{resident.email}
								</p>
							</div>

							<div className="bg-gray-50 rounded-xl p-4">
								<p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
									Resident From
								</p>

								<p className="font-medium text-gray-900">
									Brgy. {resident.role?.barangay.name}
								</p>
							</div>

							<div className="bg-gray-50 rounded-xl p-4">
								<p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
									Date Joined
								</p>

								<p className="font-medium text-gray-900">
									{dayjs(resident.created_at).format(
										"MMMM D, YYYY"
									)}
								</p>
							</div>

							<div className="bg-gray-50 rounded-xl p-4">
								<p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
									Account Type
								</p>

								<p className="font-medium text-gray-900">
									Resident Account
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* RIGHT SIDE */}
				<div className="space-y-4">
					{/* SETTINGS CARD */}
					<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
						<h2 className="text-xl font-bold text-gray-900 mb-1">
							Account Settings
						</h2>

						<p className="text-sm text-gray-500 mb-6">
							Manage your account preferences and security.
						</p>

						<div className="space-y-3">
							<Link
								to={`/profile/resident/settings/updateprofile`}
								className="group flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
							>
								<div>
									<p className="font-medium text-gray-900">
										Update Profile
									</p>

									<p className="text-sm text-gray-500">
										Edit your personal information
									</p>
								</div>

								<span className="text-blue-600 font-medium">
									Open
								</span>
							</Link>

							<Link
								to={`/profile/resident/settings/changepassword`}
								className="group flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
							>
								<div>
									<p className="font-medium text-gray-900">
										Change Password
									</p>

									<p className="text-sm text-gray-500">
										Update your account password
									</p>
								</div>

								<span className="text-blue-600 font-medium">
									Open
								</span>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<SuccessModal
				isOpen={isSuccessModalOpen}
				closeModal={setIsSuccessModalOpen}
				title={successModalTitle}
				message={successModalMessage}
			/>
		</>
	);
};

export default About;