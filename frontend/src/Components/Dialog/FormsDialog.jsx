import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { Fragment } from 'react';
import { NavLink } from 'react-router-dom';

const FormsDialog = ({ open, onClose }) => {
  const forms = [
    { name: "Camping Form", description: "Register for camping adventures", link:'/camping-form', status: true },
    { name: "Event Form", description: "Plan your next event", link:'/events-form', status: true },
    { name: "Welfare Form", description: "Apply for assistance programs", link:'/welfare-form', status: true },
    { name: "Script Printing", description: "Professional script printing", link:'/script-form', status: true },
    { name: "Movie Premiere", description: "Host a movie premiere", link:'/moviepr-form', status: false },
    { name: "Artist Membership", description: "Join our artist community", link:'/artistmembship-form', status: true },
  ]
  return (
    <Transition appear show={open} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={onClose}> 
            <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            >
            <div className="fixed inset-0 backdrop-blur-md bg-opacity-20" />
            </TransitionChild>

            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 text-center">
                    <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                    >
                    <DialogPanel className="w-full transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                        <DialogTitle
                        as="h3"
                        className="text-2xl font-bold leading-6 text-[#4B5320]"
                        >
                        Available Forms
                        </DialogTitle>
                        <div className=" lg:flex justify-between items-center gap-9">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-r-2 border-[#474b43] flex-1">
                                {forms.map((form, index) => (
                                    <div
                                    key={index}
                                    className="bg-white p-5 rounded-lg flex-col flex shadow-md justify-between text-center transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <h3 className="text-lg mb-2.5 text-[#474b43] font-bold">{form.name}</h3>
                                        <p className="text-sm mb-4 text-[#474b43]">{form.description}</p>
                                        <NavLink
                                            to={form.link}
                                            className={`py-2.5 px-2 rounded-md text-sm transition-colors duration-300 cursor-pointer ${
                                            form.status
                                                ? "bg-green-500 text-white hover:bg-green-600"
                                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                            }`}
                                            disabled={!form.status}
                                        >
                                            {form.status ? "Access Form" : "Coming Soon"}
                                        </NavLink>
                                    </div>
                                ))}
                            </div>
                            {/* Overview Cards */}
                            <div className="mt-5 lg:w-1/3">
                                <h2 className="text-[#474b43] font-bold text-xl md:mb-4 p-2 " >Account Overview</h2>
                                <div className="flex flex-col justify-between items-start ">
                                    <div className="bg-white p-2 rounded-lg shadow-md text-center mb-5 flex justify-between w-full transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Forms Submitted</h3>
                                        <p className="text-2xl font-bold text-green-600">12</p>
                                    </div>
                                    <div className="bg-white p-2 rounded-lg shadow-md text-center mb-5 flex justify-between w-full transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Events Attended</h3>
                                        <p className="text-2xl font-bold text-green-600">8</p>
                                    </div>
                                    <div className="bg-green-300 p-2 rounded-lg shadow-md text-center mb-5 flex justify-between w-full transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Active Services</h3>
                                        <p className="text-2xl font-bold text-green-600">3</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </Transition>
  )
}

export default FormsDialog