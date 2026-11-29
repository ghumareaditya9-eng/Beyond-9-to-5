import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mountain,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Shield,
  HeartHandshake,
  Award,
  ArrowRight
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-forest-950 text-stone-300 pt-16 pb-8 border-t border-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Promise Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-forest-800/80">
          <div className="flex items-center space-x-4 bg-forest-900/60 p-4 rounded-xl border border-forest-800">
            <div className="w-12 h-12 rounded-lg bg-emerald-900/60 text-emerald-400 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Certified Mountain Safety</h4>
              <p className="text-xs text-stone-400 mt-0.5">NIM/HMI certified mountain leaders & medical safety kits.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-forest-900/60 p-4 rounded-xl border border-forest-800">
            <div className="w-12 h-12 rounded-lg bg-adventure-orange/20 text-adventure-orange flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Escaping the 9-to-5</h4>
              <p className="text-xs text-stone-400 mt-0.5">Curated weekend & Himalayan escapes for ambitious professionals.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-forest-900/60 p-4 rounded-xl border border-forest-800">
            <div className="w-12 h-12 rounded-lg bg-emerald-900/60 text-emerald-400 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Eco-Conscious Wilderness</h4>
              <p className="text-xs text-stone-400 mt-0.5">Strict Leave No Trace (LNT) ethics to preserve pure Himalayan trails.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-forest-900">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-forest-800 flex items-center justify-center border border-emerald-400/30">
                <Mountain className="w-6 h-6 text-amber-400" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                BEYOND <span className="text-adventure-orange">9 TO 5</span>
              </span>
            </Link>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              <strong className="text-stone-200">Escape the Routine. Explore the Extraordinary.</strong><br />
              We build premier trekking expeditions and weekend escapes crafted to help you unplug from your desk and reconnect with the wild summits of the Sahyadris in Maharashtra.
            </p>

            {/* Official Instagram Box */}
            <div className="pt-2">
              <a
                href="https://www.instagram.com/beyond9to5__/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-orange-900/40 hover:from-purple-800/60 hover:to-orange-800/60 border border-pink-500/30 text-white text-xs font-semibold shadow-inner transition group"
              >
                <Instagram className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                <span>Follow our community on Instagram: <strong>@beyond9to5__</strong></span>
                <ArrowRight className="w-3.5 h-3.5 text-pink-300 ml-1" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-adventure-orange pl-2.5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/treks" className="hover:text-emerald-400 transition-colors">Maharashtra Treks</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">About Beyond 9 to 5</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-emerald-400 transition-colors">Instagram Community Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact Trek Leaders</Link>
              </li>
            </ul>
          </div>

          {/* Popular Maharashtra Sahyadri Treks */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Popular Treks
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/treks/harishchandragad-kokankada-cliff-trek" className="hover:text-amber-400 transition-colors">
                  Harishchandragad & Kokankada
                </Link>
              </li>
              <li>
                <Link to="/treks/kalsubai-peak-highest-point-maharashtra" className="hover:text-amber-400 transition-colors">
                  Kalsubai Peak (5,400 ft)
                </Link>
              </li>
              <li>
                <Link to="/treks/devkund-secret-waterfall-trail-trek" className="hover:text-amber-400 transition-colors">
                  Devkund Secret Waterfall
                </Link>
              </li>
              <li>
                <Link to="/treks/rajmachi-fort-kondane-caves-weekend-camp" className="hover:text-amber-400 transition-colors">
                  Rajmachi Fort & Camping
                </Link>
              </li>
              <li>
                <Link to="/treks/sandhan-valley-canyon-trek-rappelling" className="hover:text-amber-400 transition-colors">
                  Sandhan Valley Canyon
                </Link>
              </li>
              <li>
                <Link to="/treks/torna-fort-prachandagad-monsoon-trek" className="hover:text-amber-400 transition-colors">
                  Torna Fort (Prachandagad)
                </Link>
              </li>
            </ul>
          </div>

          {/* Basecamp Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2.5">
              Basecamp Contact
            </h3>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>BEYOND 9 TO 5 Adventures, Pune (FC Road / Wakad) & Mumbai (Dadar / Thane) Operational Hubs, Maharashtra</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 98765 43210 / +91 98123 45678</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>expeditions@beyond9to5.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} BEYOND 9 TO 5. All rights reserved. Built with modern MERN stack.</p>
          <div className="flex space-x-6">
            <Link to="/treks" className="hover:text-stone-300">Terms of Booking</Link>
            <Link to="/treks" className="hover:text-stone-300">Cancellation Policy</Link>
            <Link to="/contact" className="hover:text-stone-300">Safety Protocols</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
