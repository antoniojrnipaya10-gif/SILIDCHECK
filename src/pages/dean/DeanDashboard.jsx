import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';

export default function DeanDashboard() {
  const [stats, setStats] = useState({
    schedules: 0,
    checksToday: 0,
    pendingExplanations: 0,
    monthlyAbsences: 0,
  });

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 7);

    Promise.all([
      api.get('/schedules.php', { limit: 1 }),
      api.get('/room_checks.php', { date: today, limit: 1 }),
      api.get('/explanations.php', { status: 'pending', limit: 1 }),
      api.get('/summary.php', { month }),
    ]).then(([schedRes, checkRes, expRes, sumRes]) => {
      const totalAbs = (sumRes.items || []).reduce((acc, item) => acc + item.absent_count, 0);
      setStats({
        schedules: schedRes.pagination?.total ?? 0,
        checksToday: checkRes.pagination?.total ?? 0,
        pendingExplanations: expRes.pagination?.total ?? 0,
        monthlyAbsences: totalAbs,
      });
    }).catch(() => {});
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Dean Overview</h1>
        <div className="btn-group">
          <Link to="/dean/room-checks/new" className="btn btn-primary">+ Record Room Check</Link>
          <Link to="/dean/schedules/new" className="btn btn-secondary">+ Add Schedule</Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Active Class Schedules</div>
          <div className="stat-value">{stats.schedules}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Room Checks Today</div>
          <div className="stat-value">{stats.checksToday}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pending Explanations</div>
          <div className="stat-value" style={{ color: 'var(--warning)' }}>{stats.pendingExplanations}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Absences This Month</div>
          <div className="stat-value" style={{ color: 'var(--danger)' }}>{stats.monthlyAbsences}</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '0.75rem' }}>Quick Actions</h3>
        <div className="btn-group">
          <Link to="/dean/schedules" className="btn btn-secondary">Manage Schedules</Link>
          <Link to="/dean/room-checks" className="btn btn-secondary">View All Room Checks</Link>
          <Link to="/dean/explanations" className="btn btn-secondary">Review Explanations</Link>
          <Link to="/dean/summary" className="btn btn-secondary">Monthly Faculty Summary</Link>
        </div>
      </div>
    </div>
  );
}