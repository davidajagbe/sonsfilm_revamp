import { useState } from "react"

const WelfareForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    employmentStatus: "",
    assistanceType: "",
    reasonForAssistance: "",
    previousAssistance: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? !checked : value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Welfare form submitted:", formData)
    // Handle form submission logic here
  }

  return (
    <div className="flex justify-center items-center bg-[#f5ffe9]  p-5">
      <div className="p-8 rounded-lg shadow-lg max-w-2xl w-full">
        <h1 className="text-3xl text-[#4d6041] mb-6 text-center font-bold">Welfare Assistance Application</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="w-full p-3 mb-4 rounded border border-gray-300"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="2"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employment Status</label>
              <select
                name="employmentStatus"
                value={formData.employmentStatus}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              >
                <option value="">Select status</option>
                <option value="employed">Employed</option>
                <option value="unemployed">Unemployed</option>
                <option value="self-employed">Self-employed</option>
                <option value="retired">Retired</option>
                <option value="student">Student</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type of Assistance Needed</label>
              <select
                name="assistanceType"
                value={formData.assistanceType}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              >
                <option value="">Select Benefit type</option>
                <option value="Finances">Financial Assistance</option>
                <option value="Medical">Healthcare Support</option>
                <option value="Food">Food Support</option>
                <option value="Housing">Housing Support</option>
                <option value="Education">Education Support</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Assistance Request *</label>
            <textarea
              name="reasonForAssistance"
              value={formData.reasonForAssistance}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              placeholder="Please explain your situation and why you need assistance..."
              required
            ></textarea>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="previousAssistance"
              checked={!formData.previousAssistance}
              onChange={handleChange}
              className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
            />
            <label className="text-sm text-gray-700">I have not received assistance from this organization before</label>
          </div>

          <button
            type="submit"
            disabled={formData.previousAssistance}
            className="w-full bg-[#4d6041] text-white py-3 px-6 rounded-md font-semibold text-lg transition-colors duration-300 hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-[#4d6041] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}

export default WelfareForm
