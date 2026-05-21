import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { MenuItem } from "@mui/material";

import Loader from "../../components/Loading/Loader";

import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import ErrorModal from "../../components/Modal/ErrorModal";

import { axios } from "../../../config/constants";

import useResidentStore from "../../residentStore";
import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const schema = z.object({
	name: z.string().min(1, { message: "Name is required" }).trim(),
	number: z.string().min(6, { message: "Contact number too short" }).trim(),
	barangay_id: z.any(),
});

const CreateHotline = () => {
	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		setValue,
		getValues,
		reset,
		control,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const hotline = useRef({});
	const resident = useResidentStore((state) => state.resident);
	const refreshBarangay = useBarangayProfileWrapperStore((state) => state.refresh);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const { barangay_hotline_id } = useParams();

	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage] = useState("Updating Hotline");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const navigate = useNavigate();

	const fetchData = useCallback(async () => {
		// reset();

		const res = await axios.get(`/api/barangays/${barangay.barangay_id}/hotlines/${barangay_hotline_id}`);
		hotline.current = res.data;
		console.log(hotline.current);
		setValue("name", res.data.name ?? "");
		// setValue((empty) res.data.number ?? "");
		setIsLoading(false);
	}, [barangay.barangay_id, barangay_hotline_id, setValue]);

	useEffect(() => {
		// window.scrollTo(0, 0);
		if (barangay.barangay_id) {
			console.log("brg", barangay.barangay_id);
			fetchData();
		}
	}, [fetchData, barangay.barangay_id]);

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			const resp = await axios.post(`/api/barangays/${barangay.barangay_id}/hotlines/${barangay_hotline_id}`, formData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			sessionStorage.setItem("update_hotline", resident.resident_account_id);
			navigate("/profile/barangay/hotlines", { replace: true });
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			setServerErrorMessage("Server Error Occured. Please try again later");
			setIsErrorModalOpen(true);
			console.log(responseError);
			setIsLoading(false);
		}
	}, 1000);

	const submitHandler = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
	};

	return (
		<section className="">
			<div className="grid grid-cols-3 md:space-x-5 pt-2">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Add Barangay Hotline</h2>
						<p className="text-gray-700 text-sm ">Create a barangay hotline.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white md:border-2 rounded-lg mb-2">
						<h2 className="text-md font-bold mb-2">Hotline Information</h2>
						{/* <p className="text-gray-700 text-sm mb-5">Barangay official's public personal information.</p> */}

						<div className="space-y-6  mb-7">
							<input type="hidden" {...register("barangay_id")} value={resident.role.barangay.barangay_id} />
							<Controller
								name="name"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("name")}
										type="text"
										label="Name"
										variant="outlined"
										fullWidth
										size="large"
										placeholder="Ex. Barangay hall"
										required
										value={getValues("name") ?? ""}
										error={errors.name ? true : false}
										helperText={errors.name?.message && errors.name?.message}
										onChange={(e) => {
											setValue("name", e.target.value);
											clearErrors("name");
										}}
									/>
								)}
							/>
							<Controller
								name="number"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("number")}
										label="Contact number"
										variant="outlined"
										required
										fullWidth
										size="large"
										placeholder="Number"
										value={getValues("number") ?? ""}
										error={errors.number ? true : false}
										helperText={errors.number?.message && errors.number?.message}
										onChange={(e) => {
											setValue("number", e.target.value);
											clearErrors("number");
										}}
									/>
								)}
							/>
						</div>
						<div className="flex justify-between items-center mt-4">
							<Link
								to={`/profile/barangay/hotlines`}
								replace={true}
								className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
							>
								Cancel
							</Link>
							<button
								type="submit"
								variant="filled"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
							>
								Update Hotline
							</button>
						</div>
					</div>
				</form>
			</div>

			<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
		</section>
	);
};

export default CreateHotline;
