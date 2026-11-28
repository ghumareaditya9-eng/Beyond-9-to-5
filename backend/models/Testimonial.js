const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    default: 'Software Engineer @ Tech Corp'
  },
  trekName: {
    type: String,
    required: true
  },
  avatar: {
    type: String,
    default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  rating: {
    type: Number,
    default: 5
  },
  comment: {
    type: String,
    required: true
  },
  trekDate: {
    type: String,
    default: 'October 2026'
  },
  isFeatured: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
