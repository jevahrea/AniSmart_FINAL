import React, { useState, useEffect, useCallback, useRef } from "react";

import { Skeleton } from "@mui/material";
import { Link } from "react-router-dom";
import { axios } from "../../../../../config/constants";
import dayjs from "dayjs";

import { MenuItem, Button, Checkbox, FormControlLabel } from "@mui/material";
import { useDebouncedCallback } from "use-debounce";

import { IMAGE_HANDLER_URL } from "../../../../../config/constants";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import Loader from "../../../../components/Loading/Loader";

import useBarangayProfileWrapperStore from "../../barangayProfileWrapperStore";

// import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";
import useResidentStore from "../../../../residentStore";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import ConfirmModal from "../../../../components/Modal/ConfirmModal";
import SuccessModal from "../../../../components/Modal/SuccessModal";
import ViewPDF from "../../../../components/ViewPDF";

const CitizenCharter = () => {
	const resident = useResidentStore((state) => state.resident);
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);

	const [openModal, setOpenModal] = useState(null);
	const [submitLoading, setSubmitLoading] = useState(false);

	const fileRef = useRef(null);

	// const fetchBarangayOfficials = useCallback(async () => {
	// 	if (barangay.barangay_id) {
	// 		setBarangayOfficials((prev) => []);
	// 		const resp = await axios.get(`/api/barangays/${barangay.barangay_id}/officials`);
	// 		setBarangayOfficials((prev) => [...resp.data.rows]);
	// 		setFetchLoading(false);
	// 	}
	// }, [barangay.barangay_id]);

	const updateCitizenCharter = useDebouncedCallback(async () => {
		try {
			let form = new FormData();

			//Check if evidence exist
			if (fileRef.current) {
				form.append("image_file", fileRef.current);
			}

			for (const value of form.values()) {
				console.log(value);
			}

			const resp = await axios.post(`/api/barangays/${barangay.barangay_id}/citizencharter`, form, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "multipart/form-data",
				},
			});

			console.log(resp.data);
			refresh(barangay.barangay_id, () => {
				setSubmitLoading(false);
				setOpenModal("success");
			});
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			alert("An error occured. Please try again later.");
			setSubmitLoading(false);
		}
	}, 150);

	return (
		<>
			<div className="grid grid-cols-3 md:space-x-3">
				{submitLoading && <Loader message={"Updating Citizen Charter"} />}
				<div className="col-span-3 md:col-span-1">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3">
						<h2 className="text-md font-bold mb-4">Barangay Citizen's Charter</h2>
						{resident?.role?.barangay_role_permissions?.includes("barangay_profile") && (
							<button
								onClick={() => {
									setOpenModal("update_citizen_charter");
								}}
								className="transition-all bg-blue-600/10 w-full text-blue-900 font-medium rounded-lg hover:bg-blue-600/20 px-4 py-2 text-center text-sm  cursor-pointer inline-block"
							>
								Update Citizen Charter
							</button>
						)}
					</div>
				</div>

				<div className="col-span-3 md:col-span-2">
					<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-3 viewpdfcontainer">
						{barangay.citizen_charter && (
							<ViewPDF url={`${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/citizen_charter/${barangay.citizen_charter}`}></ViewPDF>
						)}
						{!barangay.citizen_charter && (
							<div className="p-4 w-full text-center rounded text-sm text-gray-600">
								<p>Citizen Charter is not available.</p>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Update Request Status */}
			<Dialog
				open={openModal === "update_citizen_charter"}
				onClose={() => {
					setOpenModal("");
				}}
				maxWidth={"xs"}
			>
				<DialogTitle>Update Citizen Charter</DialogTitle>
				<DialogContent>
					<DialogContentText className="mb-2" sx={{ marginBottom: "15px" }}>
						Update barangay's Citizen Charter.
					</DialogContentText>
					<div className="space-y-5">
						<div className="w-full flex">
							<input
								type="file"
								accept="application/pdf"
								ref={fileRef}
								onChange={(e) => {
									fileRef.current = e.target.files[0];
								}}
								multiple={false}
							/>
						</div>
					</div>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setOpenModal("");
						}}
					>
						Cancel
					</Button>
					<Button
						className="font-medium"
						onClick={() => {
							setSubmitLoading(true);
							setOpenModal("");
							updateCitizenCharter();
						}}
					>
						Update
					</Button>
				</DialogActions>
			</Dialog>
			{/* <ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete barangay official"}
				message={"Are you sure you want to delete this barangay official?"}
				callback={handleDeleteOfficial}
			></ConfirmModal> */}
			<SuccessModal
				isOpen={openModal === "success"}
				closeModal={setOpenModal}
				title={"Citizen Charter Updated"}
				message={"Barangay Citizen Charter has been successfully updated"}
			></SuccessModal>
		</>
	);
};

export default CitizenCharter;
