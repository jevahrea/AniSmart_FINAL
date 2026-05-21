import React, { useState, useEffect, useRef } from "react";
// import { Avatar, Checkbox, FormControlLabel } from "@mui/material";
import TextField from "@mui/material/TextField";
import { axios, IMAGE_HANDLER_URL } from "../../config/constants";
import { useNavigate, useParams } from "react-router-dom";
// import { XCircleIcon, PhotoIcon } from "@heroicons/react/24/solid";
// import { AddPhotoAlternateOutlined } from "@mui/icons-material";
// import swal from "sweetalert";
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

import FsLightbox from "fslightbox-react";

const schema = z.object({
	title: z.string().min(1, { message: "Title is required" }).trim(),
	content: z
		.string({ required_error: "Content is required" })
		.min(15, { message: "Content is too short" })
		.max(3000, { message: "Maximum character limit" })
		.trim(),
	post_type_id: z.any(),
	barangay_id: z.any(),
});

const CreatePost = () => {
	const { post_id } = useParams();
	const [post, setPost] = useState({});
	const [postTypes, setPostTypes] = useState([]);
	const [charCount, setCharCount] = useState(0);
	const [barangayOnly, setBarangayOnly] = useState(false);
	const [isFetchLoading, setIsFetchLoading] = useState(true);
	const resident = useResidentStore((state) => state.resident);

	const [imageSources, setImageSources] = useState([]);
	const [lightboxController, setLightboxController] = useState({
		toggler: false,
		sourceIndex: 1,
	});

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

	const openLightboxOnSlide = (number) => {
		setLightboxController({
			toggler: !lightboxController.toggler,
			sourceIndex: number,
		});
	};

	const debouncedSubmitHandler = useDebouncedCallback(async (filteredData) => {
		try {
			const resp = await axios.post(`/api/posts/${post_id}/update`, filteredData, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
				},
			});
			console.log(resp.data);
			sessionStorage.setItem("update_post", post_id);
			navigate("/posts/" + post_id, { replace: true });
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
		// setValue("post_type_id", "None");
		const loadData = async () => {
			try {
				const res = await axios.get(`/api/posts/${post_id}`);
				let clearFlag = true;
				if (res.data[0].barangay_id) {
					clearFlag = false;
					if (resident?.role?.barangay?.barangay_id !== res.data[0].barangay_id) {
						navigate(-1);
					} else {
						clearFlag = true;
					}
				}
				if (clearFlag) {
					setPost(res.data[0]);
					console.log(res.data[0]);
					setValue("title", res.data[0].title);
					setValue("content", res.data[0].content);
					if (res.data[0].post_images) {
						setImageSources(
							res.data[0].post_images.split("|").map((img) => {
								return IMAGE_HANDLER_URL + res.data[0].barangay_directory + "/" + res.data[0].resident_directory + "/posts/" + img;
							})
						);
					} else {
						setImageSources([]);
					}
					if (res.data[0].barangay_id) {
						setBarangayOnly(true);
						setValue("barangay_id", res.data[0].barangay_id);
					}
					setValue("post_type_id", res.data[0].post_type_id ?? "None");
					setCharCount(res.data[0].content.length);
					setIsFetchLoading(false);
				}
			} catch (error) {
				console.log(error, error.stack);
				alert("Error retreiving posts. Please contact developers. Thank you!");
			}
		};
		const fetchPostTypes = async () => {
			const res = await axios.get("/api/posts/types");
			setPostTypes(res.data);
		};

		fetchPostTypes();
		loadData();

		window.scrollTo(0, 0);
	}, [setValue, navigate, post_id, resident?.role?.barangay?.barangay_id]);

	return (
		<section className="grid grid-cols-10 md:gap-x-3 md:mr-5">
			{submitLoading && <Loader message={"Posting"} />}
			{isFetchLoading && <Loader message={"Initializing"} />}
			<div className="col-span-10 md:col-start-2 md:col-span-6">
				<div className="p-4 w-full bg-white md:shadow-sm rounded-lg mb-3">
					<h1 className="text-lg font-bold">Update Post</h1>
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
				<form className="relative col-span-3 p-4 bg-white  md:shadow-sm rounded-lg space-y-4" onSubmit={handleSubmit(submitHandler)}>
					{resident?.role?.barangay_role_permissions?.includes("create_post_as_barangay") && (
						<div className="mb-4 ">
							<p>
								Posted as{" "}
								<b>
									{post.as_barangay_admin
										? `Brgy. ${resident.role.barangay.name} - ${resident.role.barangay.name}`
										: `${resident.first_name} ${resident.middle_initial ?? ""} ${resident.last_name} ${resident.suffix ?? ""}`}
								</b>
							</p>
						</div>
					)}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 md:gap-y-0 gap-x-4 mt-2">
						<TextField
							{...register("barangay_id")}
							select
							size="small"
							fullWidth
							label="Set Audience"
							defaultValue="None"
							value={getValues("barangay_id") ?? "None"}
							onChange={(e) => {
								setValue("barangay_id", e.target.value);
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

									{post.as_barangay_admin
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
							value={getValues("title") ?? ""}
							error={errors.title ? true : false}
							helperText={errors.title?.message && errors.title?.message}
							required
							onChange={(e) => {
								setValue("title", e.target.value);
								// settitle(e.target.value);
								clearErrors("title");
							}}
						/>
					</div>

					<div className="mb-4">
						<TextField
							{...register("content")}
							label="Content"
							placeholder="Enter a meaningful content"
							multiline
							fullWidth
							value={getValues("content") ?? ""}
							error={errors.content ? true : false}
							helperText={errors.content?.message && errors.content?.message}
							required
							onChange={(e) => {
								setValue("content", e.target.value);
								clearErrors("content");
								setCharCount(e.target.value.length);
							}}
						/>
					</div>
					{/* RENDER IMAGES */}
					<div className="cursor-pointer bg-white">
						{imageSources.length > 0 && (
							<div
								className={classnames(
									imageSources.length !== 1 ? "grid-cols-2" : "grid-cols-1",
									imageSources.length > 2 && "grid-rows-2",
									"gap-1 pt-3 grid"
								)}
							>
								{imageSources.map((img, index) => {
									return (
										<div key={index} className={classnames(imageSources.length === 3 && "first:row-span-2", "relative")}>
											<img
												src={img}
												alt="post"
												onClick={(e) => {
													openLightboxOnSlide(index);
												}}
												className={classnames(
													index === 0 && imageSources.length === 3
														? "h-[24.5rem]"
														: imageSources.length === 1
														? "h-full"
														: "h-[12.12rem]",
													"w-full object-cover object-center "
												)}
											/>
										</div>
									);
								})}
							</div>
						)}
					</div>

					<div className="flex justify-between items-center pt-4">
						<button
							className="transition-all g-gray-600/10 text-gray-600 hover:bg-gray-600/20 hover:text-gray-800 font-medium rounded-md  px-4 py-2 text-center text-sm cursor-pointer inline-block"
							onClick={() => {
								navigate(-1, { replace: true });
							}}
						>
							Cancel
						</button>
						<div className="flex items-center space-x-5">
							<p className="text-xs text-gray-500">{charCount}/3000</p>
							<button
								variant="text"
								type="submit"
								className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer inline-block"
							>
								<p>Update Post</p>
							</button>
						</div>
					</div>
				</form>
			</div>
			<FsLightbox toggler={lightboxController.toggler} sources={imageSources} sourceIndex={lightboxController.sourceIndex} />
		</section>
	);
};

export default CreatePost;
