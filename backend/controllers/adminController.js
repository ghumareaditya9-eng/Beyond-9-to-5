const Trek = require('../models/Trek');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Payment = require('../models/Payment');

// @desc    Get Admin Dashboard KPI Statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalTreks = await Trek.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ bookingStatus: 'confirmed' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Calculate total revenue from confirmed bookings
    const confirmedList = await Booking.find({ paymentStatus: 'completed' }, 'totalAmount');
    const totalRevenue = confirmedList.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

    // Calculate upcoming bookings
    const today = new Date();
    const upcomingBookings = await Booking.countDocuments({
      startDate: { $gte: today },
      bookingStatus: 'confirmed'
    });

    // Recent 5 bookings
    const recentBookings = await Booking.find()
      .populate('trek', 'title price destination')
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(6);

    // Popular treks
    const popularTreks = await Trek.find({ isPopular: true })
      .select('title destination price rating batches')
      .limit(4);

    res.json({
      success: true,
      stats: {
        totalTreks,
        totalBookings,
        confirmedBookings,
        totalUsers,
        totalRevenue,
        upcomingBookings
      },
      recentBookings,
      popularTreks
    });
  } catch (error) {
    next(error);
  }
};
