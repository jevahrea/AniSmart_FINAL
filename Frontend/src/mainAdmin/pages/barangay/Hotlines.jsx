import { useState } from "react";
import { useEffect } from "react";
import DatatableBarangayHotlines from "../../component/DataTable/barangay/Hotlines";

import ViewBarangayWrapper from "./ViewBarangayWrapper";
import useAdminBarangayStore from "./barangayStore";

const Hotlines = () => {
	const barangay = useAdminBarangayStore((state) => state.barangay);
	const isLoading = useAdminBarangayStore((state) => state.isLoading);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<ViewBarangayWrapper currentPage="hotlines">
			<h2 className="mb-4 text-lg font-medium">Barangay Hotlines</h2>
			{!isLoading && <DatatableBarangayHotlines barangay_id={barangay.barangay_id}></DatatableBarangayHotlines>}
		</ViewBarangayWrapper>
	);
};

export default Hotlines;
