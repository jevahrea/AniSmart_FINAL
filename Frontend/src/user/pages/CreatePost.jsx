import React, { useState, useEffect} from "react";
import { Checkbox, FormControlLabel } from "@mui/material";
import TextField from "@mui/material/TextField";
import { axios } from "../../config/constants";
import { useNavigate } from "react-router-dom";
import { XCircleIcon} from "@heroicons/react/24/solid";
import { AddPhotoAlternateOutlined } from "@mui/icons-material";
import swal from "sweetalert";
import classnames from "classnames";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import useResidentStore from "../residentStore";

import { useDebouncedCallback } from "use-debounce";

import { MenuItem } from "@mui/material";
import Loader from "../components/Loading/Loader";
import { LockClosedIcon } from "@heroicons/react/24/outline";

import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/20/solid";

const schema = z.object({
	title: z.string().min(1, { message: "Title is required" }).trim(),
	content: z
		.string({ required_error: "Content is required" })
		.min(15, { message: "Content is too short" })
		.max(3000, { message: "Maximum character limit" })
		.trim(),
	post_type_id: z.any(),
	barangay_id: z.any(),
	as_barangay_admin: z.any(),
});

const CreatePost = () => {
	const [postTypes, setPostTypes] = useState([]);
	const [charCount, setCharCount] = useState(0);
	const [files, setFiles] = useState([]);
	const [postAsBarangayAdmin, setPostAsBarangayAdmin] = useState(false);
	const [barangayOnly, setBarangayOnly] = useState(false);
	const [isFetchLoading, setIsFetchLoading] = useState(true);
	const resident = useResidentStore((state) => state.resident);

	const {
		register,
		handleSubmit,
		clearErrors,
		setValue,
		getValues,
		control,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const [submitLoading, setSubmitLoading] = useState(false);
	const navigate = useNavigate();

	const imageChange = (e) => {
		if (e.target.files) {
			//Convert FileList Object to array
			const targetFilesArray = Array.from(e.target.files);
			if (4 - targetFilesArray.length - files.length < 0) {
				swal("Sorry!", "Maximum upload images has been reached", "info");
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

	useEffect(() => {
		window.scrollTo(0, 0);
		const fetchPostTypes = async () => {
			const res = await axios.get("/api/posts/types");
			setPostTypes(res.data);
			setIsFetchLoading(false);
		};

		fetchPostTypes();
	}, []);

	const debouncedSubmitHandler = useDebouncedCallback(async (filteredData) => {
		try {
			let form = new FormData();

			form.append("resident_account_id", 7);

			for (let [key, value] of Object.entries(filteredData)) {
				form.append(key, value);
			}
			if (files.length > 0) {
				files.forEach((f) => {
					form.append("image_files", f);
				});
			}
			console.table(Object.fromEntries(form));
			const resp = await axios.post(`/api/posts`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});
			console.log(resp.data);
			sessionStorage.setItem("new_post", resp.data.post_id);
			navigate("/posts/" + resp.data.post_id, { replace: true });
		} catch (error) {
			console.log(error);
			console.log(error.stack);
			setSubmitLoading(false);
		}
	}, 150);

	const submitHandler = (data) => {
		console.log(data);
		setSubmitLoading(true);
		debouncedSubmitHandler(data);
	};

	useEffect(() => {
		setValue("post_type_id", "None");
	}, [postAsBarangayAdmin, setValue]);

	return (
		<section className="w-full">
			{submitLoading && <Loader message={"Posting"} />}
			{isFetchLoading && <Loader message={"Initializing"} />}
			<div className="w-full">
				<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
					<h1 className="text-lg font-bold">Create Post</h1>
					<p className="text-sm text-gray-600 mb-3">Share something with the community. Be sure to read and follow our community guidelines.</p>
					<Disclosure>
						{({ open }) => (
							<>
								<Disclosure.Button className="flex w-full justify-between  text-left text-sm font-medium focus:outline-none focus-visible:ring py-2 focus-visible:ring-opacity-75">
									<span>Community Guidelines</span>
									<ChevronUpIcon className={`${open ? "rotate-180 transform" : ""} h-5 w-5 `} />
								</Disclosure.Button>
								<Disclosure.Panel className="px-2 pb-2 text-sm">
									<ul className="divide-y text-sm">
										<li className="py-3">
											<p className="font-medium">
												1. Act to promote community, collaboration and discussion.
												<span className="font-normal text-gray-600"> Remain civil and be respectful of others and their opinions.</span>
											</p>
										</li>
										<li className="py-3">
											<p className="font-medium">
												2. Do not post content that is discriminatory, obscene, inflammatory, harassing, hateful, threatening, profane
												or personally abusive.
											</p>
										</li>
										<li className="py-3">
											<p className="font-medium">
												3. Avoid content that you know to be fraudulent, misrepresentative or misleading.{" "}
												<span className="font-normal text-gray-600">
													{" "}
													Never post personal, identifying or confidential information.
												</span>
											</p>
										</li>

										<li className="py-3">
											<p className="font-medium">
												4. Avoid posting repetitive messages or links.{" "}
												<span className="font-normal text-gray-600">
													This includes any form of spam and messages containing or linking to any kind of virus, malware, spyware, or
													similar program that could cause harm to a user’s computer.{" "}
												</span>
											</p>
										</li>
									</ul>
								</Disclosure.Panel>
							</>
						)}
					</Disclosure>
				</div>
				<form className="relative p-4 bg-white shadow-sm rounded-lg space-y-4 w-full" onSubmit={handleSubmit(submitHandler)}>
					{resident?.role?.barangay_role_permissions?.includes("create_post_as_barangay") && (
						<div className="mb-4 ">
							<FormControlLabel
								control={
									<Checkbox
										{...register("as_barangay_admin")}
										value={true}
										onChange={(e) => {
											setValue("post_type_id", "None");
											setPostAsBarangayAdmin((checked) => !checked);
										}}
									></Checkbox>
								}
								labelPlacement="end"
								label={`Post as Brgy. ${resident.role.barangay.name} - ${resident.role.barangay.name}`}
							/>
						</div>
					)}
					<div className="grid grid-cols-1 gap-4 mt-2">
						<TextField
							{...register("barangay_id")}
							select
							size="small"
							fullWidth
							label="Set Audience"
							defaultValue="None"
							onChange={(e) => {
								setBarangayOnly((checked) => !checked);
							}}
						>
							<MenuItem value="None" key="public">
								<p>Public</p>
							</MenuItem>
							<MenuItem value={resident.role.barangay.barangay_id} key="private">
								<p className="">
									Barangay Anislag {resident.role.barangay.name}
								</p>
							</MenuItem>
						</TextField>

						<Controller
							name="post_type_id"
							control={control}
							render={({ field: { onChange, value } }) => (
								<TextField
									{...register("post_type_id")}
									select
									size="small"
									value={getValues("post_type_id") ?? "None"}
									fullWidth
									onChange={(e) => setValue("post_type_id", e.target.value)}
									label="Add Tag"
								>
									<MenuItem key="0" value="None">
										<p>None</p>
									</MenuItem>

									{postAsBarangayAdmin
										? postTypes.map((postType) => (
												<MenuItem key={postType.post_type_id} value={postType.post_type_id}>
													<p>{postType.name}</p>
												</MenuItem>
										  ))
										: postTypes.map((postType) => {
												return postType.name === "Health Service" ||
													postType.name === "Announcement" ||
													postType.name === "Advisory" ? (
													""
												) : (
													<MenuItem key={postType.post_type_id} value={postType.post_type_id}>
														<p>{postType.name}</p>
													</MenuItem>
												);
										  })}
								</TextField>
							)}
						/>
					</div>
					{barangayOnly && (
						<div className="text-sm bg-blue-50/50 rounded-lg p-4 space-x-4  flex items-center text-blue-800">
							<LockClosedIcon className="w-12 h-12 md:w-6 md:h-6"></LockClosedIcon>
							<p>
								Only registered residents of Barangay Anislag - {resident.role.barangay.name} are able to see this post.
							</p>
						</div>
					)}

					<div className="mb-6">
						<TextField
							{...register("title")}
							variant="outlined"
							type="text"
							label="Title"
							fullWidth
							placeholder="Enter a meaningful title"
							size="large"
							name="title"
							error={errors.title ? true : false}
							helperText={errors.title?.message && errors.title?.message}
							required
							onChange={(e) => {
								// settitle(e.target.value);
								clearErrors("title");
							}}
						/>
					</div>

					<div className="mb-4">
						<TextField
							id="content"
							label="Content"
							placeholder="Enter a meaningful content"
							multiline
								rows={4}

							fullWidth
							{...register("content")}
							error={errors.content ? true : false}
							helperText={errors.content?.message && errors.content?.message}
							required
							onChange={(e) => {
								clearErrors("content");
								setCharCount(e.target.value.length);
							}}
						/>
					</div>
					{/* RENDER IMAGES */}
					<div
						className={classnames(
							files.length !== 1 ? "grid-cols-2" : "grid-cols-1",
							files.length > 2 && "grid-rows-2",
							"gap-2 rounded-b-lg grid mb-4"
						)}
					>
						{files &&
							files.map((img, index) => {
								return (
									<div key={index} className={classnames(files.length === 3 && "first:row-span-2", "relative")}>
										<button
											onClick={() => removeFromFiles(index)}
											className="h-6 ml-3 mt-3 absolute rounded-full text-gray-800 hover:text-gray-300"
											type="button"
										>
											<XCircleIcon className="h-6 text-black opacity-50 hover:opacity-100 transition transition-all" />
										</button>
										<img
											src={URL.createObjectURL(img)}
											alt="post"
											className={classnames(
												index === 0 && files.length === 3 ? "h-[24.5rem]" : "h-48",
												files.length === 1 && "h-auto",
												"w-full object-cover object-center rounded-lg"
											)}
										/>
									</div>
								);
							})}
					</div>

					<div className="flex justify-between items-center pt-4">
						<label htmlFor="file" className="flex items-center space-x-3 cursor-pointer">
							<AddPhotoAlternateOutlined className="h-7 w-2" />
							<input style={{ display: "none" }} multiple type="file" id="file" accept="image/*" onChange={imageChange}></input>
							<p className=" md:pr-10 text-gray-600/80 text-[12px] items-center">Add image</p>
						</label>
						<div className="flex items-center space-x-5">
							<p className="text-xs text-gray-500">{charCount}/3000</p>
							<button
								variant="text"
								type="submit"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer inline-block"
							>
								<p>Post</p>
							</button>
						</div>
					</div>
				</form>
			</div>
		</section>
	);
};

export default CreatePost;
