import create from "zustand";
// import { persist } from "zustand/middleware";
// import { axios } from "../../config/constants";

const initialState = {
	posts: [],
	scrollYPosition: 0,
	isEndOfPage: false,
	page: 0,
	fetchLoading: true,
	didViewPost: false,
};

const usePostsStore = create((set, get) => ({
	posts: [],
	setPosts: (posts) => {
		set({ posts: posts });
	},

	appendPosts: (newPosts) => {
		set((prev) => ({
			posts: [...prev.posts, ...newPosts],
		}));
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
	refresh: async (barangay_id, callback) => {
		// set(initialState);
		// const res = await axios.get(`/api/barangays/${barangay_id}`);
		// set({ barangay: res.data ?? {} });
		callback();
	},
}));
export default usePostsStore;
