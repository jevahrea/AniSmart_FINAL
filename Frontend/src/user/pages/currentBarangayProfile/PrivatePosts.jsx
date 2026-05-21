import React, { Fragment, useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { axios } from "../../../config/constants";

import PostsComponent from "../../components/Posts";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const PrivatePosts = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const loadData = useCallback(async () => {
		try {
			const res = await axios.get(`/api/posts/private/paginated?page=${page}&barangay_id=${barangay.barangay_id}`);
			if (res.data.data.length < 10) {
				setIsEndOfPage(true);
			}
			setPosts((prev) => [...prev, ...res.data.data]);
			setFetchLoading(false);
		} catch (error) {
			console.log(error, error.stack);
			alert("Error retreiving posts. Please contact developers. Thank you!");
		}
	}, [page, barangay.barangay_id]);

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
		if (barangay.barangay_id) {
			loadData();
		}
	}, [loadData, barangay.barangay_id]);
	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg md:sticky md:top-20 mb-2">
						<h2 className="text-md font-bold ">Private Posts</h2>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<PostsComponent data={posts} setPosts={setPosts} isEndOfPage={isEndOfPage} fetchLoading={fetchLoading}></PostsComponent>
				</div>
			</div>
		</>
	);
};

export default PrivatePosts;
