import { Dialog, Transition } from "@headlessui/react";
import { HandRaisedIcon, QuestionMarkCircleIcon } from "@heroicons/react/24/outline";
import { Fragment } from "react";

const UpdateAvailabilityModal = ({ isOpen, closeModal, title, message, callback }) => {
	return (
		<Transition
			appear
			show={isOpen}
			as={Fragment}
			afterLeave={() => {
				const HTMLDOM = document.querySelector("html");
				if (HTMLDOM) HTMLDOM.setAttribute("style", "");
			}}
		>
			<Dialog as="div" static className="relative z-[100000000000000]" onClose={() => {}}>
				<Transition.Child
					as={Fragment}
					enter="ease-out duration-300"
					enterFrom="opacity-0"
					enterTo="opacity-100"
					leave="ease-in duration-200"
					leaveFrom="opacity-100"
					leaveTo="opacity-0"
				>
					<div className="fixed inset-0 bg-black bg-opacity-25" />
				</Transition.Child>

				<div className="fixed inset-0 overflow-y-auto z-[100000000000000] ">
					<div className="flex min-h-full items-center justify-center p-4 text-center">
						<Transition.Child
							as={Fragment}
							enter="ease-out duration-300"
							enterFrom="opacity-0 scale-95"
							enterTo="opacity-100 scale-100"
							leave="ease-in duration-200"
							leaveFrom="opacity-100 scale-100"
							leaveTo="opacity-0 scale-95"
						>
							<Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
								<div className="grid gap-y-4 grid-cols-1 md:grid-cols-8 text-center md:text-left">
									<div className="col-span-1 flex justify-center md:block">
										<HandRaisedIcon className="w-10 h-10 md:w-8 md:h-8 text-gray-300"></HandRaisedIcon>
									</div>
									<div className="col-span-7">
										<Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900 mb-4">
											{title}
										</Dialog.Title>
										<div className="mt-2">
											<p className="text-sm text-gray-500">{message}</p>
										</div>
									</div>
								</div>

								<div className="mt-4 footer flex justify-between items-center">
									<button
										type="button"
										className="inline-flex transition-all w-auto bg-gray-600/10 text-gray-900 font-medium rounded-md hover:bg-gray-600/20 px-4 py-2 text-sm  cursor-pointer focus:ring-0 focus:outline-none focus-visible:ring-0"
										onClick={() => closeModal(false)}
									>
										Cancel
									</button>

									<button
										type="button"
										className="inline-flex transition-all w-auto bg-blue-600/10 text-blue-900 font-medium rounded-md hover:bg-blue-600/20 px-4 py-2 text-sm  cursor-pointer focus:ring-0 focus:outline-none focus-visible:ring-0"
										onClick={() => {
											closeModal(null);
											callback();
										}}
									>
										Confirm
									</button>
								</div>
							</Dialog.Panel>
						</Transition.Child>
					</div>
				</div>
			</Dialog>
		</Transition>
	);
};

export default UpdateAvailabilityModal;
