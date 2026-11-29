import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mountain,
  Compass,
  ShieldCheck,
  Heart,
  Users,
  Instagram,
  ArrowRight,
  Target,
  Sparkles
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="bg-forest-950 text-white py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest block mb-3">
            Our Story & Mission
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-tight max-w-4xl mx-auto">
            We Built BEYOND 9 TO 5 For Those Who Refuse To Settle For Screen Time Alone
          </h1>
          <p className="mt-6 text-stone-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            "Escape the Routine. Explore the Extraordinary." — A trekking collective engineered to liberate ambitious minds and return them to the pure magic of the mountains.
          </p>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-600/10 blur-[100px] pointer-events-none"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 space-y-16">
        {/* The Why Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-elevated border border-stone-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold text-adventure-orange uppercase tracking-wider block mb-2">
                The Inception
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest-950 leading-snug">
                Born From The Burnout Of Modern Tech & Corporate Life
              </h2>
              <p className="text-stone-600 text-sm mt-4 leading-relaxed">
                Most trekking companies treat people like numbers on a conveyor belt. Massive 40-person herds, impersonal leads, and rigid timelines.
              </p>
              <p className="text-stone-600 text-sm mt-3 leading-relaxed">
                At <strong>BEYOND 9 TO 5</strong>, we set out to build an intimate, authentic community. We design our itineraries specifically around working professionals’ calendars so you don’t have to burn endless annual leave to explore the wild summits, ancient forts, and waterfalls of Maharashtra's Sahyadri ranges.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg h-72">
              <img
                src="https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=800&q=80"
                alt="Beyond 9 to 5 Community"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Three Core Tenets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-stone-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-forest-100 text-forest-900 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-forest-800" />
            </div>
            <h3 className="font-bold text-lg text-forest-950 mb-2">Uncompromised Safety</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Every trek leader is a certified mountaineer with extensive Sahyadri terrain experience, first aid readiness, and specialized technical rock equipment.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-adventure-orange" />
            </div>
            <h3 className="font-bold text-lg text-forest-950 mb-2">Intimate Group Chemistry</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              We strictly cap our group sizes at 16 to 25 adventurers. You arrive as individual travelers and leave with lifelong bonds and hiking companions.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-emerald-700" />
            </div>
            <h3 className="font-bold text-lg text-forest-950 mb-2">Leave No Trace (LNT)</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              The Sahyadris and historic forts are our sacred heritage. We strictly carry all plastic and waste back down the mountain and sponsor local trail cleanups.
            </p>
          </div>
        </div>

        {/* Instagram Community Banner */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-950 text-white rounded-3xl p-8 sm:p-10 border border-forest-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start space-x-2 text-pink-400 font-bold text-xs uppercase tracking-wider">
              <Instagram className="w-4 h-4" />
              <span>Connect On Instagram</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              Join Our 15,000+ Explorer Community
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-md">
              Follow our daily summit push updates, campsite stories, and behind-the-scenes reels on Instagram: <strong className="text-white">@beyond9to5__</strong>
            </p>
          </div>

          <a
            href="https://www.instagram.com/beyond9to5__/"
            target="_blank"
            rel="noreferrer"
            className="bg-white hover:bg-stone-100 text-forest-950 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md transition shrink-0 flex items-center space-x-2"
          >
            <span>Follow @beyond9to5__</span>
            <ArrowRight className="w-4 h-4 text-adventure-orange" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
