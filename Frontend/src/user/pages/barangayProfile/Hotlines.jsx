import React, { useState, useEffect, useCallback } from "react";

import TextField from "@mui/material/TextField";
import { MenuItem, Skeleton } from "@mui/material";
import { useParams } from "react-router-dom";
import { axios } from "../../../config/constants";

import { useDebounce } from "use-debounce";
import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const Hotlines = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const [hotlines, setHotlines] = useState([]);
	const [search, setSearch] = useState("");

	const [debouncedSearch] = useDebounce(search, 750);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const loadData = useCallback(
		async (debouncedSearch) => {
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
		[page, barangay.barangay_id]
	);

	useBottomScrollListener(
		() => {
			if (!isEndOfPage && !fetchLoading) {
				setFetchLoading(true);
				setPage(page + 1);
			}
		},
		{ debounce: 1000, offset: 100, debounceOptions: { leading: true, trailing: false, maxWait: 1000 } }
	);

	useEffect(() => {
		setFetchLoading(true);
		setHotlines([]);
		setPage(0);
		loadData(debouncedSearch);
	}, [loadData, debouncedSearch]);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg md:sticky md:top-20 mb-2">
						<h2 className="text-md font-bold ">Barangay Hotlines</h2>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="w-full mt-2 mb-4 sticky top-20 bg-white/60 backdrop-blur">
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
										<p>{hotline.number}</p>
										<p className="text-xs text-gray-600">
											Brgy. {hotline.barangay.name} - {hotline.barangay.name}
										</p>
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
			</div>
		</>
	);
};

export default Hotlines;
