import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Compass,
  Search,
  MapPin,
  Calendar,
  Mountain,
  ShieldCheck,
  Star,
  Users,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const HeroSection = () => {
  const [searchDestination, setSearchDestination] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDestination) params.set('search', searchDestination);
    if (selectedDifficulty !== 'All') params.set('difficulty', selectedDifficulty);
    if (selectedDuration !== 'All') params.set('durationDays', selectedDuration);

    navigate(`/treks?${params.toString()}`);
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-forest-950 overflow-hidden">
      {/* Background Mountain Photo with layered dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
          alt="Majestic Himalayas Beyond 9 to 5"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-forest-900/40"></div>
        <div className="absolute inset-0 bg-radial-gradient"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Sub-tag Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-forest-800/80 backdrop-blur-md border border-emerald-400/30 text-amber-300 text-xs sm:text-sm font-semibold mb-6 shadow-lg">
          <Sparkles className="w-4 h-4 text-adventure-orange" />
          <span>Explore Maharashtra with Beyond 9 to 5 • Discover the Sahyadris</span>
        </div>

        {/* Main Title */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-tight sm:leading-none mb-6">
          BEYOND <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-adventure-orange to-orange-500">9 TO 5</span>
        </h1>

        {/* Tagline */}
        <p className="font-sans font-medium text-lg sm:text-2xl text-stone-200 max-w-3xl leading-relaxed mb-8">
          Escape the Routine. <span className="text-amber-300 font-semibold">Explore the Extraordinary.</span>
        </p>

        <p className="text-sm sm:text-base text-stone-300/90 max-w-2xl mb-10 leading-relaxed font-light">
          Swap endless work deadlines for raw Sahyadri mountain peaks and spreadsheets for campfire skies. Discover certified Maharashtra fort treks, secret waterfall trails, and weekend escapes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <Link
            to="/treks"
            className="bg-adventure-orange hover:bg-adventure-orange-hover text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-200 flex items-center space-x-2 group text-base"
          >
            <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform" />
            <span>Explore Maharashtra Treks</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/gallery"
            className="bg-forest-900/80 hover:bg-forest-800 text-white border border-forest-700/80 font-bold px-7 py-3.5 rounded-xl backdrop-blur-md transition-all duration-200 text-base"
          >
            Sahyadri Community Feed
          </Link>
        </div>

        {/* Search Widget Box */}
        <div className="w-full max-w-4xl bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-2xl border border-stone-200/80 text-left">
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
            {/* Destination Input */}
            <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
              <MapPin className="w-5 h-5 text-forest-700 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-stone-500 uppercase">Region / Fort</label>
                <input
                  type="text"
                  placeholder="e.g. Harishchandragad, Kalsubai..."
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  className="w-full bg-transparent text-sm text-forest-950 font-semibold focus:outline-none placeholder:text-stone-400 placeholder:font-normal"
                />
              </div>
            </div>

            {/* Difficulty Dropdown */}
            <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
              <Mountain className="w-5 h-5 text-forest-700 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-stone-500 uppercase">Difficulty</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-transparent text-sm text-forest-950 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="All">All Grades</option>
                  <option value="Easy">Easy (Weekend)</option>
                  <option value="Easy to Moderate">Easy to Moderate</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Moderate to Difficult">Moderate to Difficult</option>
                  <option value="Difficult">Difficult</option>
                </select>
              </div>
            </div>

            {/* Duration Dropdown */}
            <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
              <Calendar className="w-5 h-5 text-forest-700 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-stone-500 uppercase">Duration</label>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="w-full bg-transparent text-sm text-forest-950 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="All">Any Duration</option>
                  <option value="weekend">Weekend (2-3 Days)</option>
                  <option value="short">Short Trek (4-5 Days)</option>
                  <option value="long">Expedition (6+ Days)</option>
                </select>
              </div>
            </div>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="w-full h-full bg-forest-900 hover:bg-forest-800 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition shadow-md hover:shadow-lg"
            >
              <Search className="w-4 h-4 text-adventure-orange" />
              <span>Search Treks</span>
            </button>
          </form>
        </div>

        {/* Quick Social Proof Counters */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-stone-300 text-xs sm:text-sm">
          <div className="flex items-center space-x-2 justify-center">
            <Users className="w-4 h-4 text-adventure-orange" />
            <span><strong className="text-white font-bold">12,500+</strong> Adventurers</span>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span><strong className="text-white font-bold">4.9/5</strong> Rating (850+ reviews)</span>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span><strong className="text-white font-bold">100%</strong> Certified Leaders</span>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <Mountain className="w-4 h-4 text-amber-300" />
            <span><strong className="text-white font-bold">0%</strong> Corporate Stress</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
