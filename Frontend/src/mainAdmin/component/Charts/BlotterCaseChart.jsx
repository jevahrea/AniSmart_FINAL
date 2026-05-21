import React from "react";
import { Pie } from "react-chartjs-2";
import { Typography } from "@material-tailwind/react";
import { Chart, Legend, Title } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

Chart.register(ChartDataLabels, Title, Legend);

const DocumentTypeChart = () => {
	// Number of blotter of case type
	// SELECT Barangays.barangay_id, Barangays.name, COUNT(BarangayBlotters.barangay_blotter_id) AS "Number of Blotter per case type", BarangayCaseTypes.case AS "Case" FROM `BarangayBlotters` INNER JOIN `BarangayCaseTypes` ON BarangayBlotters.barangay_case_type_id = BarangayCaseTypes.barangay_case_type_id INNER JOIN `Barangays` ON Barangays.barangay_id = BarangayBlotters.barangay_id GROUP BY BarangayBlotters.barangay_case_type_id ORDER BY COUNT(BarangayBlotters.barangay_blotter_id) DESC;

	const blotter = [
		{
			number_of_blotter: 18,
			case: "QUALIFIED TRESSPASSING",
		},
		{
			number_of_blotter: 13,
			case: "LIGHT THREATS",
		},
		{
			number_of_blotter: 10,
			case: "LESS SERIOUS PHYSICAL INJURIES",
		},
		{
			number_of_blotter: 30,
			case: "ALARMS AND SCANDALS",
		},
		{
			number_of_blotter: 8,
			case: "REVEALING SECRETS WITH ABUSE OF AUTHORITY",
		},
		{
			number_of_blotter: 15,
			case: "INDUCING A MINOR TO ABANDON HIS/HER HOME",
		},
		{
			number_of_blotter: 19,
			case: "SLIGHT PHYSICAL INJURIES AND MALTREATMENT",
		},
		{
			number_of_blotter: 20,
			case: "USING FALSE CERTIFICATES",
		},
		{
			number_of_blotter: 10,
			case: "QUALIFIED TRESSPASS TO DWELLING",
		},
	];
	// const label = blotter.map((index) => index.case);
	const data = {
		labels: blotter.map((index) => index.case),
		datasets: [
			{
				label: (empty)
				backgroundColor: [
					"rgb(255, 99, 132)", 
					"rgb(255, 159, 64)", 
					"rgb(255, 205, 86)", 
					"rgb(75, 192, 192)", 
					"rgb(54, 162, 235)",
					"rgb(242,165,152)",
					"rgb(255,232,157)",
					"rgb(236,107,109)",
					"rgb(122,231,125)",
					"rgb(195,233,151)"
				],

				data: blotter.map((index) => index.number_of_blotter),
				Text: "Number of Cases",
			},
		],
	};
	const options = {
		plugins: {
			legend: {
				display: true,
				position: "bottom",
				align: "center",
				fullSize: true,
				labels: {
					padding: 10,
					boxWidth: 20,
					textAlign: "start",
				},
				title: {
					display: true,
					padding: 10,
					text: "Case Types",
					font: {
						size: 12,
						color: "black",
					},
				},
			},
			layout: {
				autoPadding: true,
			},
			datalabels: {
				color: "black",
				align: "center",
				anchor: "center",
				font: {
					size: 14,
					color: "white",
				},
			},
		},
		responsive: true,
	};

	return (
		<div className="md:w-[45%] sm:w-[80%]">
			<Typography className="text-[20px] font-semibold">Barangay Blotter Report</Typography>
			<p className=" text-sm pb-6"> Number of Cases in Legazpi City</p>
			<Pie data={data} options={options} />
		</div>
	);
};

export default DocumentTypeChart;
