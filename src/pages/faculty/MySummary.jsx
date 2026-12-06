import React, { useEffect, useState } from 'react';
import { api } from '../../api';

export default function MySummary() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [row, setRow] = useState(null);

  useEffect(() => {
    api.get('/summary.php', { month })
      .then((res) => setRow(res.items?.[0] || null))
      .catch(() => {});
  }, [month]);

  return (
    <div>
      <div className="page-header">
        <h1>My Monthly Attendance Summary</h1>
        <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center' }}>
          <label htmlFor="facultyMonth">Month:</label>
          <input id="facultyMonth" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
      </div>

      {row ? (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Room Checks</div>
            <div className="stat-value">{row.total_checks}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Present</div>
            <div className="stat-value" style={{ color: 'var(--success)' }}>{row.present_count}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Late</div>
            <div className="stat-value" style={{ color: 'var(--warning)' }}>{row.late_count}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Absences</div>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{row.absent_count}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Excused Absences</div>
            <div className="stat-value">{row.excused_absences}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Unexcused Absences</div>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{row.unexcused_absences}</div>
          </div>
        </div>
      ) : (
        <div className="card">No summary records for {month}.</div>
      )}
    </div>
  );
}