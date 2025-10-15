import { useState } from "react"
import { Transition } from "@headlessui/react"
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  UserIcon,
  HomeIcon,
  CameraIcon,
  DocumentCheckIcon,
} from "@heroicons/react/24/outline"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import ProgressStepper from "../../Components/ProgressStepper"

const ArtistMembershipFormFlow = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    artistName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    nationality: "",
    gender: "",
    occupation: "",
    maritalStatus: "",
    educationLevel: "",
    graduationYear: "",
    religion: "",
    tribe: "",
    howDidYouKnow: [],
    passportPicture: null,
    paymentTeller: null,

    // Residence and Identification
    address: "",
    landmark: "",
    stateOfResidence: "",
    cityOfResidence: "",
    lga: "",
    nationalId: "",
    taxNumber: "",

    // Physical and Production Details
    artMedium: "",
    experience: "",
    portfolio: "",
    biography: "",
    socialMedia: "",
    references: "",
    heightFt: "",
    heightInch: "",
    weight: "",
    chest: "",
    hairColor: "",
    eyeColor: "",
    inProduction: "",
    productionHouseName: "",
    position: "",
    joinedYear: "",
    producerName: "",
    producerContact: "",
    producerEmail: "",
    productionState: "",
    productionAddress: "",
    productionLandmark: "",
    movieYear: "",
    movieRole: "",
    movieName: "",
    actedYear: "",
    directorName: "",
    castName: "",
    hasId: "",
    lastVisited: "",
    leaveReasons: "",
    membershipReasons: "",

    // Agreement and Submit
    membershipType: "",
    roleType: "",
    agreeToTerms: false,
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target

    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }))
    } else if (type === "checkbox") {
      if (name === "howDidYouKnow") {
        setFormData((prev) => ({
          ...prev,
          howDidYouKnow: checked ? [...prev.howDidYouKnow, value] : prev.howDidYouKnow.filter((item) => item !== value),
        }))
      } else {
        setFormData((prev) => ({
          ...prev,
          [name]: checked,
        }))
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const validateStep = (stepIndex) => {
    const requiredFields = {
      0: ["fullName", "email", "phone", "dateOfBirth", "nationality", "gender"],
      1: ["address", "stateOfResidence", "cityOfResidence", "nationalId"],
      2: ["artMedium", "experience", "biography"],
      3: ["membershipType", "roleType", "agreeToTerms"],
    }

    const required = requiredFields[stepIndex] || []
    const missing = required.filter((field) => {
      if (field === "agreeToTerms") return !formData[field]
      return !formData[field] || formData[field] === ""
    })

    if (missing.length > 0) {
      toast.error(`Please fill in all required fields: ${missing.join(", ")}`)
      return false
    }
    return true
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateStep(currentStep)) {
      const formDataToSubmit = new FormData()
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== "") {
          if (Array.isArray(formData[key])) {
            formData[key].forEach((item) => formDataToSubmit.append(key, item))
          } else {
            formDataToSubmit.append(key, formData[key])
          }
        }
      })
      console.log("Artist membership form submitted:", formDataToSubmit)
      toast.success("Application submitted successfully!")
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#4B5320] mb-6">Personal Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Artist/Stage Name</label>
                <input
                  type="text"
                  name="artistName"
                  value={formData.artistName}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality *</label>
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                <select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                >
                  <option value="">Select status</option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Education Level</label>
                <select
                  name="educationLevel"
                  value={formData.educationLevel}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                >
                  <option value="">Select education level</option>
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                  <option value="tertiary">Tertiary</option>
                  <option value="postgraduate">Postgraduate</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">How did you know about us?</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {howDidYouKnowOptions.map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="checkbox"
                      name="howDidYouKnow"
                      value={option}
                      checked={formData.howDidYouKnow.includes(option)}
                      onChange={handleInputChange}
                      className="mr-2 h-4 w-4 text-[#4B5320] focus:ring-[#4B5320] border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Passport Picture</label>
                <input
                  type="file"
                  name="passportPicture"
                  onChange={handleInputChange}
                  accept="image/*"
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Teller</label>
                <input
                  type="file"
                  name="paymentTeller"
                  onChange={handleInputChange}
                  accept="image/*,.pdf"
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#4B5320] mb-6">Residence and Identification</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="Street address, city, state, zip code"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Landmark</label>
                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State of Residence *</label>
                <input
                  type="text"
                  name="stateOfResidence"
                  value={formData.stateOfResidence}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City of Residence *</label>
                <input
                  type="text"
                  name="cityOfResidence"
                  value={formData.cityOfResidence}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Local Government Area</label>
                <input
                  type="text"
                  name="lga"
                  value={formData.lga}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">National ID *</label>
                <input
                  type="text"
                  name="nationalId"
                  value={formData.nationalId}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tax Number</label>
                <input
                  type="text"
                  name="taxNumber"
                  value={formData.taxNumber}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#4B5320] mb-6">Physical and Production Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Art Medium *</label>
                <select
                  name="artMedium"
                  value={formData.artMedium}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                >
                  <option value="">Select your primary medium</option>
                  <option value="painting">Painting</option>
                  <option value="sculpture">Sculpture</option>
                  <option value="photography">Photography</option>
                  <option value="digital-art">Digital Art</option>
                  <option value="music">Music</option>
                  <option value="dance">Dance</option>
                  <option value="theater">Theater</option>
                  <option value="film">Film/Video</option>
                  <option value="writing">Writing/Literature</option>
                  <option value="mixed-media">Mixed Media</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience *</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                >
                  <option value="">Select experience level</option>
                  <option value="beginner">Beginner (0-2 years)</option>
                  <option value="intermediate">Intermediate (3-5 years)</option>
                  <option value="advanced">Advanced (6-10 years)</option>
                  <option value="professional">Professional (10+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (Feet)</label>
                <input
                  type="number"
                  name="heightFt"
                  value={formData.heightFt}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  min="0"
                  max="8"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (Inches)</label>
                <input
                  type="number"
                  name="heightInch"
                  value={formData.heightInch}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  min="0"
                  max="11"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Chest Size</label>
                <input
                  type="text"
                  name="chest"
                  value={formData.chest}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hair Color</label>
                <input
                  type="text"
                  name="hairColor"
                  value={formData.hairColor}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Eye Color</label>
                <input
                  type="text"
                  name="eyeColor"
                  value={formData.eyeColor}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio/Website URL</label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="https://your-portfolio.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Artist Biography *</label>
              <textarea
                name="biography"
                value={formData.biography}
                onChange={handleInputChange}
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="Tell us about your artistic journey, influences, and goals..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Social Media Links</label>
              <textarea
                name="socialMedia"
                value={formData.socialMedia}
                onChange={handleInputChange}
                rows="2"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="Instagram, Twitter, Facebook, etc. (one per line)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Professional References</label>
              <textarea
                name="references"
                value={formData.references}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="Names and contact information of professional references (optional)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Membership Reasons</label>
              <textarea
                name="membershipReasons"
                value={formData.membershipReasons}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                placeholder="Why do you want to join our artist community?"
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#4B5320] mb-6">Agreement and Submit</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Membership Type *</label>
                <select
                  name="membershipType"
                  value={formData.membershipType}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                >
                  <option value="">Select membership type</option>
                  <option value="student">Student ($25/year)</option>
                  <option value="individual">Individual ($50/year)</option>
                  <option value="professional">Professional ($100/year)</option>
                  <option value="lifetime">Lifetime ($500 one-time)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role Type *</label>
                <select
                  name="roleType"
                  value={formData.roleType}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-[#f5ffe9] focus:outline-none focus:ring-2 focus:ring-[#4B5320]"
                  required
                >
                  <option value="">Select role type</option>
                  <option value="actor">Actor</option>
                  <option value="actress">Actress</option>
                  <option value="director">Director</option>
                  <option value="producer">Producer</option>
                  <option value="writer">Writer</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-[#4B5320] mb-4">Application Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p>
                    <strong>Name:</strong> {formData.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {formData.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {formData.phone}
                  </p>
                  <p>
                    <strong>Art Medium:</strong> {formData.artMedium}
                  </p>
                </div>
                <div>
                  <p>
                    <strong>Experience:</strong> {formData.experience}
                  </p>
                  <p>
                    <strong>Membership Type:</strong> {formData.membershipType}
                  </p>
                  <p>
                    <strong>Role Type:</strong> {formData.roleType}
                  </p>
                  <p>
                    <strong>State:</strong> {formData.stateOfResidence}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                className="mr-3 h-4 w-4 text-[#4B5320] focus:ring-[#4B5320] border-gray-300 rounded mt-1"
                required
              />
              <label className="text-sm text-gray-700">
                I agree to the{" "}
                <a href="#" className="text-[#4B5320] hover:text-[#6B8E23] underline">
                  terms and conditions
                </a>{" "}
                of membership and the artist code of conduct *
              </label>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const howDidYouKnowOptions = [
    "Social Media",
    "Friend/Family",
    "Website",
    "Advertisement",
    "Event/Workshop",
    "Professional Network",
    "Agent",
    "Crew Members",
    "Other",
  ]

  const steps = [
    {
      id: 0,
      title: "Personal Information",
      description: "Provide your basic details and registration category",
      icon: UserIcon,
    },
    {
      id: 1,
      title: "Residence and Identification",
      description: "Enter your address and ID details",
      icon: HomeIcon,
    },
    {
      id: 2,
      title: "Physical and Production Details",
      description: "Share your physical attributes and production history",
      icon: CameraIcon,
    },
    {
      id: 3,
      title: "Agreement and Submit",
      description: "Review terms and submit your application",
      icon: DocumentCheckIcon,
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5ffe9] p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 min-h-[600px]">
            <ProgressStepper steps={steps} currentStep={currentStep} title="Artist Membership Form" />

            {/* Right Content - Form */}
            <div className="col-span-2 p-6">
              <form onSubmit={handleSubmit}>
                <Transition
                  show={true}
                  enter="transition ease-in-out duration-300 transform"
                  enterFrom="opacity-0 translate-x-10"
                  enterTo="opacity-100 translate-x-0"
                  leave="transition ease-in-out duration-300 transform"
                  leaveFrom="opacity-100 translate-x-0"
                  leaveTo="opacity-0 -translate-x-10"
                >
                  {renderStepContent()}
                </Transition>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className={`flex items-center px-6 py-3 rounded-md font-medium transition-colors ${
                      currentStep === 0
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    <ChevronLeftIcon className="w-5 h-5 mr-2" />
                    Back
                  </button>

                  {currentStep === steps.length - 1 ? (
                    <button
                      type="submit"
                      className="flex items-center px-8 py-3 bg-[#4B5320] text-white rounded-md font-medium hover:bg-[#6B8E23] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B5320] focus:ring-offset-2"
                    >
                      Submit Application
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex items-center px-6 py-3 bg-[#4B5320] text-white rounded-md font-medium hover:bg-[#6B8E23] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B5320] focus:ring-offset-2"
                    >
                      Continue
                      <ChevronRightIcon className="w-5 h-5 ml-2" />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  )
}

export default ArtistMembershipFormFlow
