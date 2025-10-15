import { useState } from "react"
import { FaChevronDown, FaChevronUp } from "react-icons/fa"
import businessImg from '../assets/images/business-partnership.png';
import communityImg from '../assets/images/community-gathering.png';
import specialOffersImg from '../assets/images/special-offers-promotions.png';
import { NavLink } from "react-router-dom";
import AdSection from "../Components/AdSection";
// import adminImage from '../assets/adminprofile.jpg'

const HomePage = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }
  const services = [
    {
      serviceImg: '🏕️',
      serviceName: 'Camping Services',
      serviceDescription: 'Professional camping experiences with all the equipments and outdoor adventures.'
    },
    {
      serviceImg: '🎉',
      serviceName: 'Event Management',
      serviceDescription: 'Complete event planning and management services for corporate events, weddings.'
    },
    {
      serviceImg: '🤝', 
      serviceName: 'Welfare Support',
      serviceDescription: 'Comprehensive welfare assistance programs to support individuals and families in need.'
    },
    {
      serviceImg: '📄',
      serviceName: 'Script Printing',
      serviceDescription: 'Professional script printing services for theater, film, and television productions.'
    },
    {
      serviceImg: '🎬',
      serviceName: 'Movie Premieres',
      serviceDescription: 'Exclusive movie premiere event planning and management for filmmakers and production.'
    },
    {
      serviceImg: '🎨',
      serviceName: 'Artist Membership',
      serviceDescription: 'Join our community of artists with exclusive benefits, networking opportunities.'
    },
  ]
  const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "We offer a wide range of services including camping, events, welfare assistance, script printing, movie premieres, and artist memberships.",
    },
    {
      question: "How do I register for an event?",
      answer:
        "You can register for events through our Events page or by filling out the Event Registration form in our Services section.",
    },
    {
      question: 'How can you book a model?',
      answer: 'You can book a model by filling out our Artist Membership form...',
    },
    {
      question: 'Payment Instructions?',
      answer: <><h4>Pay the neccessary amount and upload payment slip in the fees page,</h4> <p>wait for review as an otp will be sent after review. This will be used to activate your account</p></>,
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our customer support through the Contact page, email us directly, or call our support hotline during business hours.",
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5ffe9]">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#f5ffe9] to-[#e8f5e9] text-center px-5 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#4B5320] mb-6 leading-tight">WELCOME TO STARS OF NIGERIA FILMS ENTERTAINMENT LTD</h1>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#4B5320] ">THE HOME OF MOVIES, MODELLING & MUSIC</h2>
          <p className="text-lg md:text-xl text-[#4B5320] mb-8 max-w-2xl mx-auto leading-relaxed">
            To provide all services required for the marketing of films<br/>
            (including but not limited to promotion) <span className="font-bold">come lets do business!</span> 
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <NavLink  to='/signup' className="bg-[#4d6041] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:bg-[#6b8061] hover:transform hover:scale-105 shadow-lg">
              Get Started
            </NavLink>
            <NavLink to='/aboutus' className="bg-transparent border-2 border-[#4d6041] text-[#4d6041] px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:bg-[#4d6041] hover:text-white shadow-lg">
              Explore
            </NavLink>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">About Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service,idx)=>(
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4 text-center">{service.serviceImg}</div>
                <h3 className="text-xl font-semibold text-[#4d6041] mb-3 text-center">{service.serviceName}</h3>
                <p className="text-gray-600 text-center">{service.serviceDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left bg-[#f5ffe9] hover:bg-[#e8f5e9] transition-colors duration-300 flex justify-between items-center"
                >
                  <span className="font-semibold text-[#4d6041]">{faq.question}</span>
                  {openFAQ === index ? (
                    <FaChevronUp className="text-[#4d6041]" />
                  ) : (
                    <FaChevronDown className="text-[#4d6041]" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Advertisement Section */}
      <AdSection />
      {/* Patnership Section */}
      <section className="py-20 px-5 bg-[#f5ffe9]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Featured Partnerships</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img
                src={businessImg}
                alt="Partnership 1"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#4d6041] mb-2">Premium Services</h3>
              <p className="text-gray-600 text-sm">
                Discover our premium service offerings with exclusive benefits and priority support.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img
                src={communityImg}
                alt="Partnership 2"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#4d6041] mb-2">Community Events</h3>
              <p className="text-gray-600 text-sm">
                Join our community events and connect with like-minded individuals in your area.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img
                src={specialOffersImg}
                alt="Partnership 3"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#4d6041] mb-2">Special Offers</h3>
              <p className="text-gray-600 text-sm">
                Take advantage of our limited-time special offers and seasonal promotions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
