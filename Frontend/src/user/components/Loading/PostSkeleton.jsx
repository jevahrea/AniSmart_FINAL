import { Skeleton } from "@mui/material";

const PostSkeleton = () => {
	return (
		<div className="rounded-lg overflow-hidden shadow-sm">
			<div className="p-4 w-full bg-white  ">
				<div className="flex items-center space-x-4">
					<div>
						<Skeleton variant="circular" className="h-full">
							<div className="w-10 h-10"></div>
						</Skeleton>
					</div>

					<div className="w-full">
						<Skeleton variant="rectangular" height={15} className="rounded-md w-1/2 mb-1" />
						<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
					</div>
				</div>
			</div>
			<div className="w-full rounded-b-lg">
				<Skeleton variant="rectangular" height={250} className="w-full  " />
			</div>
			<div className="p-6 w-full bg-white md:shadow-sm "></div>
		</div>
	);
};

export default PostSkeleton;
