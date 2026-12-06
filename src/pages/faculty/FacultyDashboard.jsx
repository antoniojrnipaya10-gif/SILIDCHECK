import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState({ present_count: 0, late_count: 0, absent_count: 0, unexcused_absences: 0 });
  const [scheduleCount, setScheduleCount] = useState(0);

  useEffect(() => {
    const month = new Date().toISOString().slice(0, 7);
    Promise.all([
      api.get('/schedules.php', { limit: 1 }),
      api.get('/summary.php', { month }),
    ]).then(([schedRes, sumRes]) => {
      setScheduleCount(schedRes.pagination?.total ?? 0);
      if (sumRes.items && sumRes.items[0]) {
        setSummary(sumRes.items[0]);
      }
    }).catch(() => {});
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Welcome, {user?.full_name}</h1>
        <Link to="/faculty/room-checks" className="btn btn-primary">View My Room Checks</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">My Assigned Classes</div>
          <div className="stat-value">{scheduleCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Present (This Month)</div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{summary.present_count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Late (This Month)</div>
          <div className="stat-value" style={{ color: 'var(--warning)' }}>{summary.late_count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Absences (This Month)</div>
          <div className="stat-value" style={{ color: 'var(--danger)' }}>{summary.absent_count}</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '0.75rem' }}>Faculty Links</h3>
        <div className="btn-group">
          <Link to="/faculty/schedules" className="btn btn-secondary">My Teaching Schedule</Link>
          <Link to="/faculty/explanations" className="btn btn-secondary">My Absence Explanations</Link>
          <Link to="/faculty/summary" className="btn btn-secondary">Monthly Summary</Link>
        </div>
      </div>
    </div>
  );
}