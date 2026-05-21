import create from "zustand";
// import { persist } from "zustand/middleware";
import { axios } from "../../../config/constants";

const initialState = {
	posts: [],
};

const usePostsStore = create((set, get) => ({
	posts: {},
	setPosts: (posts) => {
		set({ posts: posts });
	},
	reset: () => {
		usePostsStore.persist.clearStorage();
		set(initialState);
	},
	refresh: async (barangay_id, callback) => {
		// set(initialState);
		const res = await axios.get(`/api/barangays/${barangay_id}`);
		set({ barangay: res.data ?? {} });
		callback();
	},
}));
export default usePostsStore;
