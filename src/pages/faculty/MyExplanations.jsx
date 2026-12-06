import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function MyExplanations() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    api.get('/explanations.php', { page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, [page]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/explanations.php?id=${deleteTarget.id}`);
      setDeleteTarget(null);
      load();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  };

  const columns = [
    { key: 'check_date', label: 'Absence Date' },
    { key: 'subject_code', label: 'Class', render: (r) => `${r.subject_code} (${r.room})` },
    { key: 'reason', label: 'My Reason' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'dean_remarks', label: 'Dean Remarks', render: (r) => r.dean_remarks || '—' },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) =>
        r.status === 'pending' ? (
          <div className="btn-group">
            <Link to={`/faculty/explanations/${r.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
            <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(r)}>Delete</button>
          </div>
        ) : (
          <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>Locked</span>
        ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>My Absence Explanations</h1>
        <Link to="/faculty/explanations/new" className="btn btn-primary">+ Submit Explanation</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <DataTable columns={columns} rows={items} emptyMessage="You have not submitted any explanations yet." />
      <Pagination pagination={pagination} onPageChange={setPage} />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Explanation"
        message="Are you sure you want to withdraw this pending explanation?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}