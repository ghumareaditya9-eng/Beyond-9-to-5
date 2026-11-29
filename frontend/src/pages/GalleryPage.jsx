import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Instagram,
  Heart,
  ExternalLink,
  MapPin,
  Filter,
  X
} from 'lucide-react';

const GalleryPage = () => {
  const [gallery, setGallery] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    fetchGallery();
  }, [activeCategory]);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const url = activeCategory === 'All' ? '/content/gallery' : `/content/gallery?category=${activeCategory}`;
      const res = await api.get(url);
      if (res.data.success) {
        setGallery(res.data.gallery);
      }
    } catch (err) {
      console.error('Failed to load gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Summit Moments', 'Sahyadri Forts', 'Weekend Treks', 'Campsite Life', 'Community'];

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-pink-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Instagram className="w-4 h-4" />
            <span>Official Instagram Feed (@beyond9to5__)</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-forest-950">
            Explorer Moments & Visual Chronicles
          </h1>
          <p className="mt-3 text-stone-600 text-sm leading-relaxed">
            Real snapshots from Sahyadri summits, Kokankada sunsets, secret waterfall trails, and weekend fort camps across Maharashtra. All captures by our community members and trek leads.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-forest-900 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-72 animate-pulse border border-stone-200"></div>
            ))}
          </div>
        ) : gallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {gallery.map((item) => (
              <div
                key={item._id}
                onClick={() => setSelectedPhoto(item)}
                className="group relative rounded-2xl overflow-hidden bg-stone-900 shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer aspect-4/3"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <div className="flex items-center space-x-1 text-xs text-amber-300 font-medium mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-display font-bold text-base line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20 text-xs text-stone-300">
                    <span className="flex items-center space-x-1 text-pink-300">
                      <Heart className="w-3.5 h-3.5 fill-pink-400" />
                      <span>{item.likes || 180} likes</span>
                    </span>
                    <span className="font-semibold text-white/80">View on Instagram →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-3xl border border-stone-200 max-w-md mx-auto">
            <Instagram className="w-10 h-10 text-stone-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-forest-950">No photos in this category yet.</p>
          </div>
        )}

        {/* Modal for viewing single photo */}
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-fadeIn">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-forest-950/80 text-white flex items-center justify-center hover:bg-forest-950 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-80 sm:h-96 w-full bg-stone-900 overflow-hidden">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-forest-700 uppercase flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-adventure-orange" />
                    <span>{selectedPhoto.location}</span>
                  </span>
                  <span className="bg-pink-50 text-pink-700 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5 fill-pink-600" />
                    <span>{selectedPhoto.likes || 180}</span>
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-forest-950 mb-2">
                  {selectedPhoto.title}
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {selectedPhoto.caption}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <span className="text-xs text-stone-400">Tagged: #Beyond9to5</span>
                  <a
                    href={selectedPhoto.instagramPostUrl || 'https://www.instagram.com/beyond9to5__/'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs px-4 py-2 rounded-xl shadow hover:opacity-90 transition"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Open in Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;
