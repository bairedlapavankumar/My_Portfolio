const express = require('express');
const { serviceHandlers } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', serviceHandlers.getAll);
router.post('/', protect, serviceHandlers.createOne);
router.put('/:id', protect, serviceHandlers.updateOne);
router.delete('/:id', protect, serviceHandlers.deleteOne);

module.exports = router;
