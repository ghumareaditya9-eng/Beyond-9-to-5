import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  TrendingUp,
  Bed,
  Utensils,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const ItineraryTimeline = ({ itinerary = [] }) => {
  // All days expanded by default or collapsible
  const [expandedDays, setExpandedDays] = useState({ 0: true, 1: true });

  const toggleDay = (idx) => {
    setExpandedDays(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const expandAll = () => {
    const all = {};
    itinerary.forEach((_, i) => (all[i] = true));
    setExpandedDays(all);
  };

  const collapseAll = () => {
    setExpandedDays({});
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2 border-b border-stone-200">
        <h3 className="font-display font-bold text-2xl text-forest-950">
          Day-Wise Detailed Itinerary
        </h3>
        <div className="space-x-3 text-xs font-semibold">
          <button
            onClick={expandAll}
            className="text-forest-700 hover:text-forest-900 underline"
          >
            Expand All
          </button>
          <span className="text-stone-300">|</span>
          <button
            onClick={collapseAll}
            className="text-stone-500 hover:text-stone-700 underline"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="relative border-l-2 border-emerald-500/40 ml-4 pl-6 space-y-8">
        {itinerary.map((item, idx) => {
          const isOpen = expandedDays[idx];
          return (
            <div key={idx} className="relative group">
              {/* Timeline marker node */}
              <div className="absolute -left-[37px] top-1.5 w-6 h-6 rounded-full bg-forest-900 border-4 border-emerald-400 flex items-center justify-center text-[10px] font-bold text-white shadow-md">
                {item.day}
              </div>

              {/* Day Header Box */}
              <div
                onClick={() => toggleDay(idx)}
                className="cursor-pointer bg-white p-4 rounded-xl shadow-sm border border-stone-200 hover:border-emerald-500/60 transition-all flex items-center justify-between"
              >
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-adventure-orange">
                    Day {item.day}
                  </span>
                  <h4 className="font-display font-bold text-base sm:text-lg text-forest-950 mt-0.5">
                    {item.title}
                  </h4>
                </div>
                <div className="p-1.5 text-stone-400 hover:text-forest-900">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Expandable details */}
              {isOpen && (
                <div className="mt-3 bg-stone-50 p-5 rounded-xl border border-stone-200/80 text-stone-700 text-sm leading-relaxed animate-fadeIn">
                  <p className="mb-4">{item.description}</p>

                  {/* Highlights tag pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-stone-200/60 text-xs">
                    {item.distance && (
                      <div className="flex items-center space-x-1.5 text-stone-600 bg-white p-2 rounded-lg border border-stone-200">
                        <MapPin className="w-3.5 h-3.5 text-adventure-orange shrink-0" />
                        <span className="truncate">{item.distance}</span>
                      </div>
                    )}
                    {item.altitude && (
                      <div className="flex items-center space-x-1.5 text-stone-600 bg-white p-2 rounded-lg border border-stone-200">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{item.altitude}</span>
                      </div>
                    )}
                    {item.stay && (
                      <div className="flex items-center space-x-1.5 text-stone-600 bg-white p-2 rounded-lg border border-stone-200">
                        <Bed className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span className="truncate">{item.stay}</span>
                      </div>
                    )}
                    {item.meals && (
                      <div className="flex items-center space-x-1.5 text-stone-600 bg-white p-2 rounded-lg border border-stone-200">
                        <Utensils className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate">{item.meals}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ItineraryTimeline;
