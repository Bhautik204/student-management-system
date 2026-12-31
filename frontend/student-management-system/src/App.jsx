import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import Dashboard from './pages/Dashboard';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetail from './pages/CourseDetail';
import StudentEnrollment from './pages/StudentEnrollment';
import StudentList from './pages/StudentList';
import StudentDashboard from './pages/StudentDashboard';
import StudentSchedule from './pages/StudentSchedule';
import StudentTranscript from './pages/StudentTranscript';
import StudentAnalytics from './pages/StudentAnalytics';
import Assignments from './pages/Assignments';
import Permissions from './pages/Permissions';
import FacultyDashboard from './pages/FacultyDashboard';
import FacultyList from './pages/FacultyList';
import Login from './pages/Login';
import Enrollments from './pages/Enrollments';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthProvider';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ───── Public Route ───── */}
          <Route path="/login" element={<Login />} />

          {/* ───── Protected: Any Authenticated User ───── */}
          <Route path="/courses" element={
            <ProtectedRoute><CourseCatalog /></ProtectedRoute>
          } />
          <Route path="/courses/:id" element={
            <ProtectedRoute><CourseDetail /></ProtectedRoute>
          } />
          <Route path="/course" element={<Navigate to="/courses" replace />} />
          <Route path="/course/:id" element={<Navigate to="/courses/:id" replace />} />
          <Route path="/faculty/list" element={
            <ProtectedRoute><FacultyList /></ProtectedRoute>
          } />

          {/* ───── Protected: Student ───── */}
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path="/student/schedule" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <StudentSchedule />
            </ProtectedRoute>
          } />
          <Route path="/student/transcript" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <StudentTranscript />
            </ProtectedRoute>
          } />
          <Route path="/student/analytics" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <StudentAnalytics />
            </ProtectedRoute>
          } />
          <Route path="/student/assignments" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <Assignments />
            </ProtectedRoute>
          } />

          {/* ───── Protected: Faculty ───── */}
          <Route path="/faculty/dashboard" element={
            <ProtectedRoute allowedRoles={['Faculty']}>
              <FacultyDashboard />
            </ProtectedRoute>
          } />

          {/* ───── Protected: Admin ───── */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <Navigate to="/admin/dashboard" replace />
            </ProtectedRoute>
          } />
          <Route path="/student/enrollment" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <StudentEnrollment />
            </ProtectedRoute>
          } />
          <Route path="/enrollment" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <Enrollments />
            </ProtectedRoute>
          } />
          <Route path="/students" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <StudentList />
            </ProtectedRoute>
          } />
          <Route path="/admin/permissions" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <Permissions />
            </ProtectedRoute>
          } />

          {/* ───── Fallback: redirect to login ───── */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
