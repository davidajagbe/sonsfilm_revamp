import { useState, useEffect } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { Navigate, NavLink } from "react-router-dom"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import img1 from '../assets/images/musicians-blending-tracks-club-stage.jpg';
import img2 from '../assets/images/84179.jpg';
import img3 from '../assets/images/85805.jpg';
import img4 from '../assets/images/IMG-20241022-WA0001.jpg';
import img5 from '../assets/images/IMG-20241022-WA0002.jpg';
import img6 from '../assets/images/IMG-20241022-WA0003.jpg';

const Events = () => {
  const [events, setEvents] = useState([])
  const [filter, setFilter] = useState("all");

  const galleryImages = [img1,img2,img3,img4,img5,img6]
  const eventsList = [
    {
      id: 1,
      title: "Annual Business Conference",
      date: "2024-03-15",
      time: "9:00 AM - 5:00 PM",
      location: "Convention Center, Downtown",
      category: "corporate",
      description: "Join industry leaders for networking and insights into the latest business trends.",
      price: "N150,000",
  image: img1,
    },
    {
      id: 2,
      title: "Summer Music Festival",
      date: "2024-06-20",
      time: "2:00 PM - 11:00 PM",
      location: "City Park Amphitheater",
      category: "entertainment",
      description: "A day of live music featuring local and international artists.",
      price: "N75,000",
  image: img2,
    },
    {
      id: 3,
      title: "Art Gallery Opening",
      date: "2024-04-10",
      time: "6:00 PM - 9:00 PM",
      location: "Modern Art Gallery",
      category: "cultural",
      description: "Exclusive preview of contemporary art from emerging artists.",
      price: "Free",
  image: img3,
    },
    {
      id: 4,
      title: "Charity Fundraising Gala",
      date: "2024-05-25",
      time: "7:00 PM - 12:00 AM",
      location: "Grand Ballroom Hotel",
      category: "charity",
      description: "Elegant evening supporting local community programs.",
      price: "N200,000",
  image: img4,
    },
    {
      id: 5,
      title: "Tech Innovation Summit",
      date: "2024-07-08",
      time: "10:00 AM - 6:00 PM",
      location: "Tech Hub Conference Center",
      category: "corporate",
      description: "Discover the latest in technology and innovation.",
      price: "N125,000",
  image: img5,
    },
    {
      id: 6,
      title: "Food & Wine Festival",
      date: "2024-08-15",
      time: "12:00 PM - 8:00 PM",
      location: "Riverside Park",
      category: "entertainment",
      description: "Taste the best local cuisine and wines from regional vineyards.",
      price: "N50,000",
  image: img6,
    },
  ]

  useEffect(() => {
    setEvents(eventsList)
  }, [])

  const filteredEvents = filter === "all" ? events : events.filter((event) => event.category === filter)

  const categories = [
    { value: "all", label: "All Events" },
    { value: "corporate", label: "Corporate" },
    { value: "entertainment", label: "Entertainment" },
    { value: "cultural", label: "Cultural" },
    { value: "charity", label: "Charity" },
  ]

  return (
    <div className="min-h-screen bg-[#f5ffe9]">
      {/* Hero Section */}
      <section className="py-20 px-5 bg-gradient-to-br from-[#f5ffe9] to-[#e8f5e9]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#4d6041] mb-6">Upcoming Events</h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            Discover amazing events happening in your area. From corporate conferences to cultural celebrations.
          </p>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Event Gallery</h2>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ 
                delay: 4000,
                disableOnInteraction: false, 
            }}
            
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-14"
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <img
                    src={image}
                    alt={`Event Gallery ${index + 1}`}
                    className="w-full h-60 object-cover"
                  />
                  <div className="absolute inset-0 bg-opacity-100 hover:bg-opacity-10 transition-all duration-300"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Events Listing Section */}
      <section className="py-20 px-5 bg-[#f5ffe9]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] text-center mb-12">Browse Events</h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setFilter(category.value)}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                  filter === category.value
                    ? "bg-[#4d6041] text-white"
                    : "bg-white text-[#4d6041] hover:bg-[#4d6041] hover:text-white"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-[#4d6041] mb-2">{event.title}</h3>
                    <span className="bg-[#f5ffe9] text-[#4d6041] px-2 py-1 rounded text-sm font-medium">
                      {event.price}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-gray-600 text-sm">
                    <p>
                      <span className="font-medium">Date:</span> {new Date(event.date).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-medium">Time:</span> {event.time}
                    </p>
                    <p>
                      <span className="font-medium">Location:</span> {event.location}
                    </p>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{event.description}</p>

                  <div className="flex justify-between items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.category === "corporate"
                          ? "bg-blue-100 text-blue-800"
                          : event.category === "entertainment"
                            ? "bg-purple-100 text-purple-800"
                            : event.category === "cultural"
                              ? "bg-green-100 text-green-800"
                              : "bg-pink-100 text-pink-800"
                      }`}
                    >
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </span>

                    <NavLink to='/about'  className="bg-[#4d6041] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 hover:bg-[#6b8061]">
                      Register
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No events found for the selected category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] mb-6">Want to Host Your Own Event?</h2>
          <p className="text-lg text-gray-700 mb-8">
            Let us help you create an unforgettable experience. Our team of professionals will handle every detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#4d6041] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 hover:bg-[#6b8061]">
              Plan Your Event
            </button>
            <NavLink 
            to='/contact'
            className="bg-transparent border-2 border-[#4d6041] text-[#4d6041] px-8 py-3 rounded-lg font-semibold transition-colors duration-300 hover:bg-[#4d6041] hover:text-white">
              Contact Us
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Events
