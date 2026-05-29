import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/notifications/all');
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    try {
      await API.patch('/notifications/mark-all-read');
      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };

  const markRead = async (id) => {
    try {
      await API.patch(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">🔔 Notifications</h2>
            <p className="text-gray-500">Your recent activity</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={markAllRead}
              className="text-sm text-indigo-600 hover:underline"
            >
              Mark all as read
            </button>
            <button
              onClick={() => navigate(-1)}
              className="text-sm text-gray-500 hover:underline"
            >
              ← Go Back
            </button>
          </div>
        </div>

        {/* Notifications List */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : notifications.length === 0 ? (
          <p className="text-gray-400">No notifications yet</p>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n._id}
                onClick={() => markRead(n._id)}
                className={`bg-white rounded-2xl shadow p-5 cursor-pointer transition hover:shadow-md ${
                  !n.isRead ? 'border-l-4 border-indigo-500' : 'opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">{n.title}</h3>
                  {!n.isRead && (
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-gray-500 text-sm mt-1">{n.message}</p>
                <p className="text-gray-400 text-xs mt-2">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Notifications;