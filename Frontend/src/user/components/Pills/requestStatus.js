export const requestStatus = {
	1: (
		<>
			<span className="rounded-md bg-yellow-400 px-1 py-[1px] text-[11px] font-semibold">PENDING</span>
		</>
	),
	2: (
		<>
			<span className="rounded-md bg-blue-500 px-1 py-[1px] text-[11px] text-white font-semibold">APPROVED</span>
		</>
	),
	3: (
		<>
			<span className="rounded-md bg-green-500 px-1 py-[1px] text-[11px] text-white font-semibold">ISSUED</span>
		</>
	),
	4: (
		<>
			<span className="rounded-md bg-red-400 px-1 py-[1px] text-[11px] text-white font-semibold">REJECTED</span>
		</>
	),
};
