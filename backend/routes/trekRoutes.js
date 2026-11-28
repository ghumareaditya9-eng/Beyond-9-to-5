const express = require('express');
const router = express.Router();
const {
  getTreks,
  getTrekBySlug,
  getTrekById,
  createTrek,
  updateTrek,
  deleteTrek
} = require('../controllers/trekController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(getTreks)
  .post(protect, adminOnly, createTrek);

router.route('/id/:id')
  .get(getTrekById)
  .put(protect, adminOnly, updateTrek)
  .delete(protect, adminOnly, deleteTrek);

router.route('/:slug')
  .get(getTrekBySlug);

module.exports = router;
