import { useState, Fragment, useEffect } from "react";
import axios from "axios";
import { NODE_API } from "../../config/constants";
import { Button } from "@material-tailwind/react";
import { Dialog, Transition } from "@headlessui/react";
import DatatableAdministrators from "../component/DataTable/Administrators";
import { TextField, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import { Skeleton, Breadcrumbs } from "@mui/material";
import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";
import { ChevronRightIcon, PlusIcon } from "@heroicons/react/24/outline";

import PageWrapper from "../component/PageWrapper";

import useAdministratorStore from "./administrator/administratorStore";

const AdministratorList = () => {
	let [isOpen, setIsOpen] = useState(false);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [contacts, setContacts] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const reset = useAdministratorStore((state) => state.reset);

	useEffect(() => {
		window.scroll(0, 0);
		reset();
	}, [reset]);

	const submitHandler = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			let form = new FormData();
			form.append("name", name);
			form.append("email", email);
			form.append("contacts", contacts);

			const resp = await axios.post(`${NODE_API}/api/admins`, form, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			setIsLoading(false);
			// this.inputId.value = "";
		} catch (error) {
			console.log(error);
		}
	};

	function closeModal() {
		setIsOpen(false);
	}

	function openModal() {
		setIsOpen(true);
	}
	return (
		<PageWrapper>
			{/* BREADCRUMBS */}
			<div className="mb-4">
				<Breadcrumbs maxItems={2} separator={<ChevronRightIcon className="w-3 h-3 inline-block" />} aria-label="breadcrumb">
					<Link
						to="/admin/administrators"
						className="bg-gray-600/10 text-gray-600 px-2 py-1 rounded-md hover:bg-gray-600/20 text-xs flex items-center space-x-1"
					>
						<IdentificationIconSolid className="w-3 h-3 inline-block" /> <span>Administrators</span>
					</Link>
				</Breadcrumbs>
			</div>

			<div className="flex justify-between ">
				<div className=" mb-8">
					<div className="flex items-center mb-1">
						<h1 className=" text-xl md:text-2xl font-bold">Administrators</h1>
					</div>
					<p className="text-sm text-gray-600 pb-2">Manage Administrators' information</p>
				</div>
				{/*
					<Button onClick={openModal} className="flex items-center bg-blue-600/20 shadow-none hover:shadow-none text-blue-600  mt-8">
						Add Admin
					</Button> */}
				{/* <Transition appear show={isOpen} as={Fragment}>
						<Dialog as="div" className="relative  z-[10000000]" onClose={closeModal}>
							<Transition.Child
								as={Fragment}
								enter="ease-out duration-300"
								enterFrom="opacity-0"
								enterTo="opacity-100"
								leave="ease-in duration-200"
								leaveFrom="opacity-100"
								leaveTo="opacity-0"
							>
								<div className="fixed inset-0 bg-black bg-opacity-25" />
							</Transition.Child>
							<div className="fixed inset-0 overflow-y-auto ">
								<div className="flex min-h-full items-center justify-center p-4 text-center">
									<Transition.Child
										as={Fragment}
										enter="ease-out duration-300"
										enterFrom="opacity-0 scale-95"
										enterTo="opacity-100 scale-100"
										leave="ease-in duration-200"
										leaveFrom="opacity-100 scale-100"
										leaveTo="opacity-0 scale-95"
									>
										<Dialog.Panel className="relative w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white p-10 text-left align-middle shadow-xl transition-all">
											<div className="flex justify-between mb-8">
												<div className="w-full">
													<div className="flex items-center mb-1">
														<h1 className="font-bold text-4xl">New Administrator</h1>
													</div>
													<p className="text-gray-600 mb-10">Add New Administrator' information</p>
													<div className="flex space-x-7 items-center mb-7">
														<div className="text-gray-600 font-bold">Admin Details</div>
														<div style={{ flex: 1, height: "0.5px", backgroundColor: "gray" }} />
													</div>
													
													<div className="space-y-4 ">
														<p>Name</p>
														<TextField
															id="outlined-basic"
															variant="outlined"
															fullWidth
															placeholder="Enter Name"
															size="small"
															onChange={(e) => setName(e.target.value)}
														/>
														<p>Email</p>
														<TextField
															id="outlined-basic"
															variant="outlined"
															placeholder="Enter Email"
															fullWidth
															size="small"
															onChange={(e) => setEmail(e.target.value)}
														/>
														<p>Contacts</p>
														<TextField
															id="outlined-basic"
															variant="outlined"
															fullWidth
															placeholder="Enter Contacts"
															size="small"
															onChange={(e) => setContacts(e.target.value)}
														/>
													</div>
												</div>
											</div>
											<div className="mt-4">
										
												<Button
													disabled={isLoading}
													type="submit"
													variant="filled"
													size="lg"
													className="float-right inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
													onClick={submitHandler}
												>
													{!isLoading ? (
														"Submit"
													) : (
														<>
															<CircularProgress color="inherit" size={16} /> <span>&nbsp; &nbsp;Submitting</span>
														</>
													)}
												</Button>
											</div>
										</Dialog.Panel>
									</Transition.Child>
								</div>
							</div>
						</Dialog>
					</Transition> */}
				<div className="mt-4">
					<Link
						to="/admin/administrators/new"
						className="transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer inline-block"
						>
						<div className="flex items-center gap-2">
							<PlusIcon className="h-3 font-bold" />
							<p className=" hidden sm:block">Add Administrator</p>
						</div>
					</Link>
				</div>
			</div>

			<DatatableAdministrators />
		</PageWrapper>
	);
};

export default AdministratorList;
