import { useState } from 'react';
import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthProvider';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { FaGoogle,FaGithub,FaApple } from 'react-icons/fa';
// import VerifyEmailDialog from '../Components/Dialog/VerifyEmailDialog';
import adminProfile from '../assets/images/adminProfile.jpg';
import RegistrationFlow from "./RegistrationFlow"

const Signup = () => {
//   const { signup, googleLogin, loading } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
//   const [isVerifyEmailOpen, setIsVerifyEmailOpen] = useState(false);
  const [showRegistrationFlow, setShowRegistrationFlow] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
    // const openVerifyEmailDialog = () => {
    // setIsVerifyEmailOpen(true);
    // };
    // const closeVerifyEmailDialog = () => {
    //     setIsVerifyEmailOpen(false);
    // };

//   const handleEmailSignup = async (e) => {
//     e.preventDefault();
//     try {
//       await signup(formData.name, formData.email, formData.password, formData.phone);
//     } catch {
//       // Errors are handled in AuthProvider with toast
//     }
//   };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSUbmit = (e) => {
    e.preventDefault();
    console.log("Signup submitted:", formData);
    setShowRegistrationFlow(true);
  }

  return (
    <section className="flex flex-col md:flex-row md:justify-evenly md:items-center md:ml-40 p-8">
      <div className="signup-container bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-[#4d6041] mb-4 text-center">Create an Account</h2>
        <div className="mb-4 space-y-2">
          <button
            disabled={true}
            className="w-full flex items-center justify-center border border-[#4d6041] bg-white text-[#4d6041] py-2 px-4 rounded-lg hover:bg-neutral-50 transition"
          >
            <FaGoogle className="w-5 h-5 mr-2" />
            Sign up with Google
          </button>
          <button
            disabled={true}
            className="w-full flex items-center justify-center border border-[#4d6041] bg-white text-[#4d6041] py-2 px-4 rounded-lg opacity-60 cursor-not-allowed"
          >
            <FaGithub className="w-5 h-5 mr-2" />
            Sign up with Github
          </button>
          <button
            disabled={true}
            className="w-full flex items-center justify-center border border-[#4d6041] bg-white text-[#4d6041] py-2 px-4 rounded-lg opacity-60 cursor-not-allowed"
          >
            <FaApple className="w-5 h-5 mr-2" />
            Sign up with Apple
          </button>
        </div>
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#4d6041]"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-neutral-600">or</span>
          </div>
        </div>
        <form className="space-y-4" onSubmit={handleSUbmit}>
          <div>
            <label htmlFor="name" className="block font-bold text-[#4d6041]">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleInputChange}
              autoFocus
              className="border border-[#4d6041] p-3 rounded-lg w-full focus:ring focus:ring-neutral-400"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-bold text-[#4d6041]">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleInputChange}
              className="border border-[#4d6041] p-3 rounded-lg w-full focus:ring focus:ring-neutral-400"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block font-bold text-[#4d6041]">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="border border-[#4d6041] p-3 rounded-lg w-full focus:ring focus:ring-neutral-400"
              placeholder="Enter your phone number"
              
            />
          </div>
          <div className="relative">
            <label htmlFor="password" className="block font-bold text-[#4d6041]">
              Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={formData.password}
              onChange={handleInputChange}
              className="border border-[#4d6041] p-3 rounded-lg w-full focus:ring focus:ring-neutral-400"
              placeholder="Create a password"
              required
              minLength={6}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-10 text-neutral-600"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-[#4d6041] text-white p-3 rounded-lg hover:bg-[#405036] transition"
          >
            Sign Up
          </button>
        </form>
        <div className="text-center mt-4">
          <p className="text-neutral-600">
            Already have an account?{' '}
            <Link to="/login" className="text-[#4d6041] hover:underline font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
        {/* Intro Section */}
        <div className="w-full md:flex-1 max-w-md mx-auto flex flex-col items-center justify-center text-center p-8">
          <div className="bg-[#f5ffe9] p-4 rounded-lg shadow-lg">
            <img src={adminProfile} alt="Company Team" className="w-full h-auto rounded-lg" />
            <div className="mt-4">
              <h2 className="text-2xl font-bold text-[#4d6041] mb-2">Welcome to Our Platform</h2>
              <p className="text-gray-600">
                Join thousands of satisfied customers who trust our services for their business needs.
              </p>
            </div>
          </div>
        </div>
        {/* RegistrationFlow dialog */}
        <RegistrationFlow
        isOpen={showRegistrationFlow}
        onClose={() => setShowRegistrationFlow(false)}
        initialData={formData}
      />
    </section>
  );
};

export default Signup;