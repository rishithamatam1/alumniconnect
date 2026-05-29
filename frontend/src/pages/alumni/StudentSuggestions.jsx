import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const StudentSuggestions = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await API.get('/users/filter?');
      const allProfiles = res.data;
      setStudents(allProfiles);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">👥 Student Suggestions</h2>
            <p className="text-gray-500">Students who may benefit from your guidance</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-indigo-600 hover:underline text-sm">
            ← Go Back
          </button>
        </div>

        {/* Students List */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : students.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 text-center">
            <p className="text-gray-400 text-lg">No students found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {students.map((profile) => (
              <div key={profile._id}
                className="bg-white rounded-2xl shadow p-5 flex items-center justify-between hover:shadow-md transition cursor-pointer"
                onClick={() => navigate(`/profile/view/${profile.userId}`)}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-xl font-bold text-indigo-600">
                    {profile.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{profile.name}</h3>
                    <p className="text-gray-500 text-sm">
                      {profile.branch}
                      {profile.year && ` • Year ${profile.year}`}
                      {profile.interestedDomain && ` • ${profile.interestedDomain}`}
                    </p>
                    {profile.skills?.length > 0 && (
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {profile.skills.slice(0, 3).map((skill, i) => (
                          <span key={i} className="bg-indigo-50 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-indigo-400 text-sm">View →</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default StudentSuggestions;