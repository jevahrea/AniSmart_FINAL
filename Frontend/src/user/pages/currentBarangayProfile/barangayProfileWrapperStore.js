import create from "zustand";
// import { persist } from "zustand/middleware";
import { axios } from "../../../config/constants";

const initialState = {
	barangay: {},
	fetchLoading: true,
};

const useBarangayProfileWrapperStore = create((set, get) => ({
	barangay: {},
	pinnedPost: {},
	fetchLoading: true,
	setBarangay: (barangay) => {
		set({ barangay: barangay });
	},
	setPinnedPost: (pinnedPost) => {
		set({ pinnedPost: pinnedPost });
	},
	deletePinnedPost: (pinnedPost) => {
		set({ pinnedPost: {} });
	},
	reset: () => {
		useBarangayProfileWrapperStore.persist.clearStorage();
		set(initialState);
	},
	refreshPinnedPost: async (barangay_id, callback) => {
		// set(initialState);
		const res = await axios.get(`/api/barangays/${barangay_id}`);
		// set({ barangay: res.data.barangay ?? {} });
		set({ pinnedPost: res.data.pinned_post[0] ?? {} });
		// set({ fetchLoading: false });
		callback();
	},
	refresh: async (barangay_id, callback) => {
		// set(initialState);
		const res = await axios.get(`/api/barangays/${barangay_id}`);
		set({ barangay: res.data.barangay ?? {} });
		set({ pinnedPost: res.data.pinned_post[0] });
		set({ fetchLoading: false });
		callback();
	},
}));
export default useBarangayProfileWrapperStore;
