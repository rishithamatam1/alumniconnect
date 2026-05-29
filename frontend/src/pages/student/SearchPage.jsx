import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const res = await API.get(`/users/search?q=${query}`);
      setResults(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Bar */}
      <div className="text-white px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md" style={{backgroundColor: '#1a2744'}}>
        <button onClick={() => navigate(-1)} className="hover:opacity-80 transition text-sm">← Back</button>
        <h1 className="font-bold text-lg">Search</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-1">🔍 Find People</h2>
          <p className="text-gray-400 text-sm mb-4">Search alumni, students by name, skill, domain or company</p>
          <form onSubmit={handleSearch} className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none bg-gray-50 text-gray-700"
              placeholder="e.g. React, Google, Web Development..."
              required
            />
            <button type="submit"
              className="text-white px-6 py-3 rounded-xl font-semibold transition shadow-md"
              style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
              Search
            </button>
          </form>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3" style={{borderColor: '#1a2744', borderTopColor: 'transparent'}}></div>
            <p className="text-gray-400">Searching...</p>
          </div>
        )}

        {/* No Results */}
        {!loading && searched && results.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-gray-700 font-semibold text-lg">No results found</p>
            <p className="text-gray-400 text-sm mt-1">Try searching with a different keyword</p>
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

                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-sm flex-shrink-0"
                    style={{background: 'linear-gradient(135deg, #1a2744 0%, #5da5c2 100%)'}}>
                    {profile.name?.charAt(0) || '?'}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-[#1a2744] transition">{profile.name}</h3>

                    {/* Role & Info */}
                    <p className="text-gray-500 text-sm mt-0.5">
                      {profile.branch}
                      {profile.year && ` • Year ${profile.year}`}
                      {profile.passoutYear && ` • Batch ${profile.passoutYear}`}
                      {profile.company && ` • ${profile.company}`}
                    </p>

                    {/* Domain */}
                    {(profile.interestedDomain || profile.domainExpertise) && (
                      <span className="inline-block text-xs px-2 py-0.5 rounded-full text-white mt-1"
                        style={{backgroundColor: '#1a2744'}}>
                        {profile.interestedDomain || profile.domainExpertise}
                      </span>
                    )}

                    {/* Skills */}
                    {profile.skills?.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {profile.skills.slice(0, 4).map((skill, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded-lg border border-gray-200 text-gray-600">
                            {skill}
                          </span>
                        ))}
                        {profile.skills.length > 4 && (
                          <span className="text-xs px-2 py-0.5 rounded-lg border border-gray-200 text-gray-400">
                            +{profile.skills.length - 4} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow */}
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

export default SearchPage;