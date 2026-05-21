import create from "zustand";
// import { persist } from "zustand/middleware";
import { axios } from "../../../config/constants";

const initialState = {
	resident: {},
	fetchLoading: true,
};

const useResidentProfileWrapperStore = create((set, get) => ({
	resident: {},
	fetchLoading: true,
	setResident: (resident) => {
		set({ resident: resident });
	},
	reset: () => {
		useResidentProfileWrapperStore.persist.clearStorage();
		set(initialState);
	},
	refreshResident: async (resident_account_id) => {
		set(initialState);
		const res = await axios.get(`/api/residents/${resident_account_id}`);
		set({ resident: res.data ?? {} });
		set({ fetchLoading: false });
	},
}));
export default useResidentProfileWrapperStore;
