import { useEffect, useState } from "react";
import Footer from "./Footer";
import Avatar from "@mui/material/Avatar";
import { IMAGE_HANDLER_URL, axios } from "../../../config/constants";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { Menu } from "@headlessui/react";
import { Float } from "@headlessui-float/react";
import classnames from "classnames";

import useResidentStore from "../../residentStore";
import { EllipsisHorizontalIcon, EllipsisVerticalIcon, PencilSquareIcon, TrashIcon, WindowIcon } from "@heroicons/react/24/outline";
import { LockClosedIcon } from "@heroicons/react/24/solid";
import FsLightbox from "fslightbox-react";
import ConfirmModal from "../Modal/ConfirmModal";
import SuccessModal from "../Modal/SuccessModal";
import Linkify from "react-linkify";
// import usePostsStore from "../../pages/postsStore";

// STORE
import useBarangayProfileWrapperStore from "../../pages/currentBarangayProfile/barangayProfileWrapperStore";

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

const Post = ({ item, posts, deletePostFromStore, isPinnedPost = false }) => {
	const resident = useResidentStore((state) => state.resident);
	const location = useLocation();
	const navigate = useNavigate();
	const { post_id } = useParams();
	const refreshPinnedPost = useBarangayProfileWrapperStore((state) => state.refreshPinnedPost);

	const [openModal, setOpenModal] = useState(null);
	const [selectedPost, setSelectedPost] = useState({});
	const [imageSources, setImageSources] = useState([]);
	const [lightboxController, setLightboxController] = useState({
		toggler: false,
		sourceIndex: 1,
	});

	const postTypes = {
		HELP: <p className="text-[10px] bg-red-500 rounded-full text-white font-semibold inline-block px-2 py-[1.5px] mb-2">NEED HELP</p>,
		ANNOUNCEMENT: <p className="text-[10px] bg-black rounded-full text-white font-semibold inline-block px-2 py-[1.5px] mb-2">ANNOUNCEMENT</p>,
		ADVISORY: <p className="text-[10px] bg-yellow-500 rounded-full text-black font-semibold inline-block px-2 py-[1.5px] mb-2">ADVISORY</p>,
		"JOB LISTING": <p className="text-[10px] bg-blue-500 rounded-full text-white font-semibold inline-block px-2 py-[1.5px] mb-2">JOB LISTING</p>,
		"FOR SALE": <p className="text-[10px] bg-green-500 rounded-full text-white font-semibold inline-block px-2 py-[1.5px] mb-2">FOR SALE</p>,
		"HEALTH SERVICE": <p className="text-[10px] bg-gray-100 rounded-full text-red-500 font-semibold inline-block px-2 py-[1.5px] mb-2">HEALTH SERVICE</p>,
	};

	const openLightboxOnSlide = (number) => {
		setLightboxController({
			toggler: !lightboxController.toggler,
			sourceIndex: number,
		});
	};

	useEffect(() => {
		if (item.post_images) {
			setImageSources(
				item.post_images.split("|").map((img) => {
					return IMAGE_HANDLER_URL + item.barangay_directory + "/" + item.resident_directory + "/posts/" + img;
				})
			);
		} else {
			setImageSources([]);
		}
	}, [item.post_images, item.barangay_directory, item.resident_directory, item.post_id]);

	const handleDeletePost = async () => {
		try {
			const resp = await axios.delete("/api/posts/" + selectedPost.post_id);
			if (location.pathname === "/posts/" + selectedPost.post_id) {
				navigate(-1); //delete post in store
			} else if (isPinnedPost) {
				refreshPinnedPost(resident.role.barangay.barangay_id, () => {});
			} else {
				deletePostFromStore(selectedPost.post_id);
			}
			if (item.as_barangay_admin) {
				refreshPinnedPost(resident.role.barangay.barangay_id, () => {});
			}
			setOpenModal("successPostDeleted");
		} catch (error) {
			console.log(error);
			alert("Error deleting post. Please try again later.");
		}
	};

	const handlePinPostToBarangay = async () => {
		try {
			const data = { post_id: selectedPost.post_id };
			const resp = await axios.post(`/api/barangays/${resident.role.barangay.barangay_id}/pinpost`, data, {
				headers: {
					"X-HTTP-Method-Override": "PUT",
					"Content-Type": "application/json",
				},
			});
			refreshPinnedPost(resident.role.barangay.barangay_id, () => {
				setOpenModal("successPinToBarangay");
			});
		} catch (error) {
			console.log(error);
			alert("Error pinning post. Please try again later.");
		}

		//update barangay profile wrapper store
	};

	const handleUnpinPostToBarangay = async () => {
		try {
			// const data = { post_id: selectedPost.post_id };
			const resp = await axios.post(
				`/api/barangays/${resident.role.barangay.barangay_id}/unpinpost`,
				{},
				{
					headers: {
						"X-HTTP-Method-Override": "PUT",
						"Content-Type": "application/json",
					},
				}
			);
			refreshPinnedPost(resident.role.barangay.barangay_id, () => {
				setOpenModal("successUnpin");
			});
		} catch (error) {
			console.log(error);
			alert("Error unpinning post. Please try again later.");
		}
	};

	return (
		<div className="md:shadow-sm rounded-lg overflow-hidden">
			<div className="px-4 pt-4 bg-white  w-full ">
				{/* PROFILE LINK  */}
				<div className="flex justify-between items-start">
					<div className="flex space-x-4 items-start w-full">
						<Link
							to={
								item.as_barangay_admin
									? "/profile/barangay/" + item.resident_from_barangay_id
									: resident.resident_account_id === item.resident_account_id
									? "/profile/resident"
									: "/profile/resident/" + item.resident_account_id
							}
						>
							<Avatar
								alt="Profile Picture"
								src={
									item.as_barangay_admin
										? item.logo && `${IMAGE_HANDLER_URL}${item.barangay_directory}/logo/${item.logo}`
										: item.profile_image_link &&
										  IMAGE_HANDLER_URL + item.barangay_directory + "/" + item.resident_directory + "/profile/" + item.profile_image_link
								}
								sx={{ width: 40, height: 40, backgroundColor: "#D4D4D4" }}
							></Avatar>
						</Link>
						{/* POST CREATOR */}
						<div className="flex flex-col">
							<Link
								to={
									item.as_barangay_admin
										? "/profile/barangay/" + item.resident_from_barangay_id
										: resident.resident_account_id === item.resident_account_id
										? "/profile/resident"
										: "/profile/resident/" + item.resident_account_id
								}
							>
								<p className="text-sm hover:underline">
									{item.as_barangay_admin ? (
										<>
											Brgy. {item.name}
										</>
									) : (
										<>
											{item.first_name} {item.middle_initial} {item.last_name} {item.suffix}
										</>
									)}
									{/* &nbsp;<span className="text-xs text-gray-600">(#{item.post_id})</span> */}
								</p>
							</Link>
							<p className="text-[11px] font-medium text-gray-400 inline-block flex items-center">
								{dayjs().diff(item.created_at, "day") > 7 ? dayjs(item.created_at).format("MMM MM, YYYY") : dayjs().to(dayjs(item.created_at))}
								{/* {dayjs().to(dayjs(item.created_at))} */}
								{item.barangay_id && (
									<>
										&nbsp;<LockClosedIcon className="w-3 h-3 mr-1 inline-block"></LockClosedIcon> {item.name}
									</>
								)}
								{item.created_at !== item.updated_at && <> • Edited</>}
							</p>
						</div>
					</div>
					{/* Post Settings */}
					{resident.resident_account_id && resident.resident_account_id === item.resident_account_id && (
						<div className="">
							<Menu as="div" className="relative">
								<Float
									offset={8}
									// portal
									placement="left-start"
									enter="transition ease-out duration-100"
									enterFrom="transform opacity-0 scale-95"
									enterTo="transform opacity-100 scale-100"
									leave="transition ease-in duration-75"
									leaveFrom="transform opacity-100 scale-100"
									leaveTo="transform opacity-0 scale-95"
									arrow
								>
									<Menu.Button className="transition-all p-2 rounded-full hover:bg-gray-400/10 text-gray-700 text-center flex items-center">
										<EllipsisVerticalIcon className="h-5 w-5"></EllipsisVerticalIcon>
									</Menu.Button>
									<Menu.Items className="rounded-md border shadow-lg bg-white focus:outline-none w-[240px]">
										<Float.Arrow className="absolute bg-white w-5 h-5 rotate-45 border border-gray-200" />
										<div className="relative bg-white rounded-md  overflow-hidden">
											{!isPinnedPost &&
												+item.as_barangay_admin === 1 &&
												resident?.role?.barangay_role_permissions?.includes("barangay_profile") && (
													<Menu.Item>
														<button
															type="button"
															className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs  items-center  space-x-2 rounded"
															onClick={() => {
																setSelectedPost(item);
																setOpenModal("confirmPinToBarangay");
															}}
														>
															<WindowIcon className="h-4"></WindowIcon>
															<p className="text-sm">Pin to barangay profile</p>
														</button>
													</Menu.Item>
												)}
											{isPinnedPost && resident?.role?.barangay_role_permissions?.includes("barangay_profile") && (
												<Menu.Item>
													<button
														type="button"
														className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs  items-center  space-x-2 rounded"
														onClick={() => {
															setSelectedPost(item);
															setOpenModal("confirmUnpinToBarangay");
														}}
													>
														<WindowIcon className="h-4"></WindowIcon>
														<p className="text-sm">Unpin from barangay profile</p>
													</button>
												</Menu.Item>
											)}

											<Menu.Item>
												<Link
													to={`/post/${item.post_id}/update`}
													className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs items-center space-x-2 rounded"
												>
													<PencilSquareIcon className="h-4"></PencilSquareIcon>
													<p className="text-sm">Edit Post</p>
												</Link>
											</Menu.Item>
											<Menu.Item>
												<button
													type="button"
													className="flex transition-all hover:bg-gray-500/10 w-full px-2 py-2 text-xs  items-center  space-x-2 rounded"
													onClick={() => {
														setSelectedPost(item);
														setOpenModal("confirm");
													}}
												>
													<TrashIcon className="h-4"></TrashIcon>
													<p className="text-sm">Delete Post</p>
												</button>
											</Menu.Item>
										</div>
									</Menu.Items>
								</Float>
							</Menu>
						</div>
					)}
				</div>

				{/* POST CONTENT */}
				<div
					className="rounded-lg mt-3"
					onClick={(e) => {
						if (location.pathname !== "/posts/" + post_id) {
							navigate(`/posts/${item.post_id}`);
						}
					}}
				>
					<div className="">
						{item.post_type_name && postTypes[item.post_type_name.toUpperCase()]}
						<div className="font-bold mb-4 leading-tight">
							<p>{item.title}</p>
						</div>
						<div className="text-sm">
							<Linkify properties={{ target: "_blank" }}>
								<p className="whitespace-pre-wrap break-words">
									{location.pathname === `/posts/${item.post_id}` ? (
										item.content
									) : item.content?.length >= 300 ? (
										<>
											{item.content.substring(0, 300)}
											<span className="text-gray-500"> ...see more</span>
										</>
									) : (
										item.content
									)}
								</p>
							</Linkify>
						</div>
					</div>
				</div>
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
											index === 0 && imageSources.length === 3 ? "h-[24.5rem]" : imageSources.length === 1 ? "h-full" : "h-[12.12rem]",
											"w-full object-cover object-center "
										)}
									/>
								</div>
							);
						})}
					</div>
				)}
			</div>
			<FsLightbox toggler={lightboxController.toggler} sources={imageSources} sourceIndex={lightboxController.sourceIndex} />
			<Footer item={item} value={item.post_id} />
			<ConfirmModal
				isOpen={openModal === "confirm"}
				closeModal={setOpenModal}
				title={"Delete post"}
				message={"Are you sure you want to delete this post?"}
				callback={handleDeletePost}
			></ConfirmModal>
			<ConfirmModal
				isOpen={openModal === "confirmPinToBarangay"}
				closeModal={setOpenModal}
				title={"Pin post to barangay profile"}
				message={"Pin post to barangay profile? This will overwrite existing pinned post."}
				callback={handlePinPostToBarangay}
			></ConfirmModal>
			<ConfirmModal
				isOpen={openModal === "confirmUnpinToBarangay"}
				closeModal={setOpenModal}
				title={"Unpin post from barangay profile"}
				message={"Unpin post from barangay profile? This will remove the post from barangay profile."}
				callback={handleUnpinPostToBarangay}
			></ConfirmModal>
			<SuccessModal
				isOpen={openModal === "successPinToBarangay"}
				closeModal={setOpenModal}
				title={"Post pinned to barangay profile"}
				message={"Successfully pinned post to barangay profile."}
			></SuccessModal>
			<SuccessModal
				isOpen={openModal === "successUnpin"}
				closeModal={setOpenModal}
				title={"Post unpinned"}
				message={"Successfully unpinned post."}
			></SuccessModal>
			<SuccessModal
				isOpen={openModal === "successPostDeleted"}
				closeModal={setOpenModal}
				title={"Post deleted"}
				message={"Post successfully deleted."}
			></SuccessModal>
		</div>
	);
};

export default Post;
