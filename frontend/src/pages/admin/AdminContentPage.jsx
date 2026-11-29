import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Image,
  Instagram,
  PlusCircle,
  Trash2,
  MessageSquare,
  Star,
  CheckCircle,
  Upload,
  Heart
} from 'lucide-react';

const AdminContentPage = () => {
  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' | 'testimonials' | 'inquiries'

  // Gallery State
  const [gallery, setGallery] = useState([]);
  const [newGalleryItem, setNewGalleryItem] = useState({
    title: '',
    location: '',
    imageUrl: '',
    caption: '',
    instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
    category: 'Summit Moments',
    likes: 240
  });

  // Testimonials State
  const [testimonials, setTestimonials] = useState([]);
  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    designation: 'Product Manager @ Hinjawadi, Pune',
    trekName: 'Harishchandragad & Kokankada Cliff Trek',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: ''
  });

  // Inquiries State
  const [inquiries, setInquiries] = useState([]);

  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    loadAllContent();
  }, []);

  const loadAllContent = async () => {
    setLoading(true);
    try {
      const [galRes, testRes, inqRes] = await Promise.all([
        api.get('/content/gallery'),
        api.get('/content/testimonials'),
        api.get('/content/contact')
      ]);

      if (galRes.data.success) setGallery(galRes.data.gallery);
      if (testRes.data.success) setTestimonials(testRes.data.testimonials);
      if (inqRes.data.success) setInquiries(inqRes.data.messages);
    } catch (err) {
      console.error('Error fetching admin content:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add Gallery photo
  const handleAddGalleryItem = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/content/gallery', newGalleryItem);
      if (res.data.success) {
        setGallery([res.data.galleryItem, ...gallery]);
        setMsg('Instagram gallery photo added successfully!');
        setNewGalleryItem({
          title: '',
          location: '',
          imageUrl: '',
          caption: '',
          instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
          category: 'Summit Moments',
          likes: 240
        });
        setTimeout(() => setMsg(''), 3000);
      }
    } catch (err) {
      alert('Failed to add gallery photo');
    }
  };

  const handleDeleteGallery = async (id) => {
    if (!window.confirm('Delete this gallery photo?')) return;
    try {
      await api.delete(`/content/gallery/${id}`);
      setGallery(prev => prev.filter(g => g._id !== id));
    } catch (err) {
      alert('Failed to delete photo');
    }
  };

  // Add Testimonial
  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/content/testimonials', newTestimonial);
      if (res.data.success) {
        setTestimonials([res.data.testimonial, ...testimonials]);
        setMsg('Testimonial added successfully!');
        setNewTestimonial({
          name: '',
          designation: 'Product Manager @ Hinjawadi, Pune',
          trekName: 'Harishchandragad & Kokankada Cliff Trek',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
          rating: 5,
          comment: ''
        });
        setTimeout(() => setMsg(''), 3000);
      }
    } catch (err) {
      alert('Failed to add testimonial');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.delete(`/content/testimonials/${id}`);
      setTestimonials(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      alert('Failed to delete testimonial');
    }
  };

  // Mark inquiry status
  const handleInquiryStatus = async (id, status) => {
    try {
      const res = await api.put(`/content/contact/${id}`, { status });
      if (res.data.success) {
        setInquiries(prev => prev.map(m => (m._id === id ? { ...m, status } : m)));
      }
    } catch (err) {
      alert('Failed to update inquiry status');
    }
  };

  return (
    <div className="bg-stone-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-xs text-stone-500 font-semibold mb-1">
            <Link to="/admin" className="hover:text-forest-900">Admin</Link>
            <span>/</span>
            <span className="text-forest-900">Content & Community Feed</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-forest-950">
            Content & Instagram Feed Management
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Update community photos referencing @beyond9to5__, corporate testimonials, and customer trail inquiries.
          </p>
        </div>

        {msg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold">
            {msg}
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex space-x-2 border-b border-stone-200 mb-8 pb-2">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'gallery'
                ? 'bg-forest-900 text-white shadow-sm'
                : 'text-stone-600 hover:text-forest-900'
            }`}
          >
            <Instagram className="w-4 h-4 text-pink-400" />
            <span>Instagram Community Gallery ({gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'testimonials'
                ? 'bg-forest-900 text-white shadow-sm'
                : 'text-stone-600 hover:text-forest-900'
            }`}
          >
            <Star className="w-4 h-4 text-amber-400" />
            <span>Customer Testimonials ({testimonials.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'inquiries'
                ? 'bg-forest-900 text-white shadow-sm'
                : 'text-stone-600 hover:text-forest-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <span>Lead Inquiries ({inquiries.length})</span>
          </button>
        </div>

        {/* TAB 1: Gallery Management */}
        {activeTab === 'gallery' && (
          <div className="space-y-10">
            {/* Add Photo Form */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
              <h3 className="font-display font-bold text-lg text-forest-950 mb-4 flex items-center space-x-2">
                <PlusCircle className="w-5 h-5 text-adventure-orange" />
                <span>Add Photo to Instagram Gallery</span>
              </h3>

              <form onSubmit={handleAddGalleryItem} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Title / Caption</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kokankada Sunset & Cloud Cover"
                    value={newGalleryItem.title}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmednagar / Pune, Maharashtra"
                    value={newGalleryItem.location}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, location: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Image URL</label>
                  <input
                    type="text"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={newGalleryItem.imageUrl}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, imageUrl: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Category</label>
                  <select
                    value={newGalleryItem.category}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  >
                    <option value="Summit Moments">Summit Moments</option>
                    <option value="Himalayas">Himalayas</option>
                    <option value="Weekend Treks">Weekend Treks</option>
                    <option value="Campsite Life">Campsite Life</option>
                    <option value="Community">Community</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Official Instagram Post Link</label>
                  <input
                    type="text"
                    value={newGalleryItem.instagramPostUrl}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, instagramPostUrl: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-forest-900 hover:bg-forest-800 text-white font-bold rounded-xl shadow transition"
                  >
                    Publish to Gallery
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Photos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {gallery.map((item) => (
                <div key={item._id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm relative group">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-36 object-cover" />
                  <div className="p-2.5">
                    <p className="font-bold text-xs truncate text-forest-950">{item.title}</p>
                    <span className="text-[10px] text-stone-400 block">{item.location}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteGallery(item._id)}
                    className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition shadow"
                    title="Delete photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Testimonials Management */}
        {activeTab === 'testimonials' && (
          <div className="space-y-10">
            {/* Add Testimonial Form */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
              <h3 className="font-display font-bold text-lg text-forest-950 mb-4 flex items-center space-x-2">
                <PlusCircle className="w-5 h-5 text-adventure-orange" />
                <span>Add Customer Testimonial</span>
              </h3>

              <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Explorer Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aishwarya Raman"
                    value={newTestimonial.name}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Profession / Role</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Product Manager @ Fintech"
                    value={newTestimonial.designation}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, designation: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Trek Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Harishchandragad & Kokankada Cliff Trek"
                    value={newTestimonial.trekName}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, trekName: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block font-bold text-stone-600 uppercase mb-1">Review Commentary</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Share the trekker's experience escaping the 9 to 5..."
                    value={newTestimonial.comment}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, comment: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    className="py-2.5 px-6 bg-forest-900 hover:bg-forest-800 text-white font-bold rounded-xl shadow transition"
                  >
                    Add Testimonial
                  </button>
                </div>
              </form>
            </div>

            {/* Testimonials List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t._id} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm relative group flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-1 text-amber-400 mb-2">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-stone-700 text-xs italic mb-4">"{t.comment}"</p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-forest-950">{t.name}</h4>
                      <p className="text-[10px] text-stone-400">{t.designation}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteTestimonial(t._id)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Inquiries Management */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200">
                  <tr>
                    <th className="py-3 px-6">Date</th>
                    <th className="py-3 px-6">Name & Email</th>
                    <th className="py-3 px-6">Phone</th>
                    <th className="py-3 px-6">Trek Interest</th>
                    <th className="py-3 px-6">Inquiry Message</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {inquiries.map((m) => (
                    <tr key={m._id} className="hover:bg-stone-50">
                      <td className="py-3.5 px-6 text-stone-400 whitespace-nowrap">
                        {new Date(m.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-3.5 px-6">
                        <strong className="text-forest-950 block">{m.name}</strong>
                        <span className="text-stone-400 text-[11px]">{m.email}</span>
                      </td>
                      <td className="py-3.5 px-6 font-mono text-stone-700">
                        {m.phone || 'N/A'}
                      </td>
                      <td className="py-3.5 px-6 font-semibold text-stone-800">
                        {m.trekOfInterest}
                      </td>
                      <td className="py-3.5 px-6 text-stone-600 max-w-xs truncate" title={m.message}>
                        {m.message}
                      </td>
                      <td className="py-3.5 px-6">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          m.status === 'resolved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : m.status === 'contacted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {m.status || 'new'}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right space-x-1.5 whitespace-nowrap">
                        {m.status !== 'contacted' && (
                          <button
                            onClick={() => handleInquiryStatus(m._id, 'contacted')}
                            className="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[11px] font-semibold"
                          >
                            Mark Contacted
                          </button>
                        )}
                        {m.status !== 'resolved' && (
                          <button
                            onClick={() => handleInquiryStatus(m._id, 'resolved')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded text-[11px] font-semibold"
                          >
                            Resolve
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminContentPage;
