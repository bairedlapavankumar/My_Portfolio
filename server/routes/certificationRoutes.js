const express = require('express');
const { certificationHandlers } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', certificationHandlers.getAll);
router.post('/', protect, certificationHandlers.createOne);
router.put('/:id', protect, certificationHandlers.updateOne);
router.delete('/:id', protect, certificationHandlers.deleteOne);

module.exports = router;
