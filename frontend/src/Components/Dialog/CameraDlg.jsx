import { Dialog, DialogPanel,DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { Fragment, useRef, useState } from 'react';

const CameraDlg = ({ open, onClose, onUpload }) => {
  const fileInputRef = useRef();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (selectedFile) {
      onUpload(selectedFile);
      setSelectedFile(null);
      onClose();
    }
  };

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="fixed inset-0 z-50 overflow-y-auto" onClose={onClose}>
        <div className="flex items-center justify-center min-h-screen px-4">
          <TransitionChild
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <DialogTitle className="text-lg font-bold mb-4 text-[#4B5320]">Change Profile Picture</DialogTitle>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="mb-4 w-full border border-gray-300 rounded p-2"
              />
              {selectedFile && (
                <div className="mb-4 flex flex-col items-center">
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-full border-2 border-[#4B5320] mb-2"
                  />
                  <span className="text-xs text-gray-500">{selectedFile.name}</span>
                </div>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="px-4 py-2 rounded bg-[#4B5320] text-white font-semibold hover:bg-[#6b8061]"
                  onClick={handleUpload}
                  disabled={!selectedFile}
                >
                  Upload
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
};

export default CameraDlg;
