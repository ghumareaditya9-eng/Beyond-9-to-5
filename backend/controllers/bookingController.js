const Booking = require('../models/Booking');
const Trek = require('../models/Trek');
const Payment = require('../models/Payment');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay instance if keys are configured
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  try {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  } catch (err) {
    console.warn('[Razorpay] Init warning:', err.message);
  }
}

// @desc    Initiate new booking & create Razorpay order
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    const {
      trekId,
      batchId,
      participants,
      contactName,
      contactEmail,
      contactPhone,
      emergencyPhone,
      specialNotes
    } = req.body;

    if (!trekId || !batchId || !participants || !participants.length) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required booking details and at least one participant.'
      });
    }

    const trek = await Trek.findById(trekId);
    if (!trek) {
      return res.status(404).json({ success: false, message: 'Selected trek does not exist.' });
    }

    const batch = trek.batches.find(b => b.batchId === batchId || b._id.toString() === batchId);
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Selected trek date/batch was not found.' });
    }

    const requestedSlots = participants.length;
    const availableSlots = batch.totalSlots - batch.bookedSlots;

    if (requestedSlots > availableSlots) {
      return res.status(400).json({
        success: false,
        message: `Only ${availableSlots} slot(s) remaining for this departure. Please reduce group size or choose another date.`
      });
    }

    // Pricing calculation
    const basePricePerPerson = trek.price;
    const subtotal = basePricePerPerson * requestedSlots;
    const gstAmount = Math.round(subtotal * 0.05); // 5% GST for adventure travel
    const totalAmount = subtotal + gstAmount;

    // Unique Booking ID
    const bookingId = `B9TO5-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    let razorpayOrderId = `order_sim_${Date.now()}`;
    let isTestMode = true;

    // Create real Razorpay order if Razorpay client is ready
    if (razorpay && process.env.RAZORPAY_KEY_ID && !process.env.RAZORPAY_KEY_ID.includes('placeholder')) {
      try {
        const orderOptions = {
          amount: totalAmount * 100, // in paise
          currency: 'INR',
          receipt: bookingId,
          notes: {
            trek: trek.title,
            userId: req.user._id.toString(),
            batchId: batch.batchId
          }
        };
        const order = await razorpay.orders.create(orderOptions);
        razorpayOrderId = order.id;
        isTestMode = false;
      } catch (rzpErr) {
        console.warn('[Razorpay] Gateway order error, utilizing test mode order:', rzpErr.message);
        razorpayOrderId = `order_rzp_mock_${Date.now()}`;
      }
    }

    // Create booking record in pending state
    const booking = await Booking.create({
      bookingId,
      user: req.user._id,
      trek: trek._id,
      trekTitle: trek.title,
      batchId: batch.batchId,
      startDate: batch.startDate,
      endDate: batch.endDate,
      contactName: contactName || req.user.name,
      contactEmail: contactEmail || req.user.email,
      contactPhone: contactPhone || req.user.phone,
      emergencyPhone: emergencyPhone || '',
      participants,
      participantCount: requestedSlots,
      basePricePerPerson,
      subtotal,
      gstAmount,
      totalAmount,
      paymentStatus: 'pending',
      bookingStatus: 'pending',
      razorpayOrderId,
      specialNotes: specialNotes || ''
    });

    // Create pending payment log
    await Payment.create({
      booking: booking._id,
      user: req.user._id,
      orderId: razorpayOrderId,
      amount: totalAmount,
      currency: 'INR',
      status: 'created'
    });

    res.status(201).json({
      success: true,
      booking,
      razorpayOrder: {
        id: razorpayOrderId,
        amount: totalAmount * 100,
        currency: 'INR',
        keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_beyond9to5_mock',
        isTestMode
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify payment and confirm booking
// @route   POST /api/bookings/verify
// @access  Private
exports.verifyBookingPayment = async (req, res, next) => {
  try {
    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const booking = await Booking.findOne({ bookingId });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    // Prevent double verification
    if (booking.paymentStatus === 'completed' && booking.bookingStatus === 'confirmed') {
      return res.json({
        success: true,
        message: 'Booking is already confirmed.',
        booking
      });
    }

    // Verify signature if live Razorpay secret is present
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (keySecret && !keySecret.includes('placeholder') && razorpay_signature) {
      const generated_signature = crypto
        .createHmac('sha256', keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generated_signature !== razorpay_signature) {
        booking.paymentStatus = 'failed';
        await booking.save();
        return res.status(400).json({
          success: false,
          message: 'Payment signature verification failed.'
        });
      }
    }

    // Update booking to confirmed
    booking.paymentStatus = 'completed';
    booking.bookingStatus = 'confirmed';
    booking.razorpayPaymentId = razorpay_payment_id || `pay_sim_${Date.now()}`;
    booking.razorpaySignature = razorpay_signature || 'simulated_signature';
    await booking.save();

    // Deduct slots in the Trek document
    const trek = await Trek.findById(booking.trek);
    if (trek) {
      const batch = trek.batches.find(b => b.batchId === booking.batchId);
      if (batch) {
        batch.bookedSlots += booking.participantCount;
        if (batch.bookedSlots >= batch.totalSlots) {
          batch.status = 'sold_out';
        } else if (batch.bookedSlots >= batch.totalSlots - 4) {
          batch.status = 'filling_fast';
        }
        await trek.save();
      }
    }

    // Update payment record
    await Payment.findOneAndUpdate(
      { orderId: razorpay_order_id },
      {
        paymentId: razorpay_payment_id || `pay_sim_${Date.now()}`,
        signature: razorpay_signature || 'simulated_signature',
        status: 'captured'
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: 'Payment verified and booking confirmed successfully!',
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('trek', 'title slug images destination durationDays altitude')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking details by ID or bookingId
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res, next) => {
  try {
    const query = req.params.id.startsWith('B9TO5-')
      ? { bookingId: req.params.id }
      : { _id: req.params.id };

    const booking = await Booking.findOne(query)
      .populate('trek')
      .populate('user', 'name email phone avatar');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    // Check ownership or admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this booking.' });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
  try {
    const { status, trekId } = req.query;
    const filter = {};

    if (status) filter.bookingStatus = status;
    if (trekId) filter.trek = trekId;

    const bookings = await Booking.find(filter)
      .populate('trek', 'title slug destination price')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status (Admin)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { bookingStatus, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    const previousStatus = booking.bookingStatus;
    if (bookingStatus) booking.bookingStatus = bookingStatus;
    if (paymentStatus) booking.paymentStatus = paymentStatus;

    // If cancelled, restore slots
    if (bookingStatus === 'cancelled' && previousStatus === 'confirmed') {
      const trek = await Trek.findById(booking.trek);
      if (trek) {
        const batch = trek.batches.find(b => b.batchId === booking.batchId);
        if (batch) {
          batch.bookedSlots = Math.max(0, batch.bookedSlots - booking.participantCount);
          if (batch.status === 'sold_out' && batch.bookedSlots < batch.totalSlots) {
            batch.status = 'available';
          }
          await trek.save();
        }
      }
    }

    await booking.save();

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      booking
    });
  } catch (error) {
    next(error);
  }
};
