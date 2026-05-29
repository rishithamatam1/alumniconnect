const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const {
  createGuidance,
  getGuidanceRequests,
  respondGuidance,
} = require('../controllers/guidance.controller');

router.post('/create', authMiddleware, roleMiddleware('student'), createGuidance);
router.get('/all', authMiddleware, getGuidanceRequests);
router.post('/respond', authMiddleware, roleMiddleware('alumni'), respondGuidance);

module.exports = router;