import Header from "./components/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
	return (
		<>
			<Header />
			<div className="lg:ml-[320px] mt-16 md:mt-[4.8rem] pb-10">
				<Outlet />
			</div>
		</>
	);
};

export default Layout;
