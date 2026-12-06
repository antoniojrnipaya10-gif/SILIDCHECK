import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import SearchFilterBar from '../../components/SearchFilterBar';
import Pagination from '../../components/Pagination';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function Schedules() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [day, setDay] = useState('');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    api.get('/schedules.php', { q: search, day, page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, [search, day, page]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/schedules.php?id=${deleteTarget.id}`);
      setDeleteTarget(null);
      load();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  };

  const columns = [
    { key: 'subject_code', label: 'Subject', render: (r) => <strong>{r.subject_code} ({r.section})</strong> },
    { key: 'subject_name', label: 'Title' },
    { key: 'faculty_name', label: 'Faculty' },
    { key: 'room', label: 'Room' },
    { key: 'day_of_week', label: 'Day' },
    { key: 'time', label: 'Time', render: (r) => `${r.start_time.slice(0, 5)} - ${r.end_time.slice(0, 5)}` },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="btn-group">
          <Link to={`/dean/schedules/${r.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(r)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Class Schedules</h1>
        <Link to="/dean/schedules/new" className="btn btn-primary">+ New Schedule</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <SearchFilterBar
        search={search}
        onSearchChange={(val) => { setSearch(val); setPage(1); }}
        placeholder="Search subject, faculty, room..."
      >
        <select value={day} onChange={(e) => { setDay(e.target.value); setPage(1); }}>
          <option value="">All Days</option>
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </SearchFilterBar>

      <DataTable columns={columns} rows={items} emptyMessage="No schedules found." />
      <Pagination pagination={pagination} onPageChange={setPage} />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Schedule"
        message={`Remove ${deleteTarget?.subject_code} (${deleteTarget?.section})? Linked room checks will also be removed.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}