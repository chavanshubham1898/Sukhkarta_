import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, ChevronRight } from 'lucide-react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'SERVICES', path: '/services' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'PORTFOLIO', path: '/portfolio' },
    { name: 'PRICING', path: '/pricing' },
    { name: 'CONTACT', path: '/contact' },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Mobile view
  if (isMobile) {
    return (
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white shadow-lg py-3'
        : 'bg-transparent py-5'
        }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md focus:outline-none transition-colors ${scrolled
                ? 'text-gray-700 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
                }`}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>

            <Link to="/" className="ml-auto">
              <div className={`flex flex-col items-center ${scrolled ? 'text-gray-800' : 'text-white'}`}>
                <div className="text-xl font-bold tracking-wider">SUKHKARTA</div>
                <div className="text-xs font-medium tracking-widest mt-0.5">PHOTOS</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 top-16">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            ></div>

            <div className="absolute top-0 right-0 bottom-0 w-80 bg-gradient-to-b from-white via-white to-orange-50/30 shadow-2xl border-l border-orange-100 overflow-hidden">
              <div className="relative h-full overflow-y-auto">
                <div className="p-6 bg-gradient-to-b from-pink-600 via-pink-500 to-amber-500 relative overflow-hidden">
                  <div className="flex justify-between items-center mb-6">
                    {/* <div className="w-48 h-12 bg-white/95 backdrop-blur-sm rounded-lg flex items-center justify-center p-2 shadow-lg border border-white/20"> */}
                      {/* <div className="flex flex-col items-center">
                        <div className="text-xl font-bold text-gray-800 tracking-wider">SUKHKARTA</div>
                        <div className="text-xs font-medium text-gray-600 tracking-widest">PHOTOS</div>
                      </div> */}
                    {/* </div> */}
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/10"
                    >
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Contact Info Mobile */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Phone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-white/80">Call us</div>
                        <a href="tel:+919209675817" className="text-sm font-medium text-white hover:text-amber-200 transition-colors">
                          +91 92096 75817
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-white/80">Email us</div>
                        <a href="mailto:info@sukhartaphotos.com" className="text-sm font-medium text-white hover:text-amber-200 transition-colors">
                          info@sukhartaphotos.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Links */}
                <div className="p-6 relative z-10">
                  <div className="space-y-2">
                    {navItems.map((item, index) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.name}
                          to={item.path}
                          className={`flex items-center justify-between py-4 px-4 rounded-xl group transition-all duration-300 border relative overflow-hidden ${isActive
                            ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-100'
                            : 'border-transparent hover:border-orange-100 hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50'
                            }`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <div className="flex items-center space-x-4 relative z-10">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${isActive
                              ? 'bg-gradient-to-br from-pink-500 to-pink-400 text-white'
                              : 'bg-gradient-to-br from-gray-100 to-white text-gray-600 group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-pink-400 group-hover:text-white'
                              }`}>
                              <span className="text-sm font-semibold">{index + 1}</span>
                            </div>
                            <span className={`text-base font-semibold transition-colors duration-300 ${isActive
                              ? 'text-orange-700'
                              : 'text-gray-800 group-hover:text-orange-700'
                              }`}>
                              {item.name}
                            </span>
                          </div>
                          <ChevronRight className={`w-4 h-4 relative z-10 transition-all duration-300 ${isActive
                            ? 'text-orange-500'
                            : 'text-gray-400 group-hover:text-orange-500 group-hover:translate-x-1'
                            }`} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    );
  }

  // Desktop View
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-white shadow-lg py-4'
      : 'bg-transparent py-6'
      }`}>
      <div className="container mx-auto px-8">
        <div className="flex justify-between items-center">
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md focus:outline-none transition-colors ${scrolled
                ? 'text-gray-700 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
                }`}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          <div className="hidden md:flex items-center justify-center w-full">
            <div className="flex items-center space-x-12">
              <div className="flex space-x-8">
                {navItems.slice(0, 3).map((item) => (
                  <NavButton
                    key={item.name}
                    active={location.pathname === item.path}
                    scrolled={scrolled}
                    onClick={() => window.location.href = item.path}
                  >
                    {item.name}
                  </NavButton>
                ))}
              </div>

              {/* <div className="mx-8">
                <Link to="/" className="group">
                  <div className="relative">
                    {/* Glow effect on hover */}
              {/* {!scrolled && (
                      <div className="absolute -inset-3 bg-gradient-to-r from-white/0 via-white/10 to-white/0 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    )} */}

              {/* <div className="relative flex flex-col items-center"> */}
              {/* <div className={`text-3xl font-bold tracking-wider transition-colors duration-300 ${scrolled
                        ? 'text-gray-800 group-hover:text-orange-600'
                        : 'text-white group-hover:text-yellow-200'
                        }`}>
                        SUKHKARTA
                      </div> */}
              {/* <div className={`text-sm font-medium tracking-widest mt-1 transition-colors duration-300 ${scrolled
                        ? 'text-gray-600 group-hover:text-orange-500'
                        : 'text-gray-300 group-hover:text-yellow-300'
                        }`}>
                        PHOTOS
                      </div> */}

              {/* Decorative underline */}
              {/* <div className={`w-0 h-0.5 mt-1 group-hover:w-full transition-all duration-500 rounded-full ${scrolled
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500'
                        : 'bg-gradient-to-r from-yellow-300 to-orange-300'
                        }`}></div> */}
              {/* </div> */}
              {/* </div>
                </Link> */}
              {/* </div> */}

              <div className="flex space-x-8">
                {navItems.slice(3).map((item) => (
                  <NavButton
                    key={item.name}
                    active={location.pathname === item.path}
                    scrolled={scrolled}
                    onClick={() => window.location.href = item.path}
                  >
                    {item.name}
                  </NavButton>
                ))}
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 mt-3 space-y-2 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-4 shadow-2xl">
              {navItems.map((item, index) => (
                <MobileNavButton
                  key={item.name}
                  active={location.pathname === item.path}
                  scrolled={scrolled}
                  onClick={() => {
                    window.location.href = item.path;
                    setMobileMenuOpen(false);
                  }}
                >
                  {item.name}
                </MobileNavButton>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

// Updated button components with scrolled prop
const NavButton = ({ children, active, scrolled, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`relative py-2 px-1 transition-colors duration-300 text-lg font-medium ${scrolled
        ? 'text-gray-700 hover:text-orange-600'
        : 'text-white hover:text-yellow-300'
        } ${active ? (scrolled ? 'text-orange-600' : 'text-yellow-300') : ''}`}
    >
      {children}
      <span className={`absolute left-0 bottom-0 w-0 h-0.5 transition-all duration-300 hover:w-full ${active ? "w-full" : ""
        } ${scrolled ? 'bg-orange-600' : 'bg-yellow-300'}`}></span>
    </button>
  );
};

const MobileNavButton = ({ children, active, scrolled, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-300 text-base font-medium ${scrolled
        ? `text-gray-800 hover:bg-gray-100 ${active ? "text-orange-600" : ""}`
        : `text-white hover:bg-yellow-900/30 ${active ? "text-yellow-300" : ""}`
        }`}
    >
      {children}
    </button>
  );
};

export default Header;