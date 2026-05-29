const Announcement = require('../models/Announcement');
const Notification = require('../models/Notification');
const User = require('../models/User');

// CREATE ANNOUNCEMENT (faculty/admin only)
const createAnnouncement = async (req, res) => {
  try {
    const { title, content, targetAudience, priority, expiresAt } = req.body;
    const postedBy = req.user.userId;

    const announcement = await Announcement.create({
      title,
      content,
      postedBy,
      targetAudience,
      priority,
      expiresAt,
    });

    // Notify all target users
    let userFilter = {};
    if (targetAudience === 'students') userFilter.role = 'student';
    else if (targetAudience === 'alumni') userFilter.role = 'alumni';

    const users = await User.find(userFilter);

    const notifications = users.map(user => ({
      userId: user._id,
      title: `New Announcement: ${title}`,
      message: content.slice(0, 100),
      type: 'announcement',
    }));

    await Notification.insertMany(notifications);

    res.json({ message: 'Announcement created successfully', announcement });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL ANNOUNCEMENTS
const getAnnouncements = async (req, res) => {
  try {
    const role = req.user.role;

    let filter = {
      $or: [
        { targetAudience: 'all' },
        { targetAudience: role === 'student' ? 'students' : 'alumni' },
      ],
    };

    const announcements = await Announcement.find(filter)
      .populate('postedBy', 'name')
      .sort({ isPinned: -1, createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET SINGLE ANNOUNCEMENT
const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('postedBy', 'name');
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE ANNOUNCEMENT
const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });
    res.json({ message: 'Announcement updated successfully', announcement });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE ANNOUNCEMENT
const deleteAnnouncement = async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PIN / UNPIN ANNOUNCEMENT
const togglePin = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });

    announcement.isPinned = !announcement.isPinned;
    await announcement.save();

    res.json({ message: `Announcement ${announcement.isPinned ? 'pinned' : 'unpinned'}`, announcement });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  togglePin,
};