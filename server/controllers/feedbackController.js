const Feedback = require('../models/Feedback');
const { isDbConnected } = require('../config/db');

const computeRatingStats = (items = []) => {
  const totalReviews = items.length;
  const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  if (totalReviews === 0) {
    return { averageRating: 0, totalReviews: 0, breakdown };
  }

  let sum = 0;
  for (const item of items) {
    const r = Math.min(5, Math.max(1, Math.round(Number(item.rating) || 0)));
    sum += r;
    breakdown[r] = (breakdown[r] || 0) + 1;
  }

  return {
    averageRating: Number((sum / totalReviews).toFixed(1)),
    totalReviews,
    breakdown,
  };
};

const getPublicFeedback = async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.json({
        success: true,
        source: 'fallback',
        data: [],
        stats: computeRatingStats([]),
      });
    }

    const items = await Feedback.find({ isApproved: true }).sort({ createdAt: -1 }).lean();
    return res.json({
      success: true,
      source: 'database',
      data: items,
      stats: computeRatingStats(items),
    });
  } catch (error) {
    return next(error);
  }
};

const submitFeedback = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is currently unavailable. Please try again shortly.',
      });
    }

    const { clientName, roleOrCompany, projectTitle, rating, comment } = req.body;
    const numericRating = Number(rating);

    if (!clientName || !clientName.trim()) {
      return res.status(400).json({ success: false, message: 'Please enter your name.' });
    }
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Please select a star rating between 1 and 5.',
      });
    }
    if (!comment || comment.trim().length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Please write at least 8 characters of feedback.',
      });
    }

    const created = await Feedback.create({
      clientName: clientName.trim(),
      roleOrCompany: (roleOrCompany || '').trim(),
      projectTitle: (projectTitle || '').trim(),
      rating: numericRating,
      comment: comment.trim(),
      isApproved: true,
    });

    const allApproved = await Feedback.find({ isApproved: true }).sort({ createdAt: -1 }).lean();

    return res.status(201).json({
      success: true,
      message: 'Thank you for rating my work! Your feedback is now live.',
      data: created,
      stats: computeRatingStats(allApproved),
    });
  } catch (error) {
    return next(error);
  }
};

const getAdminFeedback = async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const items = await Feedback.find().sort({ createdAt: -1 }).lean();
    return res.json({
      success: true,
      data: items,
      stats: computeRatingStats(items.filter((i) => i.isApproved)),
    });
  } catch (error) {
    return next(error);
  }
};

const toggleFeedbackApproval = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const item = await Feedback.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Feedback entry not found.' });
    }
    item.isApproved = typeof req.body.isApproved === 'boolean' ? req.body.isApproved : !item.isApproved;
    await item.save();
    return res.json({ success: true, data: item });
  } catch (error) {
    return next(error);
  }
};

const deleteFeedback = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const deleted = await Feedback.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Feedback entry not found.' });
    }
    return res.json({ success: true, message: 'Feedback deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  computeRatingStats,
  getPublicFeedback,
  submitFeedback,
  getAdminFeedback,
  toggleFeedbackApproval,
  deleteFeedback,
};
