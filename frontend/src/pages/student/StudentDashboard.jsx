import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const StudentDashboard = () => {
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
      <div className="w-64 text-white flex flex-col p-6 space-y-4" style={{backgroundColor: '#1a2744'}}>
        <h1 className="text-2xl font-bold mb-6">AlumniConnect</h1>
        <button onClick={() => navigate('/student/dashboard')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🏠 Dashboard</button>
        <button onClick={() => navigate('/student/search')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🔍 Search</button>
        <button onClick={() => navigate('/student/filter')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🔧 Filter</button>
        <button onClick={() => navigate('/student/recommendations')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">⭐ Recommendations</button>
        <button onClick={() => navigate('/student/mentorship')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🤝 Mentorship</button>
        <button onClick={() => navigate('/student/raise-doubt')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">❓ Raise Doubt</button>
        <button onClick={() => navigate('/announcements')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">📢 Announcements</button>
        <button onClick={() => navigate('/notifications')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🔔 Notifications</button>
        <button onClick={() => navigate('/profile/edit')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">👤 Profile</button>
        <div className="flex-1" />
        <button onClick={handleLogout} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10" style={{backgroundColor: '#5da5c2'}}>🚪 Logout</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome back, {profile?.name || 'Student'} 👋
          </h2>
          <p className="text-gray-500">Here's what's happening today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">My Domain</p>
            <h3 className="text-xl font-bold mt-1" style={{color: '#1a2744'}}>
              {profile?.interestedDomain || 'Not set'}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">My Skills</p>
            <h3 className="text-xl font-bold mt-1" style={{color: '#1a2744'}}>
              {profile?.skills?.length || 0} skills added
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Trust Score</p>
            <h3 className="text-xl font-bold mt-1" style={{color: '#1a2744'}}>
              {profile?.trustScore || 40}/100
            </h3>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button onClick={() => navigate('/student/search')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>🔍 Find Alumni</button>
            <button onClick={() => navigate('/student/recommendations')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>⭐ Get Recommendations</button>
            <button onClick={() => navigate('/student/raise-doubt')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>❓ Raise a Doubt</button>
            <button onClick={() => navigate('/profile/edit')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>👤 Edit Profile</button>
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
                <div key={a._id} className="border-l-4 pl-4 py-2" style={{borderColor: '#1a2744'}}>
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

export default StudentDashboard;