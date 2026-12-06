import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import SearchFilterBar from '../../components/SearchFilterBar';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';

export default function MyRoomChecks() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get('/room_checks.php', { q: search, status, page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch(() => {});
  }, [search, status, page]);

  const columns = [
    { key: 'check_date', label: 'Date' },
    { key: 'subject_code', label: 'Class', render: (r) => `${r.subject_code} (${r.room})` },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'remarks', label: 'Checker Remarks', render: (r) => r.remarks || '—' },
    {
      key: 'explanation',
      label: 'Explanation',
      render: (r) => {
        if (r.status !== 'absent') return '—';
        if (r.explanation_id) {
          return <StatusBadge status={r.explanation_status} />;
        }
        return (
          <Link to={`/faculty/explanations/new?room_check_id=${r.id}`} className="btn btn-primary btn-sm">
            Explain Absence
          </Link>
        );
      },
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>My Room Checks</h1>
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        placeholder="Search subject or room..."
      >
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="absent">Absent</option>
        </select>
      </SearchFilterBar>

      <DataTable columns={columns} rows={items} emptyMessage="No room check records found." />
      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}