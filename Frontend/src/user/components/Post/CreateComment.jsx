import React, { useState } from "react";
import { TextField, Avatar } from "@mui/material";
// import resImg from "../img/sample2.svg";

import useResidentStore from "../../residentStore";

import Loader from "../Loading/Loader";

import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDebouncedCallback } from "use-debounce";
import { axios, IMAGE_HANDLER_URL } from "../../../config/constants";

const schema = z.object({
	content: z.string().min(1, { message: "Comment is too short" }).trim(),
});

const CreateComment = ({ comments, setComments, setCommentsCount }) => {
	const resident = useResidentStore((state) => state.resident);
	const [isLoading, setIsLoading] = useState(false);
	const [loaderMessage] = useState("Adding Comment");
	const { post_id } = useParams();
	const [asBarangayAdmin, setAsBarangayAdmin] = useState(false);

	const {
		register,
		handleSubmit,
		clearErrors,
		formState: { errors },
		setError,
		setValue,
		getValues,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const debouncedSubmit = useDebouncedCallback(async (data) => {
		try {
			let formData = {};
			for (let [key, value] of Object.entries(data)) {
				formData[key] = value;
			}

			const resp = await axios.post(`/api/posts/${post_id}/comments`, formData);
			setComments((prev) => [resp.data, ...prev]);
			setCommentsCount((prev) => prev + 1);
			setValue("content", "");
			setIsLoading(false);
		} catch (error) {
			const responseError = error.response.data.error.msg ?? error.response.data;
			console.log(responseError);
			alert("Error adding comment. please contact developers. Thank you!");
			setIsLoading(false);
		}
	}, 1000);

	const submitHandler = async (data) => {
		setIsLoading(true);
		debouncedSubmit(data);
	};

	return (
		<form onSubmit={handleSubmit(submitHandler)}>
			{isLoading && <Loader message={loaderMessage}></Loader>}
			<hr className="mb-4" />
			<div className="flex items-start">
				<div className="">
					<Avatar
						src={
							asBarangayAdmin
								? resident.role.barangay.logo && `${IMAGE_HANDLER_URL}${resident.role.barangay.directory}/logo/${resident.role.barangay.logo}`
								: resident.profile_image_link &&
								  IMAGE_HANDLER_URL + resident.role.barangay.directory + "/" + resident.directory + "/profile/" + resident.profile_image_link
						}
						sx={{ width: 40, height: 40, backgroundColor: "#D4D4D4" }}
					/>
				</div>
				<div className="pl-2 w-full text-xs">
					<TextField
						{...register("content")}
						size="small"
						label="Add comment"
						placeholder="Enter your comment"
						multiline
						fullWidth
						className="text-xs"
						style={{ fontSize: "6px" }}
						variant="outlined"
						error={errors.content ? true : false}
						helperText={errors.content?.message && errors.content?.message}
						value={getValues("content") ?? ""}
						onChange={(e) => {
							setValue("content", e.target.value);
							clearErrors("content");
						}}
					/>
				</div>
			</div>
			<div className=" flex justify-end	mt-2 md:mt-4">
				<button
					variant="text"
					type="submit"
					className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-xs  cursor-pointer inline-block"
				>
					Add Comment
				</button>
			</div>
		</form>
	);
};

export default CreateComment;
