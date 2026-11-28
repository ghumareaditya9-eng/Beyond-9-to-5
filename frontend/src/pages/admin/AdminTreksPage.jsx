import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Mountain,
  PlusCircle,
  Edit,
  Trash2,
  Calendar,
  Users,
  Search,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

const AdminTreksPage = () => {
  const [treks, setTreks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTreks();
  }, []);

  const fetchTreks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/treks');
      if (res.data.success) {
        setTreks(res.data.treks);
      }
    } catch (err) {
      console.error('Failed to load treks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrek = async (id, title) => {
    if (!window.confirm(`Are you sure you want to permanently delete the trek "${title}"?`)) {
      return;
    }

    try {
      const res = await api.delete(`/treks/id/${id}`);
      if (res.data.success) {
        setMessage(`Trek "${title}" removed successfully.`);
        setTreks(prev => prev.filter(t => t._id !== id));
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert('Failed to delete trek.');
    }
  };

  const filteredTreks = treks.filter(t =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-stone-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-xs text-stone-500 font-semibold mb-1">
              <Link to="/admin" className="hover:text-forest-900">Admin</Link>
              <span>/</span>
              <span className="text-forest-900">Treks</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-forest-950">
              Trek & Expedition Management
            </h1>
          </div>

          <Link
            to="/admin/treks/new"
            className="inline-flex items-center space-x-2 bg-adventure-orange hover:bg-adventure-orange-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Trek Plan</span>
          </Link>
        </div>

        {message && (
          <div className="mb-6 p-3.5 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-semibold">
            {message}
          </div>
        )}

        {/* Search filter */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 mb-6 flex items-center shadow-sm">
          <Search className="w-4 h-4 text-stone-400 mr-2.5" />
          <input
            type="text"
            placeholder="Search treks by name or region..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs font-medium bg-transparent focus:outline-none"
          />
        </div>

        {/* Treks Table */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200">
                <tr>
                  <th className="py-3.5 px-6">Trek Plan</th>
                  <th className="py-3.5 px-6">Destination</th>
                  <th className="py-3.5 px-6">Grade & Duration</th>
                  <th className="py-3.5 px-6">Price</th>
                  <th className="py-3.5 px-6">Active Batches</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredTreks.map((t) => (
                  <tr key={t._id} className="hover:bg-stone-50 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <img
                          src={t.images?.[0]}
                          alt={t.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-bold text-forest-950 text-sm">{t.title}</p>
                          <span className="text-[11px] font-mono text-stone-400">/{t.slug}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-stone-600 font-medium">
                      {t.destination}, {t.state}
                    </td>

                    <td className="py-4 px-6">
                      <span className="font-semibold text-stone-800">{t.difficulty}</span>
                      <p className="text-stone-400 text-[11px]">{t.durationDays}D / {t.durationNights}N</p>
                    </td>

                    <td className="py-4 px-6 font-bold text-forest-950 text-sm">
                      ₹{t.price?.toLocaleString('en-IN')}
                    </td>

                    <td className="py-4 px-6">
                      <span className="bg-stone-100 text-stone-800 font-semibold px-2 py-0.5 rounded text-[11px]">
                        {t.batches?.length || 0} batches listed
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right space-x-2">
                      <Link
                        to={`/treks/${t.slug}`}
                        target="_blank"
                        className="inline-block p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-lg"
                        title="View Live Page"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      <Link
                        to={`/admin/treks/edit/${t._id}`}
                        className="inline-block p-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 rounded-lg"
                        title="Edit Trek"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={() => handleDeleteTrek(t._id, t.title)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition"
                        title="Delete Trek"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTreksPage;
