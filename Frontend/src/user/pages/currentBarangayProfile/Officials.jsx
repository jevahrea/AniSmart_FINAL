import React, { useState, useEffect, useCallback, useRef } from "react";

import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios } from "../../../config/constants";
import dayjs from "dayjs";

import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../components/Modal/ConfirmModal";
import SuccessModal from "../../components/Modal/SuccessModal";

const Officials = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [openModal, setOpenModal] = useState(null);

	const [successModalTitle, setSuccessModalTitle] = useState("");
	const [successModalMessage, setSuccessModalMessage] = useState("");

	const [fetchLoading, setFetchLoading] = useState(true);
	const [barangayOfficials, setBarangayOfficials] = useState([]);
	const [selectedBarangayOfficialId, setSelectedBarangayOfficialId] = useState(null);

	const handleDeleteOfficial = async () => {
		setOpenModal(null);
		try {
			const resp = await axios.delete(`/api/barangays/${barangay.barangay_id}/officials/${selectedBarangayOfficialId}`);
			if (resp) {
				fetchBarangayOfficials();
				setSuccessModalTitle("Barangay official deleted.");
				setSuccessModalMessage("Successfully deleted a barangay official.");
				setOpenModal("success");
			}
		} catch (error) {
			console.log(error);
			setOpenModal(null);
		}
	};

	const fetchBarangayOfficials = useCallback(async () => {
		if (barangay.barangay_id) {
			setBarangayOfficials((prev) => []);
			const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/officials`);
			setBarangayOfficials((prev) => [...resp.data.rows]);
			setFetchLoading(false);
		}
	}, [barangay.barangay_id]);

	useEffect(() => {
		fetchBarangayOfficials();
		if (sessionStorage.getItem("update_official")) {
			setSuccessModalTitle("Barangay official updated");
			setSuccessModalMessage("A barangay official has been successfully updated.");
			setOpenModal("success");
			sessionStorage.removeItem("update_official");
		} else if (sessionStorage.getItem("create_official")) {
			setSuccessModalTitle("Barangay official created");
			setSuccessModalMessage("A new barangay official has been successfully created.");
			setOpenModal("success");
			sessionStorage.removeItem("create_official");
		}

		if (sessionStorage.getItem("send_feedback")) {
			setSuccessModalTitle("Feedback sent");
			setSuccessModalMessage("Your feedback has been received by the barangay officials. Thank you for your support.");
			setOpenModal("success");
			sessionStorage.removeItem("send_feedback");
		}
	}, [fetchBarangayOfficials]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold mb-4">Barangay Officials</h2>
						{resident?.role?.barangay_role_permissions?.includes("barangay_officials") && (
							<Link
								to={`/profile/barangay/officials/create`}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
							>
								Add Barangay Official
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						{barangayOfficials.length > 0 && (
							<div className="flex flex-col divide-y-2">
								{barangayOfficials.map((official, index) => (
									<div key={index}>
										<div className="py-4 px-0 md:px-4 flex space-x-4">
											<div className="w-full">
												<div className="flex justify-between items-start">
													<div>
														<p className="uppercase font-semibold leading-0">{official.display_name}</p>
														<p className="text-sm mb-2 uppercase">{official.position}</p>
													</div>
													{resident?.role?.barangay_role_permissions?.includes("barangay_officials") && (
														<Menu as="div" className="relative">
															<Float
																offset={5}
																className=""
																placement="left-start"
																enter="transition ease-out duration-100"
																enterFrom="transform opacity-0 scale-95"
																enterTo="transform opacity-100 scale-100"
																leave="transition ease-in duration-75"
																leaveFrom="transform opacity-100 scale-100"
																leaveTo="transform opacity-0 scale-95"
																arrow
															>
																<Menu.Button
																	as="button"
																	className="transition-all p-2 rounded-full hover:bg-gray-400/10 text-gray-700 text-center flex items-center"
																>
																	<Cog6ToothIcon className="h-5 w-5"></Cog6ToothIcon>
																</Menu.Button>
																<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none w-[220px]">
																	<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-230" />
																	<div className="relative bg-white rounded-md overflow-hidden">
																		<Menu.Item>
																			<Link
																				to={`/profile/barangay/officials/${official.barangay_official_id}/update`}
																				className="flex transition-all hover:bg-gray-500/10 w-full p-2 text-sm items-center space-x-2 border-b"
																			>
																				<p>Update public information</p>
																			</Link>
																		</Menu.Item>
																		{resident?.role?.barangay_role_permissions?.includes("barangay_officials")}
																		<Menu.Item>
																			<button
																				type="button"
																				onClick={(e) => {
																					setSelectedBarangayOfficialId(official.barangay_official_id);
																					setOpenModal("confirm");
																				}}
																				className="flex transition-all hover:bg-gray-500/10 w-full p-2 text-sm items-center space-x-2 border-b"
																			>
																				<p>Delete barangay official</p>
																			</button>
																		</Menu.Item>
																	</div>
																</Menu.Items>
															</Float>
														</Menu>
													)}
												</div>
												<p className="text-xs">
													<p className="text-xs ">
														Office Schedule: &nbsp;
														{official.office_schedule ?? <span className="text-gray-500">None</span>}
													</p>
												</p>
												<p className="text-xs">Email: {official.email ?? <span className="text-gray-500">None</span>}</p>
												<p className="text-xs">Contact No.: {official.contact_number ?? <span className="text-gray-500">None</span>}</p>
												{/* <p className="text-xs text-gray-500">Created at: {dayjs(official.created_at).format("MMM D, YYYY h:mm A")}</p> */}
												<p className="text-xs text-gray-500">Updated at: {dayjs(official.updated_at).format("MMM D, YYYY h:mm A")}</p>
											</div>
										</div>
									</div>
								))}
							</div>
						)}

						{barangayOfficials?.length === 0 && (
							<div className="p-4 w-full text-center rounded text-sm text-gray-600">
								<p>No officials to show.</p>
							</div>
						)}
					</div>
				</div>
			</div>
			<ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete barangay official"}
				message={"Are you sure you want to delete this barangay official?"}
				callback={handleDeleteOfficial}
			></ConfirmModal>
			<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successModalTitle} message={successModalMessage}></SuccessModal>
		</>
	);
};

export default Officials;
