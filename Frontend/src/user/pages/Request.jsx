import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Request() {
	const url = "http://localhost:3006/request/";
	const [request, setRequest] = useState(null);

	//Retrieve post
	useEffect(() => {
		axios.get(url).then((response) => {
			setRequest(response.data);
		});
	}, [url]);

	if (request) {
		return (
			<main>
				<div className="lg:flex ">
					<section className=" lg:w-full sm:w-[90%] mx-auto md:mx-10">
						<div className="pb-1 font-semibold">
							<div className="pb-3 text-2xl">Request list</div>
						</div>

						<div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
							{request.map((item, index) => (
								<div key={index} className=" py-2">
									<div className="py-4 bg-white rounded-lg border-2 text-sm ">
										<div className="flex pb-2">
											<div className="px-4">
												<svg
													xmlns="http://www.w3.org/2000/svg"
													fill="none"
													viewBox="0 0 24 24"
													strokeWidth={1.5}
													stroke="currentColor"
													className="w-6 h-6"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
													/>
												</svg>
											</div>

											<p className="">Document Issuance</p>
											<p className="pl-2 pt-1 text-borderGray text-xs"> April 21, 2022</p>
										</div>

										<section className="pt-3 px-6 pl-12 dataFont ">
											<div className="flex pb-2 justify-between">
												<p>Ref ID:</p>
												<p>{item.requestId}</p>
											</div>
											<div className="flex pb-2 justify-between">
												<p>Type:</p>
												<p className="text-black">{item.type}</p>
											</div>
											<div className="flex pb-2 justify-between">
												<p>Purpose:</p>
												<p className="text-black">{item.purpose}</p>
											</div>
											<div className="flex pb-2 justify-between">
												<p>Pick-up:</p>
												<p className="text-black">{item.pick_up_date}</p>
											</div>
											<div className="flex pb-2 justify-between">
												<p>Status:</p>
												<p>{item.status}</p>
											</div>
										</section>

										<div className=" text-green-900/70 px-10 py-4">
											<Link to="/certificate"><p>View PDF</p></Link>
										</div>
									</div>
								</div>
							))}
						</div>
					</section>
				</div>
			</main>
		);
	}
}

export default Request;
