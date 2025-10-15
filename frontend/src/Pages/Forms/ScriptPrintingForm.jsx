import { useState } from "react"

const ScriptPrintingForm = () => {
  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    phone: "",
    documentType: "",
    quantity: 1,
    paperSize: '',
    color: '',
    comments: ''
  })

  
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : type === "file" ? files[0] : value,
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Script printing form submitted:", formData)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5ffe9] p-5">
      <div className="p-8 rounded-lg shadow-lg max-w-2xl w-full">
        <h1 className="text-3xl text-[#4d6041] mb-6 text-center font-bold">Script Printing Request</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Name *</label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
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
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Document Type *</label>
              <select
                name="documentType"
                value={formData.documentType}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
              >
                <option value="">Select Document type</option>
                    <option value="business-cards">Business Cards</option>
                    <option value="brochures">Brochures</option>
                    <option value="flyers">Flyers</option>
                    <option value="posters">Posters</option>
                    <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paper Size</label>
              <select
                name="binding"
                value={formData.paperSize}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
              >
                <option value="">Select Paper Size</option>
                <option value="a4">A4</option>
                <option value="a3">A3</option>
                <option value="letter">Letter</option>
                <option value="legal">Legal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color Option</label>
              <select
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
              >
                <option value="">Select Color Option</option>
                <option value="black-white">Black & White</option>
                <option value="full-color">Full Color</option>
              </select>
            </div>

          </div>

          <button
            type="submit"
            className="w-full bg-[#4d6041] text-white py-2.5 px-4 text-base border-none rounded-md cursor-pointer transition-colors duration-300 hover:bg-[#6b8061]"
          >
            Submit Printing Request
          </button>
        </form>
      </div>
    </div>
  )
}

export default ScriptPrintingForm
