import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const GuidanceRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await API.get('/guidance/all');
      setRequests(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (requestId, status) => {
    try {
      await API.post('/guidance/respond', { requestId, status });
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  const urgencyColor = (urgency) => {
    if (urgency === 'high') return 'bg-red-100 text-red-600';
    if (urgency === 'medium') return 'bg-yellow-100 text-yellow-600';
    return 'bg-green-100 text-green-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">❓ Guidance Requests</h2>
            <p className="text-gray-500">Students seeking help in your domain</p>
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
            <p className="text-gray-400 text-lg">No guidance requests in your domain yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div key={req._id} className="bg-white rounded-2xl shadow p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-800">{req.topic}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${urgencyColor(req.urgency)}`}>
                        {req.urgency}
                      </span>
                    </div>
                    <p className="text-indigo-600 text-sm font-medium mb-2">
                      Domain: {req.domain}
                    </p>
                    <p className="text-gray-600 text-sm">{req.description}</p>
                    <p className="text-gray-400 text-xs mt-2">
                      {new Date(req.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="ml-4">
                    {req.status === 'open' ? (
                      <button
                        onClick={() => handleRespond(req._id, 'accepted')}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition">
                        Accept
                      </button>
                    ) : (
                      <span className={`text-xs px-3 py-1 rounded-full font-medium
                        ${req.status === 'accepted' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                        {req.status}
                      </span>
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

export default GuidanceRequests;