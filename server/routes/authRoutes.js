const express = require('express');
const { loginAdmin, getCurrentAdmin, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', loginAdmin);
router.get('/me', protect, getCurrentAdmin);
router.put('/password', protect, updatePassword);

module.exports = router;
