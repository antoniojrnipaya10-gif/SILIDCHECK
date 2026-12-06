import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import DataTable from '../../components/DataTable';
import SearchFilterBar from '../../components/SearchFilterBar';
import Pagination from '../../components/Pagination';

export default function MySchedules() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [day, setDay] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get('/schedules.php', { q: search, day, page, limit: 10 })
      .then((res) => {
        setItems(res.items);
        setPagination(res.pagination);
      })
      .catch(() => {});
  }, [search, day, page]);

  const columns = [
    { key: 'day_of_week', label: 'Day' },
    { key: 'time', label: 'Time', render: (r) => `${r.start_time.slice(0, 5)} - ${r.end_time.slice(0, 5)}` },
    { key: 'subject_code', label: 'Subject', render: (r) => <strong>{r.subject_code} ({r.section})</strong> },
    { key: 'subject_name', label: 'Title' },
    { key: 'room', label: 'Room' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>My Class Schedules</h1>
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        placeholder="Search subject or room..."
      >
        <select value={day} onChange={(e) => { setDay(e.target.value); setPage(1); }}>
          <option value="">All Days</option>
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </SearchFilterBar>

      <DataTable columns={columns} rows={items} emptyMessage="No schedules assigned." />
      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}