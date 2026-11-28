import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import api from '../services/api';
import {
  CheckCircle2,
  Calendar,
  Users,
  Printer,
  Download,
  Share2,
  Mountain,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

const BookingConfirmationPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fire celebratory confetti on page mount
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }

    const fetchBooking = async () => {
      try {
        const res = await api.get(`/bookings/${id}`);
        if (res.data.success) {
          setBooking(res.data.booking);
        }
      } catch (err) {
        console.error('Error fetching confirmed booking:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 py-20 flex justify-center items-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-adventure-orange rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-semibold text-stone-600">Generating your adventure pass...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-stone-50 py-20 text-center">
        <h2 className="font-display font-bold text-2xl text-forest-950">Booking Information Not Available</h2>
        <p className="text-stone-500 text-sm mt-2 mb-6">Could not load ticket with ID: {id}</p>
        <Link to="/dashboard" className="bg-forest-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm">
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-100 min-h-screen py-12 print:bg-white print:py-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Card */}
        <div className="bg-forest-950 text-white rounded-3xl p-8 sm:p-10 mb-8 text-center shadow-xl relative overflow-hidden print:shadow-none print:bg-forest-950">
          <div className="w-16 h-16 rounded-full bg-emerald-500 text-forest-950 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest block mb-1">
            Confirmed Expedition Pass
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
            You're Headed To The Himalayas!
          </h1>
          <p className="mt-2 text-stone-300 text-sm max-w-lg mx-auto">
            Payment has been successfully verified. Your slots are locked and your official Beyond 9 to 5 boarding ticket is below.
          </p>

          <div className="mt-6 inline-block bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
            <span className="text-xs text-stone-300 mr-2">Booking Reference:</span>
            <strong className="font-mono text-base text-amber-300 tracking-wider">
              {booking.bookingId}
            </strong>
          </div>
        </div>

        {/* Printable Ticket Pass */}
        <div className="bg-white rounded-3xl shadow-card border border-stone-200 overflow-hidden mb-8 print:border-none print:shadow-none">
          {/* Ticket Header Ribbon */}
          <div className="bg-forest-900 text-white p-6 sm:px-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-forest-800">
            <div>
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
                <Mountain className="w-4 h-4" />
                <span>BEYOND 9 TO 5 EXPEDITION TICKET</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-white mt-1">
                {booking.trekTitle}
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-500 text-forest-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                {booking.bookingStatus}
              </span>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Quick Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs">
              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block text-[10px]">Trek Batch Dates</span>
                <p className="font-bold text-forest-950 text-sm mt-1">
                  {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                </p>
                <span className="text-[11px] text-stone-500 font-mono">Batch: {booking.batchId}</span>
              </div>

              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block text-[10px]">Group Size</span>
                <p className="font-bold text-forest-950 text-sm mt-1">
                  {booking.participantCount} Adventurer(s)
                </p>
                <span className="text-[11px] text-emerald-700 font-semibold">Slots Guaranteed</span>
              </div>

              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block text-[10px]">Payment Status</span>
                <p className="font-bold text-emerald-700 text-sm mt-1 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Paid (₹{booking.totalAmount?.toLocaleString('en-IN')})</span>
                </p>
                <span className="text-[10px] text-stone-400 font-mono truncate block">
                  Txn: {booking.razorpayPaymentId || 'N/A'}
                </span>
              </div>
            </div>

            {/* Travelers Roster */}
            <div>
              <h3 className="font-display font-bold text-base text-forest-950 mb-3 flex items-center space-x-2">
                <Users className="w-4 h-4 text-forest-700" />
                <span>Confirmed Adventurers</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-stone-200 rounded-xl overflow-hidden">
                  <thead className="bg-stone-100 text-stone-700 font-bold">
                    <tr>
                      <th className="py-2.5 px-4">#</th>
                      <th className="py-2.5 px-4">Traveler Name</th>
                      <th className="py-2.5 px-4">Age</th>
                      <th className="py-2.5 px-4">Gender</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {booking.participants?.map((p, idx) => (
                      <tr key={idx} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4 text-stone-400 font-bold">{idx + 1}</td>
                        <td className="py-2.5 px-4 font-bold text-forest-950">{p.name}</td>
                        <td className="py-2.5 px-4 text-stone-700">{p.age} yrs</td>
                        <td className="py-2.5 px-4 text-stone-700">{p.gender}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contact Person Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                <h4 className="font-bold text-forest-950 mb-2">Primary Contact</h4>
                <p className="font-medium text-stone-700">{booking.contactName}</p>
                <p className="text-stone-500">{booking.contactEmail}</p>
                <p className="text-stone-500">{booking.contactPhone}</p>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                <h4 className="font-bold text-forest-950 mb-2">Pre-Trek Next Steps</h4>
                <p className="text-stone-600 leading-relaxed text-[11px]">
                  • You will be added to the official WhatsApp Trek Batch Group 5 days prior to departure.<br />
                  • Carry a valid government photo ID and signed medical declaration form.
                </p>
              </div>
            </div>
          </div>

          {/* Ticket Footer with actions */}
          <div className="bg-stone-50 px-6 sm:px-8 py-4 border-t border-stone-200 flex flex-wrap justify-between items-center gap-3 print:hidden">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-2 bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold px-4 py-2.5 rounded-xl border border-stone-300 shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>

            <div className="flex space-x-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center space-x-1.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition"
              >
                <span>View in Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
