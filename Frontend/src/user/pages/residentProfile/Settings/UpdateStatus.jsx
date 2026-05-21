import React, { useState, useEffect, useCallback } from "react";

import { TextField } from "@mui/material";
import { axios } from "../../../../config/constants";
import { MenuItem } from "@mui/material";

import Loader from "../../../components/Loading/Loader";

import { useForm, Controller } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";

import { Link } from "react-router-dom";

import { accountStatus } from "../../../components/Pills/accountStatus";

import useResidentProfileWrapperStore from "../../residentProfile/residentProfileWrapperStore";
import ErrorModal from "../../../components/Modal/ErrorModal";

const schema = z.object({
	barangay_role_id: z.any(),
	status: z.any(),
	remarks: z.any(),
});

const UpdateStatus = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
		resetField,
		getValues,
		setValue,
		control,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const resident = useResidentProfileWrapperStore((state) => state.resident);
	const navigate = useNavigate();
	const refreshResident = useResidentProfileWrapperStore((state) => state.refreshResident);
	const { resident_account_id } = useParams();

	const [barangayRoles, setBarangayRoles] = useState([]);

	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage, setLoaderMessage] = useState("Updating Account Status");
	const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	const [serverErrorMessage, setServerErrorMessage] = useState("");

	const submitHandler = async (data) => {
		console.log("TO SUBIT: ", data);
		setIsLoading(true);
		debouncedSubmit(data);
	};

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			const resp = await axios.post(`/api/residents/${resident.resident_account_id}/updatestatus`, formData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});

			sessionStorage.setItem("update_barangay_resident_status", resident.resident_account_id);
			refreshResident(resident_account_id);
			navigate("/profile/resident/" + resident_account_id, { replace: true });
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			setServerErrorMessage("Server Error Occured. Please try again later");
			setIsErrorModalOpen(true);
			console.log(responseError);
			setIsLoading(false);
		}
	}, 250);

	const fetchBarangayRoles = useCallback(async () => {
		const res = await axios.get(`/api/barangays/${resident.role?.barangay.barangay_id}/roles`);
		setBarangayRoles(res.data.data);
		resetField("barangay_role_id");
		setValue("barangay_role_id", resident.role.barangay_role_id);
		setValue("status", resident.status);
		setValue("remarks", resident.account_verification.remarks);
	}, [resident.role?.barangay.barangay_id, resident.role?.barangay_role_id, setValue, resetField, resident?.account_verification?.remarks, resident.status]);

	// Get Barangays list
	useEffect(() => {
		if (resident.role) {
			fetchBarangayRoles();
		}
	}, [fetchBarangayRoles, resident.role]);

	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<>
			<div className="grid grid-cols-3 gap-3">
				{isLoading && <Loader message={loaderMessage}></Loader>}
				<div className=" col-span-3 md:col-span-1 ">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg rounded mb-2">
						<h2 className="text-md font-bold mb-2">Update Status</h2>
						<p className="text-gray-700 text-sm mb-4">Update resident account's status.</p>
					</div>
				</div>
				<form className="col-span-3 md:col-span-2" onSubmit={handleSubmit(submitHandler)}>
					<div className="p-4 w-full bg-white shadow-sm rounded-lg rounded mb-2">
						<div className="space-y-6 mb-7">
							<Controller
								name="barangay_role_id"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("barangay_role_id")}
										select
										name="barangay_role_id"
										size="large"
										label="Barangay role"
										value={getValues("barangay_role_id") ?? ""}
										required
										error={errors.barangay_role_id ? true : false}
										helperText={errors.barangay_role_id?.message && errors.barangay_role_id?.message}
										onChange={(e) => {
											setValue("barangay_role_id", e.target.value);
										}}
										fullWidth
									>
										{barangayRoles.map((role) => (
											<MenuItem key={role.barangay_role_id} value={role.barangay_role_id}>
												<p>{role.name}</p>
											</MenuItem>
										))}
									</TextField>
								)}
							/>

							<Controller
								name="status"
								control={control}
								// defaultValue={resident.status ?? 0}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("status")}
										select
										name="status"
										size="large"
										label="Account status"
										value={getValues("status") ?? ""}
										required
										error={errors.status ? true : false}
										helperText={errors.status?.message && errors.status?.message}
										onChange={(e) => {
											setValue("status", e.target.value);
										}}
										fullWidth
									>
										<MenuItem value="0" key="0">
											{accountStatus[0]}
										</MenuItem>
										<MenuItem value="1" key="1">
											{accountStatus[1]}
										</MenuItem>
										<MenuItem value="2" key="2">
											{accountStatus[2]}
										</MenuItem>
										<MenuItem value="3" key="3">
											{accountStatus[3]}
										</MenuItem>
									</TextField>
								)}
							/>

							<Controller
								name="remarks"
								control={control}
								render={({ field: { onChange, value } }) => (
									<TextField
										{...register("remarks")}
										name="remarks"
										size="large"
										label="Remarks"
										value={getValues("remarks") ?? ""}
										error={errors.remarks ? true : false}
										helperText={errors.remarks?.message && errors.remarks?.message}
										onChange={(e) => {
											setValue("remarks", e.target.value);
										}}
										fullWidth
									></TextField>
								)}
							/>

							{/* <div className="text-center text-gray-700"> */}
							{/* <p>An email will be sent automatically regarding on the user's account status. </p> */}
							{/* </div> */}

							<div className="flex justify-between items-center mt-4">
								<Link
									to={`/profile/resident/${resident_account_id}`}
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
									Update Status
								</button>
							</div>
						</div>
					</div>
				</form>
				<ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal>
			</div>
		</>
	);
};

export default UpdateStatus;
