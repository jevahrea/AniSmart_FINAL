import React, { Fragment, useEffect, useState, useCallback, useRef } from "react";
import { axios } from "../../config/constants";

import PostsComponent from "../components/Posts";
import TextField from "@mui/material/TextField";

import { MenuItem, Button } from "@mui/material";

import { useBottomScrollListener } from "react-bottom-scroll-listener";

// import usePostsStore from "./postsStore";
import create from "zustand";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

const initialState = {
	posts: [],
	scrollYPosition: 0,
	isEndOfPage: false,
	page: 0,
	fetchLoading: true,
	didViewPost: false,
	date_from: null,
	date_to: null,
};

const usePostsStore = create((set, get) => ({
	posts: [],
	setPosts: (posts) => {
		set({ posts: posts });
		console.log(posts);
	},

	appendPosts: (newPosts) => {
		set((prev) => ({
			posts: [...prev.posts, ...newPosts],
		}));
		// console.log("POSTS:", get());
	},

	deletePost: (post_id) => {
		set((prev) => ({
			posts: prev.posts.filter((post) => post.post_id !== post_id),
		}));
		console.log(get("posts"));
	},

	didViewPost: false,
	setDidViewPost: (bool) => {
		set({ didViewPost: bool });
	},

	isEndOfPage: false,
	setIsEndOfPage: (bool) => {
		set({ isEndOfPage: bool });
	},

	page: 0,
	setPage: (num) => {
		set({ page: num });
	},

	fetchLoading: true,
	setFetchLoading: (bool) => {
		set({ fetchLoading: bool });
	},

	setScrollYPosition: (scrollYPosition) => {
		set({ scrollYPosition: scrollYPosition });
	},

	reset: () => {
		set(initialState);
	},
	refresh: async (barangay_id, callback) => {
		callback();
	},
}));

const Post = () => {
	const posts = usePostsStore((state) => state.posts);
	const appendPosts = usePostsStore((state) => state.appendPosts);
	const isEndOfPage = usePostsStore((state) => state.isEndOfPage);
	const setIsEndOfPage = usePostsStore((state) => state.setIsEndOfPage);
	const page = usePostsStore((state) => state.page);
	const setPage = usePostsStore((state) => state.setPage);

	const fetchLoading = usePostsStore((state) => state.fetchLoading);
	const setFetchLoading = usePostsStore((state) => state.setFetchLoading);
	const reset = usePostsStore((state) => state.reset);
	const deletePost = usePostsStore((state) => state.deletePost);

	const [scrolledToBottom, setScrolledToBottom] = useState(false);

	const [openFilterModal, setOpenFilterModal] = useState(false);

	// FILTER
	const [currentDateFrom, setCurrentDateFrom] = useState(null);
	const [currentDateTo, setCurrentDateTo] = useState(null);
	const currentDateFromRef = useRef(null);
	const currentDateToRef = useRef(null);

	const postTagRef = useRef("null");
	const loadData = useCallback(
		async (page) => {
			console.log("called fetchdata");
			try {
				let url = `/api/posts/paginated?page=${page}`;
				if (currentDateFromRef.current && currentDateToRef.current) {
					url += `&date_from="${currentDateFromRef.current}"&date_to="${currentDateToRef.current}`;
				}

				if (typeof postTagRef.current.value !== "undefined") {
					url += `&post_type_id=${postTagRef.current.value}`;
				} else {
					url += `&post_type_id=ALL`;
				}

				const res = await axios.get(url);

				if (res.data.data.length < 10) {
					setIsEndOfPage(true);
				}
				appendPosts(res.data.data);
				setFetchLoading(false);
			} catch (error) {
				console.log(error, error.stack);
				alert("Error retreiving posts. Please try again later.");
			}
		},
		[appendPosts, setIsEndOfPage, setFetchLoading]
	);

	useBottomScrollListener(
		() => {
			console.log(!isEndOfPage, !fetchLoading);
			if (!isEndOfPage && !fetchLoading) {
				setFetchLoading(true);
				setPage(page + 1);
				setScrolledToBottom(true);
			}
		},
		{ debounce: 1000, offset: 100, debounceOptions: { leading: true, trailing: false, maxWait: 1000 } }
	);

	useEffect(() => {
		if (sessionStorage.getItem("reset_posts")) {
			reset();
			sessionStorage.removeItem("reset_posts");
			return;
		}
		if (posts.length === 0 || scrolledToBottom) {
			loadData(page);
			setScrolledToBottom(false);
		}

		if (page === 0) {
			window.scroll(0, 0);
		}
	}, [page, scrolledToBottom]);

	return (
		<>
			<section className="">
				<div className="flex flex-row justify-between items-center">
					<h2 className="text-lg font-medium mb-2 px-3 md:px-0 mt-2">Community Posts</h2>
					<div
						className="flex flex-row items-center space-x-2 text-gray-700 cursor-pointer pr-2 lg:pr-0"
						onClick={() => {
							setOpenFilterModal(true);
						}}
					>
						<p className="text-sm">Filter</p>
						<AdjustmentsHorizontalIcon className="w-5 h-5"></AdjustmentsHorizontalIcon>
					</div>
				</div>
			</section>

			<PostsComponent
				setPosts={appendPosts}
				data={posts}
				deletePostFromStore={deletePost}
				isEndOfPage={isEndOfPage}
				fetchLoading={fetchLoading}
			></PostsComponent>

			{/* Filter Modal */}
			<Dialog open={openFilterModal} keepMounted={true} onClose={() => setOpenFilterModal(false)} maxWidth={"xs"}>
				<DialogTitle>Post Filter</DialogTitle>
				<DialogContent>
					{/* <DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}> */}
					{/* Update the document's payment status. */}
					{/* </DialogContentText> */}
					<div className="space-y-5 mt-2">
						<TextField
							select
							name="post_tag"
							size="large"
							inputProps={{ ref: postTagRef }}
							label="Post Tag"
							defaultValue={"ALL"}
							onChange={(e) => {
								postTagRef.current.value = e.target.value;
							}}
							fullWidth
						>
							<MenuItem value="ALL">
								<p>ALL</p>
							</MenuItem>
							<MenuItem value="2">
								<p>ANNOUNCEMENT</p>
							</MenuItem>
							<MenuItem value="3">
								<p>ADVISORY</p>
							</MenuItem>
							<MenuItem value="4">
								<p>HELP</p>
							</MenuItem>
							<MenuItem value="5">
								<p>JOB LISTING</p>
							</MenuItem>
							<MenuItem value="6">
								<p>FOR SALE</p>
							</MenuItem>
							<MenuItem value="7">
								<p>HEALTH SERVICE</p>
							</MenuItem>
						</TextField>
						<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DesktopDatePicker
								label="Date From"
								inputFormat="MM/DD/YYYY"
								value={currentDateFrom}
								onChange={(newValue) => {
									setCurrentDateFrom(newValue);
									currentDateFromRef.current = dayjs(newValue).format("YYYY-MM-DD");
								}}
								renderInput={(params) => <TextField fullWidth className="col-span-1" {...params} />}
							/>
						</LocalizationProvider>
						<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DesktopDatePicker
								label="Date To"
								inputFormat="MM/DD/YYYY"
								value={currentDateTo}
								onChange={(newValue) => {
									setCurrentDateTo(newValue);
									currentDateToRef.current = dayjs(newValue).format("YYYY-MM-DD");
								}}
								renderInput={(params) => <TextField fullWidth className="col-span-1" {...params} />}
							/>
						</LocalizationProvider>
					</div>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpenFilterModal(false)}>Cancel</Button>
					<Button
						className="font-medium"
						onClick={() => {
							reset();
							setOpenFilterModal(false);
						}}
					>
						Apply
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

export default Post;
