const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const multer = require('multer');
const {
  uploadDataset,
  getAllUsers,
  toggleBlockUser,
  getAnalytics,
} = require('../controllers/admin.controller');

// Multer setup for Excel file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    cb(null, true); // accept all files
  }
});

router.post('/upload-excel', authMiddleware, roleMiddleware('admin'), upload.single('file'), uploadDataset);
router.get('/users', authMiddleware, roleMiddleware('admin'), getAllUsers);
router.patch('/block-user/:id', authMiddleware, roleMiddleware('admin'), toggleBlockUser);
router.get('/analytics', authMiddleware, roleMiddleware('admin'), getAnalytics);

module.exports = router;