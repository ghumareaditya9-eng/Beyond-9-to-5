import React from 'react';
import {
  ShieldCheck,
  Briefcase,
  Users,
  Utensils,
  Leaf,
  CheckCircle2,
  Mountain
} from 'lucide-react';

const WhyChooseUs = () => {
  const pillars = [
    {
      icon: Briefcase,
      title: 'Crafted For The 9-to-5 Escape',
      description: 'Our itineraries are specifically timed so you take minimum leave from work while maximizing deep mountain immersion and full mental reset.'
    },
    {
      icon: ShieldCheck,
      title: 'Certified Mountain Leaders',
      description: 'Led exclusively by certified mountaineers (NIM / HMI alumni) equipped with high-altitude pulse oximeters, oxygen cylinders, and wilderness first aid.'
    },
    {
      icon: Users,
      title: 'Tight-Knit Small Batches',
      description: 'We cap our groups at 16 to 18 adventurers. No chaotic crowds—just high-energy professionals, startup founders, and creators forging real bonds.'
    },
    {
      icon: Utensils,
      title: 'Nutritious Hot Trail Meals',
      description: 'Freshly prepared vegetarian feasts, high-energy mountain soups, and warm desserts at 12,000 ft to keep your stamina peak every day.'
    },
    {
      icon: Leaf,
      title: 'Leave No Trace (LNT) Ethics',
      description: 'We practice strict green trekking guidelines. We carry our waste back and organize cleanup drives on every Himalayan pass we cross.'
    },
    {
      icon: Mountain,
      title: 'Premium 4-Season Gear',
      description: 'Tested dome tents, fleece-lined sleeping bags rated down to -10°C, and technical snow microspikes provided without extra rental hassle.'
    }
  ];

  return (
    <section className="py-24 bg-forest-900 text-white relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-800/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-adventure-orange/10 blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-amber-300 font-bold text-xs uppercase tracking-widest mb-3">
            <CheckCircle2 className="w-4 h-4 text-adventure-orange" />
            <span>The Beyond 9 to 5 Difference</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
            Why Professionals Trek With Us
          </h2>
          <p className="mt-4 text-stone-300 text-sm sm:text-base leading-relaxed">
            We understand the toll of relentless corporate screen time. We designed Beyond 9 to 5 as the antidote: authentic, safe, and exhilarating high-altitude expeditions.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-forest-950/60 p-8 rounded-2xl border border-forest-800 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-800 text-amber-400 group-hover:bg-adventure-orange group-hover:text-white flex items-center justify-center transition-colors mb-6 shadow-inner">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
