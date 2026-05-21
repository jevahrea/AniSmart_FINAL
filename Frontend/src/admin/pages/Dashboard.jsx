import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Typography, Avatar } from "@material-tailwind/react";
import { styled } from "@mui/material/styles";
import Grid from "@mui/material/Unstable_Grid2";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { Container } from "@mui/system";
import DataTable from "react-data-table-component";
import { IdentificationIcon, ClipboardDocumentListIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/outline";
import AnismartLogo from "../../logo/anismart-logo.jpg";

export const Dashboard = () => {
	const Item = styled(Paper)(({ theme }) => ({
		backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
		...theme.typography.body2,
		padding: theme.spacing(4),
		height: "150px",
		margin: "auto",
		fontSize: "20px",
		borderRadius: "12px",
		color: theme.palette.text.secondary,
	}));

	const [post, setPost] = useState(null);
	const [document, setDocument] = useState("");

	//Retrieve post
	const loadData = () => {
		Axios.get("http://localhost:3006/post/").then((response) => {
			setPost(response.data.reverse());
		});

		Axios.get("http://localhost:3006/request/").then((resp) => {
			setDocument(resp.data.reverse());
		});
	};

	useEffect(() => {
		loadData();
	}, []);

	const customStyles = {
		rows: {
			style: {
				height: "75px", // override the row height
			},
		},
	};

	const COLUMNS = [
		{
			name: "Type",
			selector: (row) => row.type,
		},
		{
			name: "Date Requested",
			selector: (row) => row.pick_up_date,
		},
		{
			name: "Status",
			selector: (row) => row.status,
		},
	];

	if (post) {
		return (
			<main className="text-gray-800">
		
				<section className="lg:flex flex-grow">
					<div className="lg:w-full md:w-[90%] sm:w-[90%] mx-auto lg:mx-0 rounded-md ">
						<Container sx={{ flexGrow: 1 }}>
							<Typography className="mb-10 text-[25px] font-bold ">
								<p>Quick Statistics</p>
								<p className=" text-gray-800/50 text-sm">Recent Updates</p>
							</Typography>

							<Grid container columnSpacing={{ xs: 1, sm: 2, md: 3 }} className="flex justify-center">
								<Grid xs={10} sm={6} md={4} lg={4}>
									<Item>
										<Typography component={"div"} className="font-semibold w-[250px]">
											<div className="flex space-x-3 items-center xl:text-[17px] text-[15px]">
												<IdentificationIcon className="h-9" />
												<p>Registered Residents</p>
											</div>
										</Typography>
										<p className="p-5 text-[40px] font-bold float-right">0</p>
									</Item>
								</Grid>

								<Grid xs={10} sm={6} md={4} lg={4}>
									<Item>
										<Typography component={"div"} className="font-semibold w-[220px]">
											<div className="flex space-x-3 items-center xl:text-[17px] text-[15px]">
												<ClipboardDocumentListIcon className="h-9" />
												<p>Pending Request</p>
											</div>
										</Typography>
										<p className="p-5 text-[40px] font-bold float-right">0</p>
									</Item>
								</Grid>

								<Grid xs={10} sm={8} md={4} lg={4}>
									<Item>
										<Typography component={"div"} className="font-semibold w-[220px]">
											<div className="flex space-x-3 items-center xl:text-[17px] text-[15px]">
												<DevicePhoneMobileIcon className="h-9" />
												<p>Total Post</p>
											</div>
										</Typography>
										<p className="p-5 text-[40px] font-bold float-right">0</p>
									</Item>
								</Grid>
							</Grid>

							<Box className="flex flex-col xl:flex-row justify-center  gap-6 mt-20">
								<Box className="w-full">
									<Typography component={"div"} className="text-[25px] font-semibold pb-4">
										<p>Recent Post</p>
									</Typography>

									<Box className="bg-[#ffff] rounded-xl border-2">
										{post.map((post, index) => (
											<div key={index}>
												<Box className="flex p-6 ">
													<Avatar src={AnismartLogo} alt="Baranggay Logo" variant="circular" size="xl" />
													<Box className="p-4">{post.title}</Box>
												</Box>
												<div className="p-7">
													<hr />
												</div>
											</div>
										))}
									</Box>
								</Box>

								<div className="w-full">
									<Typography component={"div"} className="text-[25px] font-semibold pb-4">
										<p>Recent Document Request</p>
									</Typography>

									<Box className="bg-[#ffff] rounded-xl border-2 h-[400px] p-5">
										<DataTable columns={COLUMNS} data={document} customStyles={customStyles} />
									</Box>
								</div>
							</Box>
						</Container>
					</div>
				</section>
			</main>
		);
	}
};
