const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const {
  searchUsers,
  filterUsers,
  getRecommendations,
} = require('../controllers/search.controller');

router.get('/search', authMiddleware, searchUsers);
router.get('/filter', authMiddleware, filterUsers);
router.get('/recommendations', authMiddleware, getRecommendations);

module.exports = router;