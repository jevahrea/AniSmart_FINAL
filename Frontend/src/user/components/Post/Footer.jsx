import React, { useState } from "react";

import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";

import { Link } from "react-router-dom";

import Checkbox from "@mui/material/Checkbox";
import { axios } from "../../../config/constants";

import Comments from "./Comments";
import { useLocation } from "react-router-dom";

const Footer = ({ item }) => {
	const [isFavorite, setIsFavorite] = useState(item.is_favorite ? true : false);
	const [isLoading, setIsLoading] = useState(false);

	const [heartCount, setHeartCount] = useState(item.hearts_count);
	const [commentCount, setCommentCount] = useState(item.comments_count);

	const location = useLocation();

	const heartHandler = async (el) => {
		if (isLoading) {
			return;
		}
		setIsLoading(true);
		if (isFavorite) {
			try {
				const res = await axios.delete(`/api/posts/${item.post_id}/heart`);
				setHeartCount((prev) => prev - 1);
				setIsFavorite(false);
			} catch (error) {
				console.log(error);
			} finally {
				setIsLoading(false);
			}
		} else {
			try {
				const res = await axios.post(`/api/posts/${item.post_id}/heart`);
				setHeartCount((prev) => prev + 1);
				setIsFavorite(true);
			} catch (error) {
				console.log(error);
			} finally {
				setIsLoading(false);
			}
		}
	};

	return (
		<>
			<div className="flex bg-white px-4 py-2 justify-between items-center ">
				<div className="text-xs text-gray-500 space-x-2 flex flex-row">
					{heartCount > 0 && (
						<>
							<Link to={`/posts/${item.post_id}/likes`} className="hover:underline">
								{heartCount} Like{heartCount > 1 && "s"}
							</Link>
						</>
					)}
					&nbsp;
					{commentCount > 0 && (
						<p>
							{commentCount} Comment{commentCount > 1 && "s"}&nbsp;&nbsp;
						</p>
					)}
				</div>
				<div className="flex items-center gap-x-2">
					<Checkbox
						checked={isFavorite}
						icon={<HeartIcon className="h-5 text-gray-700" />}
						checkedIcon={<HeartIconSolid className="h-5 text-red-500 transition transition-all " />}
						value={item.post_id}
						onClick={(e) => {}}
						onChange={(e) => {
							heartHandler(e);
						}}
					/>
					{/* <IconButton>
						<ChatBubbleBottomCenterIcon className="h-5 w-5 text-gray-700"></ChatBubbleBottomCenterIcon>
					</IconButton> */}
				</div>
			</div>
			{location.pathname === `/posts/${item.post_id}` && (
				<div className="bg-white px-4 pb-4">
					<Comments post={item}></Comments>
				</div>
			)}
		</>
	);
};

export default Footer;
