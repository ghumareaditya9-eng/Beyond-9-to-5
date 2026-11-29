import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TrekCard from '../common/TrekCard';
import api from '../../services/api';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

const FeaturedTreks = () => {
  const [treks, setTreks] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTreks = async () => {
      try {
        const res = await api.get('/treks');
        if (res.data.success) {
          setTreks(res.data.treks);
        }
      } catch (err) {
        console.error('Failed to load featured treks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTreks();
  }, []);

  // Filter based on selected tab
  const filteredTreks = treks.filter((trek) => {
    const title = trek.title.toLowerCase();
    if (activeTab === 'forts') return title.includes('fort') || title.includes('gad');
    if (activeTab === 'waterfalls') return title.includes('waterfall') || title.includes('valley') || title.includes('devkund');
    if (activeTab === 'summits') return title.includes('peak') || title.includes('kalsubai') || title.includes('kokankada');
    return true; // 'all'
  });

  return (
    <section className="py-20 bg-adventure-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-adventure-orange" />
              <span>Handcrafted Sahyadri Expeditions</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest-950 tracking-tight">
              Upcoming Maharashtra Treks
            </h2>
            <p className="text-stone-600 text-sm mt-2 max-w-xl">
              Escape the 9-to-5 desk trap with our curated Sahyadri fort ascents, secret jungle lagoons, and overnight plateau camps from Pune & Mumbai.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Maharashtra Treks' },
              { id: 'forts', label: 'Historic Forts' },
              { id: 'waterfalls', label: 'Waterfalls & Canyons' },
              { id: 'summits', label: 'Night & Sunrise Peaks' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-forest-900 text-white shadow-md'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Treks Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-96 animate-pulse p-4 border border-stone-200">
                <div className="bg-stone-200 h-52 rounded-xl mb-4"></div>
                <div className="bg-stone-200 h-5 w-3/4 rounded mb-2"></div>
                <div className="bg-stone-200 h-4 w-1/2 rounded mb-4"></div>
                <div className="bg-stone-200 h-8 rounded"></div>
              </div>
            ))}
          </div>
        ) : filteredTreks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreks.slice(0, 6).map((trek) => (
              <TrekCard key={trek._id} trek={trek} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-500 text-sm">No treks currently listed in this category.</p>
          </div>
        )}

        {/* View All Button */}
        <div className="mt-14 text-center">
          <Link
            to="/treks"
            className="inline-flex items-center space-x-2 bg-forest-900 hover:bg-forest-800 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <span>View All Available Departures</span>
            <ArrowRight className="w-4 h-4 text-adventure-orange" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTreks;
