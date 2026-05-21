import React, { useState, useEffect, Fragment } from "react";
import Header from "../component/Header";
import axios from "axios";
import { NODE_API } from "../../config/constants";
import { Box } from "@mui/material";
import { Button } from "@material-tailwind/react";
import { Dialog, Transition } from "@headlessui/react";
import DataTableResidents from "../component/DataTable/Residents";
import PageWrapper from "../component/PageWrapper";

const ResidentList = () => {
	let [isOpen, setIsOpen] = useState(false);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [contacts, setContacts] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		window.scroll(0, 0);
	}, []);

	return (
		<PageWrapper>
			<div className="sm:flex justify-between mb-8">
				<div>
					<div className="flex items-center mb-1">
						<h1 className="text-lg md:text-2xl font-bold">Registered Accounts</h1>
					</div>
					<p className="text-sm text-gray-600 pb-2">Manage Residents' information</p>
				</div>
			</div>

			<DataTableResidents />
		</PageWrapper>
	);
};
export default ResidentList;
