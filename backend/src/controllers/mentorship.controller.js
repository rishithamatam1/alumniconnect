const MentorshipRequest = require('../models/MentorshipRequest');
const Notification = require('../models/Notification');
const Profile = require('../models/Profile');

// SEND MENTORSHIP REQUEST
const sendRequest = async (req, res) => {
  try {
    const { alumniId, message } = req.body;
    const studentId = req.user.userId;

    // Check if request already exists
    const existing = await MentorshipRequest.findOne({ studentId, alumniId });
    if (existing) {
      return res.status(400).json({ message: 'Request already sent' });
    }

    const request = await MentorshipRequest.create({
      studentId,
      alumniId,
      message,
    });

    // Get student name for notification
    const studentProfile = await Profile.findOne({ userId: studentId });
    const studentName = studentProfile ? studentProfile.name : 'A student';

    // Notify alumni
    await Notification.create({
      userId: alumniId,
      title: 'New Mentorship Request',
      message: `${studentName} has sent you a mentorship request`,
      type: 'mentorship_request',
    });

    res.json({ message: 'Mentorship request sent successfully', request });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// RESPOND TO MENTORSHIP REQUEST (accept/reject)
const respondRequest = async (req, res) => {
  try {
    const { requestId, status } = req.body;

    const request = await MentorshipRequest.findByIdAndUpdate(
      requestId,
      { status },
      { new: true }
    );

    if (!request) return res.status(404).json({ message: 'Request not found' });

    // Get alumni name for notification
    const alumniProfile = await Profile.findOne({ userId: req.user.userId });
    const alumniName = alumniProfile ? alumniProfile.name : 'Alumni';

    // Notify student
    await Notification.create({
      userId: request.studentId,
      title: `Mentorship Request ${status === 'accepted' ? 'Accepted' : 'Rejected'}`,
      message: `${alumniName} has ${status} your mentorship request`,
      type: status === 'accepted' ? 'mentorship_accepted' : 'mentorship_rejected',
    });

    res.json({ message: `Request ${status} successfully`, request });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET MY MENTORSHIP REQUESTS
const getMyRequests = async (req, res) => {
  try {
    const userId = req.user.userId;
    const role = req.user.role;

    let requests;

    if (role === 'student') {
      requests = await MentorshipRequest.find({ studentId: userId })
        .populate('alumniId', 'name');
    } else if (role === 'alumni') {
      requests = await MentorshipRequest.find({ alumniId: userId })
        .populate('studentId', 'name');
    }

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { sendRequest, respondRequest, getMyRequests };