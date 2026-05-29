import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const ProfileEdit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [profile, setProfile] = useState({
    name: '', branch: '', bio: '', linkedinUrl: '', githubUrl: '',
    skills: '', interests: '', year: '', interestedDomain: '', projects: '',
    company: '', jobRole: '', domainExpertise: '', experienceSummary: '',
    mentorshipAvailability: 'Available', passoutYear: '', designation: '',
    department: '', yearsOfExperience: '', subjectsTaught: '', officeHours: '',
    researchInterests: '',
  });

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get('/profile/me');
      const data = res.data;
      setProfile({
        ...data,
        skills: data.skills?.join(', ') || '',
        interests: data.interests?.join(', ') || '',
        projects: data.projects?.join(', ') || '',
        subjectsTaught: data.subjectsTaught?.join(', ') || '',
        researchInterests: data.researchInterests?.join(', ') || '',
      });
    } catch (err) { console.log(err); }
  };

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    try {
      const updatedProfile = {
        ...profile,
        skills: profile.skills.split(',').map(s => s.trim()).filter(Boolean),
        interests: profile.interests.split(',').map(s => s.trim()).filter(Boolean),
        projects: profile.projects.split(',').map(s => s.trim()).filter(Boolean),
        subjectsTaught: profile.subjectsTaught.split(',').map(s => s.trim()).filter(Boolean),
        researchInterests: profile.researchInterests.split(',').map(s => s.trim()).filter(Boolean),
        profileCompleted: true,
      };
      await API.put('/profile/update', updatedProfile);
      setSuccess('Profile updated successfully!');
      setTimeout(() => navigate(-1), 1500);
    } catch (err) { console.log(err); }
    finally { setLoading(false); }
  };

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 text-gray-700 bg-gray-50 transition";
  const inputStyle = { '--tw-ring-color': '#5da5c2' };

  const SectionHeader = ({ title, icon }) => (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 mb-2">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style={{backgroundColor: '#1a2744'}}>
        {icon}
      </div>
      <h3 className="font-bold text-gray-800">{title}</h3>
    </div>
  );

  const Field = ({ label, children }) => (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-600">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Bar */}
      <div className="text-white px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md" style={{backgroundColor: '#1a2744'}}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 hover:opacity-80 transition text-sm">
          ← Back
        </button>
        <h1 className="font-bold text-lg">Edit Profile</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Profile Header Preview */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="h-24 w-full" style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}} />
          <div className="px-6 pb-5">
            <div className="flex items-end gap-4 -mt-10 mb-3">
              <div className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center text-2xl font-bold text-white shadow-lg" style={{backgroundColor: '#1a2744'}}>
                {profile.name?.charAt(0) || '?'}
              </div>
              <div className="mb-2">
                <p className="font-bold text-gray-800 text-lg">{profile.name || 'Your Name'}</p>
                <p className="text-gray-400 text-sm">{profile.branch || 'Your Branch'}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 bg-gray-50 px-3 py-2 rounded-lg">✨ This is how others see your profile</p>
          </div>
        </div>

        {success && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6 text-sm">
            <span>✅</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic Info */}
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <SectionHeader title="Basic Information" icon="👤" />

            <Field label="Full Name">
              <input name="name" value={profile.name} onChange={handleChange}
                className={inputClass} placeholder="Your full name" />
            </Field>

            <Field label="Branch / Department">
              <input name="branch" value={profile.branch} onChange={handleChange}
                className={inputClass} placeholder="e.g. Computer Science Engineering" />
            </Field>

            <Field label="Bio">
              <textarea name="bio" value={profile.bio} onChange={handleChange}
                className={inputClass} placeholder="Tell others about yourself, your interests and goals..."
                rows={4} />
            </Field>
          </div>

          {/* Links */}
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <SectionHeader title="Links & Social" icon="🔗" />

            <Field label="LinkedIn URL">
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-400 text-sm">🔵</span>
                <input name="linkedinUrl" value={profile.linkedinUrl} onChange={handleChange}
                  className={`${inputClass} pl-10`} placeholder="https://linkedin.com/in/yourprofile" />
              </div>
            </Field>

            {user?.role === 'student' && (
              <Field label="GitHub URL">
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-400 text-sm">⚫</span>
                  <input name="githubUrl" value={profile.githubUrl} onChange={handleChange}
                    className={`${inputClass} pl-10`} placeholder="https://github.com/yourusername" />
                </div>
              </Field>
            )}
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <SectionHeader title="Skills & Interests" icon="⚡" />

            <Field label="Skills (comma separated)">
              <input name="skills" value={profile.skills} onChange={handleChange}
                className={inputClass} placeholder="e.g. React, Node.js, Python, MongoDB" />
              {profile.skills && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.skills.split(',').filter(s => s.trim()).map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg text-xs font-medium border border-gray-200 text-gray-600">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              )}
            </Field>

            {user?.role === 'student' && (
              <Field label="Interests (comma separated)">
                <input name="interests" value={profile.interests} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Open Source, Hackathons, AI Research" />
              </Field>
            )}
          </div>

          {/* Student Fields */}
          {user?.role === 'student' && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <SectionHeader title="Student Details" icon="🎓" />

              <Field label="Current Year">
                <select name="year" value={profile.year} onChange={handleChange} className={inputClass}>
                  <option value="">Select Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </Field>

              <Field label="Interested Domain">
                <input name="interestedDomain" value={profile.interestedDomain} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Web Development, AI/ML, Cybersecurity" />
              </Field>

              <Field label="Projects (comma separated)">
                <input name="projects" value={profile.projects} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Portfolio Website, Chat App, ML Model" />
                {profile.projects && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.projects.split(',').filter(s => s.trim()).map((p, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-600">
                        🚀 {p.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </Field>
            </div>
          )}

          {/* Alumni Fields */}
          {user?.role === 'alumni' && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <SectionHeader title="Professional Details" icon="💼" />

              <div className="grid grid-cols-2 gap-4">
                <Field label="Company">
                  <input name="company" value={profile.company} onChange={handleChange}
                    className={inputClass} placeholder="e.g. Google" />
                </Field>
                <Field label="Job Role">
                  <input name="jobRole" value={profile.jobRole} onChange={handleChange}
                    className={inputClass} placeholder="e.g. Software Engineer" />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Domain Expertise">
                  <input name="domainExpertise" value={profile.domainExpertise} onChange={handleChange}
                    className={inputClass} placeholder="e.g. Web Development" />
                </Field>
                <Field label="Passout Year">
                  <input name="passoutYear" value={profile.passoutYear} onChange={handleChange}
                    className={inputClass} placeholder="e.g. 2022" />
                </Field>
              </div>

              <Field label="Experience Summary">
                <textarea name="experienceSummary" value={profile.experienceSummary} onChange={handleChange}
                  className={inputClass} placeholder="Brief summary of your professional journey..."
                  rows={4} />
              </Field>

              <Field label="Mentorship Availability">
                <select name="mentorshipAvailability" value={profile.mentorshipAvailability} onChange={handleChange}
                  className={inputClass}>
                  <option value="Available">✅ Available for Mentorship</option>
                  <option value="Busy">🔴 Currently Busy</option>
                </select>
              </Field>
            </div>
          )}

          {/* Faculty Fields */}
          {user?.role === 'faculty' && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <SectionHeader title="Faculty Details" icon="📚" />

              <div className="grid grid-cols-2 gap-4">
                <Field label="Designation">
                  <input name="designation" value={profile.designation} onChange={handleChange}
                    className={inputClass} placeholder="e.g. Assistant Professor" />
                </Field>
                <Field label="Department">
                  <input name="department" value={profile.department} onChange={handleChange}
                    className={inputClass} placeholder="e.g. Computer Science" />
                </Field>
              </div>

              <Field label="Years of Experience">
                <input name="yearsOfExperience" value={profile.yearsOfExperience} onChange={handleChange}
                  type="number" className={inputClass} placeholder="e.g. 5" />
              </Field>

              <Field label="Subjects Taught (comma separated)">
                <input name="subjectsTaught" value={profile.subjectsTaught} onChange={handleChange}
                  className={inputClass} placeholder="e.g. DBMS, Operating Systems, Computer Networks" />
                {profile.subjectsTaught && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.subjectsTaught.split(',').filter(s => s.trim()).map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-700">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </Field>

              <Field label="Office Hours">
                <input name="officeHours" value={profile.officeHours} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Mon-Fri 10am-12pm" />
              </Field>

              <Field label="Research Interests (comma separated)">
                <input name="researchInterests" value={profile.researchInterests} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Artificial Intelligence, Blockchain" />
              </Field>
            </div>
          )}

          {/* Save Button */}
          <button type="submit" disabled={loading}
            className="w-full text-white py-3 rounded-xl font-semibold transition duration-200 disabled:opacity-50 shadow-lg"
            style={{background: loading ? '#64748b' : 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
            {loading ? '⏳ Saving...' : '💾 Save Profile'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ProfileEdit;