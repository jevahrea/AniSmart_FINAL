import React from "react";
import { Line } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";

const DocumentIssuanceMonthlyReport = () => {
	// SELECT MONTHNAME(created_at), SUM(captured_fee) FROM `BarangayDocumentRequests` GROUP BY Month(created_at);

	const monthlyReport = [
		{
			id: 1,
			month: "Jan",
			sum_captured_fee: 11685,
		},
		{
			id: 2,
			month: "Feb",
			sum_captured_fee: 10100,
		},
		{
			id: 3,
			month: "Mar",
			sum_captured_fee: 11240,
		},
		{
			id: 4,
			month: "Apr",
			sum_captured_fee: 11450,
		},
		{
			id: 5,
			month: "May",
			sum_captured_fee: 7500,
		},
		{
			id:6,
			month: "Jun",
			sum_captured_fee: 8840,
		},
		{
			id: 7,
			month: "Jul",
			sum_captured_fee: 10965,
		},
		{
			id: 8,
			month: "Aug",
			sum_captured_fee: 9986,
		},
		{
			id: 9,
			month: "Sep",
			sum_captured_fee: 10237,
		},
		{
			id: 10,
			month: "Oct",
			sum_captured_fee: 8523,
		},
		{
			id: 11,
			month: "Nov",
			sum_captured_fee: 13024,
		},
		{
			id: 12,
			month: "Dec",
			sum_captured_fee: 13986,
		},
		
	];

	const label = monthlyReport.map((index) => index.month);
	const data = {
		labels: label,
		datasets: [
			{
				label: "Document Issuance Collection per month",
				
				data: monthlyReport.map((index) => index.sum_captured_fee),
				Text: "Total captured fee",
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
				align: "end",
				anchor: "end",
			},
			title: {
				display: false,
				text: " ",
			},
		},
		responsive: true,
		scales: {
			yAxes: [
				{
					ticks: {
						beginAtZero: true,
					},
				},
			],
		},
	};
	return (
		<div className="w-[65%] md:w-[45%] sm:w-[80%] mx-auto">
			<p className=" text-lg font-semibold"> Barangay Collection of Document Issuance</p>
			<p className=" text-sm pb-6"> Legazpi's Total Document Issuance Report per Month</p>
			<Line data={data} height={170} options={options} />
		</div>
	);
};

export default DocumentIssuanceMonthlyReport;
