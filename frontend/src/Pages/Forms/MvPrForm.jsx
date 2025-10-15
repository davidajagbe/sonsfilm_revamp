import { useState } from "react"

const MoviePremiereForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    movieTitle: '',
    showtime: '',
    specialRequests: '',
  })
  const moviesTitle = [
    "DAUGHTER OF A FOREST PRINCESS", "LOVE EARTHQUAKE", "LOVE JACKET", "MORE THAN A WITCH",
    "THE HIDDEN SPEAR", "TEMPLE PROSTITUTE", "BEYOND RUNS", "MAID IN THE PALACE",
    "MY MILLIONAIRE SUGAR DADDY", "LOVE SIGNATURE", "LOST OPPORTUNITY", "HOUR OF EXECUTION",
    "LOVE FORMULA", "MASK TO MASK", "LOVE EQUATION", "LAST WEAPON", "DANGEROUS WEAPON",
    "LOVE EQUATOR", "PRINCESS OF THE FOREST", "BEHIND THE MASK", "RATTLE RACKET",
    "ECLIPSE OF LOVE", "THE LIONS", "LOVE SECRET", "STRINGY MILLIONAIRE", "LOVE ON FIRE",
    "HOLD ON HOSTAGE", "BLEEDING HEART", "FLESH ON FIRE", "BEYOND MILES", "NEVER MY FAULT",
    "MY MOTHER'S TEARS", "LOVE WITHOUT ARREST", "2 PRINCE AT WAR", "SILENT SCREAMING",
    "MY MANAGER", "STRESS OF LOVE", "A SECRET BEHIND MY SMILE", "SUDDEN HIT", "24 HOURS TO HIT",
    "CAMPUS TERRORIST", "DEBT OF LOVE", "AFRICA SERPENT", "LOVE MOVEMENT", "FINAL DECISION",
    "BEHIND MY PAINS", "CRUSH TO SURRENDER", "LOVE GRAVITY", "GAME ROUND UP", "SAVE MY TEARS",
    "FAMILY WAR", "DOLLAR GIRLS", "MIDNIGHT ANGELES", "TEARS OF THE ORPHAN", "CULT MISSION",
    "LOST GOLD", "SWORN TO DIE", "DARK GOOGLE GIRLS", "LADIES FACTORY", "TOYOTA",
    "A MINUTE RUNS", "GIRLS ON SUIT", "A REDOLENT PRINCE", "MY DAD, MY FAVORITE",
    "LOVE EARTHQUAKE", "LOVE RATIO", "LIFE OF TEARS", "LOVE OBSTRUCTOR", "LOVE MAGNET",
    "THE FLAME", "THE LAST FAME", "ZUKUNA TEMPLE", "CAMPUS GENERALS", "FIRE ME, FIRE LOVE",
    "WORLD APART", "NIGHT OF JUDGEMENT", "LOVE WAS THE CRIME", "MY REGRET", "THE SCORPIONS"
    ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Movie premiere form submitted:", formData)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5ffe9] p-5">
      <div className=" p-5 rounded-lg shadow-lg max-w-md w-full text-center">
        <h1 className="text-3xl text-[#4d6041] mb-6 font-bold">Movie Premiere Registration</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="yourmail@email.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
            required
          />

          <input
            type="tel"
            name="contact"
            placeholder="+234"
            value={formData.contact}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
          />

          <select
            id="movieTitle"
            name="movieTitle"
            required
            value={formData.movieTitle}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
          >
            <option value="">Choose a Movie Genre</option>
            {moviesTitle.map((movieTitle, index) => (
              <option key={index} value={movieTitle}>
                {movieTitle}
              </option>
            ))}
          </select>

          <select
            id="showtime"
            name="showtime"
            required
            value={formData.showtime}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base"
          >
            <option value="">Select showtime</option>
            <option value="5pm">5:00 PM</option>
            <option value="7pm">7:00 PM</option>
            <option value="9pm">9:00 PM</option>
          </select>

          <textarea
            name="specialRequests"
            placeholder="Any special requests or accessibility needs..."
            value={formData.specialRequests}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-1 focus:ring-[#4d6041] text-base resize-vertical"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-[#4CAF50] text-white py-2.5 px-4 text-base border-none rounded-md cursor-pointer transition-colors duration-300 hover:bg-[#45a049]"
          >
            Submit Premiere Request
          </button>
        </form>
      </div>
    </div>
  )
}

export default MoviePremiereForm
