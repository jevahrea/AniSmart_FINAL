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

import AniSmartLogo from "./logo/anismart-logo.jpg";

const schema = z.object({
	email: z.string().min(1, { message: "Email is required" }).trim(),
	password: z.string().min(1, { message: "Password is required" }).trim(),
});

const Login = () => {
	const [inputErrors, setInputErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const location = useLocation();
	const userLoginRoute = "/login";

	const admin = useMainAdminStore((state) => state.admin);
	const setAdmin = useMainAdminStore((state) => state.setAdmin);
	const resident = useResidentStore((state) => state.resident);
	const setResident = useResidentStore((state) => state.setResident);
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		clearErrors,
		resetField,
		setValue,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	useEffect(() => {
		if (admin.admin_id) navigate("/admin/dashboard");
		if (resident.resident_account_id) navigate("/");
	}, [admin.admin_id, navigate, resident.resident_account_id]);

	const handleLoginSubmit = async (d) => {
		setLoading(true);
		sessionStorage.setItem("reset_posts", 1);
		try {
			const loginData = { ...d };
			const res = await axios.post(
				location.pathname === userLoginRoute ? `/api/auth/login` : `/api/auth/admin/login`,
				loginData,
				{ headers: { "Content-Type": "application/json" }, withCredentials: true }
			);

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
				let ers = error.response?.data?.errors || [{ param: 'app', msg: 'Login failed' }];
				ers = ers.reduce((acc, cur) => ({ ...acc, [cur.param]: cur.msg }), {});
				setInputErrors(ers);
				setLoading(false);
			}, 1000);
		}
	};

	return (
		<section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gray-50">
			{/* Animated Background */}
			<div className="absolute inset-0 z-0">
				<div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 animate-gradient-xy"></div>
				<div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-green-200/30 blur-3xl animate-pulse"></div>
				<div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-3xl animate-pulse delay-700"></div>
			</div>

			{loading && <Loader message="Logging In" />}

			<div className="relative z-10 w-full max-w-md px-6 py-10 bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl border border-white/20 mx-4">
				{/* Brand Header */}
				<div className="flex flex-col items-center justify-center gap-3 mb-8">
					 <img 
        src={AniSmartLogo}
        alt="Logo" 
        className="w-24 h-24 object-contain" 
    />
					<h1 className="text-3xl font-extrabold text-gray-900">
						ANI<span className="text-green-600">SMART</span>
					</h1>
				</div>

				<div className="text-center mb-6">
					<h2 className="text-xl font-semibold text-gray-700">Welcome Back</h2>
					<p className="text-sm text-gray-500">Sign in to your account to continue</p>
				</div>

				<form onSubmit={handleSubmit(handleLoginSubmit)} className="space-y-4">
					{inputErrors.app && (
						<div className="p-3 rounded bg-red-50 border border-red-100">
							<p className="text-red-600 text-xs text-center">{inputErrors.app}</p>
						</div>
					)}

					<TextField
						disabled={loading}
						{...register("email")}
						variant="outlined"
						label="Email Address"
						fullWidth
						error={!!errors.email}
						helperText={errors.email?.message}
						onChange={(e) => {
							setValue("email", e.target.value);
							clearErrors("email");
						}}
					/>

					<TextField
						{...register("password")}
						disabled={loading}
						variant="outlined"
						type="password"
						label="Password"
						fullWidth
						error={!!errors.password}
						helperText={errors.password?.message}
						onChange={(e) => {
							setValue("password", e.target.value);
							clearErrors("password");
						}}
					/>

					<Button
						disabled={loading}
						type="submit"
						variant="filled"
						size="lg"
						fullWidth
						className="bg-green-600 hover:bg-green-700 transition-all py-3 mt-2 shadow-green-200 shadow-lg flex items-center justify-center capitalize text-base"
					>
						{!loading ? "Sign In" : <CircularProgress color="inherit" size={24} />}
					</Button>
				</form>

				{location.pathname === userLoginRoute && (
					<div className="mt-8 space-y-3 text-center">
						<Link
							to="/register"
							className="block text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
						>
							Don't have an account? <span className="underline">Register Here</span>
						</Link>
						<Link
							to="/"
							onClick={() => sessionStorage.setItem("reset_posts", 1)}
							className="block text-xs font-medium text-gray-400 hover:text-gray-600 uppercase tracking-widest transition-colors"
						>
							Continue Browsing
						</Link>
					</div>
				)}

				<footer className="mt-10 pt-6 border-t border-gray-100 text-center">
					<p className="text-[10px] text-gray-400 uppercase tracking-tighter">
						© {new Date().getFullYear()} AniSmart • All Rights Reserved
					</p>
				</footer>
			</div>
		</section>
	);
};

export default Login;