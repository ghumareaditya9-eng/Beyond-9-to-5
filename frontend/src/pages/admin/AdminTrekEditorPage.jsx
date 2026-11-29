import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Save,
  Plus,
  Trash2,
  ArrowLeft,
  Mountain,
  Calendar,
  Image,
  Upload,
  CheckCircle
} from 'lucide-react';

const AdminTrekEditorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    tagline: '',
    destination: 'Ahmednagar Region',
    state: 'Maharashtra',
    difficulty: 'Moderate',
    durationDays: 2,
    durationNights: 1,
    price: 1899,
    originalPrice: 2399,
    altitude: '4,670 ft',
    trekDistance: '12 km',
    bestSeason: 'June to February',
    maxGroupSize: 25,
    pickupDropLocation: 'Pune (FC Road / Wakad) | Mumbai (Dadar / Thane)',
    images: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80'],
    overview: '',
    highlights: ['Breathtaking Kokankada 1,800 ft vertical drop', 'Certified Sahyadri mountain leads', 'Authentic Maharashtrian village meals (Pithla Bhakri)'],
    itinerary: [
      { day: 1, title: 'Departure & Base Village Trek', description: 'Overnight bus departure from Pune/Mumbai, reach base village, trek ascent.', distance: '6 km', altitude: '3,200 ft', stay: 'Campsite / Caves', meals: 'Breakfast, Lunch, Dinner' },
      { day: 2, title: 'Sunrise & Descent', description: 'Early morning sunrise view, explore summit plateau and descend to base village.', distance: '6 km', altitude: '4,670 ft', stay: 'Return Transit', meals: 'Breakfast, Lunch' }
    ],
    inclusions: ['Pune/Mumbai to base village transit', 'All meals (Pithla Bhakri, Thecha, Dal Rice, Breakfast)', 'Camping tents & sleeping gear', 'Certified Sahyadri trek leader & first aid'],
    exclusions: ['Personal expenses & bottled beverages', 'Anything not mentioned in inclusions'],
    batches: [
      { batchId: 'BATCH-MH01', startDate: '2026-12-05', endDate: '2026-12-06', totalSlots: 25, bookedSlots: 0, status: 'available' }
    ]
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const fetchTrek = async () => {
        try {
          const res = await api.get(`/treks/id/${id}`);
          if (res.data.success) {
            const t = res.data.trek;
            // Format dates in batches for input date fields
            const formattedBatches = (t.batches || []).map(b => ({
              ...b,
              startDate: b.startDate ? new Date(b.startDate).toISOString().split('T')[0] : '',
              endDate: b.endDate ? new Date(b.endDate).toISOString().split('T')[0] : '',
            }));

            setFormData({
              ...t,
              batches: formattedBatches
            });
          }
        } catch (err) {
          setErrorMsg('Failed to load trek details.');
        } finally {
          setFetching(false);
        }
      };
      fetchTrek();
    }
  }, [id, isEditing]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Itinerary helper functions
  const handleItineraryChange = (idx, field, value) => {
    setFormData(prev => {
      const it = [...prev.itinerary];
      it[idx] = { ...it[idx], [field]: value };
      return { ...prev, itinerary: it };
    });
  };

  const addItineraryDay = () => {
    setFormData(prev => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        {
          day: prev.itinerary.length + 1,
          title: `Day ${prev.itinerary.length + 1} Trek`,
          description: '',
          distance: '5 km',
          altitude: '10,000 ft',
          stay: 'Tents',
          meals: 'All meals'
        }
      ]
    }));
  };

  const removeItineraryDay = (idx) => {
    setFormData(prev => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== idx)
    }));
  };

  // Batches helper functions
  const handleBatchChange = (idx, field, value) => {
    setFormData(prev => {
      const bt = [...prev.batches];
      bt[idx] = { ...bt[idx], [field]: value };
      return { ...prev, batches: bt };
    });
  };

  const addBatch = () => {
    const nextNum = formData.batches.length + 1;
    setFormData(prev => ({
      ...prev,
      batches: [
        ...prev.batches,
        {
          batchId: `BATCH-${Date.now().toString().slice(-4)}`,
          startDate: '2027-01-10',
          endDate: '2027-01-14',
          totalSlots: 18,
          bookedSlots: 0,
          status: 'available'
        }
      ]
    }));
  };

  const removeBatch = (idx) => {
    setFormData(prev => ({
      ...prev,
      batches: prev.batches.filter((_, i) => i !== idx)
    }));
  };

  // Image Upload handler
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    setUploadingImage(true);
    try {
      const res = await api.post('/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setFormData(prev => ({
          ...prev,
          images: [res.data.url, ...prev.images]
        }));
        setSuccessMsg('Image uploaded and attached successfully!');
      }
    } catch (err) {
      alert('Failed to upload image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveTrek = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (isEditing) {
        await api.put(`/treks/${id}`, formData);
        setSuccessMsg('Trek plan updated successfully!');
      } else {
        await api.post('/treks', formData);
        setSuccessMsg('New trek plan published successfully!');
        setTimeout(() => navigate('/admin/treks'), 1500);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error saving trek details.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen py-20 text-center text-sm font-semibold text-stone-500">
        Loading trek for editing...
      </div>
    );
  }

  return (
    <div className="bg-stone-100 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/admin/treks"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-stone-600 hover:text-forest-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Treks</span>
          </Link>
          <span className="text-xs text-stone-400 font-mono">
            {isEditing ? `Editing ID: ${id}` : 'Drafting New Expedition'}
          </span>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-forest-950 mb-2">
            {isEditing ? 'Edit Trek Details' : 'Publish New Trekking Plan'}
          </h1>
          <p className="text-xs text-stone-500 mb-8">
            Define pricing, day-by-day itineraries, upload photos, and schedule 2026/2027 departure batches.
          </p>

          {successMsg && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSaveTrek} className="space-y-8 text-xs">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-forest-950 uppercase tracking-wider border-b border-stone-100 pb-2">
                1. General Overview
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Trek Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="e.g. Harishchandragad & Kokankada Cliff Trek"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-semibold text-forest-950"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">URL Slug</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => handleInputChange('slug', e.target.value)}
                    placeholder="e.g. harishchandragad-kokankada-trek"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Catchy Tagline</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => handleInputChange('tagline', e.target.value)}
                  placeholder="e.g. Stand atop the legendary 1,800 ft concave cliff overlooking Konkan valley clouds."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Destination Region (Maharashtra)</label>
                  <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    placeholder="e.g. Ahmednagar / Pune / Igatpuri / Raigad"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">State (Platform Restricted)</label>
                  <input
                    type="text"
                    readOnly
                    value="Maharashtra"
                    className="w-full bg-stone-100 border border-stone-200 rounded-xl p-2.5 font-semibold text-stone-600 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Difficulty Grade</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => handleInputChange('difficulty', e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-semibold"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Easy to Moderate">Easy to Moderate</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Moderate to Difficult">Moderate to Difficult</option>
                    <option value="Difficult">Difficult</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Duration Days</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.durationDays}
                    onChange={(e) => handleInputChange('durationDays', Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Duration Nights</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.durationNights}
                    onChange={(e) => handleInputChange('durationNights', Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Offer Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-forest-950"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => handleInputChange('originalPrice', Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Highest Altitude</label>
                  <input
                    type="text"
                    value={formData.altitude}
                    onChange={(e) => handleInputChange('altitude', e.target.value)}
                    placeholder="e.g. 12,500 ft"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Trail Distance</label>
                  <input
                    type="text"
                    value={formData.trekDistance}
                    onChange={(e) => handleInputChange('trekDistance', e.target.value)}
                    placeholder="e.g. 20 km"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Max Group Size</label>
                  <input
                    type="number"
                    value={formData.maxGroupSize}
                    onChange={(e) => handleInputChange('maxGroupSize', Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Pickup / Drop Location</label>
                <input
                  type="text"
                  value={formData.pickupDropLocation}
                  onChange={(e) => handleInputChange('pickupDropLocation', e.target.value)}
                  placeholder="e.g. Pune (FC Road & Wakad) | Mumbai (Dadar & Thane)"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Detailed Description & Overview</label>
                <textarea
                  rows="4"
                  required
                  value={formData.overview}
                  onChange={(e) => handleInputChange('overview', e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs leading-relaxed"
                ></textarea>
              </div>
            </div>

            {/* Trek Images & Upload */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <h3 className="font-bold text-sm text-forest-950 uppercase tracking-wider">
                2. Trek Imagery & Posters
              </h3>
              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Primary Image URL</label>
                <input
                  type="text"
                  required
                  value={formData.images[0] || ''}
                  onChange={(e) => {
                    const imgs = [...formData.images];
                    imgs[0] = e.target.value;
                    handleInputChange('images', imgs);
                  }}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5"
                />
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl border border-dashed border-stone-300 text-center">
                <Upload className="w-6 h-6 text-stone-400 mx-auto mb-2" />
                <label className="cursor-pointer text-forest-800 font-bold hover:underline">
                  <span>{uploadingImage ? 'Uploading image...' : 'Click to upload local photo / trek poster'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploadingImage}
                  />
                </label>
                <p className="text-[10px] text-stone-400 mt-1">PNG, JPG, WEBP up to 10MB</p>
              </div>
            </div>

            {/* Day-by-Day Itineraries */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-forest-950 uppercase tracking-wider">
                  3. Day-Wise Itinerary ({formData.itinerary.length} Days)
                </h3>
                <button
                  type="button"
                  onClick={addItineraryDay}
                  className="text-xs font-bold text-adventure-orange hover:underline flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Day</span>
                </button>
              </div>

              <div className="space-y-3">
                {formData.itinerary.map((item, idx) => (
                  <div key={idx} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-forest-900">Day {item.day}</span>
                      {formData.itinerary.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItineraryDay(idx)}
                          className="text-xs text-red-500 hover:text-red-700"
                        >
                          Remove Day
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Day Title (e.g. Drive to Sankri)"
                        value={item.title}
                        onChange={(e) => handleItineraryChange(idx, 'title', e.target.value)}
                        className="bg-white border border-stone-200 rounded-lg p-2 font-medium"
                      />
                      <input
                        type="text"
                        placeholder="Distance & Altitude (e.g. 5 km | 9,100 ft)"
                        value={item.distance}
                        onChange={(e) => handleItineraryChange(idx, 'distance', e.target.value)}
                        className="bg-white border border-stone-200 rounded-lg p-2"
                      />
                    </div>

                    <textarea
                      rows="2"
                      placeholder="Day activity description..."
                      value={item.description}
                      onChange={(e) => handleItineraryChange(idx, 'description', e.target.value)}
                      className="w-full bg-white border border-stone-200 rounded-lg p-2 text-xs"
                    ></textarea>
                  </div>
                ))}
              </div>
            </div>

            {/* Scheduled Batches & Slots */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-forest-950 uppercase tracking-wider">
                  4. Batches & Real-Time Slot Limits ({formData.batches.length} Batches)
                </h3>
                <button
                  type="button"
                  onClick={addBatch}
                  className="text-xs font-bold text-adventure-orange hover:underline flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Batch Date</span>
                </button>
              </div>

              <div className="space-y-3">
                {formData.batches.map((b, idx) => (
                  <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 grid grid-cols-1 sm:grid-cols-5 gap-2 items-center">
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold block">Batch ID</label>
                      <input
                        type="text"
                        value={b.batchId}
                        onChange={(e) => handleBatchChange(idx, 'batchId', e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded p-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold block">Start Date</label>
                      <input
                        type="date"
                        value={b.startDate}
                        onChange={(e) => handleBatchChange(idx, 'startDate', e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded p-1.5"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold block">End Date</label>
                      <input
                        type="date"
                        value={b.endDate}
                        onChange={(e) => handleBatchChange(idx, 'endDate', e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded p-1.5"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold block">Slots (Booked / Total)</label>
                      <div className="flex space-x-1">
                        <input
                          type="number"
                          placeholder="Booked"
                          value={b.bookedSlots}
                          onChange={(e) => handleBatchChange(idx, 'bookedSlots', Number(e.target.value))}
                          className="w-1/2 bg-white border border-stone-200 rounded p-1.5 text-center"
                        />
                        <input
                          type="number"
                          placeholder="Total"
                          value={b.totalSlots}
                          onChange={(e) => handleBatchChange(idx, 'totalSlots', Number(e.target.value))}
                          className="w-1/2 bg-white border border-stone-200 rounded p-1.5 text-center font-bold"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => removeBatch(idx)}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-6 border-t border-stone-200 flex justify-end space-x-3">
              <Link
                to="/admin/treks"
                className="px-6 py-3 rounded-xl border border-stone-300 font-bold text-stone-700 hover:bg-stone-50 transition"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-forest-900 hover:bg-forest-800 text-white font-bold rounded-xl shadow-md transition flex items-center space-x-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4 text-adventure-orange" />
                <span>{loading ? 'Saving...' : isEditing ? 'Update Trek Plan' : 'Publish Trek Plan'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminTrekEditorPage;
