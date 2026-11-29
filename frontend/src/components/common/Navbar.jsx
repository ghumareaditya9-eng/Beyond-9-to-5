import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Compass,
  Menu,
  X,
  User,
  ShieldCheck,
  Calendar,
  LogOut,
  ChevronDown,
  Instagram,
  PhoneCall,
  Mountain
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const { user, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore Treks', path: '/treks' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Top Banner Bar */}
      <div className="bg-forest-950 text-emerald-100/80 text-xs py-1.5 px-4 hidden md:block border-b border-forest-900/60">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 text-amber-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Escape the Routine. Explore the Extraordinary.</span>
            </span>
            <span className="text-emerald-300/40">|</span>
            <span className="flex items-center space-x-1">
              <PhoneCall className="w-3.5 h-3.5 text-adventure-orange" />
              <span>Helpline: +91 98765 43210</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://www.instagram.com/beyond9to5__/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1 text-emerald-200/90 hover:text-white transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>@beyond9to5__</span>
            </a>
            {isAdmin && (
              <Link
                to="/admin"
                className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-semibold hover:bg-amber-500/30 border border-amber-500/30"
              >
                Admin Panel Active
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-forest-900/95 backdrop-blur-md shadow-lg border-b border-forest-800 text-white py-3'
            : 'bg-forest-900 text-white py-4 border-b border-forest-800/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-forest-800 flex items-center justify-center border border-emerald-400/30 shadow-md group-hover:scale-105 transition-transform">
                <Mountain className="w-6 h-6 text-amber-400" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight leading-none text-white flex items-center">
                  BEYOND <span className="text-adventure-orange ml-1">9 TO 5</span>
                </span>
                <span className="text-[10px] tracking-widest text-emerald-300/80 uppercase font-medium mt-0.5">
                  Maharashtra Sahyadri Treks
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'text-adventure-orange bg-forest-800/70 font-semibold'
                        : 'text-stone-200 hover:text-white hover:bg-forest-800/40'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center space-x-2.5 bg-forest-800/90 hover:bg-forest-800 px-3 py-1.5 rounded-full border border-forest-700 transition"
                  >
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-emerald-400/50"
                    />
                    <span className="text-sm font-medium text-stone-200 max-w-[120px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className="w-4 h-4 text-stone-400" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl py-2 z-50 text-stone-800 border border-stone-200 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="text-xs text-stone-500">Signed in as</p>
                        <p className="text-sm font-bold text-forest-900 truncate">{user.email}</p>
                        {isAdmin && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">
                            Administrator
                          </span>
                        )}
                      </div>

                      <Link
                        to="/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-forest-50 hover:text-forest-800"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                        My Bookings
                      </Link>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-50"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          <ShieldCheck className="w-4 h-4 mr-2 text-amber-600" />
                          Admin Console
                        </Link>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-stone-100 mt-1"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-sm font-medium text-stone-200 hover:text-white px-3 py-2 rounded-lg hover:bg-forest-800/50 transition"
                >
                  Login
                </Link>
              )}

              <Link
                to="/treks"
                className="bg-adventure-orange hover:bg-adventure-orange-hover text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center space-x-1.5"
              >
                <Compass className="w-4 h-4" />
                <span>Book Now</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center space-x-2">
              <Link
                to="/treks"
                className="bg-adventure-orange text-white text-xs font-semibold px-3 py-1.5 rounded-md"
              >
                Book Now
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-forest-800 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-forest-950/95 border-b border-forest-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === link.path
                    ? 'text-adventure-orange bg-forest-900'
                    : 'text-stone-300 hover:text-white hover:bg-forest-900'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-3 border-t border-forest-800 space-y-2">
              {user ? (
                <>
                  <div className="px-3 py-2 flex items-center space-x-3">
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-stone-400">{user.email}</p>
                    </div>
                  </div>
                  <Link
                    to="/dashboard"
                    className="block px-3 py-2 text-sm text-stone-300 hover:text-white hover:bg-forest-900 rounded"
                  >
                    My Bookings
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="block px-3 py-2 text-sm text-amber-400 font-semibold hover:bg-forest-900 rounded"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-forest-900 rounded"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2 pt-2">
                  <Link
                    to="/login"
                    className="w-full text-center py-2 text-sm font-medium text-stone-200 border border-forest-700 rounded-lg hover:bg-forest-800"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="w-full text-center py-2 text-sm font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-600"
                  >
                    Create Free Account
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
