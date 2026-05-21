import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import Skeleton from "@mui/material/Skeleton";

import classnames from "classnames";
import { IMAGE_HANDLER_URL } from "../../../config/constants";
import SuccessModal from "../../components/Modal/SuccessModal";
import { accountStatus } from "../../components/Pills/accountStatus";

import useResidentProfileWrapperStore from "./residentProfileWrapperStore";
import useResidentStore from "../../residentStore";

const About = () => {
	const resident = useResidentProfileWrapperStore((state) => state.resident);
	const fetchLoading = useResidentProfileWrapperStore((state) => state.fetchLoading);
	const currentResident = useResidentStore((state) => state.resident);

	const [verificationImages, setVerificationImages] = useState();

	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
	const [successModalTitle, setSuccessModalTitle] = useState("");
	const [successModalMessage, setSuccessModalMessage] = useState("");

	useEffect(() => {
		if (sessionStorage.getItem("update_barangay_resident")) {
			setSuccessModalTitle("Profile updated");
			setSuccessModalMessage("Resident account's profile has been successfully updated.");
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("update_barangay_resident");
		} else if (sessionStorage.getItem("update_barangay_resident_password")) {
			setSuccessModalTitle("Password updated");
			setSuccessModalMessage("Successfully changed resident account's password.");
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("update_barangay_resident_password");
		} else if (sessionStorage.getItem("update_barangay_resident_status")) {
			setSuccessModalTitle("Account status updated");
			setSuccessModalMessage("Successfully changed resident account's status.");
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("update_barangay_resident_status");
		}
		if (resident?.account_verification?.verification_images) {
			setVerificationImages(resident.account_verification.verification_images.split("|"));
			// setVerificationImages();
		}
	}, [resident?.account_verification?.verification_images]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-3">About</h2>
						{fetchLoading && <Skeleton variant="rectangular" className="rounded mt-1 md:w-full md:mx-0 mb-2" />}
						{resident.bio && <p className=" whitespace-pre-wrap break-words mb-3 font-medium">{resident.bio}</p>}

						<div className="text-sm">
							{currentResident?.role?.barangay_role_permissions?.includes("barangay_accounts") &&
								currentResident.role?.barangay.barangay_id === resident.role?.barangay.barangay_id && (
									<div className="mb-3">
										<p className="text-gray-500">Account Status</p>
										<p>{accountStatus[resident.status]}</p>
									</div>
								)}
							<div className="mb-3">
								<p className="text-gray-500">Email</p>
								<p>{resident.email}</p>
							</div>
							<div className="mb-3">
								<p className="text-gray-500">Resident from</p>
								<p>
									Brgy {resident.role?.barangay.name} - {resident.role?.barangay.name}
								</p>
							</div>
							<div className="mb-3">
								<p className="text-gray-500">Date joined</p>
								<p>{dayjs(resident.created_at).format("MMM D, YYYY")}</p>
							</div>
						</div>
						{currentResident?.role?.barangay_role_permissions?.includes("barangay_accounts") &&
							currentResident.role?.barangay.barangay_id === resident.role?.barangay.barangay_id && (
								<Link
									to={`/profile/resident/${resident.resident_account_id}/settings`}
									className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center  cursor-pointer inline-block"
								>
									Account Settings
								</Link>
							)}
					</div>
				</div>
				{currentResident?.role?.barangay_role_permissions?.includes("barangay_accounts") &&
					currentResident.role?.barangay.barangay_id === resident.role?.barangay.barangay_id &&
					resident.status === 0 && (
						<div className="col-span-3 md:col-span-2">
							<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
								<h2 className="text-md font-bold mb-3">Account activation</h2>
								<div className="mb-3">
									<p>Account is not yet activated. Approve the account with the given verification details below.</p>
								</div>
								<div className="flex flex-col justify-center space-y-3 mb-3">
									{verificationImages?.length > 0 && (
										<>
											<img
												src={
													IMAGE_HANDLER_URL +
													resident.role.barangay.directory +
													"/" +
													resident.directory +
													"/posts/" +
													verificationImages[0]
												}
												alt="validation"
												className={classnames("max-h-96", "object-contain object-center  rounded-lg")}
											/>
											<img
												src={
													IMAGE_HANDLER_URL +
													resident.role.barangay.directory +
													"/" +
													resident.directory +
													"/posts/" +
													verificationImages[1]
												}
												alt="validation"
												className={classnames("max-h-96", "object-contain object-center  rounded-lg")}
											/>
										</>
									)}
								</div>

								<Link
									to={`/profile/resident/${resident.resident_account_id}/settings/updatestatus`}
									className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center  cursor-pointer inline-block"
								>
									Update Account Status
								</Link>
							</div>
						</div>
					)}

				{currentResident?.role?.barangay_role_permissions?.includes("barangay_accounts") &&
					currentResident.role?.barangay.barangay_id === resident.role?.barangay.barangay_id &&
					resident.status === 3 && (
						<div className="col-span-3 md:col-span-2">
							<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
								<h2 className="text-md font-bold mb-3">Account Activation Disapproved</h2>
								<div className="mb-3">
									<p>This account activation request has been disapproved.</p>
									<p>
										Reason: <b>{resident.account_verification.remarks}</b>
									</p>
								</div>
								<div className="flex flex-col justify-center space-y-3 mb-3">
									{verificationImages?.length > 0 && (
										<>
											<img
												src={
													IMAGE_HANDLER_URL +
													resident.role.barangay.directory +
													"/" +
													resident.directory +
													"/posts/" +
													verificationImages[0]
												}
												alt="validation"
												className={classnames("max-h-96", "object-contain object-center  rounded-lg")}
											/>
											<img
												src={
													IMAGE_HANDLER_URL +
													resident.role.barangay.directory +
													"/" +
													resident.directory +
													"/posts/" +
													verificationImages[1]
												}
												alt="validation"
												className={classnames("max-h-96", "object-contain object-center  rounded-lg")}
											/>
										</>
									)}
								</div>
							</div>
						</div>
					)}

				{currentResident?.role?.barangay_role_permissions?.includes("barangay_accounts") &&
					currentResident.role?.barangay.barangay_id === resident.role?.barangay.barangay_id &&
					resident.status === 2 && (
						<div className="col-span-3 md:col-span-2">
							<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
								<h2 className="text-md font-bold mb-3">Account Deactivated.</h2>
								<div className="mb-3">
									<p>This account has been deactivated.</p>
									<p>
										Reason: <b>{resident.account_verification.remarks}</b>
									</p>
								</div>
							</div>
						</div>
					)}

				<SuccessModal
					isOpen={isSuccessModalOpen}
					closeModal={setIsSuccessModalOpen}
					title={successModalTitle}
					message={successModalMessage}
				></SuccessModal>
			</div>
		</>
	);
};

export default About;
