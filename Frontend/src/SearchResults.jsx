import React, { useState, useEffect, useCallback } from "react";
import { Avatar } from "@mui/material";
// import Posts from "./Posts";
import { useSearchParams, Link } from "react-router-dom";
import { Skeleton } from "@mui/material";
import { IMAGE_HANDLER_URL, axios } from "./config/constants";

function SearchResults() {
	const [search, setSearch] = useSearchParams();

	const [residentResults, setResidentResults] = useState([]);
	const [fetchLoading, setFetchLoading] = useState(true);
	const [barangayResults, setBarangayResults] = useState([]);

	const fetchResults = useCallback(async () => {
		setFetchLoading(true);
		setResidentResults([]);
		setBarangayResults([]);
		try {
			const res = await axios.get(`/api/residents?page=0&size=15&search=${search.get("q")}&status=1`);
			const res2 = await axios.get(`/api/barangays/paginated?page=0&size=15&search=${search.get("q")}`);

			console.log(res.data.data);
			setResidentResults(res.data.data);
			setBarangayResults(res2.data.data);
			setFetchLoading(false);
		} catch (e) {
			console.log(e);
			console.log(e.stack);
		}
	}, [search]);

	useEffect(() => {
		fetchResults();
		window.scroll(0, 0);
	}, [fetchResults]);

	return (
		<section className="grid grid-cols-10 md:gap-x-3 md:mr-5">
			<div className="col-span-10 md:col-start-2 md:col-span-6 space-y-3">
				<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
					<h2 className="text-lg font-bold">Search Results</h2>
					<p>
						Search results for "<b>{search.get("q")}</b>"
					</p>
				</div>

				{fetchLoading && (
					<div className="p-4 w-full bg-white  rounded-lg shadow-sm divide-y">
						<div className="flex items-center space-x-4 py-3">
							<div>
								<Skeleton variant="circular" className="h-full">
									<div className="w-[4.5rem] h-[4.5rem]"></div>
								</Skeleton>
							</div>

							<div className="w-full">
								<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 mb-1" />
								<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
							</div>
						</div>
						<div className="flex items-center space-x-4 py-3">
							<div>
								<Skeleton variant="circular" className="h-full">
									<div className="w-[4.5rem] h-[4.5rem]"></div>
								</Skeleton>
							</div>

							<div className="w-full">
								<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 mb-1" />
								<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
							</div>
						</div>
						<div className="flex items-center space-x-4 py-3">
							<div>
								<Skeleton variant="circular" className="h-full">
									<div className="w-[4.5rem] h-[4.5rem]"></div>
								</Skeleton>
							</div>

							<div className="w-full">
								<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 mb-1" />
								<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
							</div>
						</div>
						<div className="flex items-center space-x-4 py-3">
							<div>
								<Skeleton variant="circular" className="h-full">
									<div className="w-[4.5rem] h-[4.5rem]"></div>
								</Skeleton>
							</div>

							<div className="w-full">
								<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 mb-1" />
								<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
							</div>
						</div>
					</div>
				)}
				{residentResults.length === 0 && barangayResults.length === 0 && !fetchLoading && <p className="text-center">No results found.</p>}

				{residentResults.length > 0 && (
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-lg font-bold mb-2">Accounts</h2>

						<div className="divide-y">
							{residentResults.map((r, index) => (
								<div className="flex flex-row items-center space-x-5 py-3">
									<Avatar
										alt="Profile Picture"
										src={
											r.profile_image_link &&
											IMAGE_HANDLER_URL + r.role.barangay.directory + "/" + r.directory + "/profile/" + r.profile_image_link
										}
										sx={{ width: 70, height: 70, backgroundColor: "#D4D4D4" }}
									></Avatar>
									<Link className="hover:underline" to={`/profile/resident/${r.resident_account_id}`} key={index}>
										{r.full_name.split("|").join(" ")}
									</Link>
								</div>
							))}
						</div>
					</div>
				)}

				{barangayResults.length > 0 && (
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-lg font-bold mb-2">Barangays</h2>

						<div className="divide-y">
							{barangayResults.map((r, index) => (
								<div className="flex flex-row items-center space-x-5 py-3" key={index}>
									<Avatar
										alt="Profile Picture"
										src={r.logo && IMAGE_HANDLER_URL + r.directory + "/logo/" + r.logo}
										sx={{ width: 70, height: 70, backgroundColor: "#D4D4D4" }}
									></Avatar>
									<Link className="hover:underline" to={`/profile/barangay/${r.barangay_id}`} key={index}>
										{r.name}
									</Link>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</section>
	);
}

export default SearchResults;
