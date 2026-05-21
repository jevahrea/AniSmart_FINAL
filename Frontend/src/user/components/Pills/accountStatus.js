export const accountStatus = {
	0: (
		<>
			<span className="rounded-md bg-yellow-400 px-1 py-[1px] text-[11px] font-semibold">PENDING</span>
		</>
	),
	1: (
		<>
			<span className="rounded-md bg-green-500 px-1 py-[1px] text-[11px] text-white font-semibold">ACTIVATED</span>
		</>
	),
	2: (
		<>
			<span className="rounded-md bg-red-400 px-1 py-[1px] text-[11px] text-white font-semibold">DEACTIVATED</span>
		</>
	),
	3: (
		<>
			<span className="rounded-md  px-1 py-[1px] text-[11px] text-red-800 font-semibold">DISAPPROVED</span>
		</>
	),
};
