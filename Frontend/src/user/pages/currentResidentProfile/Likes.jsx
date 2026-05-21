import React, { Fragment, useEffect, useState, useCallback } from "react";
import { axios } from "../../../config/constants";

import PostsComponent from "../../components/Posts";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useResidentStore from "../../residentStore";

const Likes = () => {
	const resident = useResidentStore((state) => state.resident);

	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const loadData = useCallback(async () => {
		try {
			const res = await axios.get(`/api/posts/paginated?page=${page}&resident_account_id=${resident.resident_account_id}&likedPosts=1&current=1`);
			if (res.data.data.length < 10) {
				setIsEndOfPage(true);
			}
			setPosts((prev) => [...prev, ...res.data.data]);
			setFetchLoading(false);
		} catch (error) {
			console.log(error, error.stack);
			alert("Error retreiving posts. Please contact developers. Thank you!");
		}
	}, [page, resident.resident_account_id]);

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
		loadData();
	}, [loadData]);

	const deletePost = (post_id) => {
		setPosts(posts.filter((post) => post.post_id !== post_id));
	};
	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg">
						<h2 className="text-md font-bold ">Liked Posts</h2>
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

export default Likes;
