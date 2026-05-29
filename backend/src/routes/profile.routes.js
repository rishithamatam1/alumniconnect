const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const {
  getMyProfile,
  updateProfile,
  getProfileById,
} = require('../controllers/profile.controller');

router.get('/me', authMiddleware, getMyProfile);
router.put('/update', authMiddleware, updateProfile);
router.get('/:id', authMiddleware, getProfileById);

module.exports = router;