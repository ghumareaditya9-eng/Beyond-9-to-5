const express = require('express');
const router = express.Router();
const {
  createBooking,
  verifyBookingPayment,
  getUserBookings,
  getBookingById,
  getAllBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createBooking)
  .get(protect, adminOnly, getAllBookings);

router.post('/verify', protect, verifyBookingPayment);
router.get('/my-bookings', protect, getUserBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id/status', protect, adminOnly, updateBookingStatus);

module.exports = router;
