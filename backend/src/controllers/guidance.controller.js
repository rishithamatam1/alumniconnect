const GuidanceRequest = require('../models/GuidanceRequest');
const Notification = require('../models/Notification');
const Profile = require('../models/Profile');
const User = require('../models/User');

// CREATE GUIDANCE REQUEST (student raises doubt)
const createGuidance = async (req, res) => {
  try {
    const { domain, topic, description, urgency } = req.body;
    const studentId = req.user.userId;

    const guidance = await GuidanceRequest.create({
      studentId,
      domain,
      topic,
      description,
      urgency,
    });

    res.json({ message: 'Guidance request created successfully', guidance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL GUIDANCE REQUESTS (alumni sees domain-related doubts)
const getGuidanceRequests = async (req, res) => {
  try {
    const userId = req.user.userId;
    const role = req.user.role;

    let requests;

    if (role === 'alumni') {
      // Get alumni domain
      const alumniProfile = await Profile.findOne({ userId });
      const domain = alumniProfile?.domainExpertise;

      // Show open requests in their domain
      requests = await GuidanceRequest.find({
        domain: { $regex: domain, $options: 'i' },
        status: 'open',
      }).populate('studentId', 'name');

    } else if (role === 'student') {
      // Show student's own requests
      requests = await GuidanceRequest.find({ studentId: userId });
    } else {
      // Faculty/admin sees all
      requests = await GuidanceRequest.find();
    }

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// RESPOND TO GUIDANCE REQUEST (alumni accepts)
const respondGuidance = async (req, res) => {
  try {
    const { requestId, status } = req.body;
    const alumniId = req.user.userId;

    const guidance = await GuidanceRequest.findByIdAndUpdate(
      requestId,
      {
        status,
        assignedAlumniId: alumniId,
      },
      { new: true }
    );

    if (!guidance) return res.status(404).json({ message: 'Request not found' });

    // Get alumni name
    const alumniProfile = await Profile.findOne({ userId: alumniId });
    const alumniName = alumniProfile ? alumniProfile.name : 'An alumni';

    // Notify student
    await Notification.create({
      userId: guidance.studentId,
      title: 'Guidance Request Accepted',
      message: `${alumniName} has accepted your guidance request on "${guidance.topic}"`,
      type: 'guidance_accepted',
    });

    res.json({ message: 'Guidance request updated successfully', guidance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createGuidance, getGuidanceRequests, respondGuidance };