const express = require('express');
const router = express.Router();
const {
  getMessages,
  createMessage,
  updateMessage,
  deleteMessage
} = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getMessages);
router.post('/', createMessage);
router.patch('/:id', authMiddleware, updateMessage);
router.delete('/:id', authMiddleware, deleteMessage);

module.exports = router;
