import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Cookies from 'js-cookie';
import logoiii from '../assets/images/SONSFILM_ENT_LOGO-removebg-preview.png';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import LogoutDialog from './Dialog/LogoutDialog.jsx';
// import Swiper from 'swiper';
// import Navigation from 'swiper/modules'
import { Bars3Icon, XMarkIcon, BellIcon } from "@heroicons/react/24/outline";
import ProfileMenu from './Dialog/ProfileMenu.jsx';

const Navbar = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = Cookies.get('token');
      if (token) {
        setIsLoggedIn(true);
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          setUser(user.name || 'User');
        }
      } else {
        setIsLoggedIn(false);
        setUser('');
      }
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  return (
    <>
      <header className=" top-0 z-50  bg-[var(--primary)]">
        <nav className="px-10 py-7">
          <div className="relative flex items-center justify-between">
            <NavLink to="/" className="relative z-10 pr-4 xl:pr-0">
              <img className="h-15" src={logoiii} alt="SONSFILM Logo" />
            </NavLink>
            <div className="hidden xl:flex xl:justify-center gap-16 xl:absolute xl:w-full xl:top-1/2 xl:left-1/2 xl:-translate-y-1/2 xl:-translate-x-1/2">
              <NavLink className="navlinks" to="/">Home</NavLink>
              {/* Popover on hover */}
              <Popover>
                {({ setOpen }) => (
                  <div
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                    onMouseOver={() => setOpen(true)}
                    className="relative"
                  >
                    <PopoverButton onMouseOverCapture={() => setOpen(true)} className=" text-white block font-semibold focus:outline-none data-focus:outline data-focus:outline-white data-hover:text-white cursor-pointer">
                      Services
                    </PopoverButton>
                    <PopoverPanel
                      anchor="bottom"
                      className="divide-y divide-white/5 rounded-xl bg-[#3d441c] text-sm/6 transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0"
                    >
                      <div className="p-3">
                        <NavLink to={'/aboutus'} className="block rounded-lg px-3 py-2 transition hover:bg-white/5">
                          <p className="font-semibold text-white">About Us</p>
                          <p className="text-white/50">Learn more about our services.</p>
                        </NavLink>
                        <NavLink to={'/aboutus/#pricing'} className="block rounded-lg px-3 py-2 transition hover:bg-white/5">
                          <p className="font-semibold text-white">Pricing Plan</p>
                          <p className="text-white/50">Create your own targeted content</p>
                        </NavLink>
                        <NavLink to={'/aboutus'} className="block rounded-lg px-3 py-2 transition hover:bg-white/5">
                          <p className="font-semibold text-white">Reports</p>
                          <p className="text-white/50">Keep track of your growth</p>
                        </NavLink>
                      </div>
                      <div className="p-3">
                        <NavLink to={'/aboutus'} className="block rounded-lg px-3 py-2 transition hover:bg-white/5">
                          <p className="font-semibold text-white">Documentation</p>
                          <p className="text-white/50">Start integrating products and tools</p>
                        </NavLink>
                      </div>
                    </PopoverPanel>
                  </div>
                )}
              </Popover>

              <NavLink className="navlinks" to="/contact">Contact</NavLink>
              <NavLink className="navlinks" to="/event">Event</NavLink>
            </div>
            <div className="hidden xl:flex items-center space-x-4">
              {!isLoggedIn ? (
                <>
                  <NavLink
                    to="/login"
                    className="bg-white text-[#4d6041] px-4 py-2 rounded-lg text-lg font-medium hover:bg-[#4d6041] hover:text-white transition-all hover:transform hover:scale-105"
                  >
                    Login
                  </NavLink>
                  <NavLink to="/profile" className="cursor-pointer">
                    {/* <img
                      src={user.picture || "https://i.pravatar.cc/300"}
                      alt={user.name}
                      className="w-14 h-14 object-cover rounded-full border-4 border-[#4B5320]"
                    /> */}
                    <ProfileMenu />
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/notificationcations" className="cursor-pointer">
                    <BellIcon className="w-8 h-8 text-blue-950 hover:text-slate-900 transition" />
                  </NavLink>
                  <NavLink to="/profile" className="cursor-pointer">
                    <img
                      src={user.picture || "https://i.pravatar.cc/300"}
                      alt={user.name}
                      className="w-14 h-14 object-cover rounded-full border-4 border-blue-950"
                    />
                  </NavLink>
                  <button
                    className="bg-slate-200 text-blue-950 px-4 py-2 rounded-lg text-lg font-medium hover:bg-blue-950 hover:text-white transition-all hidden md:block"
                    
                    
                  >
                    Logout
                  </button>
                </> 
              )}
            </div>
            <button className="xl:hidden menu-bar" onClick={() => setMobileNavOpen(!mobileNavOpen)}>
              <Bars3Icon className="w-8 h-8 text-white" />
            </button>
          </div>
        </nav>
      </header>

      <LogoutDialog
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        setIsLoggedIn={setIsLoggedIn}
        setUser={setUser}
      />

      {mobileNavOpen && (
        <div className="fixed top-0 left-0 bottom-0 w-5/6 max-w-xs z-[9999]">
          <div className="fixed inset-0 bg-[#6b8061] opacity-20" onClick={() => setMobileNavOpen(false)}></div>
          <nav className="relative p-8 w-full h-full bg-gradient-to-br from-[#f5ffe9] to-[#e8f5e9] overflow-y-auto">
            <div className="flex flex-col justify-between h-full">
              <div className="flex items-center justify-between">
                <NavLink className="pr-4" to="/" onClick={() => setMobileNavOpen(false)}>
                  <img className="h-10" src={logoiii} alt="STARS OF NIG Logo" />
                </NavLink>
                <button onClick={() => setMobileNavOpen(false)}>
                  <XMarkIcon className="w-8 h-8 text-[#4B5320]" />
                </button>
              </div>
              <div className="flex flex-col gap-8 py-16">
                <NavLink className="max-w-max mobile-navlinks" to="/" onClick={() => setMobileNavOpen(false)}>
                  Home
                </NavLink>
                <NavLink className="max-w-max mobile-navlinks" to="/aboutus" onClick={() => setMobileNavOpen(false)}>
                  About Us
                </NavLink>
                <NavLink className="max-w-max mobile-navlinks" to="/event" onClick={() => setMobileNavOpen(false)}>
                  Events
                </NavLink>
                <NavLink className="mobile-navlinks" to="/login">Login</NavLink>
                <NavLink className="mobile-navlinks" to="/signup">Signup</NavLink>
                {isLoggedIn && (
                  <>
                    <NavLink
                      className="max-w-max mobile-navlinks"
                      to="/notificationcations"
                      onClick={() => setMobileNavOpen(false)}
                    >
                      notification
                    </NavLink>
                    <button
                      className="max-w-max mobile-navlinks text-left"
                      onClick={() => {
                        setMobileNavOpen(false);
                        setShowLogoutModal(true);
                      }}
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
              <div className="flex flex-col items-center gap-2">
                <NavLink
                  className="inline-flex justify-center items-center text-center w-full h-12 p-5 font-medium 
                  tracking-tight text-lg text-[#3b4b32] focus:text-white bg-transparent
                  border-2 border-[#4d6041] text-[#4d6041 focus:bg-[#4B5320] rounded-lg 
                  focus:ring-4 focus:ring-neutral-400 hover:bg-[#4d6041] hover:text-white
                  transition-all duration-300"
                  to="/contact"
                  onClick={() => setMobileNavOpen(false)}
                >
                  Contact us
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;