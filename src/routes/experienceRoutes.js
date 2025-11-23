const express = require('express');
const router = express.Router();
const {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience
} = require('../controllers/experienceController');
const authMiddleware = require('../middleware/auth');

router.get('/', getExperiences);
router.post('/', authMiddleware, createExperience);
router.put('/:id', authMiddleware, updateExperience);
router.delete('/:id', authMiddleware, deleteExperience);

module.exports = router;
