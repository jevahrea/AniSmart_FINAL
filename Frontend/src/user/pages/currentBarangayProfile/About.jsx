import React from "react";
import Skeleton from "@mui/material/Skeleton";
import useBarangayProfileWrapperStore from "./barangayProfileWrapperStore";

const About = () => {
	const barangay = useBarangayProfileWrapperStore((state) => state.barangay);
	const pinnedPost = useBarangayProfileWrapperStore((state) => state.pinnedPost);
	const fetchLoading = useBarangayProfileWrapperStore((state) => state.fetchLoading);

	const InfoCard = ({ title, content }) => (
		<div className="p-4 w-full bg-white shadow-sm rounded-lg">
			<h2 className="text-md font-bold mb-2">{title}</h2>
			{fetchLoading 
				? <Skeleton variant="rectangular" height={50} className="rounded" />
				: <p className="whitespace-pre-wrap break-words text-sm text-gray-700">{content}</p>
			}
		</div>
	);

	return (
		<div className="space-y-3 pb-6">
			{/* Basic Info */}
			<div className="p-4 w-full bg-white shadow-sm rounded-lg">
				<h2 className="text-md font-bold mb-3">About Barangay Anislag</h2>
				{fetchLoading ? (
					<Skeleton variant="rectangular" height={30} className="rounded" />
				) : (
					<>
						{barangay.bio && (
							<p className="whitespace-pre-wrap break-words text-sm text-gray-700 mb-3">
								{barangay.bio}
							</p>
						)}
						<div className="text-sm">
							<p className="text-gray-500">Barangay Hall Address</p>
							<p className="font-medium">{barangay.address}</p>
						</div>
					</>
				)}
			</div>

			{/* Vision */}
			{(fetchLoading || barangay.vision) && (
				<InfoCard title="Vision" content={barangay.vision} />
			)}

			{/* Mission */}
			{(fetchLoading || barangay.mission) && (
				<InfoCard title="Mission" content={barangay.mission} />
			)}

			{/* Goals */}
			{(fetchLoading || barangay.goals) && (
				<InfoCard title="Goals" content={barangay.goals} />
			)}
		</div>
	);
};

export default About;