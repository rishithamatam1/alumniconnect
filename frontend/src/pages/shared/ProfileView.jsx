import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const ProfileView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/profile/${id}`);
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const sendMentorshipRequest = async () => {
    try {
      await API.post('/mentorship/request', {
        alumniId: id,
        message: 'Hi! I would love to connect with you for mentorship.',
      });
      setRequestSent(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{borderColor: '#1a2744', borderTopColor: 'transparent'}}></div>
        <p className="text-gray-500">Loading profile...</p>
      </div>
    </div>
  );

  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-gray-500 text-lg">Profile not found</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-white px-6 py-2 rounded-lg" style={{backgroundColor: '#1a2744'}}>Go Back</button>
      </div>
    </div>
  );

  const trustColor = profile.trustScore >= 80 ? '#22c55e' : profile.trustScore >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Bar */}
      <div className="text-white px-8 py-4 flex items-center justify-between" style={{backgroundColor: '#1a2744'}}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 hover:opacity-80 transition text-sm">
          ← Back
        </button>
        <h1 className="font-bold text-lg">AlumniConnect</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">

        {/* Main Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          {/* Cover */}
          <div className="h-32 w-full" style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}} />

          {/* Avatar + Info */}
          <div className="px-8 pb-6">
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center text-3xl font-bold text-white shadow-lg" style={{backgroundColor: '#1a2744'}}>
                {profile.name?.charAt(0) || '?'}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-14">
                {profile.linkedinUrl && (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white transition"
                    style={{backgroundColor: '#0077b5'}}>
                    LinkedIn
                  </a>
                )}
                {profile.githubUrl && (
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 transition">
                    GitHub
                  </a>
                )}
                {user?.role === 'student' && (
                  <button
                    onClick={sendMentorshipRequest}
                    disabled={requestSent}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white transition disabled:opacity-60"
                    style={{backgroundColor: requestSent ? '#64748b' : '#1a2744'}}>
                    {requestSent ? '✓ Request Sent' : '🤝 Request Mentorship'}
                  </button>
                )}
              </div>
            </div>

            {/* Name & Title */}
            <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
            {profile.company && (
              <p className="text-gray-600 font-medium mt-1">{profile.jobRole} @ {profile.company}</p>
            )}
            {profile.designation && (
              <p className="text-gray-600 font-medium mt-1">{profile.designation} — {profile.department}</p>
            )}
            <p className="text-gray-400 text-sm mt-1">
              {profile.branch}
              {profile.year && ` • Year ${profile.year}`}
              {profile.passoutYear && ` • Batch of ${profile.passoutYear}`}
            </p>

            {/* Tags Row */}
            <div className="flex flex-wrap gap-2 mt-3">
              {(profile.interestedDomain || profile.domainExpertise) && (
                <span className="text-xs px-3 py-1 rounded-full font-medium text-white" style={{backgroundColor: '#1a2744'}}>
                  {profile.interestedDomain || profile.domainExpertise}
                </span>
              )}
              {profile.mentorshipAvailability && (
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  profile.mentorshipAvailability === 'Available'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-600'}`}>
                  {profile.mentorshipAvailability === 'Available' ? '✓ Open to Mentor' : '✗ Not Available'}
                </span>
              )}
              {profile.isVerified && (
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-blue-100 text-blue-700">
                  ✓ Verified
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Trust Score Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800">Trust Score</h3>
            <span className="text-2xl font-bold" style={{color: trustColor}}>{profile.trustScore}/100</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div className="h-3 rounded-full transition-all duration-500"
              style={{width: `${profile.trustScore}%`, backgroundColor: trustColor}} />
          </div>
          <p className="text-gray-400 text-xs mt-2">
            {profile.trustScore >= 80 ? 'Highly trusted profile' :
             profile.trustScore >= 50 ? 'Moderately trusted profile' :
             'Complete your profile to increase trust score'}
          </p>
        </div>

        {/* About */}
        {profile.bio && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">About</h3>
            <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
          </div>
        )}

        {/* Experience (Alumni) */}
        {profile.experienceSummary && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Experience</h3>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0" style={{backgroundColor: '#1a2744'}}>
                {profile.company?.charAt(0) || '🏢'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{profile.jobRole}</p>
                <p className="text-gray-500 text-sm">{profile.company}</p>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{profile.experienceSummary}</p>
              </div>
            </div>
          </div>
        )}

        {/* Skills */}
        {profile.skills?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, i) => (
                <span key={i} className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:border-gray-400 transition">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects (Student) */}
        {profile.projects?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.projects.map((project, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-4 hover:shadow-sm transition">
                  <p className="font-medium text-gray-800">🚀 {project}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Faculty Specific */}
        {profile.subjectsTaught?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Subjects Taught</h3>
            <div className="flex flex-wrap gap-2">
              {profile.subjectsTaught.map((subject, i) => (
                <span key={i} className="px-4 py-2 rounded-lg text-sm font-medium bg-orange-50 text-orange-700">
                  {subject}
                </span>
              ))}
            </div>
          </div>
        )}

        {profile.researchInterests?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Research Interests</h3>
            <div className="flex flex-wrap gap-2">
              {profile.researchInterests.map((interest, i) => (
                <span key={i} className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-50 text-blue-700">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}

        {profile.officeHours && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-2 text-lg">Office Hours</h3>
            <p className="text-gray-600">🕐 {profile.officeHours}</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProfileView;