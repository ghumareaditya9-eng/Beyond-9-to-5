const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    default: 'Leaving the desk behind, walking into the wild. #Beyond9to5'
  },
  instagramPostUrl: {
    type: String,
    default: 'https://www.instagram.com/beyond9to5__/'
  },
  category: {
    type: String,
    enum: ['Himalayas', 'Weekend Treks', 'Summit Moments', 'Campsite Life', 'Community'],
    default: 'Summit Moments'
  },
  likes: {
    type: Number,
    default: 184
  },
  isFeatured: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Gallery', gallerySchema);
