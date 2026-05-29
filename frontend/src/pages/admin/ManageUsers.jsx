import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlock = async (id) => {
    try {
      await API.patch(`/admin/block-user/${id}`);
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  const roleColor = (role) => {
    if (role === 'student') return 'bg-indigo-100 text-indigo-600';
    if (role === 'alumni') return 'bg-green-100 text-green-600';
    if (role === 'faculty') return 'bg-orange-100 text-orange-600';
    return 'bg-red-100 text-red-600';
  };

  const filtered = users.filter(u =>
    u.identifier.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">👥 Manage Users</h2>
            <p className="text-gray-500">View and manage all accounts</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-indigo-600 hover:underline text-sm">← Go Back</button>
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 mb-6"
          placeholder="Search by ID or role..."
        />

        {/* Users List */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400">No users found</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((user) => (
              <div key={user._id} className="bg-white rounded-2xl shadow p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                    {user.identifier?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{user.identifier}</h3>
                    <p className="text-gray-400 text-xs">{user.email || 'No email'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${roleColor(user.role)}`}>
                    {user.role}
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium
                    ${user.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                    {user.isActive ? 'Active' : 'Blocked'}
                  </span>
                  <button
                    onClick={() => toggleBlock(user._id)}
                    className={`text-sm px-3 py-1 rounded-lg font-medium transition
                      ${user.isActive
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                    {user.isActive ? 'Block' : 'Unblock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;