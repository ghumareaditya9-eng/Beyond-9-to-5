import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import api from '../services/api';
import {
  Calendar,
  Users,
  ShieldCheck,
  CreditCard,
  Lock,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Mountain,
  Phone,
  Mail,
  User,
  Heart
} from 'lucide-react';

const BookingPage = () => {
  const { user } = useAuth();
  const { selectedTrek, selectedBatch, travelerCount, setLastConfirmedBooking } = useBooking();
  const navigate = useNavigate();
  const location = useLocation();

  // If no trek selected, redirect back to Explore Treks
  useEffect(() => {
    if (!selectedTrek || !selectedBatch) {
      navigate('/treks');
    }
  }, [selectedTrek, selectedBatch, navigate]);

  // Form State
  const [contactName, setContactName] = useState(user?.name || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  // Participants array state initialized to travelerCount
  const [participants, setParticipants] = useState(() => {
    const list = [];
    for (let i = 0; i < (travelerCount || 1); i++) {
      list.push({
        name: i === 0 && user?.name ? user.name : '',
        age: 25,
        gender: 'Male',
        phone: i === 0 && user?.phone ? user.phone : ''
      });
    }
    return list;
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [paymentStep, setPaymentStep] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [razorpayOrderData, setRazorpayOrderData] = useState(null);

  if (!selectedTrek || !selectedBatch) {
    return null;
  }

  // Financial calculations
  const pricePerPerson = selectedTrek.price;
  const subtotal = pricePerPerson * participants.length;
  const gstAmount = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gstAmount;

  // Real-time slot calculation
  const remainingSlots = selectedBatch.totalSlots - selectedBatch.bookedSlots;

  const handleParticipantChange = (index, field, value) => {
    setParticipants(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addParticipant = () => {
    if (participants.length >= remainingSlots) {
      setErrorMsg(`Cannot add more than ${remainingSlots} slots.`);
      return;
    }
    setParticipants(prev => [
      ...prev,
      { name: '', age: 25, gender: 'Male', phone: '' }
    ]);
  };

  const removeParticipant = (index) => {
    if (participants.length <= 1) return;
    setParticipants(prev => prev.filter((_, i) => i !== index));
  };

  // Submit Booking Form to Backend -> Creates Booking in 'pending' status & Razorpay Order
  const handleProceedToPayment = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validations
    if (!contactName.trim() || !contactEmail.trim() || !contactPhone.trim()) {
      setErrorMsg('Please fill in your primary contact name, email, and phone number.');
      return;
    }

    for (let i = 0; i < participants.length; i++) {
      if (!participants[i].name.trim()) {
        setErrorMsg(`Please provide the name for Traveler #${i + 1}.`);
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        trekId: selectedTrek._id,
        batchId: selectedBatch.batchId,
        participants,
        contactName,
        contactEmail,
        contactPhone,
        emergencyPhone,
        specialNotes
      };

      const res = await api.post('/bookings', payload);
      if (res.data.success) {
        setCreatedBooking(res.data.booking);
        setRazorpayOrderData(res.data.razorpayOrder);
        setPaymentStep(true);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to initiate booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Launch Razorpay Checkout Modal
  const launchRazorpayModal = () => {
    if (!window.Razorpay || !razorpayOrderData) {
      handleVerifyPayment(null, null, null);
      return;
    }

    const options = {
      key: razorpayOrderData.keyId,
      amount: razorpayOrderData.amount,
      currency: razorpayOrderData.currency || 'INR',
      name: 'BEYOND 9 TO 5',
      description: `Trek Booking: ${selectedTrek.title}`,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=150&q=80',
      order_id: razorpayOrderData.id,
      handler: function (response) {
        handleVerifyPayment(
          response.razorpay_order_id,
          response.razorpay_payment_id,
          response.razorpay_signature
        );
      },
      prefill: {
        name: contactName,
        email: contactEmail,
        contact: contactPhone
      },
      theme: {
        color: '#1E3E32'
      }
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        setErrorMsg(`Payment failed: ${response.error.description || 'Transaction declined'}`);
      });
      rzp.open();
    } catch (err) {
      console.warn('Razorpay SDK modal error, fallback to mock verification:', err);
      handleVerifyPayment(null, null, null);
    }
  };

  // Verify payment on backend server
  const handleVerifyPayment = async (orderId, paymentId, signature) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const verifyPayload = {
        bookingId: createdBooking.bookingId,
        razorpay_order_id: orderId || razorpayOrderData?.id || createdBooking.razorpayOrderId,
        razorpay_payment_id: paymentId || `pay_sim_${Date.now()}`,
        razorpay_signature: signature || 'simulated_signature'
      };

      const res = await api.post('/bookings/verify', verifyPayload);
      if (res.data.success) {
        setLastConfirmedBooking(res.data.booking);
        navigate(`/booking-confirmation/${res.data.booking.bookingId}`);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Payment verification failed on server.');
    } finally {
      setLoading(false);
    }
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
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step Indicator */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-between text-xs font-bold text-stone-500">
            <span className="text-forest-900 flex items-center space-x-1">
              <span className="w-5 h-5 rounded-full bg-forest-900 text-white flex items-center justify-center text-[10px]">1</span>
              <span>Traveler Details</span>
            </span>
            <div className={`h-0.5 flex-1 mx-4 ${paymentStep ? 'bg-forest-900' : 'bg-stone-200'}`}></div>
            <span className={`flex items-center space-x-1 ${paymentStep ? 'text-forest-900' : 'text-stone-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${paymentStep ? 'bg-forest-900 text-white' : 'bg-stone-200 text-stone-600'}`}>2</span>
              <span>Razorpay Checkout</span>
            </span>
            <div className="h-0.5 flex-1 mx-4 bg-stone-200"></div>
            <span className="text-stone-400 flex items-center space-x-1">
              <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-600 flex items-center justify-center text-[10px]">3</span>
              <span>Confirmed Ticket</span>
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form or Payment Step */}
          <div className="lg:col-span-2">
            {!paymentStep ? (
              <form onSubmit={handleProceedToPayment} className="space-y-8">
                {/* Contact Information */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
                  <h3 className="font-display font-bold text-lg text-forest-950 mb-4 flex items-center space-x-2">
                    <User className="w-5 h-5 text-forest-700" />
                    <span>Primary Contact Details</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest-700 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest-700 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Mobile (WhatsApp)</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest-700 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Emergency Contact Number</label>
                      <input
                        type="tel"
                        placeholder="Family / Emergency contact"
                        value={emergencyPhone}
                        onChange={(e) => setEmergencyPhone(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest-700 font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Participant Details */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                    <h3 className="font-display font-bold text-lg text-forest-950 flex items-center space-x-2">
                      <Users className="w-5 h-5 text-forest-700" />
                      <span>Adventurer Details ({participants.length} Travelers)</span>
                    </h3>
                    <button
                      type="button"
                      onClick={addParticipant}
                      className="text-xs font-bold text-forest-800 hover:text-adventure-orange underline"
                    >
                      + Add Traveler
                    </button>
                  </div>

                  {participants.map((p, idx) => (
                    <div key={idx} className="bg-stone-50 p-4 rounded-xl border border-stone-200 relative">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-forest-900 uppercase tracking-wider">
                          Traveler #{idx + 1}
                        </span>
                        {participants.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeParticipant(idx)}
                            className="text-xs text-red-500 hover:text-red-700 font-semibold"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-1">
                          <label className="block text-[11px] font-bold text-stone-500 uppercase mb-1">Name</label>
                          <input
                            type="text"
                            required
                            placeholder="Full Name as on Govt ID"
                            value={p.name}
                            onChange={(e) => handleParticipantChange(idx, 'name', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-stone-500 uppercase mb-1">Age</label>
                          <input
                            type="number"
                            min="10"
                            max="70"
                            required
                            value={p.age}
                            onChange={(e) => handleParticipantChange(idx, 'age', Number(e.target.value))}
                            className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-stone-500 uppercase mb-1">Gender</label>
                          <select
                            value={p.gender}
                            onChange={(e) => handleParticipantChange(idx, 'gender', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none"
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Special requests / medical notes */}
                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">
                      Dietary preferences or medical notes (Optional)
                    </label>
                    <textarea
                      rows="2"
                      placeholder="e.g. Vegan meal request, asthma history, offloading backpack needed..."
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-forest-700"
                    ></textarea>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-forest-900 hover:bg-forest-800 text-white font-bold text-base rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Creating Booking Order...</span>
                  ) : (
                    <>
                      <span>Proceed to Payment Summary</span>
                      <ArrowRight className="w-5 h-5 text-adventure-orange" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Step 2: Payment Modal / Razorpay Screen */
              <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-elevated space-y-6">
                <div className="text-center max-w-md mx-auto">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-forest-950">
                    Secure Razorpay Payment
                  </h3>
                  <p className="text-stone-500 text-xs mt-1">
                    Booking ID Generated: <strong className="text-forest-900">{createdBooking?.bookingId}</strong>
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Trek:</span>
                    <span className="font-bold text-forest-950">{selectedTrek.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Batch:</span>
                    <span className="font-bold text-forest-950">{formatDate(selectedBatch.startDate)} to {formatDate(selectedBatch.endDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Total Travelers:</span>
                    <span className="font-bold text-forest-950">{participants.length} Hikers</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-bold">
                    <span className="text-forest-900">Amount Due:</span>
                    <span className="text-emerald-700 text-lg">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Primary Razorpay Action */}
                <div className="space-y-3">
                  <button
                    onClick={launchRazorpayModal}
                    disabled={loading}
                    className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center space-x-2 text-sm transition"
                  >
                    <CreditCard className="w-5 h-5 text-amber-300" />
                    <span>Pay ₹{grandTotal.toLocaleString('en-IN')} via Razorpay</span>
                  </button>

                  <div className="text-center">
                    <span className="text-xs text-stone-400 font-medium">or for development testing:</span>
                  </div>

                  <button
                    onClick={() => handleVerifyPayment(null, null, null)}
                    disabled={loading}
                    className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-2xl border border-stone-300 text-xs flex items-center justify-center space-x-2 transition"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Instant Confirm (Simulate Verified Razorpay Payment)</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-center space-x-4 text-[11px] text-stone-400">
                  <span className="flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>256-bit SSL Encrypted</span>
                  </span>
                  <span>•</span>
                  <span>Zero Storage of Card Data</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary Card (1 Col) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sticky top-24 space-y-5">
              <h3 className="font-display font-bold text-base text-forest-950 pb-3 border-b border-stone-100">
                Booking Summary
              </h3>

              {/* Trek mini card */}
              <div className="flex space-x-3">
                <img
                  src={selectedTrek.images?.[0]}
                  alt={selectedTrek.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-sm text-forest-950 truncate leading-snug">
                    {selectedTrek.title}
                  </h4>
                  <p className="text-xs text-stone-500 mt-0.5">{selectedTrek.destination}</p>
                  <span className="inline-block mt-1 bg-stone-100 text-stone-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                    {selectedTrek.durationDays}D / {selectedTrek.durationNights}N
                  </span>
                </div>
              </div>

              {/* Dates & Slots */}
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/80 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-stone-700 font-medium">
                  <Calendar className="w-4 h-4 text-forest-700 shrink-0" />
                  <span>
                    {formatDate(selectedBatch.startDate)} – {formatDate(selectedBatch.endDate)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-stone-600 pt-1 border-t border-stone-200/60">
                  <span>Batch ID:</span>
                  <span className="font-mono text-stone-800">{selectedBatch.batchId}</span>
                </div>
                <div className="flex items-center justify-between text-stone-600">
                  <span>Live Available Slots:</span>
                  <span className="font-bold text-emerald-700">{remainingSlots} slots</span>
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Base Price × {participants.length}</span>
                  <span className="font-medium text-stone-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>GST (5%)</span>
                  <span className="font-medium text-stone-900">₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-stone-200 flex justify-between text-base font-bold text-forest-950">
                  <span>Total Amount</span>
                  <span className="text-forest-900">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-800 text-[11px] leading-relaxed">
                ✓ Free date reschedule up to 10 days before departure.<br />
                ✓ Real-time slot reservation held upon payment verification.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
