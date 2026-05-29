import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const MentorshipRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await API.get('/mentorship/my-requests');
      setRequests(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const respondRequest = async (requestId, status) => {
    try {
      await API.post('/mentorship/respond', { requestId, status });
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  const statusColor = (status) => {
    if (status === 'accepted') return 'bg-green-100 text-green-600';
    if (status === 'rejected') return 'bg-red-100 text-red-500';
    return 'bg-yellow-100 text-yellow-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">🤝 Mentorship Requests</h2>
            <p className="text-gray-500">
              {user?.role === 'student' ? 'Your sent requests' : 'Requests from students'}
            </p>
          </div>
          <button onClick={() => navigate(-1)} className="text-indigo-600 hover:underline text-sm">
            ← Go Back
          </button>
        </div>

        {/* Requests List */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 text-center">
            <p className="text-gray-400 text-lg">No mentorship requests yet</p>
            {user?.role === 'student' && (
              <button onClick={() => navigate('/student/recommendations')}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                Find Mentors
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div key={req._id} className="bg-white rounded-2xl shadow p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {user?.role === 'student'
                        ? `To: ${req.alumniId?.name || 'Alumni'}`
                        : `From: ${req.studentId?.name || 'Student'}`}
                    </h3>
                    {req.message && (
                      <p className="text-gray-500 text-sm mt-1">"{req.message}"</p>
                    )}
                    <p className="text-gray-400 text-xs mt-2">
                      {new Date(req.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(req.status)}`}>
                      {req.status}
                    </span>

                    {/* Alumni can accept/reject pending requests */}
                    {user?.role === 'alumni' && req.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => respondRequest(req._id, 'accepted')}
                          className="text-sm bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition">
                          Accept
                        </button>
                        <button
                          onClick={() => respondRequest(req._id, 'rejected')}
                          className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MentorshipRequests;