import React, { useState, Fragment, useRef, useEffect } from "react";
// import axios from "axios";
import PageWrapper from "../../component/PageWrapper";

import { TextField } from "@mui/material";
// import { Avatar } from "@mui/material";
import { axios } from "../../../config/constants";

import { useForm } from "react-hook-form";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../component/Modal/ErrorModal";
import Loader from "../../component/Loading/Loader";
import { Skeleton, Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";
import classnames from "classnames";

import useAdministratorStore from "./administratorStore";
// import { useCallback } from "react";

const schema = z
	.object({
		password: z.string({ required_error: "Password is required" }).min(8, { message: "Password is too short" }).trim(),
		confirm_password: z.string().min(1, { message: "Confirm your password" }).trim(),
	})
	.refine((data) => data.password === data.confirm_password, {
		message: "Passwords don't match",
		path: ["confirm_password"],
	});

const ChangePasswordForm = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
	} = useForm({
		resolver: zodResolver(schema),
	});
	const admin = useAdministratorStore((state) => state.admin);
	const { admin_id } = useParams();
	const location = useLocation();
	// const isLoggedInProfile = location.pathname === "/admin/profile";
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");
	const navigate = useNavigate();
	// const [file, setFile] = useState();
	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage, setLoaderMessage] = useState("Fetching Data");

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			Object.keys(data).forEach((key) => {
				if (data[key] === "" || data[key] == null) {
					delete data[key];
				}
			});

			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}
			const resp = await axios.post(`/api/admins/${admin_id}/changepassword`, formData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("change_password", admin_id);
			navigate("/admin/administrators/" + admin_id);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;

			switch (responseError) {
				case "missing_barangay_logo":
					setServerErrorMessage("Barangay logo is required");
					break;
				// case "existing_barangay_number":
				// 	setServerErrorMessage("Barangay number already exists");
				// 	setError((empty) { type: "custom", message: "Barangay number already exists" }, { shouldFocus: true });
				// 	break;
				case "existing_resident_account":
					setServerErrorMessage(
						<>
							Resident account already exists. <br />
							<br /> Create a new representative account and transfer existing resident account to a newly created barangay
						</>
					);
					setError("email", { type: "custom", message: "Account already exists" }, { shouldFocus: true });
					break;
				default:
					setServerErrorMessage("Please try again later");
			}

			setIsErrorModalOpen(true);
			setIsLoading(false);
		}
	}, 250);

	const submitForm = async (data) => {
		setLoaderMessage("Updating Account");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	// const debouncedFetch = useDebouncedCallback(fetchAdmin, 300);

	useEffect(() => {
		window.scrollTo(0, 0);
		if (!admin.admin_id) {
			navigate("/admin/administrators/" + admin_id);
		}
		// debouncedFetch();
	}, [admin.admin_id, admin_id, navigate]);

	return (
		<PageWrapper>
			{!isLoading ? (
				<div className="mb-4">
					<Breadcrumbs maxItems={3} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} className="text-xs" aria-label="breadcrumb">
						<Link
							to="/admin/administrators"
							className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
						>
							<IdentificationIconSolid className="w-3 h-3 inline-block" /> <span>Administrators</span>
						</Link>
						<Link
							to={`/admin/administrators/${admin_id}`}
							className={classnames("bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center")}
						>
							<span>
								{admin.first_name} {admin.last_name}
							</span>
						</Link>
						<Link to="#" className=" text-gray-600 font-medium text-xs flex items-center">
							<span>Update Password</span>
						</Link>
					</Breadcrumbs>
				</div>
			) : (
				<Skeleton variant="rectangular" className="rounded-md w-4/12 md:w-3/12 h-14 mb-4" />
			)}

			{isLoading && <Loader message={loaderMessage}></Loader>}

			<form onSubmit={handleSubmit(submitForm)} className="mb-8 w-full">
				<h1 className="font-bold text-xl md:text-2xl mb-1">Change Password</h1>
				<p className="text-gray-600 mb-5 md:mb-10 text-sm">Update {admin.first_name + " " + admin.last_name}'s password</p>

				<section className="grid grid-cols-1 md:grid-cols-2">
					<div className="divide-y-2">
						<div>
							<p className="text-gray-900 font-medium mb-7">Password Details</p>
							<div className="space-y-6 mb-7">
								<div className="">
									<TextField
										id="password"
										type="password"
										name="password"
										variant="outlined"
										label="New Password"
										error={errors.password ? true : false}
										fullWidth
										required
										helperText={errors.password?.message && errors.password?.message}
										size="large"
										{...register("password")}
										onChange={(e) => {
											clearErrors("password");
										}}
									/>
								</div>
								<div className="">
									<TextField
										id="confirm_password"
										type="password"
										name="confirm_password"
										variant="outlined"
										label="Confirm Password"
										required
										error={errors.confirm_password ? true : false}
										fullWidth
										helperText={errors.confirm_password?.message && errors.confirm_password?.message}
										size="large"
										{...register("confirm_password")}
										onChange={(e) => {
											clearErrors("confirm_password");
										}}
									/>
								</div>
							</div>
						</div>

						<div className="flex justify-end">
							<button
								type="submit"
								variant="filled"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2  cursor-pointer mt-8"
							>
								Change Password
							</button>
						</div>
					</div>
				</section>
			</form>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</PageWrapper>
	);
};

export default ChangePasswordForm;
