import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBooking } from '../../context/BookingContext';
import {
  Calendar,
  Users,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Tag
} from 'lucide-react';

const BookingWidget = ({ trek }) => {
  const { user } = useAuth();
  const { initBooking } = useBooking();
  const navigate = useNavigate();

  // Find first available batch
  const initialBatch = trek.batches?.find(b => b.status !== 'sold_out') || trek.batches?.[0];
  const [selectedBatchId, setSelectedBatchId] = useState(initialBatch?.batchId || '');
  const [participantCount, setParticipantCount] = useState(1);

  const currentBatch = trek.batches?.find(b => b.batchId === selectedBatchId);
  const remainingSlots = currentBatch ? currentBatch.totalSlots - currentBatch.bookedSlots : 0;
  const isSoldOut = currentBatch?.status === 'sold_out' || remainingSlots <= 0;

  // Price calculations
  const pricePerPerson = trek.price || 0;
  const subtotal = pricePerPerson * participantCount;
  const gstAmount = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + gstAmount;

  const handleProceedToBooking = () => {
    if (isSoldOut) return;

    if (!user) {
      // Store intended booking and redirect to login
      initBooking(trek, currentBatch, participantCount);
      navigate(`/login?redirect=/book`);
      return;
    }

    initBooking(trek, currentBatch, participantCount);
    navigate('/book');
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-elevated border border-stone-200 p-6 sticky top-24">
      {/* Price Header */}
      <div className="pb-4 border-b border-stone-100 flex items-baseline justify-between">
        <div>
          <span className="text-xs text-stone-500 font-medium">Starting from</span>
          <div className="flex items-baseline space-x-2">
            <span className="font-display font-extrabold text-3xl text-forest-950">
              ₹{pricePerPerson.toLocaleString('en-IN')}
            </span>
            {trek.originalPrice > trek.price && (
              <span className="text-sm text-stone-400 line-through">
                ₹{trek.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className="text-[11px] text-stone-500">per person + 5% GST</span>
        </div>

        {trek.originalPrice > trek.price && (
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
            <Tag className="w-3 h-3" />
            <span>Save ₹{(trek.originalPrice - trek.price).toLocaleString('en-IN')}</span>
          </span>
        )}
      </div>

      {/* Date & Batch Selector */}
      <div className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Select Departure Batch</span>
            <span className="text-forest-700 font-semibold lowercase">
              {trek.batches?.length || 0} batches listed
            </span>
          </label>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {trek.batches?.map((b) => {
              const available = b.totalSlots - b.bookedSlots;
              const isSelected = b.batchId === selectedBatchId;
              const soldOut = b.status === 'sold_out' || available <= 0;

              return (
                <div
                  key={b.batchId}
                  onClick={() => !soldOut && setSelectedBatchId(b.batchId)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                    soldOut
                      ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed opacity-60'
                      : isSelected
                      ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                      : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-forest-600'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Calendar className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-stone-500'}`} />
                    <span className="font-semibold">
                      {formatDate(b.startDate)} - {formatDate(b.endDate)}
                    </span>
                  </div>

                  <div>
                    {soldOut ? (
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">
                        Sold Out
                      </span>
                    ) : available <= 5 ? (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isSelected ? 'bg-amber-400 text-forest-950' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {available} slots left!
                      </span>
                    ) : (
                      <span className={`text-[10px] font-medium ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`}>
                        {available} slots open
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Participant Count Selector */}
        <div>
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
            Number of Adventurers
          </label>
          <div className="flex items-center justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
            <span className="text-xs text-stone-600 font-medium pl-2 flex items-center space-x-1.5">
              <Users className="w-3.5 h-3.5 text-forest-700" />
              <span>Travelers</span>
            </span>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                disabled={participantCount <= 1 || isSoldOut}
                onClick={() => setParticipantCount(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                -
              </button>
              <span className="font-bold text-base text-forest-950 w-6 text-center">
                {participantCount}
              </span>
              <button
                type="button"
                disabled={participantCount >= remainingSlots || isSoldOut}
                onClick={() => setParticipantCount(prev => Math.min(remainingSlots, prev + 1))}
                className="w-8 h-8 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Real-time slot warning */}
        {remainingSlots <= 5 && !isSoldOut && (
          <div className="bg-amber-50 text-amber-800 p-2.5 rounded-xl text-xs flex items-center space-x-2 border border-amber-200">
            <TrendingUp className="w-4 h-4 text-amber-600 shrink-0" />
            <span>High demand batch. Slots are filling fast!</span>
          </div>
        )}

        {/* Pricing Breakdown */}
        <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/80 space-y-2 text-xs">
          <div className="flex justify-between text-stone-600">
            <span>₹{pricePerPerson.toLocaleString('en-IN')} × {participantCount} traveler(s)</span>
            <span className="font-medium text-stone-900">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>GST & Adventure Tax (5%)</span>
            <span className="font-medium text-stone-900">₹{gstAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="pt-2 border-t border-stone-200 flex justify-between text-sm font-bold text-forest-950">
            <span>Total Payable</span>
            <span className="text-base text-forest-900">₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Booking CTA Button */}
        <button
          onClick={handleProceedToBooking}
          disabled={isSoldOut}
          className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 ${
            isSoldOut
              ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
              : 'bg-adventure-orange hover:bg-adventure-orange-hover text-white hover:shadow-xl hover:scale-[1.02]'
          }`}
        >
          <span>{isSoldOut ? 'Sold Out' : 'Proceed to Book'}</span>
          {!isSoldOut && <ArrowRight className="w-4 h-4" />}
        </button>

        {/* Safety & Cancellation Micro-copy */}
        <div className="pt-2 space-y-1.5 text-[11px] text-stone-500">
          <div className="flex items-center space-x-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Free cancellation up to 15 days before departure</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Secure Razorpay 256-bit encrypted checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
