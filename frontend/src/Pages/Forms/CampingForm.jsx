import { useState } from "react"

const CampingForm = () => {
  const [formData, setFormData] = useState({
    artistId: "",
    emergencyPhone: "",
    medicalConditions: "",
    equipmentNeeded: false,
    transportationNeeded: false,
    welfarePayment: null,
    premierePayment: null,
    aerobicPayment: null,
    labTest: null,
    nationalId: null,
    utilityBill: null,
    taxClearance: null,
  })

  const handleChange = (e) => {
    const { name, value, type, checked,files } = e.target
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
    console.log("Camping form submitted:", formData)
    // Handle form submission logic here
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5ffe9] p-5">
      <div className="text-sm p-8 rounded-lg shadow-lg max-w-2xl w-full">
        <h1 className="text-3xl text-[#4d6041] mb-6 text-center font-bold">Camping Registration</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className=" font-medium text-gray-700 mb-1">Artist Company Id *</label>
              <input
                type="text"
                name="artistId"
                value={formData.artistId}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                required
              />
            </div>

            <div>
              <label className=" font-medium text-gray-700 mb-1">Emergency Phone *</label>
              <input
                type="tel"
                name="emergencyPhone"
                value={formData.emergencyPhone}
                required
                placeholder="+234"
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            </div>
          </div>

            <label className=" font-medium text-gray-700 mb-1">Special Requests</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows="3"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              placeholder="Any special requirements or requests..."
            ></textarea>
          

          
            <label className=" font-medium text-gray-700 mb-1">Medical Conditions *</label>
            <textarea
              name="medicalConditions"
              value={formData.medicalConditions}
              required
              onChange={handleChange}
              rows="2"
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              placeholder="Please list any medical conditions we should be aware of..."
            ></textarea>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className=" font-medium text-gray-700 mb-1">Welfare Payment slip *</label>
              <input
              type="file"
              name="welfarePayment"
              
              onChange={handleChange}
              required
              
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            </div>
            
            <div>

              <label className=" font-medium text-gray-700 mb-1">Premiere Payment slip *</label>
              <input
              type="file"
              name="premierePayment"
              
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            </div>
            
            <div>

              <label className=" font-medium text-gray-700 mb-1">Aerobic Payment slip *</label>
              <input
              type="file"
              name="aerobicPayment"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            
            </div>
            <div>

              <label className=" font-medium text-gray-700 mb-1">LabTest *</label>
              <input
              type="file"
              name="labTest"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            
            </div>
            <div>

              <label className=" font-medium text-gray-700 mb-1">National ID *</label>
              <input
              type="file"
              name="nationalId"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            
            </div>
            <div>
              
              <label className=" font-medium text-gray-700 mb-1">Utility Bill slip *</label>
              <input
              type="file"
              name="utilityBill"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            </div>
            <div>
              
              <label className=" font-medium text-gray-700 mb-1">Tax Clearance *</label>
              <input
              type="file"
              name="taxClearance"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
              />
            </div>    
            <p className="text-xs text-gray-500 mt-5">Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
          </div>          

          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="equipmentNeeded"
                checked={formData.equipmentNeeded}
                onChange={handleChange}
                className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
              />
              <label className="text-gray-700">I need camping equipment rental</label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="transportationNeeded"
                checked={formData.transportationNeeded}
                onChange={handleChange}
                className="mr-3 h-4 w-4 text-[#4d6041] focus:ring-[#4d6041] border-gray-300 rounded"
              />
              <label className="text-gray-700">I need transportation assistance</label>
            </div>
          </div>        

          <button
            type="submit"
            className="w-full bg-[#4d6041] text-white py-3 px-6 rounded-md font-semibold text-lg transition-colors duration-300 hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-[#4d6041] focus:ring-offset-2"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  )
}

export default CampingForm
