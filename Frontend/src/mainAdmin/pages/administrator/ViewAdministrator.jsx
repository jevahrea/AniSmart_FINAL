import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import PageWrapper from "../../component/PageWrapper";

import { IMAGE_HANDLER_URL, NODE_API, axios } from "../../../config/constants";
// import axios from "axios";
import { useDebouncedCallback } from "use-debounce";
import { Skeleton, Breadcrumbs } from "@mui/material";

import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { IdentificationIcon as IdentificationIconSolid } from "@heroicons/react/24/solid";
import { Avatar } from "@mui/material";

import SuccessModal from "../../component/Modal/SuccessModal";
import ViewAdministratorWrapper from "./ViewAdministratorWrapper";
import useAdministratorStore from "./administratorStore";

const ViewAdministrator = () => {
	const { admin_id } = useParams();
	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

	return (
		<ViewAdministratorWrapper currentPage="view_administrator">
			<h2 className="mb-4 text-lg font-medium">Settings</h2>
			<div className=" divide-y-2">
				<div className="flex justify-between items-center py-5">
					<p className="text-sm">Update administrator profile</p>
					<Link
						to={"/admin/administrators/" + admin_id + "/update"}
						className="transition-all w-auto bg-gray-400/10 hover:bg-gray-600/20 font-medium rounded-md  px-2 py-2 text-xs  cursor-pointer inline-block"
					>
						<ChevronRightIcon className="w-4 h-4" />
					</Link>
				</div>
				<div className="flex justify-between items-center py-5">
					<p className="text-sm">Change password</p>
					<Link
						to={"/admin/administrators/" + admin_id + "/changepassword"}
						className="transition-all w-auto bg-gray-400/10 hover:bg-gray-600/20 font-medium rounded-md  px-2 py-2 text-xs  cursor-pointer inline-block"
					>
						<ChevronRightIcon className="w-4 h-4" />
					</Link>
				</div>
				<div className="flex justify-between items-center py-5">
					<p className="text-sm">Link to AniSmart account</p>
					<Link
						to={"/admin/administrators/" + admin_id + "/changepassword"}
						className="transition-all w-auto bg-gray-400/10 hover:bg-gray-600/20 font-medium rounded-md  px-2 py-2 text-xs  cursor-pointer inline-block"
					>
						<ChevronRightIcon className="w-4 h-4" />
					</Link>
				</div>
			</div>
		</ViewAdministratorWrapper>
	);
};

export default ViewAdministrator;
