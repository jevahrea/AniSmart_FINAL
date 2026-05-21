import React, { useEffect } from "react";
import { Route, Routes, BrowserRouter as Router, useNavigate, Outlet } from "react-router-dom";

// LOGGED IN RESIDENT PROFILE
import CurrentResidentProfileWrapper from "./user/pages/currentResidentProfile/ResidentProfileWrapper";
import CurrentResidentAbout from "./user/pages/currentResidentProfile/About";
import CurrentResidentPosts from "./user/pages/currentResidentProfile/Posts";
import CurrentResidentLikes from "./user/pages/currentResidentProfile/Likes";
import CurrentResidentSettings from "./user/pages/currentResidentProfile/Settings";
import CurrentResidentUpdateProfile from "./user/pages/currentResidentProfile/Settings/UpdateProfile";
import CurrentResidentChangePassword from "./user/pages/currentResidentProfile/Settings/ChangePassword";

// RESIDENT PROFILE
import ResidentProfileWrapper from "./user/pages/residentProfile/ResidentProfileWrapper";
import ResidentAbout from "./user/pages/residentProfile/About";
import ResidentPosts from "./user/pages/residentProfile/Posts";
import ResidentLikes from "./user/pages/residentProfile/Likes";
import ResidentSettings from "./user/pages/residentProfile/Settings";
import ResidentUpdateProfile from "./user/pages/residentProfile/Settings/UpdateProfile";
import ResidentChangePassword from "./user/pages/residentProfile/Settings/ChangePassword";
import ResidentUpdateStatus from "./user/pages/residentProfile/Settings/UpdateStatus";

// BARANGAY ADMIN
import CreateOrdinance from "./user/pages/currentBarangayProfile/admin/ordinances/CreateOrdinance";
import UpdateOrdinance from "./user/pages/currentBarangayProfile/admin/ordinances/UpdateOrdinance";
import CreateGallery from "./user/pages/currentBarangayProfile/admin/gallery/CreateGallery";
import UpdateGalleryImages from "./user/pages/currentBarangayProfile/admin/gallery/UpdateImages";
import BarangayRegisteredAccounts from "./user/pages/currentBarangayProfile/admin/RegisteredAccounts";
import BarangayRegisteredResidents from "./user/pages/currentBarangayProfile/admin/Residents";
import BarangayDocumentRequests from "./user/pages/currentBarangayProfile/admin/documentRequests/DocumentRequests";
import DocumentRequestGenerator from "./user/pages/currentBarangayProfile/admin/documentRequests/ReportGenerator";
import BarangayBlotterRecords from "./user/pages/currentBarangayProfile/admin/blotter/BlotterRecords";
import BarangayFeedbacks from "./user/pages/currentBarangayProfile/admin/Feedbacks";
import BarangayAuditLogs from "./user/pages/currentBarangayProfile/admin/AuditLogs";
import ViewBarangayDocumentRequest from "./user/pages/currentBarangayProfile/admin/documentRequests/ViewDocumentRequest";
import BarangayDocumentSettings from "./user/pages/currentBarangayProfile/admin/documentRequests/DocumentSettings";
import BarangayRegisterResident from "./user/pages/RegisterResident";
import ViewBarangayBlotter from "./user/pages/currentBarangayProfile/admin/blotter/ViewBlotterRecord";
import NarrativeReport from "./user/pages/currentBarangayProfile/admin/blotter/NarrativeReport";

// GALLERY & ORDINANCE (used in Home tabs)
import CurrentBarangayProfileGalleries from "./user/pages/currentBarangayProfile/admin/gallery/Galleries";
import CurrentBarangayProfileOrdinances from "./user/pages/currentBarangayProfile/admin/ordinances/ViewOrdinances";
import CurrentBarangayProfileOrdinance from "./user/pages/currentBarangayProfile/admin/ordinances/ViewOrdinance";
import CurrentBarangayProfileGallery from "./user/pages/currentBarangayProfile/admin/gallery/ViewGallery";
import CurrentBarangayProfilePrivatePosts from "./user/pages/currentBarangayProfile/PrivatePosts";

//===================================================
import Community from "./user/pages/Community";
import CommunityHotlines from "./user/pages/Hotlines";
import CreatePost from "./user/pages/CreatePost";
import UpdatePost from "./user/pages/UpdatePost";
import RequestDocument from "./user/pages/RequestDocument";
import BarangayBlotter from "./user/pages/BarangayBlotter";
import TicketTracker from "./user/pages/TicketTracker";
import ViewPost from "./user/pages/ViewPost";
import PostLikedBy from "./user/pages/PostLikedBy";
import Issuance from "./user/pages/Issuance";
import Complaint from "./user/pages/Complaint";
import Request from "./user/pages/Request";
import Home from "./user/pages/Home";

import Login from "./Login.jsx";
import ResidentHouseholdRegistration from "./ResidentHouseholdRegistration";
import IndependentRegistration from "./IndependentRegistration";
import ForgotPassword from "./ForgotPassword.jsx";
import ResetPassword from "./ResetPassword.jsx";
import SearchResults from "./SearchResults.jsx";
import MobileSearch from "./user/MobileSearch";

import { Dashboard } from "./admin/pages/Dashboard";
import BarangayStaff from "./admin/pages/BarangayStaff";

// MAIN ADMIN
import MainDashboard from "./mainAdmin/pages/Dashboard";
import Barangays from "./mainAdmin/pages/Barangays";
import RegisteredResident from "./admin/pages/RegisteredResident";
import Barangay from "./admin/pages/Barangay";
import NewBarangayForm from "./mainAdmin/pages/barangay/NewBarangayForm";
import LoggedInAdministratorProfile from "./mainAdmin/pages/administrator/LoggedInAdministratorProfile";
import CurrentChangePasswordForm from "./mainAdmin/pages/administrator/current/CurrentChangePasswordForm";
import CurrentUpdateProfileForm from "./mainAdmin/pages/administrator/current/CurrentUpdateProfileForm";
import NewAdministratorForm from "./mainAdmin/pages/administrator/NewAdministratorForm";
import ViewAdministrator from "./mainAdmin/pages/administrator/ViewAdministrator";
import UpdateAdministratorForm from "./mainAdmin/pages/administrator/UpdateAdministratorForm";
import ChangePasswordForm from "./mainAdmin/pages/administrator/ChangePasswordForm";
import BarangayStatistics from "./mainAdmin/pages/barangay/Statistics";
import BarangayResidents from "./mainAdmin/pages/barangay/Residents";
import BarangayHotlines from "./mainAdmin/pages/barangay/Hotlines";
import Administrators from "./mainAdmin/pages/Administrators";
import Hotlines from "./mainAdmin/pages/Hotlines";
import Residents from "./mainAdmin/pages/Residents";
import BarangaySettings from "./mainAdmin/pages/BarangaySettings";

import LayoutUser from "./user/Layout";
import useMainAdminStore from "./mainAdmin/mainAdminStore";
import useResidentStore from "./user/residentStore";
import { AxiosInterceptor } from "./config/constants";

const ProtectedMainAdminRoute = ({ user, children }) => {
	const navigate = useNavigate();
	const admin = useMainAdminStore((state) => state.admin);
	const isLoggedIn = useMainAdminStore((state) => state.isLoggedIn);
	useEffect(() => {
		if (!admin.admin_id && !isLoggedIn) {
			navigate("/admin/login");
		}
	}, [admin.admin_id, navigate, isLoggedIn]);
	return <AxiosInterceptor>{children ? children : <Outlet />}</AxiosInterceptor>;
};

const ProtectedResidentRoute = ({ user, children }) => {
	const navigate = useNavigate();
	const resident = useResidentStore((state) => state.resident);
	const isLoggedIn = useResidentStore((state) => state.isLoggedIn);
	useEffect(() => {
		if (!resident.resident_admin_id && !isLoggedIn) {
			navigate("/login");
		}
	}, [resident.resident_admin_id, navigate, isLoggedIn]);
	return <AxiosInterceptor>{children ? children : <Outlet />}</AxiosInterceptor>;
};

const Routers = () => {
	return (
		<main>
			<Router>
				<Routes>
					{/* Public Routes */}
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<IndependentRegistration />} />
					<Route path="/admin/login" element={<Login />} />
					<Route path="/forgotpassword" element={<ForgotPassword />} />
					<Route path="/resetpassword/:code" element={<ResetPassword />} />

					{/* ALL USER ROUTES — inside LayoutUser (has sidebar + header) */}
					<Route path="/" element={<LayoutUser />}>
						<Route path="/" element={<Home />} />
						<Route path="/search" element={<SearchResults />} />
						<Route path="/mobilesearch" element={<MobileSearch />} />
						<Route path="/posts/:post_id" element={<ViewPost />} />
						<Route path="/posts/:post_id/likes" element={<PostLikedBy />} />
						<Route path="/document" element={<Issuance />} />
						<Route path="/complaint" element={<Complaint />} />
						<Route path="/requestlist" element={<Request />} />
						<Route path="/dashboard" element={<Dashboard />} />
						<Route path="/barangay" element={<Barangay />} />
						<Route path="/resident" element={<RegisteredResident />} />
						<Route path="/requestdocument" element={<RequestDocument />} />
						<Route path="/barangayblotter" element={<BarangayBlotter />} />
						<Route path="/tickettracker" element={<TicketTracker />} />
						<Route path="/community" element={<Community />} />
						<Route path="/hotlines" element={<CommunityHotlines />} />

						{/* PROTECTED RESIDENT ROUTES */}
						<Route element={<ProtectedResidentRoute />}>
							<Route path="/createpost" element={<CreatePost />} />
							<Route path="/post/:post_id/update" element={<UpdatePost />} />

							{/* LOGGED IN RESIDENT PROFILE */}
							<Route path="/" element={<CurrentResidentProfileWrapper />}>
								<Route path="/profile/resident" element={<CurrentResidentAbout />} />
								<Route path="/profile/resident/posts" element={<CurrentResidentPosts />} />
								<Route path="/profile/resident/likes" element={<CurrentResidentLikes />} />
							</Route>
							<Route path="/profile/resident/settings" element={<CurrentResidentSettings />} />
							<Route path="/profile/resident/settings/updateprofile" element={<CurrentResidentUpdateProfile />} />
							<Route path="/profile/resident/settings/changepassword" element={<CurrentResidentChangePassword />} />

							{/* BARANGAY ADMIN ROUTES */}
							<Route path="/registeredaccounts" element={<BarangayRegisteredAccounts />} />
							<Route path="/residents" element={<BarangayRegisteredResidents />} />
							<Route path="/registerresident" element={<BarangayRegisterResident />} />

							{/* Document Requests */}
							<Route path="/documentrequests" element={<BarangayDocumentRequests />} />
							<Route path="/documentrequests/reports" element={<DocumentRequestGenerator />} />
							<Route path="/documentrequests/:barangay_document_request_id" element={<ViewBarangayDocumentRequest />} />
							<Route path="/documentsettings" element={<BarangayDocumentSettings />} />

							{/* Blotter */}
							<Route path="/blotterrecords" element={<BarangayBlotterRecords />} />
							<Route path="/blotterrecords/:barangay_blotter_id" element={<ViewBarangayBlotter />} />
							<Route path="/blotterrecords/:barangay_blotter_id/narrative" element={<NarrativeReport />} />

							{/* Feedbacks & Audit */}
							<Route path="/feedbacks" element={<BarangayFeedbacks />} />
							<Route path="/auditlogs" element={<BarangayAuditLogs />} />

							{/* Gallery & Ordinance management */}
							<Route path="/profile/barangay/gallery/create" element={<CreateGallery />} />
							<Route path="/profile/barangay/gallery/:barangay_gallery_id/update" element={<UpdateGalleryImages />} />
							<Route path="/profile/barangay/ordinances/create" element={<CreateOrdinance />} />
							<Route path="/profile/barangay/ordinances/:barangay_ordinance_id/update" element={<UpdateOrdinance />} />
							<Route path="/profile/barangay/posts/private" element={<CurrentBarangayProfilePrivatePosts />} />

							{/* OTHER RESIDENT PROFILE */}
							<Route path="/" element={<ResidentProfileWrapper />}>
								<Route path="/profile/resident/:resident_account_id" element={<ResidentAbout />} />
								<Route element={<ProtectedResidentRoute />}>
									<Route path="/profile/resident/:resident_account_id/settings" element={<ResidentSettings />} />
									<Route path="/profile/resident/:resident_account_id/settings/updateprofile" element={<ResidentUpdateProfile />} />
									<Route path="/profile/resident/:resident_account_id/settings/changepassword" element={<ResidentChangePassword />} />
									<Route path="/profile/resident/:resident_account_id/settings/updatestatus" element={<ResidentUpdateStatus />} />
								</Route>
								<Route path="/profile/resident/:resident_account_id/posts" element={<ResidentPosts />} />
								<Route path="/profile/resident/:resident_account_id/likes" element={<ResidentLikes />} />
							</Route>

							{/* Gallery & Ordinance view (Home tabs) */}
							<Route path="/profile/barangay/gallery" element={<CurrentBarangayProfileGalleries />} />
							<Route path="/profile/barangay/gallery/:barangay_gallery_id" element={<CurrentBarangayProfileGallery />} />
							<Route path="/profile/barangay/ordinances" element={<CurrentBarangayProfileOrdinances />} />
							<Route path="/profile/barangay/ordinances/:barangay_ordinance_id" element={<CurrentBarangayProfileOrdinance />} />
						</Route>

					</Route> {/* closes LayoutUser */}

					{/* MAIN ADMIN ROUTES */}
					<Route element={<ProtectedMainAdminRoute />}>
						<Route path="/admin">
							<Route path="dashboard" element={<MainDashboard />} />
							<Route path="barangays" element={<Barangays />} />
							<Route path="administrators" element={<Administrators />} />
							<Route path="profile" element={<LoggedInAdministratorProfile />} />
							<Route path="profile/update" element={<CurrentUpdateProfileForm />} />
							<Route path="profile/changepassword" element={<CurrentChangePasswordForm />} />
							<Route path="administrators/:admin_id/update" element={<UpdateAdministratorForm />} />
							<Route path="administrators/:admin_id/changepassword" element={<ChangePasswordForm />} />
							<Route path="administrators/:admin_id" element={<ViewAdministrator />} />
							<Route path="administrators/new" element={<NewAdministratorForm />} />
							<Route path="residents" element={<Residents />} />
							<Route path="hotlines" element={<Hotlines />} />
							<Route path="barangays/new" element={<NewBarangayForm />} />
							<Route path="barangay-settings" element={<BarangaySettings />} />
							<Route path="barangays/:barangay_id" element={<BarangayStatistics />} />
							<Route path="barangays/:barangay_id/residents" element={<BarangayResidents />} />
							<Route path="barangays/:barangay_id/hotlines" element={<BarangayHotlines />} />
						</Route>
					</Route>

				</Routes>
			</Router>
		</main>
	);
};

export default Routers;