import { useState } from "react"
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaChevronDown, FaChevronUp } from "react-icons/fa"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [expandedLocation, setExpandedLocation] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
  }

  const toggleLocation = (index) => {
    setExpandedLocation(expandedLocation === index ? null : index)
  }

  const locations = [
    {
      city: "Ikeja City Office",
      address: "16b Ayanleye street, off ondo street, 2nd junction, Ogba, Ikeja",
      phone: "+2348162550198, +2347044635612, 2349116218338",
      hours: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
    },
    {
      city: "Ubakala Abia Office",
      address: "Stars Of Nigeria Films Entertainment Road. Ubakala, umuahia Abia State Nigeria.",
      phone: "+1 (555) 987-6543",
      hours: "Mon-Fri: 8AM-5PM, Sat: 9AM-3PM",
    },
    {
      city: "Chicago",
      address: "789 Commerce St, Unit 200",
      phone: "+2348162550198, +2347044635612, 2349116218338",
      hours: "Mon-Fri: 9AM-7PM, Sat: 10AM-2PM",
    },
    {
      city: "Ogun State Office",
      address: "27 Salami Ojerinde street, Ola-ore Bus-stop, Agbado 112104, Ogun State",
      phone: "+2348162550198, +2347044635612, +2349116218338",
      hours: "Mon-Fri: 9AM-7PM, Sat: 10AM-2PM",
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5ffe9]">
      {/* Hero Section */}
      <section className="py-20 px-5 bg-gradient-to-br from-[#f5ffe9] to-[#e8f5e9]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#4d6041] mb-6">Get In Touch</h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#4d6041] mb-8">Send Us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-1 focus:ring-[#4d6041]"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4d6041] text-white py-3 px-6 rounded-md font-semibold text-lg transition-colors duration-300 hover:bg-[#6b8061] focus:outline-none focus:ring-1 focus:ring-[#4d6041] focus:ring-offset-2"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#4d6041] mb-8">Contact Information</h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-center">
                  <FaPhone className="text-[#4d6041] text-xl mr-4" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Phone</h3>
                    <p className="text-gray-600">+2348162550198, +2347044635612, 2349116218338</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaEnvelope className="text-[#4d6041] text-xl mr-4" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <p className="text-gray-600">nkakuoma@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-[#4d6041] text-xl mr-4" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Address</h3>
                    <p className="text-gray-600">16b Ayanleye street, off info street , 2nd junction, Ogba, Ikeja, Lagos</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f5ffe9] p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-[#4d6041] mb-4">Business Hours</h3>
                <div className="space-y-2 text-gray-600">
                  <p>
                    <span className="font-medium">Monday - Friday:</span> 9:00 AM - 6:00 PM
                  </p>
                  <p>
                    <span className="font-medium">Saturday:</span> 10:00 AM - 4:00 PM
                  </p>
                  <p>
                    <span className="font-medium">Sunday:</span> Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Our Locations</h2>

          <div className="space-y-4">
            {locations.map((location, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleLocation(index)}
                  className="w-full px-6 py-4 text-left bg-[#f5ffe9] hover:bg-[#e8f5e9] transition-colors duration-300 flex justify-between items-center"
                >
                  <span className="font-semibold text-[#4d6041] text-lg">{location.city}</span>
                  {expandedLocation === index ? (
                    <FaChevronUp className="text-[#4d6041]" />
                  ) : (
                    <FaChevronDown className="text-[#4d6041]" />
                  )}
                </button>
                {expandedLocation === index && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Address</h4>
                        <p className="text-gray-600">{location.address}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Phone</h4>
                        <p className="text-gray-600">{location.phone}</p>
                      </div>
                      <div className="md:col-span-2">
                        <h4 className="font-semibold text-gray-800 mb-2">Hours</h4>
                        <p className="text-gray-600">{location.hours}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
