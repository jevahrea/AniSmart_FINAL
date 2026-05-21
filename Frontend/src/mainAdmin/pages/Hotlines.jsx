import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import DatatableHotlines from "../component/DataTable/Hotlines";
import PageWrapper from "../component/PageWrapper";

function Hotlines() {
	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<PageWrapper>
			<div className="sm:flex justify-between mb-8">
				<div>
					<div className="flex items-center mb-1">
						<h1 className="text-lg md:text-2xl font-bold">Hotlines</h1>
					</div>
					<p className="text-sm text-gray-600 pb-2">List of hotlines</p>
				</div>
			</div>
			<div>
				
			</div>
			<DatatableHotlines />
		</PageWrapper>
	);
}

export default Hotlines;
