import { useState } from "react";
// import { Link,useNavigate } from "react-router-dom";
import { Button, Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import FormsDialog from "../Components/Dialog/FormsDialog";
import CameraDlg from "../Components/Dialog/CameraDlg";
import { Fragment } from "react";
import { CameraIcon } from "@heroicons/react/24/outline";
const Profile = () => {
  const [firstName, setfirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showFormsDialog, setShowFormsDialog] = useState(false);
  const [showCameraDlg, setShowCameraDlg] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("https://i.pravatar.cc/300");
  const [isEditing, setIsEditing] = useState(false);

//   const navigate = useNavigate();

  const openFormsDialog = () => {
    console.log('Forms dialog opened')
    setShowFormsDialog(true);
  };

  const closeFormsDialog = () => {
    console.log('Forms dialog closed')
    setShowFormsDialog(false);
  };
  const handleDeleteConfirmation = () => {
    console.log('Profile.jsx: handleDeleteConfirmation - Opening delete modal');
    setDeleteModalOpen(true)
    // navigate('/');
  };

  const handleDeleteAccount = async () => {
    console.log('Delete Account Hit!!')
    setDeleteModalOpen(false)
    // navigate('/profile')
  }


  const handleCancelDelete = () => {
    console.log('Profile.jsx: handleCancelDelete - Closing delete modal');
    setDeleteModalOpen(false);
  };

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const openCameraDlg = () => setShowCameraDlg(true);
  const closeCameraDlg = () => setShowCameraDlg(false);
  const handleProfileUpload = (file) => {
    // You can upload to server here
    setProfileImage(URL.createObjectURL(file));
  };

    return (
    <div className="bg-gray-50 min-h-screen p-5 relative">
      <div className="absolute top-5 left-0 right-0 h-[100px] bg-[#4B5320] rounded-lg z-0 mx-15"></div>

      <div className="relative md:flex justify-evenly mx-auto mt-12">
        <div className=" bg-white md:w-1/3 p-7 rounded-lg ml-10 shadow-md hover:shadow-xl transition-shadow duration-300">
          <div className="flex flex-col items-center">
            <img
              src={profileImage}
              alt={"User"}
              className="w-48 h-48 object-cover rounded-full border-4 border-[#4B5320] shadow-lg"
            />
            <CameraIcon
              className="w-8 h-8 text-white bg-[#4B5320] rounded-full p-1 -mt-10 border-2 border-white cursor-pointer hover:bg-[#6b8061] transition-colors duration-300"
              onClick={openCameraDlg}
            />
            <h2 className="text-2xl font-semibold mt-4 text-gray-900">
              John Doe
            </h2>
            <p className="text-gray-600">john.doe@example.com</p>

            <div className="flex gap-4 mt-8">
              <Button
                className="bg-[#333816] text-white px-4 py-2 rounded-md hover:bg-[#566117] transition-colors duration-300"
                onClick={()=> openFormsDialog()}
              >
               Forms
              </Button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-300"
                onClick={handleDeleteConfirmation}
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-xl font-semibold mb-4 text-[#4B5320] border-b pb-2">Profile Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">First Name</label>
              <input
                type="text"
                value={firstName || 'firstName'}
                onChange={(e) => setfirstName(e.target.value)}
                className={`w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none text-[#4B5320] ${
                  isEditing ? "bg-white" : "bg-gray-100"
                }`}
                readOnly={!isEditing}
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Last Name</label>
              <input
                type="text"
                value={lastName || 'LastName'}
                onChange={(e) => setLastName(e.target.value)}
                className={`w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none text-[#4B5320] ${
                  isEditing ? "bg-white" : "bg-gray-100"
                }`}
                readOnly={!isEditing}
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Username</label>
              <input
                type="text"
                value={username || 'username'}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none bg-gray-100 text-[#4B5320]"
                readOnly
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Password</label>
              <input
                type="password"
                value={password || '********'}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none bg-gray-100 text-[#4B5320]"
                readOnly
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Phone</label>
              <input
                type="tel"
                placeholder="Not Provided"
                className={`w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none text-[#4B5320] ${
                  isEditing ? "bg-white" : "bg-gray-100"
                }`}
                readOnly={!isEditing}
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Email</label>
              <input
                type="email"
                placeholder="youremail@email.com"
                className={`w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none text-[#4B5320] ${
                  isEditing ? "bg-white" : "bg-gray-100"
                }`}
                readOnly={!isEditing}
              />
            </div>
            <div className="md:col-span-2 mb-4 flex justify-between items-center">
              <label className="block text-[#4B5320] font-medium mb-2 text-sm">Weekly Goal</label>
              <div className="flex items-center gap-4 w-full">
                <input
                  type="text"
                  value="Mon,Wed,Thu"
                  className={`w-full px-4 py-2 border rounded-md focus:ring focus:ring-[#4B5320]/40 focus:border-[#4B5320] focus:outline-none text-[#4B5320] ${
                    isEditing ? "bg-white" : "bg-gray-100"
                  }`}
                  readOnly={!isEditing}
                />
              <div className="relative flex gap-2 transition-all">
                {!isEditing ? (
                  <Button
                    className="bg-[#333816] text-white px-4 py-2 rounded-md hover:bg-[#566117] transition-all duration-300 transform"
                    onClick={handleToggleEdit}
                  >
                    Update
                  </Button>
                ) : (
                  <Button
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-all duration-300 transform translate-x-2"
                    onClick={handleToggleEdit}
                  >
                    Done
                  </Button>
                )}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      <Transition appear show={deleteModalOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => {}}>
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
                <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <DialogTitle
                    as="h3"
                    className="text-2xl font-bold leading-6 text-gray-900"
                  >
                    Confirm Delete Account
                  </DialogTitle>
                  <div className="mt-2">
                    <p className="text-[#4B5320]">
                      Are you sure you want to permanently delete your account? This action cannot be undone.
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end gap-4">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
                      onClick={handleCancelDelete}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none focus:ring-1 focus:ring-red-500 focus:ring-offset-2"
                      onClick={() => handleDeleteAccount()}
                    >
                      Delete
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
      <FormsDialog
        open={showFormsDialog}
        onClose={closeFormsDialog}
      />
      <CameraDlg
        open={showCameraDlg}
        onClose={closeCameraDlg}
        onUpload={handleProfileUpload}
      />
    </div>
  );

}

export default Profile