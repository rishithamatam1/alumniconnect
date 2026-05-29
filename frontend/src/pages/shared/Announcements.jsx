import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await API.get('/announcements/all');
      setAnnouncements(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const priorityColor = (priority) => {
    if (priority === 'urgent') return 'bg-red-100 text-red-600';
    if (priority === 'important') return 'bg-yellow-100 text-yellow-600';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">📢 Announcements</h2>
            <p className="text-gray-500">Stay updated with latest news</p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="text-indigo-600 hover:underline text-sm"
          >
            ← Go Back
          </button>
        </div>

        {/* Announcements List */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : announcements.length === 0 ? (
          <p className="text-gray-400">No announcements yet</p>
        ) : (
          <div className="space-y-4">
            {announcements.map((a) => (
              <div key={a._id} className="bg-white rounded-2xl shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {a.isPinned && <span className="text-yellow-500">📌</span>}
                    <h3 className="font-bold text-gray-800">{a.title}</h3>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${priorityColor(a.priority)}`}>
                    {a.priority}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{a.content}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>For: {a.targetAudience}</span>
                  <span>{new Date(a.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Announcements;