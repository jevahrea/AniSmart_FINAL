import React, { useState } from "react";
import { InputAdornment, TextField } from "@mui/material";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Button } from "@material-tailwind/react";
import { useForm } from "react-hook-form";

function Complaint() {
	const [subject, setSubject] = useState("");
	const [date, setDate] = useState(new Date());
	const [isLoading, setIsLoading] = useState(false);

	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
	} = useForm();

	const submitForm = async (data) => {
		setIsLoading(true);
	};
	return (
		<section className=" h-screen  ">
			<div className=" divide-y-2 divide-gray-500 ">
				<div className=" text-lg"><p>Send Complaint</p></div>
				<div className="py-10 space-y-5">
					<TextField
						className="w-full"
						id="input-with-icon-textfield"
						label="Subject"
						{...register("subject")}
						InputProps={{
							endAdornment: (
								<InputAdornment position="end">
									<HelpOutlineOutlinedIcon />
								</InputAdornment>
							),
						}}
						variant="outlined"
					/>

					<TextField
						id="date"
						variant="outlined"
						label="Date"
						type="date"
						{...register("date", { required: "Please set date" })}
						fullWidth
						InputLabelProps={{
							shrink: true,
						}}
						error={errors.date ? true : false}
						helperText={errors.date?.message && errors.date?.message}
						onChange={(e) => {
							clearErrors("date");
						}}
					/>
				</div>
			</div>

			<div>
				<div>
					<textarea rows={10} className="bg-default p-4 pl-6 text-sm rounded-lg w-full" placeholder="Type Something.."></textarea>
				</div>

				<Button type="submit" variant="filled" className="flex items-center bg-blue-600/20 shadow-none hover:shadow-none text-blue-600 mt-8">
					<p>Submit</p>
				</Button>
			</div>
		</section>
	);
}

export default Complaint;
