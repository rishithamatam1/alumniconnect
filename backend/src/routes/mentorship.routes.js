const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const {
  sendRequest,
  respondRequest,
  getMyRequests,
} = require('../controllers/mentorship.controller');

router.post('/request', authMiddleware, roleMiddleware('student'), sendRequest);
router.post('/respond', authMiddleware, roleMiddleware('alumni'), respondRequest);
router.get('/my-requests', authMiddleware, getMyRequests);

module.exports = router;