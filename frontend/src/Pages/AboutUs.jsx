const AboutUs = () => {
  const services = [
    {
      title: "Get Started",
      description: "Ready to unleash your creativity? Join SONSFILM and connect with artists, actors, and models.",
      features: ["Venue Selection", "Catering Coordination", "Entertainment Booking", "Timeline Management"],
    },
    {
      title: "Camping Adventures",
      description: "Guided outdoor experiences for all skill levels",
      features: ["Equipment Rental", "Safety Training", "Route Planning", "Group Activities"],
    },
    {
      title: "Model Hiring",
      description: "Find the perfect model for your next project. Browse our diverse talent pool and hire with ease.",
      features: ["Financial Aid", "Counseling Services", "Resource Connection", "Emergency Support"],
    },
    {
      title: "Creative Services",
      description: "Connect with talented models directly. Our platform simplifies the hiring process, putting you in control",
      features: ["Script Printing", "Portfolio Development", "Networking Events", "Skill Workshops"],
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5ffe9]">
      {/* Hero Section */}
      <section className="py-20 px-5 bg-gradient-to-br from-[#f5ffe9] to-[#e8f5e9]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#4d6041] mb-6">About Our Company</h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            We are dedicated to providing exceptional services that make a difference in people's lives. Our team of
            professionals is committed to excellence and customer satisfaction.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#4d6041] mb-2">500+</div>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#4d6041] mb-2">10+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#4d6041] mb-2">24/7</div>
              <p className="text-gray-600">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Our Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#f5ffe9] p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-2xl font-semibold text-[#4d6041] mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <span className="w-2 h-2 bg-[#4d6041] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="py-20 px-5 bg-[#f5ffe9]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] mb-6">Our Location</h2>
          <p className="text-gray-700 mb-8">Visit us at our company office in Lagos, Nigeria.</p>

          <div className=" h-96 rounded-lg shadow-lg overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0148029526636!2d3.348398!3d6.645082800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b95c6d980d21b%3A0x8d3cfdaf529636ec!2sSTARS%20OF%20NIGERIA%20FILMS%20ENTERTAINMENT!5e0!3m2!1sen!2sng!4v1758750367260!5m2!1sen!2sng" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Meet Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="/professional-team-member.png"
                alt="Team Member 1"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-[#4d6041] mb-2">Sarah Johnson</h3>
              <p className="text-gray-600 mb-2">CEO & Founder</p>
              <p className="text-sm text-gray-500">Leading the company with vision and passion for excellence.</p>
            </div>

            <div className="text-center">
              <img
                src="/professional-team-member.png"
                alt="Team Member 2"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-[#4d6041] mb-2">Michael Chen</h3>
              <p className="text-gray-600 mb-2">Operations Manager</p>
              <p className="text-sm text-gray-500">Ensuring smooth operations and exceptional service delivery.</p>
            </div>

            <div className="text-center">
              <img
                src="/professional-team-member.png"
                alt="Team Member 3"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-[#4d6041] mb-2">Emily Rodriguez</h3>
              <p className="text-gray-600 mb-2">Customer Success</p>
              <p className="text-sm text-gray-500">Dedicated to ensuring every client has an amazing experience.</p>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  )
}

export default AboutUs
