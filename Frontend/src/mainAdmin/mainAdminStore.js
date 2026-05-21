import create from "zustand";
import { persist } from "zustand/middleware";
import { axios } from "../config/constants";

const initialState = {
	admin: {},
	isLoggedIn: false,
};
 
const useMainAdminStore = create(
	persist(
		(set, get) => ({
			admin: {},
			setAdmin: (admin) => {
				set({ admin: admin, isLoggedIn: true });
			},
			reset: () => {
				useMainAdminStore.persist.clearStorage();
				set(initialState);
			},
			refreshAdmin: async () => {
				const res = await axios.get(`/api/auth/mainAdmin/getaccount`);
				delete res.data.admin.admin_id;
				set({ admin: res.data.admin ?? {} });
				console.log("admin");
				console.log(res);
				// console.log("Fetched FROM (SERVER)");
			},
		}),
		{ name: "mainAdminStore" }
	)
);
export default useMainAdminStore;
