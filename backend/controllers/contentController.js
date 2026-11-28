const Testimonial = require('../models/Testimonial');
const Gallery = require('../models/Gallery');
const ContactMessage = require('../models/ContactMessage');

// @desc    Get all testimonials
// @route   GET /api/content/testimonials
// @access  Public
exports.getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a testimonial (Admin or User)
// @route   POST /api/content/testimonials
// @access  Private
exports.createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body);
    res.status(201).json({ success: true, testimonial });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a testimonial (Admin)
// @route   DELETE /api/content/testimonials/:id
// @access  Private/Admin
exports.deleteTestimonial = async (req, res, next) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get gallery items
// @route   GET /api/content/gallery
// @access  Public
exports.getGallery = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};
    const gallery = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: gallery.length, gallery });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a gallery item (Admin)
// @route   POST /api/content/gallery
// @access  Private/Admin
exports.createGalleryItem = async (req, res, next) => {
  try {
    const galleryItem = await Gallery.create(req.body);
    res.status(201).json({ success: true, galleryItem });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a gallery item (Admin)
// @route   DELETE /api/content/gallery/:id
// @access  Private/Admin
exports.deleteGalleryItem = async (req, res, next) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Gallery item deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit contact message
// @route   POST /api/content/contact
// @access  Public
exports.submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, trekOfInterest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and message.' });
    }

    const contact = await ContactMessage.create({
      name,
      email,
      phone: phone || '',
      subject: subject || 'Trek Inquiry',
      trekOfInterest: trekOfInterest || 'General',
      message
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out to BEYOND 9 TO 5! Our trek leaders will get back to you within 24 hours.',
      contact
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all contact messages (Admin)
// @route   GET /api/content/contact
// @access  Private/Admin
exports.getContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact message status (Admin)
// @route   PUT /api/content/contact/:id
// @access  Private/Admin
exports.updateContactMessageStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, message });
  } catch (error) {
    next(error);
  }
};
