import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import SearchFilterBar from '../../components/SearchFilterBar';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';

export default function ReviewExplanations() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');

  const load = () => {
    api.get('/explanations.php', { q: search, status, page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, [search, status, page]);

  const handleReview = async (id, decision) => {
    const remarks = window.prompt(`Optional remarks for ${decision} decision:`, '') ?? '';
    try {
      await api.put(`/explanations.php?id=${id}`, { status: decision, dean_remarks: remarks });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: 'check_date', label: 'Absence Date' },
    { key: 'faculty_name', label: 'Faculty' },
    { key: 'subject_code', label: 'Class', render: (r) => `${r.subject_code} (${r.room})` },
    { key: 'reason', label: 'Explanation Reason' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'dean_remarks', label: 'Dean Remarks', render: (r) => r.dean_remarks || '—' },
    {
      key: 'actions',
      label: 'Review',
      render: (r) => (
        <div className="btn-group">
          <button
            className="btn btn-success btn-sm"
            disabled={r.status === 'accepted'}
            onClick={() => handleReview(r.id, 'accepted')}
          >
            Accept
          </button>
          <button
            className="btn btn-danger btn-sm"
            disabled={r.status === 'rejected'}
            onClick={() => handleReview(r.id, 'rejected')}
          >
            Reject
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Review Absence Explanations</h1>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <SearchFilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        placeholder="Search faculty, subject, reason..."
      >
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </SearchFilterBar>

      <DataTable columns={columns} rows={items} emptyMessage="No explanations submitted." />
      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}