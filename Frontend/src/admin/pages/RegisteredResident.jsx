import React from "react";
import { Container } from "@mui/system";
import DataTable from "react-data-table-component";
import { Button } from "@material-tailwind/react";

const RegisteredResident = () => {
	return (
		<main className="text-gray-800">
			<section className="flex">
				<Container>
					<div className="flex justify-between items-center text-2xl font-semibold mb-8 ">
						<div>Registered Resident</div>
						<Button className="flex items-center bg-[#3D81AC]">Register Resident</Button>
					</div>
					<DataTable />
					
				</Container>
			</section>
		</main>
	);
};

export default RegisteredResident;
