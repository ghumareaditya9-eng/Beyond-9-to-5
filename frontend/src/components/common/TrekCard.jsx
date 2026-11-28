import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Mountain,
  Users,
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

const TrekCard = ({ trek }) => {
  // Find first available batch
  const upcomingBatch = trek.batches?.find(b => b.status !== 'sold_out') || trek.batches?.[0];
  const remainingSlots = upcomingBatch ? upcomingBatch.totalSlots - upcomingBatch.bookedSlots : 0;

  // Format batch date
  const formatBatchDate = (d) => {
    if (!d) return 'Upcoming';
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  // Difficulty badge styling
  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Easy to Moderate':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'Moderate':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Moderate to Difficult':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Difficult':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-300';
    }
  };

  // Slot badge
  const getSlotBadge = () => {
    if (!upcomingBatch) return null;
    if (upcomingBatch.status === 'sold_out' || remainingSlots <= 0) {
      return (
        <span className="bg-red-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
          Sold Out
        </span>
      );
    }
    if (upcomingBatch.status === 'filling_fast' || remainingSlots <= 5) {
      return (
        <span className="bg-amber-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center space-x-1 animate-pulse">
          <TrendingUp className="w-3 h-3" />
          <span>Only {remainingSlots} slots left!</span>
        </span>
      );
    }
    return (
      <span className="bg-emerald-600 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
        {remainingSlots} slots open
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 border border-stone-200/80 flex flex-col group h-full">
      {/* Image Container with Badges */}
      <div className="relative h-56 overflow-hidden bg-stone-100">
        <img
          src={trek.images?.[0] || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'}
          alt={trek.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {trek.isFeatured && (
            <span className="bg-forest-900/90 backdrop-blur-sm text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 border border-amber-400/30">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Featured</span>
            </span>
          )}
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getDifficultyColor(trek.difficulty)}`}>
            {trek.difficulty}
          </span>
        </div>

        {/* Slot status top right */}
        <div className="absolute top-3 right-3">
          {getSlotBadge()}
        </div>

        {/* Bottom image overlay with Altitude & Duration */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-transparent p-3 pt-6 flex justify-between items-end text-white text-xs">
          <span className="flex items-center space-x-1 font-medium text-emerald-200">
            <Clock className="w-3.5 h-3.5" />
            <span>{trek.durationDays}D / {trek.durationNights}N</span>
          </span>
          <span className="flex items-center space-x-1 font-semibold text-amber-300">
            <Mountain className="w-3.5 h-3.5" />
            <span>{trek.altitude}</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Destination */}
          <div className="flex items-center space-x-1 text-xs text-stone-500 mb-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-adventure-orange shrink-0" />
            <span className="truncate">{trek.destination}</span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg text-forest-900 group-hover:text-forest-700 transition-colors line-clamp-1 mb-2">
            {trek.title}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
            {trek.tagline || trek.overview}
          </p>
        </div>

        <div>
          {/* Upcoming Batch Date info */}
          {upcomingBatch && (
            <div className="bg-stone-50 rounded-xl p-2.5 mb-4 border border-stone-100 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-stone-700">
                <Calendar className="w-3.5 h-3.5 text-forest-600 shrink-0" />
                <span>Next Departure:</span>
              </div>
              <span className="font-bold text-forest-900">
                {formatBatchDate(upcomingBatch.startDate)} - {formatBatchDate(upcomingBatch.endDate)}
              </span>
            </div>
          )}

          {/* Pricing & CTA */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-xs text-stone-500 font-medium">From</span>
                <span className="font-display font-extrabold text-xl text-forest-900">
                  ₹{trek.price?.toLocaleString('en-IN')}
                </span>
                {trek.originalPrice > trek.price && (
                  <span className="text-xs text-stone-400 line-through">
                    ₹{trek.originalPrice?.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-stone-400 font-medium block">per traveler + GST</span>
            </div>

            <Link
              to={`/treks/${trek.slug}`}
              className="inline-flex items-center space-x-1.5 bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm group-hover:bg-adventure-orange group-hover:text-white"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrekCard;
