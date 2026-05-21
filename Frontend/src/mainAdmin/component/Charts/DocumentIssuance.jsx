import React from "react";
import { BarElement, Chart, Legend, Title } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Bar } from "react-chartjs-2";

Chart.register(ChartDataLabels, Title, Legend, BarElement);
const DocumentIssuance = () => {
	// SELECT dr.barangay_id, b.name ,SUM(dr.captured_fee) FROM `BarangayDocumentRequests` as dr INNER JOIN Barangays as b ON b.barangay_id = dr.barangay_id GROUP BY barangay_id ORDER BY SUM(dr.captured_fee) DESC;

	const DocumentIssuance = [
		{
			barangay_id: 7,
			name: "Bagong Abre",
			total_collection: 636.0,
		},
		{
			barangay_id: 8,
			name: "Sagmin",
			total_collection: 360.0,
		},
		{
			barangay_id: 10,
			name: "Dita",
			total_collection: 420.0,
		},
		{
			barangay_id: 11,
			name: "Gogon",
			total_collection: 655.0,
		},
		{
			barangay_id: 18,
			name: "Em's Barrio North",
			total_collection: 260.0,
		},
	];

	const collection = DocumentIssuance.sort((a, b)=> a.total_collection < b.total_collection? 1 : -1).map((index) => index.total_collection);
	const max = Math.max(...collection);

	const label = DocumentIssuance.map((index) => index.name);
	const data = {
		labels: label,
		datasets: [
			{
				label: "Document Issuance Collection",
				backgroundColor: ["rgba(54, 162, 235, 0.7)"],
				data: collection,
				Text: "Number of Cases",
			},
		],
	};

	const options = {
		plugins: {
			datalabels: {
				formatter: function (value) {
					return "₱"+ value ;
				},
				color: "black",
				align: "start",
				anchor: "end",
				
			},
			title: {
				display: false,
				text: " ",
			},
		},
		responsive: true,
	};

	return (
		<div className="w-[50%] md:w-[45%] sm:w-[80%] mx-auto">
			<p className=" text-lg font-semibold"> Barangay Collection of Document Issuance</p>
			<p className=" text-sm pb-6"> Total Collection Document Issuance Report per Barangay</p>
			<Bar data={data} height={170} options={options} />
		</div>
	);
};

export default DocumentIssuance;
