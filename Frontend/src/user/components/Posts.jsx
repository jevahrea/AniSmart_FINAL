import React, { useState, useEffect, Fragment } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";

import PostComponent from "./Post/Post";
import PostSkeleton from "./Loading/PostSkeleton";
import useResidentStore from "../residentStore";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

const Posts = ({ data: posts, isEndOfPage, fetchLoading, setPosts, deletePostFromStore }) => {
	const resident = useResidentStore((state) => state.resident);

	return (
		<>
			{posts.length > 0 && (
				<div className="flex flex-col space-y-3 mb-3">
					{posts.map((item, index) => (
						<PostComponent posts={posts} setPosts={setPosts} deletePostFromStore={deletePostFromStore} item={item} key={index} />
					))}
				</div>
			)}

			{!isEndOfPage && fetchLoading && <PostSkeleton />}

			{isEndOfPage && !fetchLoading && (
				<div className="p-4 w-full text-center rounded mb-4 text-sm text-gray-600">
					<p>{posts.length > 0 ? "No more posts to show." : "No posts to show."}</p>
				</div>
			)}
		</>
	);
};

export default Posts;
