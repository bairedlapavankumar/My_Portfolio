const express = require('express');
const { getPublicPortfolio, getProfile, updateProfile } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/portfolio', getPublicPortfolio);
router.get('/profile', getProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;
