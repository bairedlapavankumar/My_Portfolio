const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getPublicFeedback,
  submitFeedback,
  getAdminFeedback,
  toggleFeedbackApproval,
  deleteFeedback,
} = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const feedbackLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many feedback submissions from this IP. Please try again later.',
  },
});

router.get('/', getPublicFeedback);
router.post('/', feedbackLimiter, submitFeedback);
router.get('/admin', protect, getAdminFeedback);
router.patch('/:id', protect, toggleFeedbackApproval);
router.delete('/:id', protect, deleteFeedback);

module.exports = router;
