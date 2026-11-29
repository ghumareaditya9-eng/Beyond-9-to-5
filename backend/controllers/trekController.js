const Trek = require('../models/Trek');

// @desc    Get all treks with rich filtering and search
// @route   GET /api/treks
// @access  Public
exports.getTreks = async (req, res, next) => {
  try {
    const {
      search,
      destination,
      difficulty,
      minPrice,
      maxPrice,
      durationDays,
      season,
      isFeatured,
      isPopular,
      sortBy
    } = req.query;

    const filter = { state: 'Maharashtra' };

    // Search keyword
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { state: { $regex: search, $options: 'i' } },
        { overview: { $regex: search, $options: 'i' } }
      ];
    }

    // Destination filter
    if (destination && destination !== 'All') {
      filter.destination = { $regex: destination, $options: 'i' };
    }

    // Difficulty filter
    if (difficulty && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Duration filter
    if (durationDays && durationDays !== 'All') {
      if (durationDays === 'weekend') {
        filter.durationDays = { $lte: 3 };
      } else if (durationDays === 'short') {
        filter.durationDays = { $gte: 4, $lte: 5 };
      } else if (durationDays === 'long') {
        filter.durationDays = { $gte: 6 };
      } else {
        filter.durationDays = Number(durationDays);
      }
    }

    // Featured or Popular
    if (isFeatured === 'true') filter.isFeatured = true;
    if (isPopular === 'true') filter.isPopular = true;

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sortBy === 'price_asc') sortOption = { price: 1 };
    if (sortBy === 'price_desc') sortOption = { price: -1 };
    if (sortBy === 'duration_asc') sortOption = { durationDays: 1 };
    if (sortBy === 'duration_desc') sortOption = { durationDays: -1 };
    if (sortBy === 'rating') sortOption = { rating: -1 };

    const treks = await Trek.find(filter).sort(sortOption);

    // Get unique destinations and difficulties for UI filter dropdowns
    const allTreks = await Trek.find({}, 'destination difficulty');
    const availableDestinations = [...new Set(allTreks.map(t => t.destination))];
    const availableDifficulties = [...new Set(allTreks.map(t => t.difficulty))];

    res.json({
      success: true,
      count: treks.length,
      availableDestinations,
      availableDifficulties,
      treks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single trek by slug
// @route   GET /api/treks/:slug
// @access  Public
exports.getTrekBySlug = async (req, res, next) => {
  try {
    const trek = await Trek.findOne({ slug: req.params.slug });

    if (!trek) {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }

    // Related treks recommendation
    const relatedTreks = await Trek.find({
      _id: { $ne: trek._id },
      $or: [
        { destination: trek.destination },
        { difficulty: trek.difficulty }
      ]
    }).limit(3);

    res.json({
      success: true,
      trek,
      relatedTreks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single trek by ID
// @route   GET /api/treks/id/:id
// @access  Public
exports.getTrekById = async (req, res, next) => {
  try {
    const trek = await Trek.findById(req.params.id);
    if (!trek) {
      return res.status(404).json({ success: false, message: 'Trek not found' });
    }
    res.json({ success: true, trek });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new trek (Admin)
// @route   POST /api/treks
// @access  Private/Admin
exports.createTrek = async (req, res, next) => {
  try {
    let trekData = { ...req.body };

    // Auto-generate slug if missing
    if (!trekData.slug && trekData.title) {
      trekData.slug = trekData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }

    // Lock state to Maharashtra
    trekData.state = 'Maharashtra';

    const trek = await Trek.create(trekData);

    res.status(201).json({
      success: true,
      message: 'Trek created successfully',
      trek
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update trek (Admin)
// @route   PUT /api/treks/:id
// @access  Private/Admin
exports.updateTrek = async (req, res, next) => {
  try {
    let trek = await Trek.findById(req.params.id);

    if (!trek) {
      return res.status(404).json({ success: false, message: 'Trek not found' });
    }

    trek = await Trek.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'Trek updated successfully',
      trek
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete trek (Admin)
// @route   DELETE /api/treks/:id
// @access  Private/Admin
exports.deleteTrek = async (req, res, next) => {
  try {
    const trek = await Trek.findById(req.params.id);

    if (!trek) {
      return res.status(404).json({ success: false, message: 'Trek not found' });
    }

    await Trek.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Trek removed successfully'
    });
  } catch (error) {
    next(error);
  }
};
