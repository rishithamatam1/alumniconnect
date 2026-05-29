const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: String,
  branch: String,
  email: String,
  phone: String,

  // Student specific
  rollNo: String,
  year: String,
  interestedDomain: String,
  skills: [String],
  interests: [String],
  githubUrl: String,
  projects: [String],

  // Alumni specific
  alumniId: String,
  passoutYear: String,
  company: String,
  jobRole: String,
  domainExpertise: String,
  experienceSummary: String,
  mentorshipAvailability: {
    type: String,
    enum: ['Available', 'Busy'],
    default: 'Available',
  },

  // Faculty specific
  employeeId: String,
  designation: String,
  department: String,
  subjectsTaught: [String],
  yearsOfExperience: Number,
  researchInterests: [String],
  officeHours: String,

  // Common
  linkedinUrl: String,
  bio: String,
  profileCompleted: {
    type: Boolean,
    default: false,
  },
  lastProfileUpdate: {
    type: Date,
    default: Date.now,
  },
  trustScore: {
    type: Number,
    default: 40,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model('Profile', profileSchema);