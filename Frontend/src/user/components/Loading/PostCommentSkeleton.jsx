import { Skeleton } from "@mui/material";

const PostCommentSkeleton = () => {
	return (
		<>
			<hr className="mt-2" />

			<div className="flex items-center space-x-4 mb-4 mt-2">
				<div>
					<Skeleton variant="circular" height={30} width={30}></Skeleton>
				</div>

				<div className="w-full">
					<Skeleton variant="rectangular" height={15} className="rounded-md w-1/3 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
				</div>
			</div>

			<hr className="mt-2" />

			<div className="flex items-center space-x-4 mb-4 mt-2">
				<div>
					<Skeleton variant="circular" height={30} width={30}></Skeleton>
				</div>

				<div className="w-full">
					<Skeleton variant="rectangular" height={15} className="rounded-md w-1/3 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/2 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4" />
				</div>
			</div>
			<hr className="mt-2" />

			<div className="flex items-center space-x-4 mb-4 mt-2">
				<div>
					<Skeleton variant="circular" height={30} width={30}></Skeleton>
				</div>

				<div className="w-full">
					<Skeleton variant="rectangular" height={15} className="rounded-md w-1/3 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/4 mb-1" />
					<Skeleton variant="rectangular" height={10} className="rounded-md w-1/2" />
				</div>
			</div>
		</>
	);
};

export default PostCommentSkeleton;
