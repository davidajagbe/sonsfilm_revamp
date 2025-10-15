"use client"

import { useState } from "react"
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission logic here
  }
  const curentYear = new Date()

  return (
    <footer className="bg-[#4B5320] text-white py-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Form Section */}
          <div>
            <h3 className="text-xl font-bold mb-5 text-[#c7e3ab]">Get in Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md text-white"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md text-white"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-md resize-vertical text-white"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[#c7e3ab] text-[#4B5320] py-3 px-6 rounded-md font-bold transition-colors duration-300 hover:bg-[#b8d99c]"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-xl font-bold mb-5 text-[#c7e3ab]">Quick Links</h3>
            <ul className="space-y-2 text-lg">
              <li>
                <a href="/" className="text-white hover:text-[#c7e3ab] transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/aboutus" className="text-white hover:text-[#c7e3ab] transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="/event" className="text-white hover:text-[#c7e3ab] transition-colors duration-300">
                  Event
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white hover:text-[#c7e3ab] transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="/fees" className="text-white hover:text-[#c7e3ab] transition-colors duration-300">
                  Fees
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-xl font-bold mb-5 text-[#c7e3ab]">Follow Us</h3>
            <div className="flex space-x-4 mb-5">
              <a href="#" className="text-4xl text-white hover:text-[#c7e3ab] transition-colors duration-300">
                <FaFacebook />
              </a>
              <a href="#" className="text-4xl text-white hover:text-[#c7e3ab] transition-colors duration-300">
                <FaTwitter />
              </a>
              <a href="#" className="text-4xl text-white hover:text-[#c7e3ab] transition-colors duration-300">
                <FaInstagram />
              </a>
              <a href="#" className="text-4xl text-white hover:text-[#c7e3ab] transition-colors duration-300">
                <FaLinkedin />
              </a>
            </div>
            <div className="text-md">
              <p className="mb-2">📧 nkakuoma@gmail.com</p>
              <p className="mb-2">📞 "+2348162550198, +2347044635612, 2349116218338"</p>
              <p>📍 16b Ayanleye street, off info street , 2nd junction Ogba, lagos</p>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-white mt-8 pt-5 text-center">
          <p className="text-sm text-white">© {curentYear.getFullYear()} stars of nigeria films entertainment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
