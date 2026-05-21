import React, { useState, useEffect, useCallback } from "react";
import { Avatar } from "@mui/material";
// import Posts from "./Posts";
import { useSearchParams, Link, useParams } from "react-router-dom";
import { Skeleton } from "@mui/material";
import { IMAGE_HANDLER_URL, axios } from "../../config/constants";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

const PostLikedBy = () => {
	const { post_id } = useParams();

	const [residentResults, setResidentResults] = useState([]);
	const [fetchLoading, setFetchLoading] = useState(true);

	const fetchResults = useCallback(async () => {
		setFetchLoading(true);
		try {
			const res = await axios.get(`/api/posts/${post_id}/likes`);

			console.log(res.data.data);
			setResidentResults(res.data.rows);
			setFetchLoading(false);
		} catch (e) {
			console.log(e);
			console.log(e.stack);
		}
	}, [post_id]);

	useEffect(() => {
		fetchResults();
		window.scroll(0, 0);
	}, [fetchResults]);

	return (
		<section className="grid grid-cols-10 md:gap-x-3 md:mr-5">
			<div className="col-span-10 md:col-start-2 md:col-span-6 space-y-3">
				<div className="flex flex-row items-center space-x-3 mb-2 px-3 md:px-0 mt-2">
					<Link to={`/posts/${post_id}`} replace={true}>
						<ChevronLeftIcon className="w-5 h-5"></ChevronLeftIcon>
					</Link>
					<h2 className="text-lg font-medium ">Post Liked By:</h2>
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

				{residentResults.length > 0 && (
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="divide-y">
							{residentResults.map((r, index) => (
								<div className="flex flex-row items-center space-x-5 py-3" key={index}>
									<Avatar
										alt="Profile Picture"
										src={
											r.resident_heart.profile_image_link &&
											IMAGE_HANDLER_URL +
												r.resident_heart.role.barangay.directory +
												"/" +
												r.resident_heart.directory +
												"/profile/" +
												r.resident_heart.profile_image_link
										}
										sx={{ width: 70, height: 70, backgroundColor: "#D4D4D4" }}
									></Avatar>
									<Link className="hover:underline" to={`/profile/resident/${r.resident_heart.resident_account_id}`} key={index}>
										{r.resident_heart.first_name}&nbsp;
										{r.resident_heart.middle_initial}&nbsp;
										{r.resident_heart.last_name}&nbsp;
										{r.resident_heart.suffix}
									</Link>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</section>
	);
};

export default PostLikedBy;
