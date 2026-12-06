import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import DataTable from '../../components/DataTable';

export default function MonthlySummary() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/summary.php', { month })
      .then((res) => setItems(res.items || []))
      .catch((err) => setError(err.message));
  }, [month]);

  const columns = [
    { key: 'faculty_name', label: 'Faculty Name', render: (r) => <strong>{r.faculty_name}</strong> },
    { key: 'department', label: 'Department' },
    { key: 'total_checks', label: 'Total Checks' },
    { key: 'present_count', label: 'Present' },
    { key: 'late_count', label: 'Late', render: (r) => <span style={{ color: 'var(--warning)', fontWeight: 600 }}>{r.late_count}</span> },
    { key: 'absent_count', label: 'Total Absences', render: (r) => <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{r.absent_count}</span> },
    { key: 'excused_absences', label: 'Excused' },
    { key: 'unexcused_absences', label: 'Unexcused', render: (r) => <strong>{r.unexcused_absences}</strong> },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Monthly Faculty Summary</h1>
        <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center' }}>
          <label htmlFor="monthPicker">Month:</label>
          <input id="monthPicker" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <DataTable columns={columns} rows={items} emptyMessage="No faculty data for this month." />
    </div>
  );
}
