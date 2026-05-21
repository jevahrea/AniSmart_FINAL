import React, { Fragment, useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { axios } from "../../../config/constants";

import PostsComponent from "../../components/Posts";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import { LockClosedIcon } from "@heroicons/react/24/outline";

const Posts = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);

	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(0);
	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);

	const loadData = useCallback(async () => {
		try {
			const res = await axios.get(`/api/posts/barangay/paginated?page=${page}&barangay_id=${barangay.barangay_id}&postsByBarangay=1&`);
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

	useEffect(() => {
		window.scroll(0, 100);
	}, []);

	const deletePost = (post_id) => {
		setPosts(posts.filter((post) => post.post_id !== post_id));
	};

	return (
		<>
			<div className="grid grid-cols-3  gap-3">
				<div className="col-span-3 md:col-span-1 space-y-3">
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg ">
						<h2 className="text-md font-bold ">Posts</h2>
					</div>
					<div className="p-4 w-full bg-white md:shadow-sm rounded-lg">
						<h2 className="text-md font-bold mb-4">Private Posts</h2>

						<div className="flex items-start space-x-4">
							<div className="bg-gray-600/10 p-2 rounded-lg">
								<LockClosedIcon className="w-5 h-5 text-gray-500"></LockClosedIcon>
							</div>
							<div>
								<p className="text-sm text-gray-800 mb-3">
									See posts that are visible only to registered residents of Barangay Anislag.
								</p>
								<div>
									<Link
										to="/profile/barangay/posts/private"
										className="transition-all w-full text-center bg-blue-600/10 text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-xs  cursor-pointer inline-block"
									>
										View Private Posts
									</Link>
								</div>
							</div>
						</div>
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

export default Posts;
