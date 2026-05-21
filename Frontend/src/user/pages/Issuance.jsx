import React, { useState } from "react";
import { InputAdornment, TextField, CircularProgress } from "@mui/material";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import { Button } from "@material-tailwind/react";
import axios from "axios";
import { useForm } from "react-hook-form";

function Issuance() {
	const [isLoading, setIsLoading] = useState(false);

	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
	} = useForm();

	const submitForm = (data) => {
		setIsLoading(true);
		try {
			const resp = axios
				.post(`http://localhost:3006/request`, data, {
					headers: {
						"Content-Type": "application/json",
					},
				})
				.then((response) => {
					console.log(response.data);
				});
			setIsLoading(false);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<main>
			{isLoading && (
				<div className="fixed bg-gray-900/40 inset-0 w-full h-full z-[10000000] flex flex-col justify-center transition-all duration-1000">
					<div className="flex flex-col justify-center items-center font-bold drop-shadow-xl">
						<CircularProgress color="inherit" size={50} />
					</div>
				</div>
			)}
			<div className="h-screen bg-white rounded-lg p-6 ">
				<div className="text-lg font-bold"><p>Document Issuance</p></div>
				<form onSubmit={handleSubmit(submitForm)} className="space-y-7 py-10">
					{/* Select Document Type */}
					<div>
						<select
							className="w-full bg-white
							 py-4 px-2 border-gray-500/60 border-[1px] rounded-md"
							{...register("type", { required: "Please Select your Document Type" })}
						>
							<option value=""> Select Document Type</option>
							<option value="Barangay Clearance">Barangay Clearance</option>
							<option value="Barangay Residency">Barangay Residency</option>
							<option value="Cedula">Cedula</option>
						</select>
						<div className="px-3 pt-1">
							{errors.type && (
								<span className=" text-red-700 text-[12px]">
									{" "}
									<p>{errors.type.message}</p>
								</span>
							)}
						</div>
					</div>

					{/* Select Pick-Up Date */}

					<TextField
						id="date"
						variant="outlined"
						label="Pick-up Date"
						type="date"
						{...register("pick_up_date", { required: "Please set pick-up date" })}
						fullWidth
						InputLabelProps={{
							shrink: true,
						}}
						error={errors.pick_up_date ? true : false}
						helperText={errors.pick_up_date?.message && errors.pick_up_date?.message}
						onChange={(e) => {
							clearErrors("pick_up_date");
						}}
					/>

					{/* Input Document Issuance's Purpose */}
					<div>
						<TextField
							className="w-full"
							id="input-with-icon-textfield"
							label="Purpose"
							{...register("purpose")}
							InputProps={{
								endAdornment: (
									<InputAdornment position="end">
										<HelpOutlineOutlinedIcon />
									</InputAdornment>
								),
							}}
							variant="outlined"
						/>
					</div>
					{/* Button Submit */}

					<Button type="submit" variant="filled" className="flex items-center bg-blue-600/20 shadow-none hover:shadow-none text-blue-600 mt-8">
						<p>Submit</p>
					</Button>
				</form>
			</div>
		</main>
	);
}

export default Issuance;
