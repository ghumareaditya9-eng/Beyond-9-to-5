import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  TrendingUp,
  Users,
  Mountain,
  Calendar,
  CreditCard,
  PlusCircle,
  Image,
  MessageSquare,
  ArrowRight,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        if (res.data.success) {
          setStats(res.data.stats);
          setRecentBookings(res.data.recentBookings || []);
        }
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  return (
    <div className="bg-stone-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-2">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              <span>BEYOND 9 TO 5 Executive Operations</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl text-forest-950">
              Admin Control Center
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/admin/treks/new"
              className="inline-flex items-center space-x-2 bg-adventure-orange hover:bg-adventure-orange-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create New Trek</span>
            </Link>
            <Link
              to="/admin/content"
              className="inline-flex items-center space-x-2 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition"
            >
              <Image className="w-4 h-4 text-pink-400" />
              <span>Manage Instagram & Content</span>
            </Link>
          </div>
        </div>

        {/* 4 Primary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Total Revenue</span>
              <p className="font-display font-extrabold text-2xl text-forest-950 mt-1">
                ₹{stats?.totalRevenue ? stats.totalRevenue.toLocaleString('en-IN') : '0'}
              </p>
              <span className="text-[11px] text-emerald-600 font-medium">From verified Razorpay payments</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Total Bookings</span>
              <p className="font-display font-extrabold text-2xl text-forest-950 mt-1">
                {stats?.totalBookings || 0}
              </p>
              <span className="text-[11px] text-stone-500 font-medium">
                {stats?.confirmedBookings || 0} Confirmed
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Live Treks Listed</span>
              <p className="font-display font-extrabold text-2xl text-forest-950 mt-1">
                {stats?.totalTreks || 0}
              </p>
              <Link to="/admin/treks" className="text-[11px] text-forest-700 font-bold hover:underline">
                Manage all treks →
              </Link>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Mountain className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Upcoming Departures</span>
              <p className="font-display font-extrabold text-2xl text-forest-950 mt-1">
                {stats?.upcomingBookings || 0}
              </p>
              <span className="text-[11px] text-stone-500 font-medium">Active this season</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Quick Admin Navigation Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            to="/admin/treks"
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-forest-700 transition flex items-center justify-between group"
          >
            <div>
              <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-700">
                Trek & Batch Management
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Add itineraries, adjust prices, edit slots, and add 2026/2027 batch dates.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-400 group-hover:translate-x-1 transition text-forest-700" />
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-forest-700 transition flex items-center justify-between group"
          >
            <div>
              <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-700">
                Customer Bookings & Payments
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                View participant lists, emergency contacts, transaction IDs, and confirm bookings.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-400 group-hover:translate-x-1 transition text-forest-700" />
          </Link>

          <Link
            to="/admin/content"
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-forest-700 transition flex items-center justify-between group"
          >
            <div>
              <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-700">
                Instagram & Testimonial Feed
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Upload new photos to the community gallery, add reviews, and read inquiries.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-400 group-hover:translate-x-1 transition text-forest-700" />
          </Link>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h3 className="font-display font-bold text-lg text-forest-950">
              Recent Customer Bookings
            </h3>
            <Link
              to="/admin/bookings"
              className="text-xs font-bold text-forest-800 hover:text-adventure-orange"
            >
              View All ({stats?.totalBookings || 0}) →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200">
                <tr>
                  <th className="py-3 px-6">Booking ID</th>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Trek</th>
                  <th className="py-3 px-6">Batch Dates</th>
                  <th className="py-3 px-6">Travelers</th>
                  <th className="py-3 px-6">Amount</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-stone-50 transition">
                    <td className="py-3.5 px-6 font-mono font-bold text-forest-900">
                      {b.bookingId}
                    </td>
                    <td className="py-3.5 px-6">
                      <p className="font-bold text-forest-950">{b.contactName || b.user?.name}</p>
                      <p className="text-[11px] text-stone-400">{b.contactEmail || b.user?.email}</p>
                    </td>
                    <td className="py-3.5 px-6 font-semibold text-stone-800">
                      {b.trekTitle}
                    </td>
                    <td className="py-3.5 px-6 text-stone-600">
                      {formatDate(b.startDate)} - {formatDate(b.endDate)}
                    </td>
                    <td className="py-3.5 px-6 font-bold text-stone-700">
                      {b.participantCount} Hikers
                    </td>
                    <td className="py-3.5 px-6 font-bold text-forest-950">
                      ₹{b.totalAmount?.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-6">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        b.bookingStatus === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {b.bookingStatus}
                      </span>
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

export default AdminDashboardPage;
