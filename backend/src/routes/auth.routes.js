const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const {
  login,
  changePassword,
  forgotPassword,
  verifyOTP,
  resetPassword,
} = require('../controllers/auth.controller');

router.post('/login', login);
router.post('/change-password', authMiddleware, changePassword);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);

module.exports = router;