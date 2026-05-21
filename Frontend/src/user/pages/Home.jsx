import React, { useState, useEffect } from "react";
import Posts from "./Posts";
import Announcements from "./currentBarangayProfile/Announcements";
import Ordinances from "./currentBarangayProfile/admin/ordinances/ViewOrdinances";
import Galleries from "./currentBarangayProfile/admin/gallery/Galleries";
import About from "./currentBarangayProfile/About";
import useResidentStore from "../residentStore";
import useBarangayProfileWrapperStore from "./currentBarangayProfile/barangayProfileWrapperStore";

const tabs = ["Posts", "Announcements", "Ordinances", "Gallery", "About"];

function Home() {
	const [activeTab, setActiveTab] = useState("Posts");
	const resident = useResidentStore((state) => state.resident);
	const refresh = useBarangayProfileWrapperStore((state) => state.refresh);

	useEffect(() => {
		if (resident?.role?.barangay?.barangay_id) {
			refresh(resident.role.barangay.barangay_id, () => {
				console.log("Barangay data loaded");
			});
		}
	}, [resident?.role?.barangay?.barangay_id, refresh]);

	const renderTab = () => {
		switch (activeTab) {
			case "Posts": return <Posts />;
			case "Announcements": return <Announcements />;
			case "Ordinances": return <Ordinances />;
			case "Gallery": return <Galleries />;
			case "About": return <About />;
			default: return <Posts />;
		}
	};

	return (
		<section className="w-full max-w-screen-xl mx-auto">
			<div className="col-span-10 md:col-start-2 md:col-span-6">
				<div className="flex border-b mb-4 sticky top-[4.8rem] bg-white z-10">
					{tabs.map((tab) => (
						<button
							key={tab}
							onClick={() => setActiveTab(tab)}
							className={`px-4 py-3 text-sm font-medium transition-all border-b-2 ${
								activeTab === tab
									? "border-green-600 text-green-700"
									: "border-transparent text-gray-500 hover:text-gray-700"
							}`}
						>
							{tab}
						</button>
					))}
				</div>
				{renderTab()}
			</div>
		</section>
	);
}

export default Home;