const xlsx = require('xlsx');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Profile = require('../models/Profile');

// UPLOAD EXCEL DATASET & CREATE ACCOUNTS
const uploadDataset = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const workbook = xlsx.readFile(req.file.path, { type: 'file' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(sheet);

    let created = 0;
    let skipped = 0;

    for (const row of data) {
      const { identifier, name, email, phone, branch, year, batch, defaultPassword, role } = row;

      // Skip if user already exists
      const existing = await User.findOne({ identifier });
      if (existing) { skipped++; continue; }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(defaultPassword.toString(), salt);

      // Create user
      const user = await User.create({
        identifier,
        role: role.toLowerCase(),
        passwordHash,
        email,
        phone,
        isFirstLogin: true,
        isActive: true,
      });

      // Create empty profile
      await Profile.create({
        userId: user._id,
        name,
        email,
        phone,
        branch,
        year: year?.toString(),
        passoutYear: batch?.toString(),
        rollNo: role.toLowerCase() === 'student' ? identifier : null,
        alumniId: role.toLowerCase() === 'alumni' ? identifier : null,
        employeeId: role.toLowerCase() === 'faculty' ? identifier : null,
      });

      created++;
    }

    res.json({
      message: 'Dataset uploaded successfully',
      created,
      skipped,
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// BLOCK / UNBLOCK USER
const toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User ${user.isActive ? 'unblocked' : 'blocked'} successfully`,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ANALYTICS
const getAnalytics = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalAlumni = await User.countDocuments({ role: 'alumni' });
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalUsers = await User.countDocuments();
    const blockedUsers = await User.countDocuments({ isActive: false });

    res.json({
      totalUsers,
      totalStudents,
      totalAlumni,
      totalFaculty,
      blockedUsers,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { uploadDataset, getAllUsers, toggleBlockUser, getAnalytics };