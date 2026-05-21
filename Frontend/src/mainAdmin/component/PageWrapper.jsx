import Header from "./Header";

import coverImg from "./one 1.jpg"
function PageWrapper({ children }) {
	return (
		<section>
			<Header />
			<div className="lg:flex flex-grow  lg:ml-[320px] mt-16 md:mt-[4.8rem] pb-10">
				<div className=" lg:w-full">
					{/* <div className="relative w-full">
						<img src={coverImg} className="w-full h-48 md:h-50 object-cover object-center rounded-t-lg" alt="cover" />
					</div> */}
					<div className="bg-white px-2 md:px-5 py-5 rounded-lg shadow-sm">{children}</div>
				</div>
			</div>
		</section>
	);
}

export default PageWrapper;
