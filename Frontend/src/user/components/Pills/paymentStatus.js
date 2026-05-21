export const paymentStatus = {
	1: (
		<>
			<span className="rounded-md bg-yellow-400 px-1 py-[1px] text-[11px] font-semibold">PENDING</span>
		</>
	),
	2: (
		<>
			<span className="rounded-md bg-red-400 px-1 py-[1px] text-[11px] text-white font-semibold">UNPAID</span>
		</>
	),
	3: (
		<>
			<span className="rounded-md bg-green-500 px-1 py-[1px] text-[11px] text-white font-semibold">PAID</span>
		</>
	),
	4: (
		<>
			<span className="rounded-md bg-gray-200 px-1 py-[1px] text-[11px] text-green-600 font-semibold">FREE</span>
		</>
	),
	5: (
		<>
			<span className="rounded-md bg-black px-1 py-[1px] text-[11px] text-white font-semibold">VOID</span>
		</>
	),
};
