import create from "zustand";
// import { persist } from "zustand/middleware";
import { axios } from "../../../config/constants";

const initialState = {
	barangay: {
		lat: 13.138338901077008,
		lng: 123.73456656932832,
	},
};

const useBarangayProfileWrapperStore = create((set, get) => ({
	barangay: {},
	pinnedPost: {},
	fetchLoading: true,
	setResident: (barangay) => {
		set({ barangay: barangay });
	},
	reset: () => {
		useBarangayProfileWrapperStore.persist.clearStorage();
		set(initialState);
	},
	refresh: async (barangay_id, callback) => {
		set(initialState);
		const res = await axios.get(`/api/barangays/${barangay_id}`);
		set({ barangay: res.data.barangay ?? {} });
		set({ pinnedPost: res.data.pinned_post[0] });
		set({ fetchLoading: false });
		callback();
	},
}));
export default useBarangayProfileWrapperStore;
