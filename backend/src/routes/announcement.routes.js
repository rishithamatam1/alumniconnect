const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  togglePin,
} = require('../controllers/announcement.controller');

router.post('/create', authMiddleware, roleMiddleware('faculty', 'admin'), createAnnouncement);
router.get('/all', authMiddleware, getAnnouncements);
router.get('/:id', authMiddleware, getAnnouncementById);
router.put('/:id', authMiddleware, roleMiddleware('faculty', 'admin'), updateAnnouncement);
router.delete('/:id', authMiddleware, roleMiddleware('faculty', 'admin'), deleteAnnouncement);
router.patch('/:id/pin', authMiddleware, roleMiddleware('faculty', 'admin'), togglePin);

module.exports = router;