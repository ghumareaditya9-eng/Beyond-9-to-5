import React, { useState, useEffect } from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import api from '../../services/api';

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await api.get('/content/testimonials');
        if (res.data.success) {
          setTestimonials(res.data.testimonials);
        }
      } catch (err) {
        console.error('Failed to load testimonials:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <section className="py-24 bg-adventure-offwhite relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-forest-700 font-bold text-xs uppercase tracking-wider block mb-2">
            Verified Explorer Stories
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest-950">
            Real Stories From The Summit
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Hear from software engineers, consultants, designers, and managers who traded desk burnout for mountain serenity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item._id}
              className="bg-white p-7 rounded-2xl shadow-card border border-stone-200/80 flex flex-col justify-between hover:shadow-elevated transition-all duration-300 relative"
            >
              <Quote className="w-8 h-8 text-forest-100 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4 text-amber-400">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author & Trek info */}
              <div className="pt-4 border-t border-stone-100 flex items-center space-x-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500/30"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1">
                    <h4 className="font-bold text-sm text-forest-950 truncate">{item.name}</h4>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </div>
                  <p className="text-[11px] text-stone-500 truncate">{item.designation}</p>
                  <span className="inline-block mt-0.5 text-[10px] font-semibold text-adventure-orange">
                    Trek: {item.trekName}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
