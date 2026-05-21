import { CircularProgress } from "@mui/material";

const Loader = ({ message }) => {
	return (
		<div className="fixed bg-gray-50/70 backdrop-blur inset-0 w-full h-full z-[90000000000000] flex flex-col justify-center transition-all duration-1000">
			<div className="flex flex-col justify-center items-center font-bold drop-shadow-xl">
				<CircularProgress color="inherit" size={50} />
				<h2 className="mt-4">{message}</h2>
			</div>
		</div>
	);
};

export default Loader;
