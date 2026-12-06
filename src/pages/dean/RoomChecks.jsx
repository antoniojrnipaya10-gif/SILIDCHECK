import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import SearchFilterBar from '../../components/SearchFilterBar';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function RoomChecks() {
  const [items, setItems] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [status, setStatus] = useState('');
  const [date, setDate] = useState('');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/faculty.php').then((res) => setFacultyList(res.items || []));
  }, []);

  const load = () => {
    api.get('/room_checks.php', { q: search, faculty_id: facultyId, status, date, page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, [search, facultyId, status, date, page]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/room_checks.php?id=${deleteTarget.id}`);
      setDeleteTarget(null);
      load();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  };

  const columns = [
    { key: 'check_date', label: 'Date' },
    { key: 'faculty_name', label: 'Faculty' },
    { key: 'subject', label: 'Class & Room', render: (r) => `${r.subject_code} (${r.room})` },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'remarks', label: 'Remarks', render: (r) => r.remarks || '—' },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="btn-group">
          <Link to={`/dean/room-checks/${r.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(r)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Room Check Logs</h1>
        <Link to="/dean/room-checks/new" className="btn btn-primary">+ Record Check</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <SearchFilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        placeholder="Search subject, room, remarks..."
      >
        <input type="date" value={date} onChange={(e) => { setDate(e.target.value); setPage(1); }} />
        <select value={facultyId} onChange={(e) => { setFacultyId(e.target.value); setPage(1); }}>
          <option value="">All Faculty</option>
          {facultyList.map((f) => (
            <option key={f.id} value={f.id}>{f.full_name}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="absent">Absent</option>
        </select>
      </SearchFilterBar>

      <DataTable columns={columns} rows={items} emptyMessage="No room checks found." />
      <Pagination pagination={pagination} onPageChange={setPage} />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Room Check"
        message={`Delete room check on ${deleteTarget?.check_date} for ${deleteTarget?.faculty_name}?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}