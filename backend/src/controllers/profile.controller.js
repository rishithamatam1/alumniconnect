const Profile = require('../models/Profile');

// GET MY PROFILE
const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE MY PROFILE
const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    updates.lastProfileUpdate = Date.now();

    // Calculate trust score
    let trustScore = 40; // base (dataset verified)
    if (updates.linkedinUrl) trustScore += 20;
    if (updates.bio) trustScore += 10;
    if (updates.skills && updates.skills.length > 0) trustScore += 10;
    if (updates.profileCompleted) trustScore += 20;
    updates.trustScore = trustScore;

    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.userId },
      updates,
      { new: true, upsert: true }
    );

    res.json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ANY PROFILE BY ID
const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getMyProfile, updateProfile, getProfileById };