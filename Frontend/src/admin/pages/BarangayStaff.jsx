import React from "react";
import DataTable from "react-data-table-component";
import { Container } from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";

const BarangayStaff = () => {
	const [official, setOfficials] = useState([]);

	// const permission = "view_staff"
	

	useEffect(() => {
		const fetch = async () => {
			try {
				const { data } = await axios.get(`http://localhost:3006/barangay/${38}`);
				setOfficials(data);
			} catch (error) {
				console.log(error);
			}
		};
		fetch();
	},[]); 

	const COLUMNS = [
		{
			name: "Name",
			selector: (row) => row.name,
			width: "350px",
			sortable: true,
		},
		{
			name: "Position",
			selector: (row) => row.position,
			width: "300px",
			sortable: true,
		},
		{
			name: "Availability Status",
			selector: (row) =>
				row.availability ? (
					<span className="font-semibold text-statgreen">Available</span>
				) : (
					<span className="font-semibold text-statred">Not available</span>
				),
		},
		{
			name: "Action",
			width: "100px",
			center: true,
			right: true,
			cell: () => (
				<button style={{ float: "right" }}>
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
						/>
						<path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
					</svg>
				</button>
			),
		},
	];

	return (
		<main>
			<section >
				<Container>
					<div className="flex items-center text-2xl font-semibold my-8">
						<div>Official Barangay Staff List</div>
						{/* <div style={{ flex: 1, height: "0.5px", backgroundColor: "gray"}} className="ml-6" /> */}
	 				</div>
					<DataTable columns={COLUMNS} data={official.sanggunian} />
				</Container>
			</section>
		</main>
	);
};

export default BarangayStaff;
