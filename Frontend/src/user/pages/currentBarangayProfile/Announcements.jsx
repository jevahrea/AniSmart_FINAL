import React, { Fragment, useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { axios } from "../../../config/constants";

import PostsComponent from "../../components/Posts";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const Announcements = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const loadData = useCallback(async () => {
		try {
			const res = await axios.get(`/api/posts/barangay/paginated?page=${page}&barangay_id=${barangay.barangay_id}&postsByBarangay=1&announcementsOnly=1`);
			if (res.data.data.length < 10) {
				setIsEndOfPage(true);
			}
			setPosts((prev) => [...prev, ...res.data.data]);
			setFetchLoading(false);
		} catch (error) {
			console.log(error, error.stack);
			alert("Error retreiving posts. Please try again later. Thank you!");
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

	const deletePost = (post_id) => {
		setPosts(posts.filter((post) => post.post_id !== post_id));
	};
	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg md:sticky md:top-20">
						<h2 className="text-md font-bold ">Announcements</h2>
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<PostsComponent
						data={posts}
						setPosts={setPosts}
						isEndOfPage={isEndOfPage}
						fetchLoading={fetchLoading}
						deletePostFromStore={deletePost}
					></PostsComponent>
				</div>
			</div>
		</>
	);
};

export default Announcements;
