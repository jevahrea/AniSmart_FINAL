import React, { useState, useEffect } from "react";
// import useResidentStore from "../../residentStore";

import { TextField } from "@mui/material";
import { axios } from "../../../../config/constants";

import Loader from "../../../components/Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import { Link } from "react-router-dom";

// import useResidentProfileWrapperStore from "../../residentProfile/residentProfileWrapperStore";
import useResidentStore from "../../../residentStore";

const schema = z
	.object({
		password: z.string({ required_error: "Password is required" }).min(8, { message: "Password is too short" }).trim(),
		confirm_password: z.string().min(1, { message: "Confirm your password" }).trim(),
	})
	.refine((data) => data.password === data.confirm_password, {
		message: "Passwords don't match",
		path: ["confirm_password"],
	});

const UpdateProfile = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		reset,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const resident = useResidentStore((state) => state.resident);
	const navigate = useNavigate();
	// const refreshResident = useResidentStore((state) => state.refreshResident);

	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage, setLoaderMessage] = useState("Changing Password");

	const submitHandler = async (data) => {
		console.log(data);
		setLoaderMessage("Updating Account");
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}
			await axios.post(`/api/residents/${resident.resident_account_id}/current/changepassword`, formData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			setIsLoading(false);
			sessionStorage.setItem("update_password", resident.resident_account_id);
			navigate("/profile/resident");
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			console.log(responseError);
			setIsLoading(false);
		}
	}, 1000);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<div className="grid grid-cols-12 gap-3">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-full md:col-span-4 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Change Password</h2>
						<p className="text-gray-700 text-sm">Update your passwords regularly.</p>
					</div>
				</div>
				<form className="col-span-full md:col-span-7" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
						<div className="space-y-6 mb-4">
							<div className="">
								<TextField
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

							<div className="flex justify-between items-center mt-4">
								<Link
									to={`/profile/resident`}
									className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
								>
									Cancel
								</Link>
								<button
									type="submit"
									variant="filled"
									className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
								>
									Change Password
								</button>
							</div>
						</div>
					</div>
				</form>
			</div>
		</>
	);
};

export default UpdateProfile;
