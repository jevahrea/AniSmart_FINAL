import create from "zustand";
import { persist } from "zustand/middleware";
import { axios } from "../config/constants";

const url = window.location.hostname === "localhost" ? "http://localhost:8080" : "http://localhost:8080";

const initialState = {
	resident: {},
	isLoggedIn: false,
};

const useResidentStore = create(
	persist(
		(set, get) => ({
			resident: {},
			setResident: (resident) => {
				set({ resident: resident, isLoggedIn: true });
			},
			reset: () => {
				useResidentStore.persist.clearStorage();
				set(initialState);
			},
			refreshResident: async () => {
				const res = await axios.get("/api/auth/getaccount");
				set({ resident: res.data ?? {} });
			},
		}),
		{
			name: "residentStore",
			onRehydrateStorage: (state) => {
				console.log("hydration starts");

				// optional
				return async (state, error) => {
					if (error) {
						console.log("an error happened during hydration", error);
					} else {
						console.log("hydration finished");
						if (state.resident.resident_account_id) {
							const res = await fetch(`${url}/api/auth/getaccount`, {
								credentials: "include",
							});

							if (res.status === 401) {
								state.reset();
							} else if (res.status === 200) {
								state.setResident(await res.json());
							}
						}

						// console.log(await res.json());
					}
				};
			},
		}
	)
);
export default useResidentStore;
