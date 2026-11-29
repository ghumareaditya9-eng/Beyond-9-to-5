import React, { useState, useEffect } from 'react';
import { Instagram, Heart, ExternalLink, Sparkles } from 'lucide-react';
import api from '../../services/api';

const InstagramFeed = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get('/content/gallery');
        if (res.data.success) {
          setGalleryItems(res.data.gallery);
        }
      } catch (err) {
        console.error('Failed to load gallery items:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <section className="py-20 bg-white border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 text-pink-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Instagram className="w-4 h-4" />
            <span>Community Feed</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest-950">
            Life Beyond 9 to 5 on Instagram
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Real summit moments, campfires, and raw wilderness captures from our community of adventurers. Follow us at{' '}
            <a
              href="https://www.instagram.com/beyond9to5__/"
              target="_blank"
              rel="noreferrer"
              className="text-pink-600 font-bold hover:underline"
            >
              @beyond9to5__
            </a>
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryItems.slice(0, 6).map((item) => (
            <a
              key={item._id}
              href={item.instagramPostUrl || 'https://www.instagram.com/beyond9to5__/'}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-stone-100 shadow-sm hover:shadow-md transition-all block"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />

              {/* Hover overlay with likes and Instagram icon */}
              <div className="absolute inset-0 bg-forest-950/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 text-center text-white">
                <Instagram className="w-6 h-6 text-pink-400 mb-2" />
                <p className="text-xs font-semibold line-clamp-2 mb-2 leading-tight">
                  {item.title}
                </p>
                <div className="flex items-center space-x-1 text-pink-300 text-xs font-bold">
                  <Heart className="w-3.5 h-3.5 fill-pink-400" />
                  <span>{item.likes || 250}+</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Follow CTA Bar */}
        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/beyond9to5__/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-700 hover:to-amber-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-transform hover:scale-105"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @beyond9to5__ for Upcoming Sahyadri Trek Batches</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
