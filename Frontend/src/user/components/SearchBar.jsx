import React, { useState, useRef, useEffect } from "react";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { MagnifyingGlassCircleIcon } from "@heroicons/react/24/outline";
// import { useEffect } from "react";
// import axios from "axios";
import { useNavigate } from "react-router-dom";

const useComponentVisible = (initialIsVisible) => {
	const [isComponentVisible, setIsComponentVisible] = useState(initialIsVisible);
	const ref = useRef(null);

	const handleClickOutside = (event) => {
		if (ref.current && !ref.current.contains(event.target)) {
			setIsComponentVisible(false);
		}
	};

	useEffect(() => {
		document.addEventListener("click", handleClickOutside, true);
		return () => {
			document.removeEventListener("click", handleClickOutside, true);
		};
	}, []);

	return { ref, isComponentVisible, setIsComponentVisible };
};

const SearchBar = ({ isSmallScreen }) => {
	const [search, setSearch] = useState("");
	const [focused, setFocused] = useState(false);
	const [blurred, setBlurred] = useState(false);
	const { ref, isComponentVisible, setIsComponentVisible } = useComponentVisible(true);
	const navigate = useNavigate();
	const [age, setAge] = useState(0);

	const handleSubmit = (e) => {
		setIsComponentVisible(false);

		navigate(`/search?q=${search}`);
		setFocused(false);
		e.stopPropagation();
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			handleSubmit(e);
		}
		e.stopPropagation();
	};

	return (
		<div className="relative">
			<div className="flex w-full items-center bg-white border rounded-lg px-3 py-1 space-x-3 shadow-sm">
				<SearchIcon sx={{ color: "#454646" }} />
				<InputBase
					sx={{ ml: 1, flex: 1, alignItems: "center" }}
					placeholder="Search for residents, puroks, and more..."
					inputProps={{ type: search }}
					onChange={(e) => {
						setIsComponentVisible(true);
						setSearch(e.target.value);
					}}
					onClick={(e) => {
						// setAge(prev => prev + 1)

						if (isSmallScreen) {
							e.stopPropagation();
						}
					}}
					// onKeyUpCapture={(e) => e.stopPropagation()}
					// onKeyDown={(e) => e.stopPropagation()}
					onFocus={(e) => {
						if (isSmallScreen) {
							e.stopPropagation();
						}
						// setBlurred(false);
						setFocused(true);
					}}
					onBlur={(e) => setFocused(false)}
					onKeyPress={(e) => handleSearch(e)}
				/>
			</div>

			{search.length !== 0 && (
				// [#eaecf0]
				<div ref={ref}>
					{isComponentVisible && (
						<button
							className="w-full my-1 p-3 absolute rounded-lg bg-white border whitespace-nowrap overflow-hidden text-ellipsis shadow-sm"
							type="button"
							onClick={(e) => {
								setFocused(false);
								handleSubmit(e);
							}}
						>
							<div className="flex text-sm items-center ">
								<MagnifyingGlassCircleIcon className="h-6 w-6 text-gray-800" />
								<p className="pl-3">Search for</p>
								<p className="px-1">
									"<b>{search}</b>"
								</p>
							</div>
						</button>
					)}
				</div>
			)}
		</div>
	);
};

export default SearchBar;
