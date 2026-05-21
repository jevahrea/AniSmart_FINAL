import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useMainAdminStore from "../mainAdmin/mainAdminStore";
import useResidentStore from "../user/residentStore";

const NODE_API = window.location.hostname === "localhost" ? "http://localhost:8080" : "http://localhost:8080";

// const NODE_API = "http://localhost:8080";
// const NODE_API = "http://localhost:8080";
const IMAGE_HANDLER_URL = "http://localhost:8081/uploads/";
const IMAGE_HANDLER_MAIN_URL = "http://localhost:8081";
const ADMIN_IMAGE_HANDLER_URL = "http://localhost:8081/uploads/";

axios.defaults.baseURL = NODE_API;
axios.defaults.withCredentials = true;

// axios.interceptors.response.use(
// 	function (response) {
// 		// window.location = "/admin/login";
// 		// <Navigate to="/admin/login" replace />;
// 		return response;
// 	},
// 	function (error) {
// 		// IF REQUEST FROM NODEJS RETURNS STATUS 401 or unauthorized, redirect to login
// 		// Clear user session data and redirect to login
// 		return Promise.reject(error);
// 	}
// );

const AxiosInterceptor = ({ children }) => {
	const [isSet, setIsSet] = useState(false); //setup
	// const admin = useMainAdminStore((state) => state.admin);
	const reset = useMainAdminStore((state) => state.reset);
	const resetResident = useResidentStore((state) => state.reset);
	const navigate = useNavigate();

	useEffect(() => {
		const resInterceptor = (response) => {
			return response;
		};

		const errInterceptor = (error) => {
			if (error.response.status === 401) {
				reset();
				resetResident();
				// Set session storage that
				navigate("/login", { replace: true });
			}

			return Promise.reject(error);
		};

		const interceptor = axios.interceptors.response.use(resInterceptor, errInterceptor);
		setIsSet(true);
		return () => axios.interceptors.response.eject(interceptor);
	}, [navigate, reset, resetResident]);

	return isSet && children;
};

export { NODE_API, IMAGE_HANDLER_URL, IMAGE_HANDLER_MAIN_URL, ADMIN_IMAGE_HANDLER_URL, axios, AxiosInterceptor };
