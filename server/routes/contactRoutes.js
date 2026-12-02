const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  submitContact,
  getMessages,
  updateMessageStatus,
  deleteMessage,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries sent from this IP. Please try again in 15 minutes.',
  },
});

router.post('/', contactLimiter, submitContact);
router.get('/', protect, getMessages);
router.patch('/:id', protect, updateMessageStatus);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
