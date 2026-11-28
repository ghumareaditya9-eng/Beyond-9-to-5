import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import ItineraryTimeline from '../components/trek/ItineraryTimeline';
import InclusionsExclusions from '../components/trek/InclusionsExclusions';
import ThingsToCarry from '../components/trek/ThingsToCarry';
import BookingWidget from '../components/trek/BookingWidget';
import TrekCard from '../components/common/TrekCard';
import {
  Mountain,
  MapPin,
  Clock,
  Compass,
  Users,
  Calendar,
  AlertTriangle,
  FileText,
  Star,
  CheckCircle2,
  ChevronRight,
  Shield,
  Share2
} from 'lucide-react';

const TrekDetailsPage = () => {
  const { slug } = useParams();
  const [trek, setTrek] = useState(null);
  const [relatedTreks, setRelatedTreks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('itinerary');

  useEffect(() => {
    const fetchTrek = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const res = await api.get(`/treks/${slug}`);
        if (res.data.success) {
          setTrek(res.data.trek);
          setRelatedTreks(res.data.relatedTreks || []);
          setSelectedImageIndex(0);
        }
      } catch (err) {
        console.error('Failed to load trek details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrek();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 py-20 flex justify-center items-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-forest-800 border-t-adventure-orange rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-semibold text-stone-600">Loading expedition details...</p>
        </div>
      </div>
    );
  }

  if (!trek) {
    return (
      <div className="min-h-screen bg-stone-50 py-20 text-center">
        <h2 className="font-display font-bold text-2xl text-forest-950">Trek Not Found</h2>
        <p className="text-stone-500 text-sm mt-2 mb-6">The trek you are looking for does not exist or has been moved.</p>
        <Link to="/treks" className="bg-forest-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm">
          Browse All Treks
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Breadcrumb Nav */}
      <div className="bg-white border-b border-stone-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2 text-xs text-stone-500">
          <Link to="/" className="hover:text-forest-900">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/treks" className="hover:text-forest-900">Treks</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-forest-950 font-semibold truncate max-w-xs">{trek.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Trek Title & Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="bg-forest-900 text-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                <Mountain className="w-3.5 h-3.5" />
                <span>{trek.difficulty}</span>
              </span>
              <span className="flex items-center space-x-1 text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-adventure-orange" />
                <span>{trek.destination}, {trek.state}</span>
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-forest-950 tracking-tight leading-tight">
              {trek.title}
            </h1>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
              {trek.tagline}
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <div className="bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
              <div className="flex items-center justify-center space-x-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{trek.rating || 4.9}</span>
              </div>
              <span className="text-[10px] text-stone-400 block font-medium">
                {trek.totalReviews || 45} Explorer Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          {/* Main Large Image */}
          <div className="md:col-span-3 h-80 sm:h-[460px] rounded-2xl overflow-hidden bg-stone-900 shadow-md relative">
            <img
              src={trek.images?.[selectedImageIndex] || trek.images?.[0]}
              alt={trek.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute bottom-4 left-4 bg-forest-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-medium border border-white/20">
              Photo {selectedImageIndex + 1} of {trek.images?.length || 1}
            </div>
          </div>

          {/* Thumbnails Column */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[460px]">
            {trek.images?.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative w-24 h-20 md:w-full md:h-24 rounded-xl overflow-hidden cursor-pointer shrink-0 border-2 transition-all ${
                  selectedImageIndex === idx ? 'border-adventure-orange scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${trek.title} ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Key Quick Specs Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-4 bg-white rounded-2xl border border-stone-200 shadow-sm mb-12">
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Altitude</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Mountain className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{trek.altitude}</span>
            </div>
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Duration</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{trek.durationDays}D / {trek.durationNights}N</span>
            </div>
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Distance</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Compass className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{trek.trekDistance || '24 km'}</span>
            </div>
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Best Season</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{trek.bestSeason || 'Year Round'}</span>
            </div>
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Max Group</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Users className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{trek.maxGroupSize || 18} Hikers</span>
            </div>
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Age Range</span>
            <div className="flex items-center space-x-1.5 mt-1 font-bold text-xs sm:text-sm text-forest-950">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{trek.ageLimit || '10 - 55 yrs'}</span>
            </div>
          </div>
        </div>

        {/* Content Tabs & Sticky Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Details (Left 2 cols) */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview & Highlights */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
              <h3 className="font-display font-bold text-2xl text-forest-950 mb-4">
                Expedition Overview
              </h3>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-6">
                {trek.overview}
              </p>

              {/* Starting & Ending point note */}
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 mb-6 flex items-start space-x-3 text-xs sm:text-sm text-stone-700">
                <MapPin className="w-5 h-5 text-adventure-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-forest-950 font-bold block">Pickup & Drop Basecamp:</strong>
                  <span>{trek.pickupDropLocation || 'Dehradun / Rishikesh Hub'}</span>
                </div>
              </div>

              {/* Highlights Bullet List */}
              {trek.highlights?.length > 0 && (
                <div>
                  <h4 className="font-bold text-base text-forest-950 mb-3">Trek Highlights</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {trek.highlights.map((h, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Day-by-Day Itinerary Component */}
            <ItineraryTimeline itinerary={trek.itinerary} />

            {/* Inclusions & Exclusions */}
            <div>
              <h3 className="font-display font-bold text-2xl text-forest-950 mb-4">
                Cost Inclusions & Exclusions
              </h3>
              <InclusionsExclusions
                inclusions={trek.inclusions}
                exclusions={trek.exclusions}
              />
            </div>

            {/* Things to Carry */}
            <ThingsToCarry thingsToCarry={trek.thingsToCarry} />

            {/* Important Instructions & Cancellation Policy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Instructions */}
              <div className="bg-amber-50/60 p-6 rounded-2xl border border-amber-200">
                <h4 className="font-bold text-base text-amber-950 flex items-center space-x-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>Important Guidelines</span>
                </h4>
                <ul className="space-y-2 text-xs text-amber-900 leading-relaxed">
                  {trek.importantInstructions?.map((ins, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{ins}</span>
                    </li>
                  ))}
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>Alcohol and smoking strictly banned throughout the expedition.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>Fitness requirement: Ability to jog 4 km in under 30 minutes.</span>
                  </li>
                </ul>
              </div>

              {/* Cancellation Policy */}
              <div className="bg-stone-100 p-6 rounded-2xl border border-stone-200">
                <h4 className="font-bold text-base text-forest-950 flex items-center space-x-2 mb-3">
                  <FileText className="w-5 h-5 text-forest-700" />
                  <span>Cancellation & Refund Policy</span>
                </h4>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {trek.cancellationPolicy || '100% refund up to 15 days before trek start date. 50% refund between 7-14 days. Non-refundable within 7 days of departure.'}
                </p>
                <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] text-stone-500">
                  Rescheduling to another available batch within 6 months is free if informed 10 days in advance.
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Booking Widget (Right 1 col) */}
          <div className="lg:col-span-1">
            <BookingWidget trek={trek} />
          </div>
        </div>

        {/* Related Treks Section */}
        {relatedTreks.length > 0 && (
          <div className="mt-20 pt-12 border-t border-stone-200">
            <h3 className="font-display font-bold text-2xl text-forest-950 mb-6">
              You Might Also Like
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTreks.map((t) => (
                <TrekCard key={t._id} trek={t} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrekDetailsPage;
