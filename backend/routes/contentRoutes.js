const express = require('express');
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  deleteTestimonial,
  getGallery,
  createGalleryItem,
  deleteGalleryItem,
  submitContactMessage,
  getContactMessages,
  updateContactMessageStatus
} = require('../controllers/contentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Testimonials
router.route('/testimonials')
  .get(getTestimonials)
  .post(protect, createTestimonial);

router.delete('/testimonials/:id', protect, adminOnly, deleteTestimonial);

// Gallery
router.route('/gallery')
  .get(getGallery)
  .post(protect, adminOnly, createGalleryItem);

router.delete('/gallery/:id', protect, adminOnly, deleteGalleryItem);

// Contact messages
router.route('/contact')
  .post(submitContactMessage)
  .get(protect, adminOnly, getContactMessages);

router.put('/contact/:id', protect, adminOnly, updateContactMessageStatus);

module.exports = router;
