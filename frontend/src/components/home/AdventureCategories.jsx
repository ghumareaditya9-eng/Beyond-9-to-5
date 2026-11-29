import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Compass, Shield, Flame, ArrowUpRight, Waves } from 'lucide-react';

const AdventureCategories = () => {
  const categories = [
    {
      title: 'Historic Sahyadri Forts',
      subtitle: 'Ancient stone ramparts & Maratha history',
      image: 'https://images.unsplash.com/photo-1626014303757-6466336e890a?auto=format&fit=crop&w=600&q=80',
      icon: Shield,
      link: '/treks?search=Fort',
      count: 'Harishchandragad, Torna, Rajmachi'
    },
    {
      title: 'Highest Peaks & Night Summits',
      subtitle: 'Climb under stars for breathtaking sunrises',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      icon: Mountain,
      link: '/treks?difficulty=Moderate',
      count: 'Kalsubai (5,400 ft), Kokankada'
    },
    {
      title: 'Secret Waterfalls & Canyons',
      subtitle: 'Turquoise plunge lagoons & canyon descents',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
      icon: Waves,
      link: '/treks?search=Waterfall',
      count: 'Devkund Waterfall, Sandhan Valley'
    },
    {
      title: 'Overnight Plateau Camping',
      subtitle: 'Bonfires, acoustic music & starry skies',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
      icon: Flame,
      link: '/treks?durationDays=weekend',
      count: 'Rajmachi Plateau, Samrad Canyon'
    }
  ];

  return (
    <section className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-forest-700 font-bold text-xs uppercase tracking-wider block mb-2">
            Discover the Sahyadris
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest-950">
            Maharashtra Adventure Experiences
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Handcrafted for working professionals in Pune and Mumbai looking for an authentic weekend mountain escape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                to={cat.link}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 block"
              >
                {/* Background Image */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent"></div>

                {/* Top Icon */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-forest-900/80 backdrop-blur-md flex items-center justify-center text-amber-300 border border-emerald-400/30">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-adventure-orange transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Content */}
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <p className="text-[11px] text-amber-300 font-semibold mb-1">{cat.count}</p>
                  <h3 className="font-display font-bold text-lg leading-snug group-hover:text-amber-200 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-stone-300 mt-1 line-clamp-1">{cat.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AdventureCategories;
