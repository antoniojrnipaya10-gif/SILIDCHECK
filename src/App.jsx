import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import NotFound from './pages/NotFound';

import DeanDashboard from './pages/dean/DeanDashboard';
import Schedules from './pages/dean/Schedules';
import ScheduleForm from './pages/dean/ScheduleForm';
import RoomChecks from './pages/dean/RoomChecks';
import RoomCheckForm from './pages/dean/RoomCheckForm';
import MonthlySummary from './pages/dean/MonthlySummary';
import ReviewExplanations from './pages/dean/ReviewExplanations';

import FacultyDashboard from './pages/faculty/FacultyDashboard';
import MySchedules from './pages/faculty/MySchedules';
import MyRoomChecks from './pages/faculty/MyRoomChecks';
import MySummary from './pages/faculty/MySummary';
import MyExplanations from './pages/faculty/MyExplanations';
import ExplanationForm from './pages/faculty/ExplanationForm';

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <div className="container">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'dean' ? '/dean' : '/faculty'} replace />;
}

export default function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <main className={user ? 'container' : ''}>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<Login />} />

          {/* Dean Routes */}
          <Route path="/dean" element={<ProtectedRoute role="dean"><DeanDashboard /></ProtectedRoute>} />
          <Route path="/dean/schedules" element={<ProtectedRoute role="dean"><Schedules /></ProtectedRoute>} />
          <Route path="/dean/schedules/new" element={<ProtectedRoute role="dean"><ScheduleForm /></ProtectedRoute>} />
          <Route path="/dean/schedules/:id/edit" element={<ProtectedRoute role="dean"><ScheduleForm /></ProtectedRoute>} />
          <Route path="/dean/room-checks" element={<ProtectedRoute role="dean"><RoomChecks /></ProtectedRoute>} />
          <Route path="/dean/room-checks/new" element={<ProtectedRoute role="dean"><RoomCheckForm /></ProtectedRoute>} />
          <Route path="/dean/room-checks/:id/edit" element={<ProtectedRoute role="dean"><RoomCheckForm /></ProtectedRoute>} />
          <Route path="/dean/summary" element={<ProtectedRoute role="dean"><MonthlySummary /></ProtectedRoute>} />
          <Route path="/dean/explanations" element={<ProtectedRoute role="dean"><ReviewExplanations /></ProtectedRoute>} />

          {/* Faculty Routes */}
          <Route path="/faculty" element={<ProtectedRoute role="faculty"><FacultyDashboard /></ProtectedRoute>} />
          <Route path="/faculty/schedules" element={<ProtectedRoute role="faculty"><MySchedules /></ProtectedRoute>} />
          <Route path="/faculty/room-checks" element={<ProtectedRoute role="faculty"><MyRoomChecks /></ProtectedRoute>} />
          <Route path="/faculty/summary" element={<ProtectedRoute role="faculty"><MySummary /></ProtectedRoute>} />
          <Route path="/faculty/explanations" element={<ProtectedRoute role="faculty"><MyExplanations /></ProtectedRoute>} />
          <Route path="/faculty/explanations/new" element={<ProtectedRoute role="faculty"><ExplanationForm /></ProtectedRoute>} />
          <Route path="/faculty/explanations/:id/edit" element={<ProtectedRoute role="faculty"><ExplanationForm /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}