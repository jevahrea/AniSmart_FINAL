import React, { useState, useEffect, useCallback } from "react";

import TextField from "@mui/material/TextField";
import { MenuItem, Skeleton } from "@mui/material";

import { axios } from "../../config/constants";
import { useDebounce } from "use-debounce";
import { useBottomScrollListener } from "react-bottom-scroll-listener";
import { useRef } from "react";

const Hotlines = () => {
	const [hotlines, setHotlines] = useState([]);
	const [barangays, setBarangays] = useState(null);
	const [filterBarangay, setFilterBarangay] = useState("ALL");
	const filterBarangayRef = useRef(filterBarangay);

	const [search, setSearch] = useState("");
	const [debouncedSearch] = useDebounce(search, 750);
	const debouncedSearchRef = useRef(debouncedSearch);

	const [page, setPage] = useState(0);
	const [fetchLoading, setFetchLoading] = useState(true);
	const [isEndOfPage, setIsEndOfPage] = useState(false);

	const fetchBarangays = async () => {
		const res = await axios.get(`/api/barangays`);
		setBarangays(res.data);
	};

	const loadData = useCallback(async (debouncedSearch, filterBarangay, page) => {
		try {
			const res = await axios.get(`/api/barangays/hotlines?page=${page}&barangay_id=${filterBarangay}&search=${debouncedSearch}`);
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
	}, []);

	useBottomScrollListener(
		() => {
			if (!isEndOfPage && !fetchLoading) {
				setFetchLoading(true);
				setPage(page + 1);
				console.log("Changepage from sccroll");
			}
		},
		{ debounce: 1000, offset: 100, debounceOptions: { leading: true, trailing: false, maxWait: 1000 } }
	);

	// ..

	useEffect(() => {
		window.scroll(0, 0);
		setFetchLoading(true);
		//compare previous values
		if (debouncedSearch !== debouncedSearchRef.current || filterBarangayRef.current !== filterBarangay) {
			setHotlines([]);
			debouncedSearchRef.current = debouncedSearch;
			filterBarangayRef.current = filterBarangay;
			setPage(0);
		}
		loadData(debouncedSearch, filterBarangay, page);
	}, [loadData, debouncedSearch, filterBarangay, page]);

	useEffect(() => {
		setFetchLoading(true);
		fetchBarangays();
	}, []);

	return (
		<section className="grid grid-cols-10">
			<div className="col-span-10 md:col-start-2 md:col-span-6">
				<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
					<h1 className="text-lg font-bold">Legazpi City Hotlines</h1>
					<p className="text-sm text-gray-600">Registered hotlines in Legazpi City.</p>
				</div>
				<div className="bg-white px-2 md:px-5 py-5  rounded-lg shadow-sm">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 mt-2 mb-4 sticky top-20 bg-white/60 backdrop-blur">
						<div className="mb-4 md:mb-0">
							<TextField
								variant="outlined"
								name="search"
								type="text"
								label="Search Hotline"
								placeholder="Search by name or number"
								size="small"
								value={search}
								fullWidth
								onChange={(e) => {
									setSearch(e.target.value);
								}}
							/>
						</div>

						<div>
							<TextField
								select
								size="small"
								label="Barangay"
								disabled={fetchLoading}
								fullWidth
								value={filterBarangay}
								onChange={(e) => {
									setFilterBarangay(e.target.value);
								}}
							>
								<MenuItem value="ALL" key="allBarangays">
									<p>ALL</p>
								</MenuItem>
								{barangays &&
									barangays.map((barangay) => (
										<MenuItem key={barangay.barangay_id} value={barangay.barangay_id}>
											<p>
												{barangay.name} - {barangay.name}
											</p>
										</MenuItem>
									))}
							</TextField>
						</div>
					</div>
					{debouncedSearch && (
						<div className="md:px-5 w-full text-center">
							<p className="mb-4">Search results for '{debouncedSearch}'</p>
							<hr />
						</div>
					)}

					<div className="flex flex-col divide-y rounded-lg overflow-hidden shadow-sm">
						<table className=" table-stripped table">
							<thead className="bg-gray-100 ">
								<tr>
									<th className="text-left p-2 font-medium">NAME</th>
									<th className="text-left p-2 font-medium">CONTACT NUMBER</th>
								</tr>
							</thead>
							<tbody>
								{hotlines &&
									hotlines.map((hotline, index) => (
										<tr className="even:bg-gray-100" key={index}>
											<td className="p-2">
												<p className="font-bold">{hotline.name}</p>
												<p className="text-xs text-gray-600">
													Brgy. {hotline.barangay.name} - {hotline.barangay.name}
												</p>
											</td>
											<td className="p-2">
												<p>{hotline.number}</p>
											</td>
										</tr>
									))}

								{!isEndOfPage && (
									<>
										<tr className="even:bg-gray-100">
											<td className="p-2">
												<div className="w-full ">
													<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-3/4 mb-2" />
													<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-2/6" />
												</div>
											</td>
											<td className="p-2">
												<div className="w-full">
													<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-3/4" />
												</div>
											</td>
										</tr>
										<tr className="even:bg-gray-100">
											<td className="p-2">
												<div className="w-full ">
													<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-3/4 mb-2" />
													<Skeleton variant="rectangular" height={12} className="rounded-md w-1/3 md:w-2/6" />
												</div>
											</td>
											<td className="p-2">
												<div className="w-full">
													<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 md:w-3/4" />
												</div>
											</td>
										</tr>
									</>
								)}
							</tbody>
						</table>

						{isEndOfPage && !fetchLoading && (
							<div className="p-4 w-full text-center rounded text-sm text-gray-600">
								<p>No {hotlines?.length > 0 ? "more" : ""} hotlines to show.</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hotlines;
