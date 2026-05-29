import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const FilterPage = () => {
  const [filters, setFilters] = useState({
    domain: '', branch: '', year: '', batch: '', skill: '', company: '',
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleFilter = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      const res = await API.get(`/users/filter?${params.toString()}`);
      setResults(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFilters({ domain: '', branch: '', year: '', batch: '', skill: '', company: '' });
    setResults([]);
    setSearched(false);
  };

  const activeFiltersCount = Object.values(filters).filter(v => v).length;

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none bg-gray-50 text-gray-700 text-sm";

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Bar */}
      <div className="text-white px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md" style={{backgroundColor: '#1a2744'}}>
        <button onClick={() => navigate(-1)} className="hover:opacity-80 transition text-sm">← Back</button>
        <h1 className="font-bold text-lg">Filter People</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Filter Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-800">🎯 Filter People</h2>
              <p className="text-gray-400 text-sm mt-0.5">Narrow down by domain, skills, batch and more</p>
            </div>
            {activeFiltersCount > 0 && (
              <span className="text-xs px-3 py-1 rounded-full text-white font-medium" style={{backgroundColor: '#5da5c2'}}>
                {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
              </span>
            )}
          </div>

          <form onSubmit={handleFilter}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Domain</label>
                <input name="domain" value={filters.domain} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Web Development" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Branch</label>
                <input name="branch" value={filters.branch} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Computer Science" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Skill</label>
                <input name="skill" value={filters.skill} onChange={handleChange}
                  className={inputClass} placeholder="e.g. React, Python" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Student Year</label>
                <select name="year" value={filters.year} onChange={handleChange} className={inputClass}>
                  <option value="">Any Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Alumni Batch</label>
                <input name="batch" value={filters.batch} onChange={handleChange}
                  className={inputClass} placeholder="e.g. 2022" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Company</label>
                <input name="company" value={filters.company} onChange={handleChange}
                  className={inputClass} placeholder="e.g. Google, TCS" />
              </div>

            </div>

            {/* Active Filter Tags */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {Object.entries(filters).map(([key, value]) =>
                  value ? (
                    <span key={key} className="text-xs px-3 py-1 rounded-full border font-medium text-gray-600 border-gray-200 flex items-center gap-1">
                      {key}: <strong>{value}</strong>
                    </span>
                  ) : null
                )}
              </div>
            )}

            <div className="flex gap-3">
              <button type="submit"
                className="text-white px-8 py-3 rounded-xl font-semibold transition shadow-md"
                style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
                Apply Filters
              </button>
              <button type="button" onClick={handleReset}
                className="bg-gray-100 text-gray-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
                Reset All
              </button>
            </div>
          </form>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3"
              style={{borderColor: '#1a2744', borderTopColor: 'transparent'}}></div>
            <p className="text-gray-400">Finding people...</p>
          </div>
        )}

        {/* No Results */}
        {!loading && searched && results.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <p className="text-5xl mb-4">😕</p>
            <p className="text-gray-700 font-semibold text-lg">No results found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
            <button onClick={handleReset}
              className="mt-4 text-white px-6 py-2 rounded-xl text-sm font-medium"
              style={{backgroundColor: '#1a2744'}}>
              Clear Filters
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && results.length > 0 && (
          <div className="space-y-3">
            <p className="text-gray-500 text-sm px-1">{results.length} result{results.length > 1 ? 's' : ''} found</p>
            {results.map((profile) => (
              <div key={profile._id}
                className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between hover:shadow-md transition cursor-pointer group"
                onClick={() => navigate(`/profile/view/${profile.userId}`)}>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-sm flex-shrink-0"
                    style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
                    {profile.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-[#1a2744] transition">{profile.name}</h3>
                    <p className="text-gray-500 text-sm mt-0.5">
                      {profile.branch}
                      {profile.year && ` • Year ${profile.year}`}
                      {profile.passoutYear && ` • Batch ${profile.passoutYear}`}
                      {profile.company && ` • ${profile.company}`}
                    </p>
                    {(profile.interestedDomain || profile.domainExpertise) && (
                      <span className="inline-block text-xs px-2 py-0.5 rounded-full text-white mt-1"
                        style={{backgroundColor: '#1a2744'}}>
                        {profile.interestedDomain || profile.domainExpertise}
                      </span>
                    )}
                    {profile.skills?.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {profile.skills.slice(0, 4).map((skill, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded-lg border border-gray-200 text-gray-600">
                            {skill}
                          </span>
                        ))}
                        {profile.skills.length > 4 && (
                          <span className="text-xs text-gray-400">+{profile.skills.length - 4} more</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 ml-4">
                  {profile.mentorshipAvailability === 'Available' && (
                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                      Open to Mentor
                    </span>
                  )}
                  <span className="text-gray-300 group-hover:text-[#5da5c2] transition text-lg">→</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default FilterPage;