const Profile = require('../models/Profile');
const User = require('../models/User');

// SEARCH USERS
const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) return res.status(400).json({ message: 'Search query is required' });

    const profiles = await Profile.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { rollNo: { $regex: q, $options: 'i' } },
        { skills: { $regex: q, $options: 'i' } },
        { company: { $regex: q, $options: 'i' } },
        { domainExpertise: { $regex: q, $options: 'i' } },
      ],
    });

    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// FILTER USERS
const filterUsers = async (req, res) => {
  try {
    const { domain, branch, year, batch, skill, company } = req.query;

    const filter = {};

    if (domain) filter.interestedDomain = { $regex: domain, $options: 'i' };
    if (branch) filter.branch = { $regex: branch, $options: 'i' };
    if (year) filter.year = year;
    if (batch) filter.passoutYear = batch;
    if (skill) filter.skills = { $regex: skill, $options: 'i' };
    if (company) filter.company = { $regex: company, $options: 'i' };

    const profiles = await Profile.find(filter);

    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// RECOMMENDATIONS
const getRecommendations = async (req, res) => {
  try {
    const myProfile = await Profile.findOne({ userId: req.user.userId });
    if (!myProfile) return res.status(404).json({ message: 'Complete your profile first' });

    const myDomain = myProfile.interestedDomain;
    const mySkills = myProfile.skills || [];

    // Get all alumni profiles
    const alumniUsers = await User.find({ role: 'alumni' });
    const alumniIds = alumniUsers.map(a => a._id);
    const alumniProfiles = await Profile.find({ userId: { $in: alumniIds } });

    // Score each alumni
    const scored = alumniProfiles.map(alumni => {
      let score = 0;

      // Domain match
      if (alumni.domainExpertise === myDomain) score += 50;

      // Skill overlap
      const overlap = (alumni.skills || []).filter(s => mySkills.includes(s));
      score += overlap.length * 10;

      // Verified profile
      if (alumni.isVerified) score += 10;

      // Profile completeness
      if (alumni.profileCompleted) score += 10;

      // Has company
      if (alumni.company) score += 10;

      return { profile: alumni, score };
    });

    // Sort by score
    scored.sort((a, b) => b.score - a.score);

    const topRecommendations = scored.slice(0, 10).map(s => s.profile);

    res.json(topRecommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { searchUsers, filterUsers, getRecommendations };