import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Calendar,
  Users,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  FileText,
  X
} from 'lucide-react';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const url = statusFilter === 'All' ? '/bookings' : `/bookings?status=${statusFilter}`;
      const res = await api.get(url);
      if (res.data.success) {
        setBookings(res.data.bookings);
      }
    } catch (err) {
      console.error('Failed to load admin bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await api.put(`/bookings/${id}/status`, { bookingStatus: newStatus });
      if (res.data.success) {
        setBookings(prev =>
          prev.map(b => (b._id === id ? { ...b, bookingStatus: newStatus } : b))
        );
        if (selectedBooking && selectedBooking._id === id) {
          setSelectedBooking(prev => ({ ...prev, bookingStatus: newStatus }));
        }
      }
    } catch (err) {
      alert('Failed to update booking status.');
    }
  };

  const filteredBookings = bookings.filter(b =>
    b.bookingId.toLowerCase().includes(search.toLowerCase()) ||
    b.contactName?.toLowerCase().includes(search.toLowerCase()) ||
    b.trekTitle?.toLowerCase().includes(search.toLowerCase()) ||
    b.contactEmail?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-stone-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-xs text-stone-500 font-semibold mb-1">
              <Link to="/admin" className="hover:text-forest-900">Admin</Link>
              <span>/</span>
              <span className="text-forest-900">Bookings</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-forest-950">
              Customer Bookings & Slot Roster
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-stone-500 font-bold">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-stone-200 text-xs font-semibold rounded-xl px-3 py-2 text-forest-950 focus:outline-none shadow-sm"
            >
              <option value="All">All Statuses</option>
              <option value="confirmed">Confirmed Only</option>
              <option value="pending">Pending Payment</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 mb-6 flex items-center shadow-sm">
          <Search className="w-4 h-4 text-stone-400 mr-2.5" />
          <input
            type="text"
            placeholder="Search bookings by booking ID, customer name, email, or trek title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs font-medium bg-transparent focus:outline-none"
          />
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200">
                <tr>
                  <th className="py-3.5 px-6">Booking Reference</th>
                  <th className="py-3.5 px-6">Lead Traveler</th>
                  <th className="py-3.5 px-6">Trek Expedition</th>
                  <th className="py-3.5 px-6">Batch Dates</th>
                  <th className="py-3.5 px-6">Hikers</th>
                  <th className="py-3.5 px-6">Amount</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-stone-50 transition">
                    <td className="py-4 px-6 font-mono font-bold text-forest-900">
                      {b.bookingId}
                    </td>

                    <td className="py-4 px-6">
                      <p className="font-bold text-forest-950">{b.contactName}</p>
                      <p className="text-[11px] text-stone-400">{b.contactEmail}</p>
                      <p className="text-[11px] text-stone-400">{b.contactPhone}</p>
                    </td>

                    <td className="py-4 px-6 font-semibold text-stone-800">
                      {b.trekTitle}
                    </td>

                    <td className="py-4 px-6 text-stone-600">
                      {formatDate(b.startDate)} – {formatDate(b.endDate)}
                    </td>

                    <td className="py-4 px-6 font-bold text-stone-800">
                      {b.participantCount} Pax
                    </td>

                    <td className="py-4 px-6 font-bold text-forest-950">
                      ₹{b.totalAmount?.toLocaleString('en-IN')}
                    </td>

                    <td className="py-4 px-6">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.bookingStatus === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.bookingStatus === 'cancelled'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {b.bookingStatus}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right space-x-1.5">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        className="inline-flex items-center space-x-1 p-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 rounded-lg text-xs font-semibold"
                        title="View Full Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>

                      {b.bookingStatus !== 'confirmed' && (
                        <button
                          onClick={() => handleUpdateStatus(b._id, 'confirmed')}
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg"
                          title="Confirm Booking"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {b.bookingStatus !== 'cancelled' && (
                        <button
                          onClick={() => handleUpdateStatus(b._id, 'cancelled')}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"
                          title="Cancel Booking & Free Slots"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Full Booking & Participants Roster */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-fadeIn max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-5 right-5 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Booking Dossier
                  </span>
                  <h3 className="font-display font-bold text-xl text-forest-950 font-mono">
                    {selectedBooking.bookingId}
                  </h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  selectedBooking.bookingStatus === 'confirmed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {selectedBooking.bookingStatus}
                </span>
              </div>

              {/* Trek & Dates */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-6 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Expedition:</span>
                  <strong className="text-forest-950">{selectedBooking.trekTitle}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Dates:</span>
                  <strong className="text-forest-950">
                    {formatDate(selectedBooking.startDate)} to {formatDate(selectedBooking.endDate)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Razorpay Order ID:</span>
                  <span className="font-mono text-stone-700">{selectedBooking.razorpayOrderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Payment Transaction ID:</span>
                  <span className="font-mono text-stone-700">{selectedBooking.razorpayPaymentId || 'Pending'}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-bold">
                  <span>Total Amount:</span>
                  <span className="text-forest-900">₹{selectedBooking.totalAmount?.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Roster Table */}
              <div className="mb-6">
                <h4 className="font-bold text-xs uppercase tracking-wider text-forest-950 mb-3">
                  Traveler Roster ({selectedBooking.participants?.length} Members)
                </h4>
                <div className="overflow-x-auto border border-stone-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-stone-100 text-stone-700 font-bold">
                      <tr>
                        <th className="py-2 px-3">#</th>
                        <th className="py-2 px-3">Name</th>
                        <th className="py-2 px-3">Age</th>
                        <th className="py-2 px-3">Gender</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {selectedBooking.participants?.map((p, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 text-stone-400 font-bold">{idx + 1}</td>
                          <td className="py-2 px-3 font-semibold text-forest-950">{p.name}</td>
                          <td className="py-2 px-3">{p.age}</td>
                          <td className="py-2 px-3">{p.gender}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-stone-100">
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-xl transition"
                >
                  Close
                </button>
                <Link
                  to={`/booking-confirmation/${selectedBooking.bookingId}`}
                  target="_blank"
                  className="px-4 py-2 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl transition"
                >
                  Open Boarding Ticket
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;
