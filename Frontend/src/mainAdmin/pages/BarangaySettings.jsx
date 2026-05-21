import React, { useState, useEffect } from "react";
import { TextField } from "@mui/material";
import { axios, IMAGE_HANDLER_URL } from "../../config/constants";
import PageWrapper from "../component/PageWrapper";
import Loader from "../../user/components/Loading/Loader";

// ── Toast Notification Component ──────────────────────────────────────────────
const Toast = ({ toasts, removeToast }) => (
	<div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
		{toasts.map((toast) => (
			<div
				key={toast.id}
				className={`
					flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-medium
					pointer-events-auto min-w-[260px] max-w-xs
					animate-[slideIn_0.25s_ease-out]
					${toast.type === "success" ? "bg-green-600 text-white" : "bg-red-500 text-white"}
				`}
			>
				<span className="text-base">{toast.type === "success" ? "✓" : "✕"}</span>
				<span className="flex-1">{toast.message}</span>
				<button
					onClick={() => removeToast(toast.id)}
					className="ml-auto opacity-70 hover:opacity-100 text-lg leading-none cursor-pointer"
				>
					×
				</button>
			</div>
		))}
	</div>
);

// ── Toast Hook ────────────────────────────────────────────────────────────────
const useToast = () => {
	const [toasts, setToasts] = useState([]);

	const removeToast = (id) => {
		setToasts((prev) => prev.filter((t) => t.id !== id));
	};

	const addToast = (message, type = "success", duration = 3500) => {
		const id = Date.now();
		setToasts((prev) => [...prev, { id, message, type }]);
		setTimeout(() => removeToast(id), duration);
	};

	return { toasts, addToast, removeToast };
};

// ── Main Component ────────────────────────────────────────────────────────────
const BarangaySettings = () => {
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [barangay, setBarangay] = useState({});
	const [logoFile, setLogoFile] = useState(null);
	const [coverFile, setCoverFile] = useState(null);
	const [logoPreview, setLogoPreview] = useState(null);
	const [coverPreview, setCoverPreview] = useState(null);
	const { toasts, addToast, removeToast } = useToast();

	const [form, setForm] = useState({
		name: "",
		bio: "",
		address: "",
		vision: "",
		mission: "",
		goals: "",
	});

	useEffect(() => {
		const fetchBarangay = async () => {
			try {
				const listRes = await axios.get("/api/barangays");
				if (listRes.data.length > 0) {
					const barangayId = listRes.data[0].barangay_id;
					const res = await axios.get(`/api/barangays/${barangayId}`);
					const b = res.data.barangay;
					setBarangay(b);
					setForm({
						name: b.name || "",
						bio: b.bio || "",
						address: b.address || "",
						vision: b.vision || "",
						mission: b.mission || "",
						goals: b.goals || "",
					});
				}
			} catch (error) {
				console.log(error);
			} finally {
				setLoading(false);
			}
		};
		fetchBarangay();
	}, []);

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleLogoChange = (e) => {
		const file = e.target.files[0];
		setLogoFile(file);
		setLogoPreview(URL.createObjectURL(file));
	};

	const handleCoverChange = (e) => {
		const file = e.target.files[0];
		setCoverFile(file);
		setCoverPreview(URL.createObjectURL(file));
	};

	const handleSubmit = async () => {
		setSaving(true);
		try {
			// 1. Public profile: bio + images
			const formData = new FormData();
			formData.append("bio", form.bio);
			if (logoFile) formData.append("image_file", logoFile);
			if (coverFile) formData.append("image_cover_file", coverFile);

			await axios.put(
				`/api/barangays/${barangay.barangay_id}/publicprofile`,
				formData,
				{ headers: { "Content-Type": "multipart/form-data" } }
			);

			// 2. Vision, Mission, Goals
			await axios.put(
				`/api/barangays/${barangay.barangay_id}/visionmissiongoals`,
				{ vision: form.vision, mission: form.mission, goals: form.goals }
			);

			// 3. Location / address
			await axios.put(
				`/api/barangays/${barangay.barangay_id}/location`,
				{ address: form.address }
			);

			addToast("Barangay settings saved successfully!", "success");
			setLogoFile(null);
			setCoverFile(null);
		} catch (error) {
			console.error(error);
			addToast("Failed to save settings. Please try again.", "error");
		} finally {
			setSaving(false);
		}
	};

	if (loading) return <Loader message="Loading Barangay Settings" />;

	return (
		<PageWrapper>
			<Toast toasts={toasts} removeToast={removeToast} />

			<style>{`
				@keyframes slideIn {
					from { opacity: 0; transform: translateX(60px); }
					to   { opacity: 1; transform: translateX(0); }
				}
			`}</style>

			{saving && <Loader message="Saving..." />}

			<div className="flex justify-between mb-6">
				<div>
					<h1 className="text-lg md:text-2xl font-bold">Barangay Settings</h1>
					<p className="text-sm text-gray-600">Manage Barangay Anislag's information</p>
				</div>
			</div>

			<div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">

				{/* LOGO */}
				<div>
					<p className="font-medium mb-2">Barangay Logo</p>
					<div className="flex items-center space-x-4">
						<img
							src={logoPreview || (barangay.logo ? IMAGE_HANDLER_URL + barangay.directory + "/logo/" + barangay.logo : "/static/images/defaultcover.jpg")}
							alt="logo"
							className="w-24 h-24 rounded-full object-cover border"
						/>
						<input type="file" accept="image/*" onChange={handleLogoChange} />
					</div>
				</div>

				{/* COVER */}
				<div>
					<p className="font-medium mb-2">Cover Photo</p>
					<img
						src={coverPreview || (barangay.cover_image_link ? IMAGE_HANDLER_URL + barangay.directory + "/cover/" + barangay.cover_image_link : "/static/images/defaultcover.jpg")}
						alt="cover"
						className="w-full h-40 object-cover rounded-lg border mb-2"
					/>
					<input type="file" accept="image/*" onChange={handleCoverChange} />
				</div>

				<hr />

				{/* BASIC INFO */}
				<div className="space-y-4">
					<p className="font-medium">Basic Information</p>
					<TextField
						label="Barangay Name"
						name="name"
						value={form.name}
						onChange={handleChange}
						fullWidth
					/>
					<TextField
						label="Short Bio"
						name="bio"
						value={form.bio}
						onChange={handleChange}
						fullWidth
						multiline
						rows={3}
					/>
					<TextField
						label="Address"
						name="address"
						value={form.address}
						onChange={handleChange}
						fullWidth
					/>
				</div>

				<hr />

				{/* VISION MISSION GOALS */}
				<div className="space-y-4">
					<p className="font-medium">Vision, Mission & Goals</p>
					<TextField
						label="Vision"
						name="vision"
						value={form.vision}
						onChange={handleChange}
						fullWidth
						multiline
						rows={3}
					/>
					<TextField
						label="Mission"
						name="mission"
						value={form.mission}
						onChange={handleChange}
						fullWidth
						multiline
						rows={3}
					/>
					<TextField
						label="Goals"
						name="goals"
						value={form.goals}
						onChange={handleChange}
						fullWidth
						multiline
						rows={3}
					/>
				</div>

				<div className="flex justify-end">
					<button
						onClick={handleSubmit}
						disabled={saving}
						className="transition-all bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-2 text-sm cursor-pointer"
					>
						{saving ? "Saving..." : "Save Changes"}
					</button>
				</div>
			</div>
		</PageWrapper>
	);
};

export default BarangaySettings;