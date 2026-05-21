import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Avatar } from "@mui/material";

import classnames from "classnames";
import { axios, IMAGE_HANDLER_URL } from "../../config/constants";

import SuccessModal from "../components/Modal/SuccessModal";
import PostSkeleton from "../components/Loading/PostSkeleton";
import PostComponent from "../components/Post/Post";

import useResidentStore from "../residentStore";

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const ViewPost = () => {
	const { post_id } = useParams();
	const navigate = useNavigate();

	const resident = useResidentStore((state) => state.resident);
	const [post, setPost] = useState({});
	const [fetchLoading, setFetchLoading] = useState(true);
	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
	const [title, setTitle] = useState("");
	const [message, setMessage] = useState("");

	useEffect(() => {
		const loadData = async () => {
			try {
				const res = await axios.get(`/api/posts/${post_id}`);
				let clearFlag = true;
				if (res.data[0].barangay_id) {
					clearFlag = false;
					if (resident?.role?.barangay?.barangay_id !== res.data[0].barangay_id) {
						navigate(-1);
					} else {
						clearFlag = true;
					}
				}
				if (clearFlag) {
					setPost(res.data[0]);
					setFetchLoading(false);
				}
			} catch (error) {
				console.log(error, error.stack);
				alert("Error retreiving posts. Please contact developers. Thank you!");
			}
		};
		loadData();
		window.scrollTo(0, 0);
	}, [post_id, post.post_id, resident?.role?.barangay?.barangay_id, navigate]);

	useEffect(() => {
		if (sessionStorage.getItem("new_post") === post_id) {
			setTitle("Post Published");
			setMessage("Your post has been published successfully.");
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("new_post");
		}
		if (sessionStorage.getItem("update_post") === post_id) {
			setTitle("Post Updated");
			setMessage("Your post has been updated successfully.");
			setIsSuccessModalOpen(true);
			sessionStorage.removeItem("update_post");
		}
	}, [post_id]);

	return (
		<section className="grid grid-cols-10">
			<div className="col-span-10 md:col-start-2 md:col-span-6">
				<h2 className="text-lg font-medium mb-2 px-3 md:px-0 mt-2">View Post</h2>
				{fetchLoading && <PostSkeleton />} {post.post_id && !fetchLoading && <PostComponent item={post} />}
			</div>
			<SuccessModal isOpen={isSuccessModalOpen} closeModal={setIsSuccessModalOpen} title={title} message={message}></SuccessModal>
		</section>
	);
};

export default ViewPost;
