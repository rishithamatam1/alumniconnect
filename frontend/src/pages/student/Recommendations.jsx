import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestedIds, setRequestedIds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const res = await API.get('/users/recommendations');
      setRecommendations(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const sendMentorshipRequest = async (alumniId) => {
    try {
      await API.post('/mentorship/request', {
        alumniId,
        message: 'Hi! I would love to connect with you for mentorship.',
      });
      setRequestedIds(prev => [...prev, alumniId]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const rankBadge = (index) => {
    if (index === 0) return { bg: '#FFD700', text: '#92400e', label: '🥇' };
    if (index === 1) return { bg: '#E5E7EB', text: '#374151', label: '🥈' };
    if (index === 2) return { bg: '#FED7AA', text: '#92400e', label: '🥉' };
    return { bg: '#EEF2FF', text: '#1a2744', label: `#${index + 1}` };
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Bar */}
      <div className="text-white px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md" style={{backgroundColor: '#1a2744'}}>
        <button onClick={() => navigate(-1)} className="hover:opacity-80 transition text-sm">← Back</button>
        <h1 className="font-bold text-lg">Recommendations</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Header Card */}
        <div className="rounded-2xl p-6 mb-6 text-white" style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
          <h2 className="text-2xl font-bold mb-1">⭐ Top Mentor Matches</h2>
          <p className="text-blue-100 text-sm">Alumni ranked by domain match, skills overlap and profile completeness</p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3"
              style={{borderColor: '#1a2744', borderTopColor: 'transparent'}}></div>
            <p className="text-gray-400">Finding best matches for you...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && recommendations.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <p className="text-6xl mb-4">🎯</p>
            <p className="text-gray-700 font-bold text-xl">No recommendations yet</p>
            <p className="text-gray-400 text-sm mt-2 max-w-sm mx-auto">
              Complete your profile and set your interested domain to get personalized mentor recommendations
            </p>
            <button onClick={() => navigate('/profile/edit')}
              className="mt-6 text-white px-8 py-3 rounded-xl font-semibold shadow-md"
              style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
              Complete My Profile
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && recommendations.length > 0 && (
          <div className="space-y-4">
            <p className="text-gray-500 text-sm px-1">{recommendations.length} mentor{recommendations.length > 1 ? 's' : ''} matched</p>
            {recommendations.map((profile, index) => {
              const badge = rankBadge(index);
              const isRequested = requestedIds.includes(profile.userId);
              return (
                <div key={profile._id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition">

                  {/* Top accent for top 3 */}
                  {index < 3 && (
                    <div className="h-1 w-full" style={{
                      background: index === 0 ? 'linear-gradient(90deg, #FFD700, #FFA500)' :
                                  index === 1 ? 'linear-gradient(90deg, #C0C0C0, #A0A0A0)' :
                                  'linear-gradient(90deg, #CD7F32, #A0522D)'
                    }} />
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">

                        {/* Rank Badge */}
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                          style={{backgroundColor: badge.bg, color: badge.text}}>
                          {badge.label}
                        </div>

                        {/* Avatar */}
                        <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-sm flex-shrink-0"
                          style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
                          {profile.name?.charAt(0) || '?'}
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-800 text-lg">{profile.name}</h3>
                          {profile.company && (
                            <p className="text-gray-500 text-sm">{profile.jobRole} @ {profile.company}</p>
                          )}
                          {profile.domainExpertise && (
                            <span className="inline-block text-xs px-2 py-0.5 rounded-full text-white mt-1"
                              style={{backgroundColor: '#1a2744'}}>
                              {profile.domainExpertise}
                            </span>
                          )}
                          {profile.skills?.length > 0 && (
                            <div className="flex gap-1 mt-2 flex-wrap">
                              {profile.skills.slice(0, 4).map((skill, i) => (
                                <span key={i} className="text-xs px-2 py-0.5 rounded-lg border border-gray-200 text-gray-600">
                                  {skill}
                                </span>
                              ))}
                              {profile.skills.length > 4 && (
                                <span className="text-xs text-gray-400">+{profile.skills.length - 4}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-end gap-2 ml-4">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          profile.mentorshipAvailability === 'Available'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-500'}`}>
                          {profile.mentorshipAvailability === 'Available' ? '✓ Open to Mentor' : '✗ Busy'}
                        </span>

                        <div className="flex gap-2">
                          <button
                            onClick={() => navigate(`/profile/view/${profile.userId}`)}
                            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-gray-400 transition">
                            View Profile
                          </button>
                          {profile.mentorshipAvailability === 'Available' && (
                            <button
                              onClick={() => sendMentorshipRequest(profile.userId)}
                              disabled={isRequested}
                              className="text-sm px-3 py-1.5 rounded-lg text-white font-medium transition disabled:opacity-60"
                              style={{backgroundColor: isRequested ? '#64748b' : '#1a2744'}}>
                              {isRequested ? '✓ Sent' : '🤝 Request'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default Recommendations;