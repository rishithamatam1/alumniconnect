const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const sendOTP = require('../utils/sendOTP');

// Store OTPs temporarily
const otpStore = {};

// LOGIN
const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const user = await User.findOne({ identifier });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.isActive) return res.status(403).json({ message: 'Account is blocked' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    const token = generateToken(user._id, user.role);

    res.json({
      token,
      role: user.role,
      isFirstLogin: user.isFirstLogin,
      userId: user._id,
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CHANGE PASSWORD (first login)
const changePassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    const userId = req.user.userId;

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await User.findByIdAndUpdate(userId, {
      passwordHash,
      isFirstLogin: false,
    });

    res.json({ message: 'Password changed successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// FORGOT PASSWORD - send OTP
const forgotPassword = async (req, res) => {
  try {
    const { identifier } = req.body;

    const user = await User.findOne({ identifier });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.email) {
      return res.status(400).json({ 
        message: 'No email found. Please contact admin.' 
      });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[identifier] = {
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    };

    // Mask email
    const emailParts = user.email.split('@');
    const maskedEmail = emailParts[0].slice(0, 3) + '****@' + emailParts[1];

    await sendOTP(user.email, otp);

    res.json({ 
      message: 'OTP sent successfully',
      maskedEmail,
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// VERIFY OTP
const verifyOTP = async (req, res) => {
  try {
    const { identifier, otp } = req.body;

    const stored = otpStore[identifier];
    if (!stored) return res.status(400).json({ message: 'OTP not found' });

    if (Date.now() > stored.expiresAt) {
      delete otpStore[identifier];
      return res.status(400).json({ message: 'OTP expired' });
    }

    if (stored.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // Mark OTP as verified
    otpStore[identifier].verified = true;

    res.json({ message: 'OTP verified successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { identifier, newPassword } = req.body;

    const stored = otpStore[identifier];
    if (!stored || !stored.verified) {
      return res.status(400).json({ message: 'Please verify OTP first' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await User.findOneAndUpdate({ identifier }, { passwordHash });

    delete otpStore[identifier];

    res.json({ message: 'Password reset successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { login, changePassword, forgotPassword, verifyOTP, resetPassword };