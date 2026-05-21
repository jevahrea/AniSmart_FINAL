import React, { useState, useEffect, useCallback, useRef } from "react";

import TextField from "@mui/material/TextField";
import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios } from "../../../config/constants";
import dayjs from "dayjs";

import { useDebounce } from "use-debounce";
import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../components/Modal/ConfirmModal";
import SuccessModal from "../../components/Modal/SuccessModal";

const Hotlines = () => {
	const resident = useResidentStore((state) => state.resident);
	const refreshBarangay = useBarangayProfileWrapperStore((state) => state.refresh);

	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const [hotlines, setHotlines] = useState([]);
	const [search, setSearch] = useState("");

	const [debouncedSearch] = useDebounce(search, 750);
	const debouncedSearchRef = useRef(debouncedSearch);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const [openModal, setOpenModal] = useState(null);

	const [successModalTitle, setSuccessModalTitle] = useState("");
	const [successModalMessage, setSuccessModalMessage] = useState("");

	const [selectedBarangayHotlineId, setSelectedBarangayHotlineId] = useState(null);

	useEffect(() => {
		if (sessionStorage.getItem("update_hotline")) {
			setSuccessModalTitle("Barangay hotline updated");
			setSuccessModalMessage("a barangay hotline has been successfully updated.");
			setOpenModal("success");
			sessionStorage.removeItem("update_hotline");
		} else if (sessionStorage.getItem("create_hotline")) {
			setSuccessModalTitle("New hotline added");
			setSuccessModalMessage("Successfully added a new barangay hotline.");
			setOpenModal("success");
			sessionStorage.removeItem("create_hotline");
		}
	}, []);

	const handleDeleteHotline = async () => {
		setOpenModal(null);
		try {
			const resp = await axios.delete(`/api/barangays/${barangay.barangay_id}/hotlines/${selectedBarangayHotlineId}`);
			setHotlines([]);
			loadData(debouncedSearch, 0);
			setSuccessModalTitle("Barangay hotline deleted");
			setSuccessModalMessage("Successfully deleted a barangay hotline.");
			setOpenModal("success");
		} catch (error) {
			console.log(error);
			setOpenModal(null);
		}
	};

	const loadData = useCallback(
		async (debouncedSearch, page) => {
			try {
				const res = await axios.get(`/api/barangays/hotlines?page=${page}&barangay_id=${barangay.barangay_id}&search=${debouncedSearch}`);
				if (res.data.data.length < 10) {
					setIsEndOfPage(true);
				}
				setHotlines((prev) => [...prev, ...res.data.data]);
				setFetchLoading(false);
			} catch (error) {
				console.log(error, error.stack);
				alert("Error retreiving posts. Please contact developers. Thank you!");
			} finally {
				setFetchLoading(false);
			}
		},
		[barangay.barangay_id]
	);

	useBottomScrollListener(
		() => {
			if (!isEndOfPage && !fetchLoading && barangay.barangay_id) {
				setFetchLoading(true);
				setPage(page + 1);
			}
		},
		{ debounce: 1000, offset: 100, debounceOptions: { leading: true, trailing: false, maxWait: 1000 } }
	);

	useEffect(() => {
		setFetchLoading(true);
		if (debouncedSearch !== debouncedSearchRef.current) {
			setHotlines([]);
			debouncedSearchRef.current = debouncedSearch;
			setPage(0);
		}
		if (barangay.barangay_id) {
			loadData(debouncedSearch, page);
		}
	}, [loadData, debouncedSearch, barangay.barangay_id, page]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg md:sticky md:top-20 mb-2">
						<h2 className="text-md font-bold mb-4">Barangay Hotlines</h2>
						{resident?.role?.barangay_role_permissions?.includes("hotlines") && (
							<Link
								to={`/profile/barangay/hotlines/create`}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm cursor-pointer inline-block"
							>
								Add Hotline
							</Link>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="w-full mt-2 mb-4 sticky top-20 bg-white/60 backdrop-blur z-[100000000000000]">
							<div className="mb-4 md:mb-0">
								<TextField
									variant="outlined"
									name="search"
									type="text"
									label="Search Hotline"
									placeholder="Search by name or number"
									size="large"
									value={search}
									fullWidth
									onChange={(e) => {
										setSearch(e.target.value);
									}}
								/>
							</div>
						</div>
						{debouncedSearch && (
							<div className="md:px-5 w-full text-center">
								<p className="mb-4">Search results for '{debouncedSearch}'</p>
								<hr />
							</div>
						)}

						<div className=" flex flex-col divide-y">
							{hotlines &&
								hotlines.map((hotline, index) => (
									<div className="py-3 md:p-5" key={index}>
										<p className="font-bold">{hotline.name}</p>
										<p className="mb-2">{hotline.number}</p>
										{/* <p className="text-xs text-gray-600">
											Brgy. {hotline.barangay.name} - {hotline.barangay.name}
										</p> */}
										<p className="text-xs">Created at: {dayjs(hotline.created_at).format("MMM D, YYYY")}</p>
										<p className="text-xs">Updated at: {dayjs(hotline.updated_at).format("MMM D, YYYY")}</p>
										{resident?.role?.barangay_role_permissions?.includes("hotlines") && (
											<Menu as="div" className="relative">
												<Float
													offset={5}
													portal
													autoPlacement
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
														className="transition-all bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 mt-2 text-center text-xs  cursor-pointer inline-block w-full sm:w-auto"
													>
														Settings
													</Menu.Button>
													<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none">
														<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
														<div className="relative bg-white rounded-md overflow-hidden">
															<Menu.Item>
																<Link
																	to={`/profile/barangay/hotlines/${hotline.barangay_hotline_id}/update`}
																	className="flex transition-all hover:bg-gray-500/10 w-full p-2 text-xs md:text-sm items-center space-x-2 border-b"
																>
																	<p>Update hotline</p>
																</Link>
															</Menu.Item>
															{resident?.role?.barangay_role_permissions?.includes("hotlines")}
															<Menu.Item>
																<button
																	type="button"
																	onClick={(e) => {
																		setSelectedBarangayHotlineId(hotline.barangay_hotline_id);
																		setOpenModal("confirm");
																	}}
																	className="flex transition-all hover:bg-gray-500/10 w-full p-2 text-xs md:text-sm items-center space-x-2 border-b"
																>
																	<p>Delete hotline</p>
																</button>
															</Menu.Item>
														</div>
													</Menu.Items>
												</Float>
											</Menu>
										)}
									</div>
								))}

							{!isEndOfPage && (
								<>
									<div className="w-full py-3 md:px-5 mt-1">
										<div className="w-full">
											<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-1/4 mb-2" />
											<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-1/6 mb-1" />
											<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-1/6" />
										</div>
									</div>
									<div className="w-full py-3 md:px-5 mt-1">
										<div className="w-full">
											<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-1/4 mb-2" />
											<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-1/6 mb-1" />
											<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-1/6" />
										</div>
									</div>
								</>
							)}

							{isEndOfPage && !fetchLoading && (
								<div className="p-4 w-full text-center rounded text-sm text-gray-600">
									<p>No {hotlines?.length > 0 ? "more" : ""} hotlines to show.</p>
								</div>
							)}
						</div>
					</div>
				</div>
				<ConfirmModal
					isOpen={openModal === "confirm"}
					closeModal={setOpenModal}
					title={"Delete barangay hotline"}
					message={"Are you sure you want to delete this barangay hotline?"}
					callback={handleDeleteHotline}
				></ConfirmModal>
				<SuccessModal isOpen={openModal === "success"} closeModal={setOpenModal} title={successModalTitle} message={successModalMessage}></SuccessModal>
			</div>
		</>
	);
};

export default Hotlines;
