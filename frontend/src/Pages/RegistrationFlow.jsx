import { useState, Fragment } from "react"
import OtpInput from "../Components/OtpInput"
import { 
    Dialog,DialogPanel,
    DialogTitle, Transition,
    TransitionChild, Combobox,ComboboxInput,
    ComboboxOption,ComboboxOptions,ComboboxButton, 
} from "@headlessui/react"
import { ChevronUpDownIcon, CheckIcon, EnvelopeIcon } from "@heroicons/react/24/outline"
import { useNavigate } from "react-router-dom"
import {NIGERIAN_STATES as states} from '../Data/getStates'
import {COUNTRIES as countries} from '../Data/getCountry'

const maritalStatusOptions = ["Single", "Married", "Divorced", "Widowed", "Separated", "In a relationship"]

const RegistrationFlow = ({ isOpen, onClose, initialData }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    ...initialData,
    maritalStatus: "",
    countryOfOrigin: "",
    stateOfOrigin: "",
    industry: "",
    occupation: "",
    address: "",
    emailVerified: false,
  })

  const [countryQuery, setCountryQuery] = useState("")
  const [stateQuery, setStateQuery] = useState("")

  const filteredCountries =
    countryQuery === ""
      ? countries
      : countries.filter((country) => country.toLowerCase().includes(countryQuery.toLowerCase()))

  const filteredStates =
    stateQuery === "" ? states : states.filter((state) => state.toLowerCase().includes(stateQuery.toLowerCase()))

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }


  const handleStep1Submit = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handleBack = () => {
    setCurrentStep((prev) => (prev > 1 ? prev - 1 : 1));
  };


  // OTP validation state
  const [otpError, setOtpError] = useState(false);
  const [otpBlocked, setOtpBlocked] = useState(true);

  const handleEmailVerification = () => {
    if (otpBlocked) {
      setOtpError(true);
      setTimeout(() => setOtpError(false), 700);
      return;
    }
    setFormData((prev) => ({ ...prev, emailVerified: true }));
    setCurrentStep(3);
  };

//   const skipEmailVerification = () => {
//     setCurrentStep(3)
//   }
  const Navigate = useNavigate()
  const handleFinalSubmit = () => {
    console.log("Final registration data:", formData)
    Navigate('/profile')
    onClose()
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 backdrop-blur-md" />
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
                {currentStep === 1 && (
                  <div>
                    <DialogTitle as="h3" className="text-lg font-medium leading-6 text-gray-900 mb-4">
                      Complete Your Profile
                    </DialogTitle>

                    <form onSubmit={handleStep1Submit} className="space-y-4">
                      {/* Marital Status */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                        <select
                          name="maritalStatus"
                          value={formData.maritalStatus}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                          required
                        >
                          <option value="">Select marital status</option>
                          {maritalStatusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Country Combobox */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country of Origin</label>
                        <Combobox
                          value={formData.countryOfOrigin}
                          onChange={(value) => setFormData((prev) => ({ ...prev, countryOfOrigin: value }))}
                        >
                          <div className="relative">
                            <ComboboxInput
                              className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                              displayValue={(country) => country}
                              onChange={(event) => setCountryQuery(event.target.value)}
                              placeholder="Search countries..."
                            />
                            <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-2">
                              <ChevronUpDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </ComboboxButton>
                          </div>
                          <Transition
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                            afterLeave={() => setCountryQuery("")}
                          >
                            <ComboboxOptions className="absolute z-10 mt-1 max-h-60 w-1/2 overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                              {filteredCountries.length === 0 && countryQuery !== "" ? (
                                <div className="relative cursor-default select-none py-2 px-4 text-gray-700">
                                  Nothing found.
                                </div>
                              ) : (
                                filteredCountries.map((country) => (
                                  <ComboboxOption
                                    key={country}
                                    className={({ focus: optionActive }) =>
                                      `relative cursor-default select-none py-2 pl-10 pr-4 ${
                                        optionActive ? "bg-[#4d6041] text-white" : "text-gray-900"
                                      }`
                                    }
                                    value={country}
                                  >
                                    {({ selected, focus: optionActive }) => (
                                      <>
                                        <span className={`block truncate ${selected ? "font-medium" : "font-normal"}`}>
                                          {country}
                                        </span>
                                        {selected ? (
                                          <span
                                            className={`absolute inset-y-0 left-0 flex items-center pl-3 ${optionActive ? "text-white" : "text-[#4d6041]"}`}
                                          >
                                            <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                          </span>
                                        ) : null}
                                      </>
                                    )}
                                  </ComboboxOption>
                                ))
                              )}
                            </ComboboxOptions>
                          </Transition>
                        </Combobox>
                      </div>

                      {/* State Combobox */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State of Origin</label>
                        <Combobox
                          value={formData.stateOfOrigin}
                          onChange={(value) => setFormData((prev) => ({ ...prev, stateOfOrigin: value }))}
                        >
                          <div className="relative">
                            <ComboboxInput
                              className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                              displayValue={(state) => state}
                              onChange={(event) => setStateQuery(event.target.value)}
                              placeholder="Search states..."
                            />
                            <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-2">
                              <ChevronUpDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </ComboboxButton>
                          </div>
                          <Transition
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                            afterLeave={() => setStateQuery("")}
                          >
                            <ComboboxOptions className="absolute z-10 mt-1 max-h-60 w-1/2 overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                              {filteredStates.length === 0 && stateQuery !== "" ? (
                                <div className="relative cursor-default select-none py-2 px-4 text-gray-700">
                                  Nothing found.
                                </div>
                              ) : (
                                filteredStates.map((state) => (
                                  <ComboboxOption
                                    key={state}
                                    className={({ focus: optionActive }) =>
                                      `relative cursor-default select-none py-2 pl-10 pr-4 ${
                                        optionActive ? "bg-[#4d6041] text-white" : "text-gray-900"
                                      }`
                                    }
                                    value={state}
                                  >
                                    {({ selected, focus: optionActive }) => (
                                      <>
                                        <span className={`block truncate ${selected ? "font-medium" : "font-normal"}`}>
                                          {state}
                                        </span>
                                        {selected ? (
                                          <span
                                            className={`absolute inset-y-0 left-0 flex items-center pl-3 ${optionActive ? "text-white" : "text-[#4d6041]"}`}
                                          >
                                            <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                          </span>
                                        ) : null}
                                      </>
                                    )}
                                  </ComboboxOption>
                                ))
                              )}
                            </ComboboxOptions>
                          </Transition>
                        </Combobox>
                      </div>

                      {/* Industry */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                        <input
                          type="text"
                          name="industry"
                          value={formData.industry}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                          placeholder="e.g., Technology, Healthcare, Finance"
                          required
                        />
                      </div>

                      {/* Occupation */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                        <input
                          type="text"
                          name="occupation"
                          value={formData.occupation}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                          placeholder="e.g., Software Engineer, Doctor, Teacher"
                          required
                        />
                      </div>

                      {/* Address */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#4d6041] focus:border-transparent"
                          placeholder="Enter your full address"
                          required
                        />
                      </div>

                      <div className="flex justify-between space-x-3 pt-4">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-gray-500"
                        >
                          Cancel
                        </button>
                        <div className="flex gap-2">
                          {/* No back button on first step */}
                          <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-[#4d6041] border border-transparent rounded-md hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-[#4d6041]"
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="text-center">
                    <DialogTitle as="h3" className="text-lg font-medium leading-6 text-gray-900 mb-4">
                      Verify Your Email Address
                    </DialogTitle>
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-[#f5ffe9] mb-3">
                      <EnvelopeIcon className="h-6 w-6 text-[#4d6041]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      We sent a verification code to <strong>{formData.email}</strong>
                    </p>
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        handleEmailVerification();
                      }}
                      className="flex flex-col items-center gap-4"
                    >
                      <OtpInput onVerify={handleEmailVerification} blockNextStep={setOtpBlocked} showError={otpError} />
                      <div className="flex w-full justify-between gap-2">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-gray-500"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 text-sm font-medium text-white bg-[#4d6041] border border-transparent rounded-md hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-[#4d6041]"
                        >
                          Verify Code
                        </button>
                      </div>
                    </form>
                    <button
                      type="button"
                      className="mt-2 text-xs text-blue-600 hover:underline"
                      onClick={() => {/* TODO: implement resend logic */}}
                    >
                      Resend Code
                    </button>
                  </div>
                )}
                {currentStep === 3 && (
                  <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                      <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>

                    <DialogTitle as="h3" className="text-xl font-medium leading-6 text-gray-900 mb-2">
                      🎉 Congratulations!
                    </DialogTitle>

                    <p className="text-sm text-gray-600 mb-6">
                      Your registration is complete! Welcome to our community.
                    </p>

                    <div className="flex justify-center space-x-2 mb-6">
                      <span className="text-2xl">🎊</span>
                      <span className="text-2xl">✨</span>
                      <span className="text-2xl">🎉</span>
                      <span className="text-2xl">✨</span>
                      <span className="text-2xl">🎊</span>
                    </div>

                    <div className="flex w-full justify-between gap-2 mb-4">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-gray-500"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleFinalSubmit}
                        className="px-4 py-2 text-sm font-medium text-white bg-[#4d6041] border border-transparent rounded-md hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-[#4d6041] transition-all duration-300 transform hover:scale-105"
                      >
                        Go to Profile
                      </button>
                    </div>
                  </div>
                )}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}

export default RegistrationFlow;
