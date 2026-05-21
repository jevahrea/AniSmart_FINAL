import React, { useState, useEffect } from "react";
import AnismartLogo from "../../logo/anismart-logo.jpg";
import axios from "axios";
import { Outlet, useParams } from "react-router-dom";

function Officials() {
	const { id } = useParams();
	const [post, setPost] = useState([]);

	useEffect(() => {
		const fetch = async () => {
			try {
				const { data } = await axios.get(`http://localhost:3006/barangay/${id}`);
				setPost(data);
				console.log(data);
			} catch (error) {
				console.log(error);
			}
		};
		fetch();
	}, [id]);

	return (
		<div>
			<Outlet />
			<section className="p-4 pt-8">
				<span>
					{post.sanggunian?.map((post, index) => (
						<div key={index} className="pl-4 p-4">
							<div className="flex">
								<div>
									{" "}
									<img src={AnismartLogo} alt="logo" />{" "}
								</div>

								<div className="pl-6">
									<div className="font-semibold">{post.name}</div>
									<div className="text-sm"> {post.position}</div>

									<div className=" text-sm pt-2">
										{post.availability ? (
											<span className="text-statgreen">Available</span>
										) : (
											<span className="text-statred">Not available</span>
										)}
									</div>
								</div>
							</div>
							<div className="p-5 text-borderGray">
								<hr />
							</div>
						</div>
					))}
				</span>
			</section>
		</div>
	);
}

export default Officials;
