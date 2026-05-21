import React, { useState, useEffect, useCallback } from "react";
import { Avatar } from "@mui/material";
// import Posts from "./Posts";
import { useSearchParams, Link } from "react-router-dom";
import { Box } from "@mui/system";

import SearchBar from "./components/SearchBar";
// import { IMAGE_HANDLER_URL, axios } from "./config/constants";

function MobileSearch() {
	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<section className="grid grid-cols-10 md:gap-x-3 md:mr-5">
			<div className="col-span-10 md:col-start-2 md:col-span-6 space-y-3">
				<div className="p-4 w-full bg-white shadow-sm rounded-lg mb-2">
					<SearchBar></SearchBar>
				</div>
			</div>
			{/* <div className="relative w-full md:col-span-4">
				<div className="sticky top-20 w-full bg-white hidden md:block p-4 text-sm shadow-sm rounded-lg  ">
					<h2 className="text-lg font-bold">News</h2>
					{announcement &&
						announcement.map((post, index) => (
							<div key={index}>
								<div className="flex py-5">
									<Avatar src={""} alt={"user"} sx={{ width: 35, height: 35 }} className="text-center " />
									<div className="px-3">
										<Box className="font-semibold">Sagmin</Box>
										<Box className=" text-[9.5px] text-gray-600">October 16 at 4:43</Box>
										<Box className=" text-[13px]"> {post.title} </Box>
									</div>
								</div>
							</div>
						))}
				</div>
			</div> */}
		</section>
	);
}

export default MobileSearch;
