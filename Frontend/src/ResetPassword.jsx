import { useState, useEffect } from "react";
import { Button } from "@material-tailwind/react";
import { CircularProgress, TextField } from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Loader from "./user/components/Loading/Loader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { axios } from "./config/constants";

import useMainAdminStore from "./mainAdmin/mainAdminStore";
import useResidentStore from "./user/residentStore";

const schema = z.object({
	email: z.string().min(1, { message: "Email is required" }).trim(),
	password: z.string().min(1, { message: "Password is required" }).trim(),
});

const ResetPassword = () => {
	// const [email, setEmail] = useState("");
	const [inputErrors, setInputErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const location = useLocation();
	const userLoginRoute = "/login";

	const admin = useMainAdminStore((state) => state.admin);
	const setAdmin = useMainAdminStore((state) => state.setAdmin);
	const resident = useResidentStore((state) => state.resident);
	const setResident = useResidentStore((state) => state.setResident);
	// const reset = useMainAdminStore((state) => state.reset);
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		clearErrors,
		resetField,
		setValue,
		getValues,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	useEffect(() => {
		if (admin.admin_id) {
			navigate("/admin/dashboard");
		}
		if (resident.resident_account_id) {
			navigate("/");
		}
	}, [admin.admin_id, navigate, resident.resident_account_id]);

	const handleLoginSubmit = async (d) => {
		setLoading(true);
		try {
			const loginData = { ...d };

			const res = await axios.post(location.pathname === userLoginRoute ? `/api/auth/login` : `/api/auth/admin/login`, loginData, {
				headers: { "Content-Type": "application/json" },
				withCredentials: true,
			});

			sessionStorage.setItem("reset_posts", 1);

			if (location.pathname === userLoginRoute) {
				setResident(res.data);
				navigate("/");
			} else {
				setAdmin(res.data);
				navigate("/admin/dashboard");
			}
		} catch (error) {
			setTimeout(() => {
				resetField("password");
				let ers = error.response.data.errors;
				ers = ers.reduce((acc, cur) => ({ ...acc, [cur.param]: cur.msg }), {});
				setInputErrors((currentObj) => ({ ...ers }));
				setLoading(false);
			}, 1000);
		}
	};

	return (
		<section className="md:flex">
			{loading && <Loader message="Logging In"></Loader>}
			<div className="col-12 md:col-6 md:w-1/2 h-36 md:h-screen overflow-hidden">
				<img src="/static/images/LegazpiCover.jpg" alt="Legazpi" className="object-cover object-center  md:h-screen md:w-full"></img>
			</div>

			<div className="min-h-screen flex-1 flex flex-col justify-between px-4 md:px-32">
				<div className="mt-8 mb-8 md:mb-0">
					<center>
						<img src="/static/images/AniSmartLogo.png" alt="AniSmart Logo" className="text-center w-72"></img>
					</center>
				</div>

				<div>
					<div className="text-center mb-8">
						<p className="text-center font-bold">Reset your password.</p>
					</div>

					<form
						onSubmit={handleSubmit(handleLoginSubmit)}
						id="login-form"
						className="bg-white shadow-sm px-6 py-5  flex flex-col justify-center items-center rounded-lg "
					>
						{inputErrors.app && (
							<>
								<p className="text-red-500 text-xs mb-4">&nbsp; &nbsp;{inputErrors.app}</p>
							</>
						)}

						<TextField
							{...register("password")}
							// inputProps={{ autoComplete: "current-password" }}
							disabled={loading}
							variant="outlined"
							name="password"
							type="password"
							label="Password"
							size="lg"
							margin="dense"
							fullWidth
							// value={password}
							error={errors.password ? true : false}
							helperText={errors.password?.message && errors.password?.message}
							onChange={(e) => {
								setValue("password", e.target.value);
								// setPassword(e.target.value);
								clearErrors("password");
							}}
						/>

						<TextField
							{...register("confirm_password")}
							// inputProps={{ autoComplete: "current-confirm_password" }}
							disabled={loading}
							variant="outlined"
							name="confirm_password"
							type="confirm_password"
							label="Confirm Password"
							size="lg"
							margin="dense"
							fullWidth
							error={errors.password ? true : false}
							helperText={errors.password?.message && errors.password?.message}
							onChange={(e) => {
								setValue("confirm_password", e.target.value);
								// setPassword(e.target.value);
								clearErrors("confirm_password");
							}}
						/>

						<Button
							disabled={loading}
							type="submit"
							variant="filled"
							size="lg"
							fullWidth
							className="bg-green-600 mt-4 md:mt-8 flex items-center justify-center"
						>
							{!loading ? (
								"Save New Password"
							) : (
								<>
									<CircularProgress color="inherit" size={16} /> <span>&nbsp; &nbsp;Saving Password</span>
								</>
							)}
						</Button>
					</form>

					{location.pathname === userLoginRoute && (
						<>
							<Link
								to={"/"}
								replace={true}
								className="font-bold uppercase transition-all rounded-lg hover:bg-blue-500/10 active:bg-blue-500/30 block w-full text-gray-600 mt-2 md:mt-4 p-4 text-center text-xs"
								onClick={(e) => sessionStorage.setItem("reset_posts", 1)}
							>
								Or continue browsing
							</Link>
						</>
					)}
				</div>
			</div>
		</section>
	);
};
export default ResetPassword;
