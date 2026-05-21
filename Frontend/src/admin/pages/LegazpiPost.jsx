import React from "react";
import Post from "../../components/Post";
import { Avatar, Box } from "@mui/material";
import { useState, useEffect } from "react";
import AnismartLogo from "../../logo/anismart-logo.jpg";
import axios from "axios";

const LegazpiPost = () => {
	const [announcement, setAnnouncement] = useState(null);

	const loadData = () => {
		axios.get("http://localhost:3006/post").then((response) => {
			setAnnouncement(response.data.reverse());
			console.log(announcement);
		});
	};

	useEffect(() => {
		loadData();
	}, []);

	if (announcement) {
		return (
			<main>
				<div className="flex justify-between xl:w-[60%] lg:w-[45%] md:w-[60%] sm:w-[70%] mx-auto md:mx-10 ">
					<section>
						<div className="flex items-center p-4  bg-white rounded-xl border-2 text-sm ">
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
								/>
							</svg>
							<span className="px-3">Legazpi Community</span>
						</div>
						<Post />
					</section>

					<Box>
						<div className="fixed bg-white w-[300px] hidden lg:block px-6 py-3 text-sm my-2 mx-5 rounded-xl">
							<span className="text-lg font-semibold">Announcement</span>
							{announcement.map((post, index) => (
								<div>
									<div key={index} className="flex py-5">
										<Avatar src={""} alt={AnismartLogo} sx={{ width: 35, height: 35 }} className="text-center " />
										<div className="px-3">
											<Box className="font-semibold">Sagmin</Box>
											
											<Box className=" text-[9.5px] text-gray-600">October 16 at 4:43</Box>
											<Box className=" text-[13px]"> {post.title} </Box>
										</div>
									</div>
								</div>
							))}
						</div>
					</Box>
				</div>
			</main>
		);
	}
};

export default LegazpiPost;
