"use client"

import { useState } from "react"

const EventsForm = () => {
  const [formData, setFormData] = useState({
    surname: "",
    firstName: "",
    registrationNumber: '',
    companyId: '',
    selectedEvent: '',
    amountPaid: '',
    paymentDate: '',
    tellerImage: null,
    passportImage: null,
    signatureImage: null,
  })


  const events = [
    "Orphanage home visitation",
    "Widows visitation",
    "Widower visitation",
    "Birthday ceremony",
    "Hospital visitation",
    "Prison visitation",
    "Wedding/ marriage",
    "Welfare",
    "Company Anniversary",
    "Lunching",
    "Sonfilms night",
    "Child Naming ceremony",
    "Child dedication",
    "Movie premiere Ticket",
    "Sonfilms night Ticket",
    "Coronation Ticket",
  ];



  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    // setFormData({
    //   ...formData,
    //   [name]:
    //     type === "checkbox"
    //       ? !checked
    //       : type === "file"
    //       ? files && files.length > 0 ? files[0] : null
    //       : value,
    // });
    setFormData((prevData)=>{

        if(type === "checkbox"){
            return {
                ...prevData,
                [name]: !checked
            }
        } else if(type === "file"){
            return {
                ...prevData,
                [name]: files && files.length > 0 ? files[0] : null
            }
        } else {
            return {
                ...prevData,
                [name]: value
            }
        }


    });
  } 

  const handleSubmit = (e) => {
    e.preventDefault()

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });
    console.log("Event form submitted:", formData)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5ffe9] p-5">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-3xl w-full">
        <h1 className="text-3xl text-[#4d6041] mb-6 text-center font-bold">Event Registration Form</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="surname"  className="block text-sm font-medium text-gray-700 mb-1">SurName *</label>
              <input
                type="text"
                id="surname"
                name="surname"
                value={formData.surname}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                
              />
            </div>

            <div>
              <label htmlFor="companyId" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label htmlFor="companyId" className="block text-sm font-medium text-gray-700 mb-1">Registration Number *</label>
              <input
                type="text"
                id="registrationNumber"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>
            <div>
              <label htmlFor="companyId" className="block text-sm font-medium text-gray-700 mb-1">Company Id *</label>
              <input
                type="text"
                id="companyId"
                name="companyId"
                value={formData.companyId}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label htmlFor="expectedAttendees" className="block text-sm font-medium text-gray-700 mb-1">Select the event you are donating for:</label>
              <select
                required
                id="expectedAttendees"
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              >
                {events.map((event, index) => (
                    <option key={index} value={formData.selectedEvent}>{event}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
              <input
                type="date"
                id="paymentDate"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                
              />
            </div>

            <div>
              <label htmlFor="amountPaid" className="block text-sm font-medium text-gray-700 mb-1">Payment Amount *</label>
              <input
                type="text"
                id="amountPaid"
                name="amountPaid"
                value={formData.amountPaid}
                onChange={handleChange}
                placeholder="N (cannot be below 1000.00)"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

          <div>
            <label htmlFor="tellerImage" className="block text-sm font-medium text-gray-700 mb-1">Teller *</label>
            <input
              type="file"
              id="tellerImage"
              name="tellerImage"
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
            />
          </div>

          <div>
            <label htmlFor="passportImage" className="block text-sm font-medium text-gray-700 mb-1">Passport *</label>
            <input
              id="passportImage"
              name="passportImage"
              onChange={handleChange}
              type="file"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
            />
          </div>

          <div>
            <label htmlFor="signatureImage" className="block text-sm font-medium text-gray-700 mb-1">Signature:(Please attach a copy of your esignature) *</label>
            <input
              id="signatureImage"
              name="signatureImage"
              onChange={handleChange}
              type="file"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              placeholder="Please attach a copy of your esignature."
            />
          </div>
        </div>

          <div className="space-y-3">
            <h3 className="text-lg font-medium text-gray-700">Additional Services Needed:</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="cateringNeeded"
                  checked={formData.cateringNeeded}
                  onChange={handleChange}
                  className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
                />
                <label htmlFor="" className="text-sm text-gray-700">Catering Services</label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="equipmentNeeded"
                  checked={formData.equipmentNeeded}
                  onChange={handleChange}
                  className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
                />
                <label htmlFor="" className="text-sm text-gray-700">Audio/Visual Equipment</label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="securityNeeded"
                  checked={formData.securityNeeded}
                  onChange={handleChange}
                  className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
                />
                <label htmlFor="" className="text-sm text-gray-700">Security Services</label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#4d6041] text-white py-3 px-6 rounded-md font-semibold text-lg transition-colors duration-300 hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-[#4d6041] focus:ring-offset-2"
          >
            Submit Event Registration
          </button>
        </form>
      </div>
    </div>
  )
}

export default EventsForm;
