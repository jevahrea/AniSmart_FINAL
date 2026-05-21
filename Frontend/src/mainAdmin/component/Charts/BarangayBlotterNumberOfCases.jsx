import React from "react";
import { BarElement, Chart, Legend, Title } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Bar } from "react-chartjs-2";

Chart.register(ChartDataLabels, Title, Legend, BarElement);

const BarangayBlotterNumberOfCases = () => {
	const cases = [
		{
			barangay_id: 1,
			name: "Bagong Abre",
			total_cases: 21,
		},
		{
			barangay_id: 2,
			name: "Tinago",
			total_cases: 34,
		},
		{
			barangay_id: 3,
			name: "Dita",
			total_cases: 23,
		},
		{
			barangay_id: 4,
			name: "Banadero",
			total_cases: 27,
		},
		{
			barangay_id: 5,
			name: "Taysan",
			total_cases: 35,
		},
		{
			barangay_id: 6,
			name: "Cruzada",
			total_cases: 29,
		},
		{
			barangay_id: 7,
			name: "Pinaric",
			total_cases: 26,
		},
		{
			barangay_id: 8,
			name: "Tula-Tula",
			total_cases: 39,
		},
		{
			barangay_id: 9,
			name: "Cabangan",
			total_cases: 45,
		},
		{
			barangay_id: 10,
			name: "Imperial",
			total_cases: 16,
		},
	];

	const label = cases.map((index) => index.name);
	const data = {
		labels: label,
		datasets: [
			{
				label: "Document Issuance Collection",
				backgroundColor: ["rgba(54, 162, 235, 0.7)"],
				data: cases.map((barangay) => barangay.total_cases),
				Text: "Number of Cases",
			},
		],
	};
	const options = {
		plugins: {
			datalabels: {
				formatter: function (value) {
					return value ;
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
		<div className="w-[50%] md:w-[45%] sm:w-[80%] ">
			<p className=" text-lg font-semibold"> Barangay Blotter</p>
			<p className=" text-sm pb-6"> Barangay Blotter with most cases</p>
			<Bar data={data} height={170} options={options} />
		</div>
	);
};

export default BarangayBlotterNumberOfCases;
