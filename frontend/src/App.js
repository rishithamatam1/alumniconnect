import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Shared Pages
import Login from './pages/shared/Login';
import ForgotPassword from './pages/shared/ForgotPassword';
import OTPVerify from './pages/shared/OTPVerify';
import ResetPassword from './pages/shared/ResetPassword';
import ChangePassword from './pages/shared/ChangePassword';
import Announcements from './pages/shared/Announcements';
import Notifications from './pages/shared/Notifications';
import ProfileView from './pages/shared/ProfileView';
import ProfileEdit from './pages/shared/ProfileEdit';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import SearchPage from './pages/student/SearchPage';
import FilterPage from './pages/student/FilterPage';
import Recommendations from './pages/student/Recommendations';
import MentorshipRequests from './pages/student/MentorshipRequests';
import RaiseDoubt from './pages/student/RaiseDoubt';

// Alumni Pages
import AlumniDashboard from './pages/alumni/AlumniDashboard';
import StudentSuggestions from './pages/alumni/StudentSuggestions';
import GuidanceRequests from './pages/alumni/GuidanceRequests';

// Faculty Pages
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import PostAnnouncement from './pages/faculty/PostAnnouncement';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UploadDataset from './pages/admin/UploadDataset';
import ManageUsers from './pages/admin/ManageUsers';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Shared */}
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<OTPVerify />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile/view/:id" element={<ProfileView />} />
          <Route path="/profile/edit" element={<ProfileEdit />} />

          {/* Student */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/search" element={<SearchPage />} />
          <Route path="/student/filter" element={<FilterPage />} />
          <Route path="/student/recommendations" element={<Recommendations />} />
          <Route path="/student/mentorship" element={<MentorshipRequests />} />
          <Route path="/student/raise-doubt" element={<RaiseDoubt />} />

          {/* Alumni */}
          <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
          <Route path="/alumni/suggestions" element={<StudentSuggestions />} />
          <Route path="/alumni/guidance" element={<GuidanceRequests />} />

          {/* Faculty */}
          <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
          <Route path="/faculty/announcement" element={<PostAnnouncement />} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/upload" element={<UploadDataset />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;