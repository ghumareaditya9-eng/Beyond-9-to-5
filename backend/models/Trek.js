const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  distance: { type: String, default: '' },
  altitude: { type: String, default: '' },
  stay: { type: String, default: 'Alpine Tents / Homestay' },
  meals: { type: String, default: 'Breakfast, Lunch, Dinner' }
}, { _id: false });

const batchSchema = new mongoose.Schema({
  batchId: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalSlots: { type: Number, required: true, default: 20 },
  bookedSlots: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['available', 'filling_fast', 'sold_out'],
    default: 'available'
  }
});

const trekSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a trek title'],
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  tagline: {
    type: String,
    default: 'Escape the 9 to 5 and conquer new heights.'
  },
  destination: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
    default: 'Maharashtra',
    enum: ['Maharashtra']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Easy to Moderate', 'Moderate', 'Moderate to Difficult', 'Difficult'],
    default: 'Moderate'
  },
  durationDays: {
    type: Number,
    required: true
  },
  durationNights: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number,
    default: 0
  },
  altitude: {
    type: String,
    required: true
  },
  trekDistance: {
    type: String,
    default: '24 km'
  },
  bestSeason: {
    type: String,
    default: 'May to October'
  },
  maxGroupSize: {
    type: Number,
    default: 18
  },
  ageLimit: {
    type: String,
    default: '12 - 55 years'
  },
  pickupDropLocation: {
    type: String,
    default: 'Dehradun / Rishikesh Railway Station'
  },
  images: [{
    type: String,
    required: true
  }],
  overview: {
    type: String,
    required: true
  },
  highlights: [{
    type: String
  }],
  itinerary: [itineraryDaySchema],
  inclusions: [{
    type: String
  }],
  exclusions: [{
    type: String
  }],
  thingsToCarry: [{
    category: { type: String },
    items: [{ type: String }]
  }],
  importantInstructions: [{
    type: String
  }],
  cancellationPolicy: {
    type: String,
    default: 'Free cancellation up to 15 days before the trek date. 50% refund if cancelled 7-14 days prior. No refunds inside 7 days.'
  },
  batches: [batchSchema],
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 4.9
  },
  totalReviews: {
    type: Number,
    default: 34
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Trek', trekSchema);
