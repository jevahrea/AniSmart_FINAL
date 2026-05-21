import { useEffect } from "react";
import DatatableBarangayResidents from "../../component/DataTable/barangay/Residents";

import ViewBarangayWrapper from "./ViewBarangayWrapper";
import useAdminBarangayStore from "./barangayStore";
import useResidentStore from "../../../user/residentStore";

const Residents = () => {
	const barangay = useAdminBarangayStore((state) => state.barangay);
	const isLoading = useAdminBarangayStore((state) => state.isLoading);

	console.log(barangay.barangay_id)
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<ViewBarangayWrapper currentPage="residents">
			<h2 className="mb-4 text-lg font-semibold">Barangay Residents</h2>
			{!isLoading && <DatatableBarangayResidents barangay_id={barangay.barangay_id}></DatatableBarangayResidents>}
		</ViewBarangayWrapper>
	);
};

export default Residents;
