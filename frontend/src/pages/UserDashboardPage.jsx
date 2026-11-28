import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Calendar,
  Mountain,
  Users,
  CheckCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  User,
  Phone,
  Mail,
  FileText
} from 'lucide-react';

const UserDashboardPage = () => {
  const { user, updateProfile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  // Edit profile state
  const [phone, setPhone] = useState(user?.phone || '');
  const [emergencyName, setEmergencyName] = useState(user?.emergencyContact?.name || '');
  const [emergencyPhone, setEmergencyPhone] = useState(user?.emergencyContact?.phone || '');
  const [profileMsg, setProfileMsg] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/my-bookings');
        if (res.data.success) {
          setBookings(res.data.bookings);
        }
      } catch (err) {
        console.error('Failed to load user bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    try {
      await updateProfile({
        phone,
        emergencyContact: {
          name: emergencyName,
          phone: emergencyPhone
        }
      });
      setProfileMsg('Profile updated successfully!');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch (err) {
      setProfileMsg('Failed to update profile.');
    }
  };

  const today = new Date();
  const upcomingBookings = bookings.filter(b => new Date(b.endDate) >= today);
  const pastBookings = bookings.filter(b => new Date(b.endDate) < today);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Welcome Banner */}
        <div className="bg-forest-900 rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400"
            />
            <div>
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest block">
                Explorer Portal
              </span>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {user?.name}
              </h1>
              <p className="text-xs text-stone-300 mt-0.5">{user?.email}</p>
            </div>
          </div>

          <div className="flex space-x-3">
            <Link
              to="/treks"
              className="bg-adventure-orange hover:bg-adventure-orange-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition"
            >
              Browse Next Trek
            </Link>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex space-x-2 border-b border-stone-200 mb-8 pb-2">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'bookings'
                ? 'bg-forest-900 text-white'
                : 'text-stone-600 hover:text-forest-900'
            }`}
          >
            My Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'profile'
                ? 'bg-forest-900 text-white'
                : 'text-stone-600 hover:text-forest-900'
            }`}
          >
            Profile & Emergency Info
          </button>
        </div>

        {activeTab === 'bookings' ? (
          <div className="space-y-8">
            {/* Upcoming Expeditions */}
            <div>
              <h3 className="font-display font-bold text-xl text-forest-950 mb-4 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-adventure-orange" />
                <span>Upcoming Departures ({upcomingBookings.length})</span>
              </h3>

              {loading ? (
                <div className="bg-white p-8 rounded-2xl animate-pulse h-40 border border-stone-200"></div>
              ) : upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map((b) => (
                    <div
                      key={b._id}
                      className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                            {b.bookingId}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            b.bookingStatus === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {b.bookingStatus}
                          </span>
                          <span className="text-[10px] text-stone-400">
                            Paid via Razorpay: ₹{b.totalAmount?.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <h4 className="font-display font-bold text-lg text-forest-950">
                          {b.trekTitle}
                        </h4>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 pt-1">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-forest-700" />
                            <span>{formatDate(b.startDate)} - {formatDate(b.endDate)}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3.5 h-3.5 text-forest-700" />
                            <span>{b.participantCount} Adventurer(s)</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex space-x-2 shrink-0">
                        <Link
                          to={`/booking-confirmation/${b.bookingId}`}
                          className="inline-flex items-center space-x-1.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Ticket</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-8 rounded-2xl text-center border border-stone-200">
                  <Mountain className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-stone-600">No upcoming treks booked yet.</p>
                  <p className="text-xs text-stone-400 mt-1 mb-4">Escape the routine this upcoming weekend.</p>
                  <Link
                    to="/treks"
                    className="inline-flex items-center space-x-1.5 bg-forest-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    <span>Browse Treks</span>
                    <ArrowRight className="w-3.5 h-3.5 text-adventure-orange" />
                  </Link>
                </div>
              )}
            </div>

            {/* Past Bookings */}
            {pastBookings.length > 0 && (
              <div className="pt-6 border-t border-stone-200">
                <h3 className="font-display font-bold text-lg text-forest-950 mb-4 text-stone-500">
                  Past Adventures Completed
                </h3>
                <div className="space-y-3 opacity-80">
                  {pastBookings.map((b) => (
                    <div
                      key={b._id}
                      className="bg-white p-4 rounded-xl border border-stone-200 flex justify-between items-center text-xs"
                    >
                      <div>
                        <strong className="text-forest-950">{b.trekTitle}</strong>
                        <p className="text-stone-400 mt-0.5">Completed {formatDate(b.endDate)}</p>
                      </div>
                      <Link
                        to={`/booking-confirmation/${b.bookingId}`}
                        className="text-forest-800 font-bold hover:underline"
                      >
                        Receipt →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Profile & Emergency Contact Tab */
          <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm max-w-2xl">
            <h3 className="font-display font-bold text-xl text-forest-950 mb-4">
              Adventurer Safety Profile
            </h3>

            {profileMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold">
                {profileMsg}
              </div>
            )}

            <form onSubmit={handleProfileUpdate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  disabled
                  value={user?.name || ''}
                  className="w-full bg-stone-100 border border-stone-200 rounded-xl p-2.5 text-stone-500 font-medium cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Email</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full bg-stone-100 border border-stone-200 rounded-xl p-2.5 text-stone-500 font-medium cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-600 uppercase mb-1">Your Mobile / WhatsApp</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium focus:outline-none focus:border-forest-700"
                />
              </div>

              <div className="pt-4 border-t border-stone-100">
                <h4 className="font-bold text-forest-950 text-sm mb-3">Emergency Contact Info</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Contact Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Sunita Sharma"
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium focus:outline-none focus:border-forest-700"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Contact Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium focus:outline-none focus:border-forest-700"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 px-6 py-2.5 bg-forest-900 hover:bg-forest-800 text-white font-bold rounded-xl text-xs transition"
              >
                Save Safety Details
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboardPage;
