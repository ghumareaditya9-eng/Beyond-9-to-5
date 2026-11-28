const express = require('express');
const router = express.Router();
const { getMyPayments, getAllPayments } = require('../controllers/paymentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/my-payments', protect, getMyPayments);
router.get('/', protect, adminOnly, getAllPayments);

module.exports = router;
