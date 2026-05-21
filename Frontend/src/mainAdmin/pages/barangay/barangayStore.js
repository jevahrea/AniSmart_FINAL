import create from "zustand";
// import { persist, devtools } from "zustand/middleware";

import { axios } from "../../../config/constants";

const initialState = {
	barangay: {},
	isLoading: true,
};

const useAdminBarangayStore = create(
	(set, get) => ({
		barangay: {},
		isLoading: true,
		isNewlyCreatedBarangay: false, //for success pop up
		fetchBarangay: async (barangay_id) => {
			if (get().barangay.barangay_id !== +barangay_id || !get().barangay) {
				const res = await axios.get(`/api/barangays/${barangay_id}`);
				set({ isLoading: false, barangay: res.data.barangay ?? {} });
				console.log("Fetched FROM (SERVER)");
			} else {
				set((prevState) => ({ isLoading: false, barangay: { ...prevState.barangay } }));
			}
		},
		reset: () => {
			set(initialState);
		},
		setIsLoading: () => set({ isLoading: true }),
	}),
	{ name: "adminBarangayStore" }
);
export default useAdminBarangayStore;
