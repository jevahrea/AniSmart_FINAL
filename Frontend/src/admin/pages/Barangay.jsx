import React from "react";
import { Container } from "@mui/material";
import DataTable from "react-data-table-component";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const Barangay = () => {
	return (
		<section>
			<Container>
				<div className="mb-8">
					<span className="text-2xl font-semibold">Barangay</span>
					<hr />
					<span className="text-[13px]">Manage Barangay list</span>
				</div>

				<div className="bg-white p-5">
					<span>Barangay List</span>
					<Link to="new">
						<Button className="flex items-center text-[10px] bg-[#3D81AC] float-right mb-8">Add Barangay</Button>
					</Link>
					<DataTable />
				</div>
			</Container>
		</section>
	);
};

export default Barangay;
