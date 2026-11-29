import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TrekCard from '../components/common/TrekCard';
import api from '../services/api';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Compass,
  ArrowUpDown,
  RefreshCw
} from 'lucide-react';

const ExploreTreksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || 'All');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || 'All');
  const [durationDays, setDurationDays] = useState(searchParams.get('durationDays') || 'All');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '20000');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'featured');

  const [treks, setTreks] = useState([]);
  const [availableDestinations, setAvailableDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state with URL
  useEffect(() => {
    fetchTreks();
  }, [searchParams]);

  const fetchTreks = async () => {
    setLoading(true);
    try {
      const queryString = searchParams.toString();
      const res = await api.get(`/treks?${queryString}`);
      if (res.data.success) {
        setTreks(res.data.treks);
        if (res.data.availableDestinations?.length) {
          setAvailableDestinations(res.data.availableDestinations);
        }
      }
    } catch (err) {
      console.error('Error fetching treks:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (destination !== 'All') params.set('destination', destination);
    if (difficulty !== 'All') params.set('difficulty', difficulty);
    if (durationDays !== 'All') params.set('durationDays', durationDays);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (sortBy) params.set('sortBy', sortBy);

    setSearchParams(params);
    setMobileFilterOpen(false);
  };

  const resetFilters = () => {
    setSearch('');
    setDestination('All');
    setDifficulty('All');
    setDurationDays('All');
    setMaxPrice('20000');
    setSortBy('featured');
    setSearchParams(new URLSearchParams());
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    applyFilters();
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Banner Header */}
        <div className="bg-forest-900 rounded-3xl p-8 sm:p-12 text-white mb-10 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-widest block mb-2">
              Maharashtra Sahyadri Expeditions
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
              Explore Maharashtra with Beyond 9 to 5
            </h1>
            <p className="mt-3 text-stone-300 text-sm sm:text-base leading-relaxed">
              Browse through certified Sahyadri fort ascents, secret waterfall trails, night sunrise peaks, and canyon descents. Convenient weekend departures from Pune and Mumbai.
            </p>
          </div>
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10 pointer-events-none">
            <Compass className="w-96 h-96 text-white" />
          </div>
        </div>

        {/* Search Bar & Mobile Filter Trigger */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 mb-8">
          <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3 items-center">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by Maharashtra fort name or region (e.g., Harishchandragad, Kalsubai, Pune)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-stone-50 rounded-xl text-sm border border-stone-200 focus:outline-none focus:border-forest-700 font-medium"
              />
            </div>

            <div className="flex w-full md:w-auto space-x-2">
              <button
                type="submit"
                className="flex-1 md:flex-none bg-forest-900 hover:bg-forest-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition"
              >
                Search
              </button>

              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="md:hidden bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-1.5"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>
            </div>
          </form>
        </div>

        {/* Main Content Layout (Sidebar Filters + Results Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className={`lg:block ${mobileFilterOpen ? 'block' : 'hidden'} lg:col-span-1`}>
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm sticky top-24 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <h3 className="font-display font-bold text-base text-forest-950 flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-adventure-orange" />
                  <span>Filter Treks</span>
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-xs text-stone-500 hover:text-forest-900 flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Destination Filter */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Maharashtra Region
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium p-2.5 text-stone-800 focus:outline-none"
                >
                  <option value="All">All Maharashtra Regions</option>
                  <option value="Pune">Pune Region</option>
                  <option value="Ahmednagar">Ahmednagar Region</option>
                  <option value="Nashik">Nashik / Igatpuri Region</option>
                  <option value="Raigad">Raigad & Tamhini Ghat</option>
                  <option value="Lonavala">Lonavala & Khandala</option>
                  <option value="Bhandardara">Bhandardara Region</option>
                  <option value="Satara">Satara Region</option>
                </select>
              </div>

              {/* Difficulty Level Filter */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Difficulty Grade
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium p-2.5 text-stone-800 focus:outline-none"
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy (Beginners)</option>
                  <option value="Easy to Moderate">Easy to Moderate</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Moderate to Difficult">Moderate to Difficult</option>
                  <option value="Difficult">Difficult</option>
                </select>
              </div>

              {/* Duration Filter */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Duration (Days)
                </label>
                <select
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium p-2.5 text-stone-800 focus:outline-none"
                >
                  <option value="All">Any Duration</option>
                  <option value="weekend">Weekend (2 - 3 Days)</option>
                  <option value="short">Short Expeditions (4 - 5 Days)</option>
                  <option value="long">Long Treks (6+ Days)</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-stone-700 uppercase">
                    Max Price
                  </label>
                  <span className="text-xs font-bold text-forest-900">
                    ₹{Number(maxPrice).toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="20000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full accent-forest-700 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                  <span>₹2,000</span>
                  <span>₹20,000</span>
                </div>
              </div>

              {/* Apply Filters Button */}
              <button
                onClick={applyFilters}
                className="w-full bg-forest-900 hover:bg-forest-800 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            {/* Top Toolbar (Count & Sort) */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200 mb-6 flex flex-col sm:flex-row justify-between items-center text-xs">
              <span className="text-stone-600 font-medium mb-3 sm:mb-0">
                Showing <strong className="text-forest-950 font-bold">{treks.length}</strong> adventure plans available
              </span>

              <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
                <span className="text-stone-500 font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    const params = new URLSearchParams(searchParams);
                    params.set('sortBy', e.target.value);
                    setSearchParams(params);
                  }}
                  className="bg-stone-50 border border-stone-200 rounded-lg py-1 px-2 text-stone-800 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="duration_asc">Duration: Shortest First</option>
                  <option value="duration_desc">Duration: Longest First</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Treks Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="bg-white rounded-2xl h-96 animate-pulse p-4 border border-stone-200">
                    <div className="bg-stone-200 h-52 rounded-xl mb-4"></div>
                    <div className="bg-stone-200 h-5 w-3/4 rounded mb-2"></div>
                    <div className="bg-stone-200 h-4 w-1/2 rounded mb-4"></div>
                  </div>
                ))}
              </div>
            ) : treks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {treks.map((trek) => (
                  <TrekCard key={trek._id} trek={trek} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-stone-200">
                <Compass className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <h3 className="font-display font-bold text-lg text-forest-950 mb-1">
                  No Treks Match Your Selected Criteria
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto mb-6">
                  Try clearing some filters or searching with a different destination name.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-adventure-orange hover:bg-adventure-orange-hover text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreTreksPage;
