import { Disclosure, DisclosureButton, DisclosurePanel, Transition } from "@headlessui/react"
import { ChevronDown, LayoutDashboard, FileText, Settings, LogOut, ChevronRight, Sun, Moon, Languages } from "lucide-react"
import { Fragment, useState, useRef, useEffect } from "react"
import { NavLink } from "react-router-dom"
import { useNavigate } from "react-router-dom"
export default function ProfileMenu() {
  const [formsOpen, setFormsOpen] = useState(false)
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const panelRef = useRef(null);
  const navigate = useNavigate();

  // User data - customize this with actual user information
  const userData = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://i.pravatar.cc/300",
  }
  
  const handleLogout = () => {
    console.log("User logged out");
    localStorage.removeItem("user");
    window.location.href = "/login";  // hard redirect
    // navigate('/login');
  };
  const menuItems = [
    {
      name: "Theme",
      type: "theme",
      icon: Sun
    },
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
      action: () => console.log("Dashboard clicked")
    },
    {
      name: "Forms",
      icon: FileText,
      hasSubmenu: true,
      submenu: [
        { 
          name: "Artist Membership Forms", 
          link: '/artistmembship-form', 
          action: () => navigate('/camping-form'),
        },
        { 
          name: "Camping Forms", 
          link: '/camping-form', 
          action: () => navigate('/camping-form'),
        },
        { 
          name: "Events Forms", 
          link: '/events-form', 
          action: () => navigate('/camping-form'),
        }, 
        { 
          name: "Movie Premiere Forms", 
          link: '/moviepr-form', 
          action: () => navigate('/camping-form'),
        },
        { 
          name: "Welfare Forms", 
          link: '/welfare-form', 
          action: () => navigate('/camping-form'),
        },
        { 
          name: "Script Printing Forms", 
          link: '/script-form', 
          action: () => navigate('/camping-form'),
        },
      ]
    },
    {
      name: "Settings",
      href: "#",
      icon: Settings,
      action: () => console.log("Settings clicked")
    },
    {
      name: "Language",
      type: "language",
      icon: Languages
    },
    {
      name: "Sign out",
      icon: LogOut,
      // action: handleLogout,
      isSignOut: true
    }
  ];



  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setFormsOpen(false);
        setDropdownOpen(false);
        if (typeof closeMenu === 'function') closeMenu();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Helper to close menu from outside
  let closeMenu = null;

  return (
    <Disclosure as="div" className="relative">
      {({ open, close }) => {
        closeMenu = close;
        return (
          <>
            {/* Profile Avatar Button */}
            <DisclosureButton className="flex items-center justify-center w-10 h-10 rounded-full bg-white transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:ring-offset-2">
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={userData.avatar || "https://i.pravatar.cc/300"}
                alt="Profile"
              />
              <ChevronDown
                className={`ml-1 w-3 h-3 text-gray-600 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              />
            </DisclosureButton>

            {/* Dropdown Menu */}
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DisclosurePanel ref={panelRef} className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                      src={userData.avatar || "/placeholder.svg"}
                      alt="Profile"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{userData.name}</p>
                      <p className="text-sm text-gray-500 truncate">{userData.email}</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items including Theme and Language */}
                <div className="py-1">
                  {menuItems.filter(item => !item.isSignOut).map((item) => (
                    <Fragment key={item.name}>
                      {item.type === "theme" ? (
                        <div className="flex items-center px-4 py-2 space-x-3 border-b border-gray-100">
                          <item.icon className={`w-4 h-4 ${theme === 'light' ? 'text-yellow-500' : 'text-gray-400'}`} />
                          <span className="flex-1 text-sm">Theme</span>
                          <button
                            className="flex items-center space-x-1 text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
                            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                          >
                            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
                          </button>
                        </div>
                      ) : item.type === "language" ? (
                        <div className="flex items-center px-4 py-2 border-t border-gray-100">
                          <item.icon className="w-4 h-4 mr-2 text-blue-500" />
                          <span className="flex-1 text-sm">Language</span>
                          <div className="relative">
                            <button
                              className="flex items-center px-2 py-1 text-xs bg-gray-100 rounded hover:bg-gray-200"
                              onClick={() => setDropdownOpen(!dropdownOpen)}
                            >
                              {language === 'en' ? 'English' : language === 'fr' ? 'French' : language === 'es' ? 'Spanish' : language}
                              <ChevronDown className="w-3 h-3 ml-1" />
                            </button>
                            {dropdownOpen && (
                              <div className="absolute right-0 mt-1 w-28 bg-white border border-gray-200 rounded shadow z-10">
                                <button onClick={() => { setLanguage('en'); setDropdownOpen(false); }} className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">English</button>
                                <button onClick={() => { setLanguage('fr'); setDropdownOpen(false); }} className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">French</button>
                                <button onClick={() => { setLanguage('es'); setDropdownOpen(false); }} className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">Spanish</button>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : item.hasSubmenu ? (
                        <div>
                          {/* Forms menu with submenu */}
                          <button
                            onClick={() => setFormsOpen(!formsOpen)}
                            className="flex items-center justify-between w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                          >
                            <div className="flex items-center space-x-3">
                              <item.icon className="w-4 h-4" />
                              <span>{item.name}</span>
                            </div>
                            <ChevronRight
                              className={`w-4 h-4 transition-transform duration-200 ${formsOpen ? "rotate-90" : ""}`}
                            />
                          </button>
                          {formsOpen && (
                            <div className="bg-gray-50">
                              {item.submenu.map((subItem) => (
                                <NavLink
                                  key={subItem.name}
                                  onClick={subItem.action}
                                  to={subItem.link}
                                  className="block w-full text-left px-8 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-colors duration-150"
                                >
                                  {subItem.name}
                                </NavLink>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          onClick={item.action}
                          className="flex items-center space-x-3 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.name}</span>
                        </button>
                      )}
                    </Fragment>
                  ))}
                </div>

                {/* Sign Out - separated by a line */}
                <div className="border-t border-gray-100">
                  {menuItems.filter(item => item.isSignOut).map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handleLogout()}
                      className="flex items-center space-x-3 w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50 hover:text-red-900 transition-colors duration-150"
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </DisclosurePanel>
            </Transition>
          </>
        );
      }}
    </Disclosure>
);
}
