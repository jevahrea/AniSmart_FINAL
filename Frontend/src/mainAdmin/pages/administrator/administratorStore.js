import create from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

// import axios from "axios";
import { axios } from "../../../config/constants";

const initialState = {
	admin: {},
	isLoading: true,
	isNewlyCreated: false,
};

const useAdministratorStore = create(
	// subscribeWithSelector(
	(set, get) => ({
		admin: {},
		isLoading: true,
		isNewlyCreated: false, //for success pop up
		fetchData: async (admin_id, current = false) => {
			if (sessionStorage.getItem("update_admin") || get().admin.admin_id !== +admin_id || !get().admin) {
				let res = {};
				if (current) {
					//if current session
					res = await axios.get(`/api/auth/admin/getaccount`);
					set({ admin: res.data.admin ?? {} });
				} else {
					res = await axios.get(`/api/admins/${admin_id}`);
					set({ admin: res.data ?? {} });
				}
				// const res = await axios.get(`/api/admins/${admin_id}`);
				console.log("Fetched FROM (SERVER)====");
				sessionStorage.removeItem("update_admin");
				set({ isLoading: false });
			} else {
				console.log("LOCALSTORAGE======");
				set((prevState) => ({ isLoading: false, admin: { ...prevState.admin } }));
			}
		},
		reset: () => {
			set(initialState);
		},
		setIsLoading: () => set({ isLoading: true }),
	}),
	{ name: "adminAdministratorStore" }
	// )
);
export default useAdministratorStore;
