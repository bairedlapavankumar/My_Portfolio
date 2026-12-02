const express = require('express');
const { projectHandlers } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', projectHandlers.getAll);
router.post('/', protect, projectHandlers.createOne);
router.put('/:id', protect, projectHandlers.updateOne);
router.delete('/:id', protect, projectHandlers.deleteOne);

module.exports = router;
