const express = require('express');
const { skillHandlers } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', skillHandlers.getAll);
router.post('/', protect, skillHandlers.createOne);
router.put('/:id', protect, skillHandlers.updateOne);
router.delete('/:id', protect, skillHandlers.deleteOne);

module.exports = router;
