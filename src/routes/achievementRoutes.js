const express = require('express');
const router = express.Router();
const {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement
} = require('../controllers/achievementController');
const authMiddleware = require('../middleware/auth');

router.get('/', getAchievements);
router.post('/', authMiddleware, createAchievement);
router.put('/:id', authMiddleware, updateAchievement);
router.delete('/:id', authMiddleware, deleteAchievement);

module.exports = router;
