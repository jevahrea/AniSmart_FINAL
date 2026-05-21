import React, { useState } from "react";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { MagnifyingGlassCircleIcon } from "@heroicons/react/24/outline";
// import { useEffect } from "react";
// import axios from "axios";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		navigate(`/search?=${search}`);
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			handleSubmit();
		}
	};

	return (
		<>
			<div className="flex w-full items-center bg-[#eaecf0] rounded-lg px-3 py-1 space-x-3 ">
				<SearchIcon sx={{ color: "#454646" }} />
				<InputBase
					sx={{ ml: 1, flex: 1, alignItems: "center" }}
					placeholder="Search AniSmart"
					inputProps={{ "aria-label": "search google maps" }}
					onChange={(e) => {
						setSearch(e.target.value);
					}}
					onKeyPress={handleSearch}
				/>
			</div>

			{search.length != 0 && (
				<button
					className="w-[267px] md:w-[30rem] my-2 p-3 absolute rounded-lg bg-[#eaecf0] whitespace-nowrap overflow-hidden text-ellipsis"
					onClick={handleSubmit}
				>
					<div className="flex text-sm items-center ">
						<MagnifyingGlassCircleIcon className="h-6 w-6 text-gray-800" />
						<p className="pl-3">Search for</p>
						<b className="px-1">{search}</b>
					</div>
				</button>
			)}
		</>
	);
};

export default SearchBar;
