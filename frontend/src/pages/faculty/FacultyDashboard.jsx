import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const FacultyDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchProfile();
    fetchAnnouncements();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get('/profile/me');
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAnnouncements = async () => {
    try {
      const res = await API.get('/announcements/all');
      setAnnouncements(res.data.slice(0, 3));
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Sidebar */}
      <div className="w-64 bg-orange-600 text-white flex flex-col p-6 space-y-4">
        <h1 className="text-2xl font-bold mb-6">AlumniConnect</h1>
        <button onClick={() => navigate('/faculty/dashboard')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">🏠 Dashboard</button>
        <button onClick={() => navigate('/faculty/announcement')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">📢 Post Announcement</button>
        <button onClick={() => navigate('/announcements')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">📋 All Announcements</button>
        <button onClick={() => navigate('/student/search')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">🔍 View Profiles</button>
        <button onClick={() => navigate('/notifications')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">🔔 Notifications</button>
        <button onClick={() => navigate('/profile/edit')} className="text-left py-2 px-4 rounded-lg hover:bg-orange-500">👤 Profile</button>
        <div className="flex-1" />
        <button onClick={handleLogout} className="text-left py-2 px-4 rounded-lg hover:bg-red-600 bg-red-500">🚪 Logout</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome, {profile?.name || 'Faculty'} 👋
          </h2>
          <p className="text-gray-500">{profile?.designation || 'Faculty'} — {profile?.department || 'Department'}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Department</p>
            <h3 className="text-xl font-bold text-orange-600 mt-1">
              {profile?.department || 'Not set'}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Designation</p>
            <h3 className="text-xl font-bold text-orange-600 mt-1">
              {profile?.designation || 'Not set'}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Experience</p>
            <h3 className="text-xl font-bold text-orange-600 mt-1">
              {profile?.yearsOfExperience || 0} years
            </h3>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button onClick={() => navigate('/faculty/announcement')} className="bg-orange-50 text-orange-700 py-3 px-4 rounded-xl font-medium hover:bg-orange-100 transition">📢 Post Announcement</button>
            <button onClick={() => navigate('/student/search')} className="bg-orange-50 text-orange-700 py-3 px-4 rounded-xl font-medium hover:bg-orange-100 transition">🔍 View Profiles</button>
            <button onClick={() => navigate('/profile/edit')} className="bg-orange-50 text-orange-700 py-3 px-4 rounded-xl font-medium hover:bg-orange-100 transition">👤 Edit Profile</button>
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Announcements</h3>
          {announcements.length === 0 ? (
            <p className="text-gray-400">No announcements yet</p>
          ) : (
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a._id} className="border-l-4 border-orange-400 pl-4 py-2">
                  <p className="font-medium text-gray-800">{a.title}</p>
                  <p className="text-sm text-gray-500">{a.content.slice(0, 80)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FacultyDashboard;