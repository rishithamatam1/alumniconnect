import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get('/admin/analytics');
      setAnalytics(res.data);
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
        <button onClick={() => navigate('/admin/dashboard')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🏠 Dashboard</button>
        <button onClick={() => navigate('/admin/upload')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">📤 Upload Dataset</button>
        <button onClick={() => navigate('/admin/users')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">👥 Manage Users</button>
        <button onClick={() => navigate('/announcements')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">📢 Announcements</button>
        <button onClick={() => navigate('/notifications')} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10">🔔 Notifications</button>
        <div className="flex-1" />
        <button onClick={handleLogout} className="text-left py-2 px-4 rounded-lg hover:bg-white hover:bg-opacity-10" style={{backgroundColor: '#5da5c2'}}>🚪 Logout</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
          <p className="text-gray-500">Manage your college community</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Total Users</p>
            <h3 className="text-3xl font-bold mt-1" style={{color: '#1a2744'}}>
              {analytics?.totalUsers || 0}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Students</p>
            <h3 className="text-3xl font-bold text-indigo-600 mt-1">
              {analytics?.totalStudents || 0}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Alumni</p>
            <h3 className="text-3xl font-bold text-green-600 mt-1">
              {analytics?.totalAlumni || 0}
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500 text-sm">Faculty</p>
            <h3 className="text-3xl font-bold text-orange-600 mt-1">
              {analytics?.totalFaculty || 0}
            </h3>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button onClick={() => navigate('/admin/upload')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>📤 Upload Dataset</button>
            <button onClick={() => navigate('/admin/users')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>👥 Manage Users</button>
            <button onClick={() => navigate('/announcements')} className="py-3 px-4 rounded-xl font-medium transition text-white" style={{backgroundColor: '#1a2744'}}>📢 Announcements</button>
          </div>
        </div>

        {/* Blocked Users */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Blocked Users</h3>
          <p className="text-3xl font-bold mt-1" style={{color: '#1a2744'}}>{analytics?.blockedUsers || 0}</p>
          <p className="text-gray-400 text-sm mt-1">accounts currently blocked</p>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;