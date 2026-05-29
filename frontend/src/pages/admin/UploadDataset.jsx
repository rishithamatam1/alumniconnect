import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const UploadDataset = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError('Please select a file');
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await API.post('/admin/upload-excel', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess(`✅ ${res.data.created} accounts created, ${res.data.skipped} skipped`);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">📤 Upload Dataset</h2>
            <p className="text-gray-500">Upload Excel file to create accounts</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-indigo-600 hover:underline text-sm">← Go Back</button>
        </div>

        {success && <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-4 text-sm">{success}</div>}
        {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}

        {/* Format Guide */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h3 className="font-bold text-gray-700 mb-3">📋 Excel Format Required</h3>
          <div className="overflow-x-auto">
            <table className="text-sm text-gray-600 w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-3 py-2 text-left">identifier</th>
                  <th className="px-3 py-2 text-left">name</th>
                  <th className="px-3 py-2 text-left">email</th>
                  <th className="px-3 py-2 text-left">phone</th>
                  <th className="px-3 py-2 text-left">branch</th>
                  <th className="px-3 py-2 text-left">year</th>
                  <th className="px-3 py-2 text-left">batch</th>
                  <th className="px-3 py-2 text-left">defaultPassword</th>
                  <th className="px-3 py-2 text-left">role</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-3 py-2">CS001</td>
                  <td className="px-3 py-2">John</td>
                  <td className="px-3 py-2">john@gmail.com</td>
                  <td className="px-3 py-2">9876543210</td>
                  <td className="px-3 py-2">CSE</td>
                  <td className="px-3 py-2">3</td>
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">Pass@123</td>
                  <td className="px-3 py-2">student</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
            <p className="text-gray-400 mb-3">Select your Excel or CSV file</p>
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={(e) => setFile(e.target.files[0])}
              className="block mx-auto text-sm text-gray-600"
            />
            {file && <p className="text-green-600 text-sm mt-2">✅ {file.name}</p>}
          </div>

          <button type="submit" disabled={loading}
            className="w-full text-white py-2 rounded-lg font-semibold transition duration-200 disabled:opacity-50"
            style={{backgroundColor: '#1a2744'}}>
            {loading ? 'Uploading...' : 'Upload Dataset'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadDataset;