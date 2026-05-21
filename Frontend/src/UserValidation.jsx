import React, { useState, useRef } from "react";

import { Button } from "@mui/material";
import { axios } from "./config/constants";
import classnames from "classnames";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDebouncedCallback } from "use-debounce";
import swal from "sweetalert";
import { XCircleIcon } from "@heroicons/react/24/solid";
import { IdentificationIcon } from "@heroicons/react/24/outline";
import { AddPhotoAlternateOutlined } from "@mui/icons-material";

import useResidentStore from "./user/residentStore";

import Loader from "./user/components/Loading/Loader";

const UserValidation = ({ activeStep, steps, setActiveStep }) => {
	const { register, handleSubmit, setError } = useForm({
		mode: "onChange",
	});

	// const refreshResident = useResidentStore((state) => state.refreshResident);

	// const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
	// const [serverErrorMessage, setServerErrorMessage] = useState("");
	const [files, setFiles] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	const debouncedSubmit = useDebouncedCallback(async () => {
		setIsLoading(true);
		try {
			let form = new FormData();

			if (files.length > 0) {
				files.forEach((f) => {
					form.append("image_files", f);
				});
			}

			let accountDetails = JSON.parse(sessionStorage.getItem("register_1"));

			for (const [key, value] of Object.entries(accountDetails)) {
				form.append(key, value);
			}

			console.log("FORM:");
			for (let value of form.values()) {
				console.log(value);
			}

			const resp = await axios.post(`/api/residents/registration`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			sessionStorage.removeItem("register_1");
			setActiveStep((prevActiveStep) => prevActiveStep + 1);
		} catch (error) {
			alert("Cannot process request. Please try again later.");
			console.log(error);
			console.log(error.stack);
		} finally {
			setIsLoading(false);
		}
	}, 150);

	const imageChange = (e) => {
		if (e.target.files) {
			//Convert FileList Object to array
			const targetFilesArray = Array.from(e.target.files);
			if (2 - targetFilesArray.length - files.length < 0) {
				swal("Sorry!", "Maximum of 2 images can be uploaded", "info");
				// Disable the image button
			} else {
				targetFilesArray.forEach((elm) => {
					setFiles((current) => [...current, elm]);
				});
			}
		}
	};

	const removeFromFiles = (a) => {
		const oldFiles = files;
		oldFiles.splice(a, 1);
		setFiles([...oldFiles]);
	};

	return (
		<>
			{isLoading && <Loader message="Submitting Form"></Loader>}

			<hr className="my-3" />
			<div className=" text-center mb-5">
				<h2 className="font-medium text-lg">Confirm Your Identity</h2>
				<p className=" text-[13px]">
					{" "}
					Please upload two (2) images. <br />
					one valid ID and a selfie holding your valid ID
				</p>
			</div>

			<form
				className=" mt-8"
				onSubmit={(e) => {
					e.preventDefault();
					debouncedSubmit();
				}}
			>
				{files.length > 0 && (
					<div className="flex justify-center w-full space-x-3">
						{files &&
							files.map((img, index) => {
								return (
									<div key={index} className={classnames(files.length === 3 && "first:row-span-2", "relative")}>
										<button
											onClick={() => removeFromFiles(index)}
											className="h-6 ml-3 mt-3 absolute rounded-full text-gray-800 hover:text-gray-300"
											type="button"
										>
											<XCircleIcon className="h-6 text-white opacity-50 hover:opacity-100 hover:text-red-300 transition transition-all" />
										</button>
										<img
											src={URL.createObjectURL(img)}
											alt="post"
											className={classnames("h-48", "object-contain object-center  rounded-lg")}
										/>
									</div>
								);
							})}
					</div>
				)}

				<div className="flex justify-center items-center mt-4">
					<label htmlFor="file" className=" cursor-pointer ">
						<div className="flex items-center space-x-3 bg-gray-500/10 rounded-md py-[6px] px-2">
							<AddPhotoAlternateOutlined className="h-4 w-2" />
							<input required style={{ display: "none" }} multiple type="file" id="file" accept="image/*" onChange={imageChange}></input>
							<p className=" text-gray-800 text-[12px] font-medium items-center">Add image</p>
						</div>
					</label>
				</div>

				<hr className="my-3" />

				{/* <div className="flex justify-end items-center right-0"> */}
				<div className="flex justify-between mt-4 right-0">
					<button
						variant="filled"
						className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
						onClick={() => {
							setActiveStep((prevActiveStep) => prevActiveStep - 1);
						}}
					>
						Go Back
					</button>

					<button
						type="submit"
						variant="filled"
						className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer "
					>
						Submit
					</button>
				</div>
				{/* <Button type="submit" disabled={files.length < 2}>
						Register
					</Button> */}
				{/* </div> */}
			</form>

			{/* <ErrorModal isOpen={isErrorModalOpen} closeModal={setIsErrorModalOpen} title="Submission Error" message={serverErrorMessage}></ErrorModal> */}
		</>
	);
};

export default UserValidation;
