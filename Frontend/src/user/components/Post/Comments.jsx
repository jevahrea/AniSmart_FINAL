import React, { useState, useEffect, useCallback } from "react";
import { TextField, Avatar } from "@mui/material";
// import Loader from "./Loading/Loader";
import { axios, IMAGE_HANDLER_URL } from "../../../config/constants";
import { useBottomScrollListener } from "react-bottom-scroll-listener";
import PostCommentSkeleton from "../Loading/PostCommentSkeleton";

import { useLocation, Link } from "react-router-dom";

import ConfirmModal from "../Modal/ConfirmModal";
import CreateComment from "./CreateComment";

import useResidentStore from "../../residentStore";

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

const Comments = ({ post }) => {
	const resident = useResidentStore((state) => state.resident);
	const location = useLocation();
	const [comments, setComments] = useState([]);
	const [commentsCount, setCommentsCount] = useState(0);
	const [page, setPage] = useState(0);

	const [isEndOfPage, setIsEndOfPage] = useState(false);
	const [fetchLoading, setFetchLoading] = useState(true);
	// const [asBarangayAdmin, setAsBarangayAdmin] = useState(false);
	const [selectedComment, setSelectedComment] = useState({});

	const [openModal, setOpenModal] = useState(null);

	const loadData = useCallback(
		async (reset) => {
			console.log("CALLED LOADDATA");
			try {
				const res = await axios.get(`/api/posts/${post.post_id}/comments?page=${page}`);
				setCommentsCount(res.data.totalItems);
				if (res.data.data.length < 10) {
					setIsEndOfPage(true);
				}
				setComments((prev) => [...prev, ...res.data.data]);
				setFetchLoading(false);
			} catch (error) {
				console.log(error, error.stack);
				alert("Error retreiving posts. Please contact developers. Thank you!");
			} finally {
				setFetchLoading(false);
			}
		},
		[post.post_id, page]
	);

	useBottomScrollListener(
		() => {
			if (!isEndOfPage && !fetchLoading && post.post_id) {
				console.log("fetching");
				setFetchLoading(true);
				setPage(page + 1);
			}
		},
		{ debounce: 1000, offset: 100, debounceOptions: { leading: true, trailing: false, maxWait: 1000 } }
	);

	useEffect(() => {
		setFetchLoading(true);
		if (post.post_id) {
			loadData();
		}
	}, [loadData, post.post_id]);

	const handleDeleteComment = async () => {
		console.log(selectedComment);
		try {
			const resp = await axios.delete("/api/posts/" + post.post_id + "/comments/" + selectedComment.post_comment_id);
			setComments(comments.filter((comment) => comment.post_comment_id !== selectedComment.post_comment_id));
			setCommentsCount((prev) => prev - 1);
		} catch (error) {
			console.log(error);
			alert("Error deleting comment. Please try again later. Thank you");
		}
	};

	return (
		<>
			{/* <Loader message="Adding comment"></Loader> */}
			{resident.resident_account_id && resident?.role?.barangay_role_permissions?.includes("create_post") && (
				<CreateComment comments={comments} setComments={setComments} setCommentsCount={setCommentsCount} />
			)}
			{comments.length > 0 && (
				<>
					{/* <hr className="my-2" /> */}
					<p className="text-sm">
						{commentsCount} Comment{commentsCount > 1 && "s"}
					</p>
				</>
			)}

			<hr className="my-2" />

			{comments.length > 0 && (
				<div className=" divide-y">
					{comments.map((c, index) => (
						<div key={index}>
							<div className="flex items-start py-2">
								<Link
									to={
										c.as_barangay_admin
											? "/profile/barangay/" + c.resident_comment.role.barangay_id
											: resident.resident_account_id === c.resident_account_id
											? "/profile/resident"
											: "/profile/resident/" + c.resident_account_id
									}
									className="w-auto"
								>
									<Avatar
										alt="Profile Picture"
										src={
											c.as_barangay_admin
												? c.resident_comment.role.barangay.logo &&
												  `${IMAGE_HANDLER_URL}${c.resident_comment.role.barangay.directory}/logo/${c.resident_comment.role.barangay.logo}`
												: c.resident_comment.profile_image_link &&
												  IMAGE_HANDLER_URL +
														c.resident_comment.role.barangay.directory +
														"/" +
														c.resident_comment.directory +
														"/profile/" +
														c.resident_comment.profile_image_link
										}
										sx={{ width: 30, height: 30, backgroundColor: "#D4D4D4" }}
									></Avatar>
								</Link>
								<div className="pl-4 w-full text-xs space-y-1">
									<Link
										to={
											c.as_barangay_admin
												? "/profile/barangay/" + c.resident_comment.role.barangay_id
												: resident.resident_account_id === c.resident_account_id
												? "/profile/resident"
												: "/profile/resident/" + c.resident_account_id
										}
										className="w-auto"
									>
										<p className="font-semibold inline-block hover:underline">
											{c.resident_comment.first_name}&nbsp;{c.resident_comment.middle_initial}&nbsp;{c.resident_comment.last_name}&nbsp;
											{c.resident_comment.suffix}
										</p>
									</Link>
									<p className="whitespace-pre-wrap break-words">{c.content}</p>
									<p className="text-gray-500 inline-block">{dayjs().to(dayjs(c.updated_at))}</p>
									{resident.resident_account_id &&
										resident?.role?.barangay_role_permissions?.includes("create_post") &&
										resident.resident_account_id === c.resident_account_id && (
											<div className="inline-block ml-2 text-gray-700">
												•{/* <p className="inline-block cursor-pointer">Update</p> {" "} */}
												<p
													className="inline-block cursor-pointer ml-2"
													onClick={(e) => {
														setSelectedComment(c);
														setOpenModal("confirm");
													}}
												>
													Delete
												</p>
											</div>
										)}
								</div>
							</div>
						</div>
					))}
				</div>
			)}

			{!isEndOfPage && fetchLoading && <PostCommentSkeleton></PostCommentSkeleton>}

			{isEndOfPage && !fetchLoading && <p className="text-center text-xs text-gray-500 mt-2">No {comments.length > 0 && "more"} comments to show.</p>}

			<ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete comment"}
				message={"Are you sure you want to delete this comment?"}
				callback={handleDeleteComment}
			></ConfirmModal>
		</>
	);
};

export default Comments;
