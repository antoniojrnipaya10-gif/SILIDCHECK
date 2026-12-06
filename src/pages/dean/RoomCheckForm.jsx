import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api';

export default function RoomCheckForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState({
    schedule_id: '',
    check_date: new Date().toISOString().slice(0, 10),
    status: 'present',
    remarks: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/schedules.php', { limit: 100 }).then((res) => setSchedules(res.items || []));
    if (isEdit) {
      api.get('/room_checks.php', { id })
        .then((res) => {
          const item = res.item;
          setForm({
            schedule_id: item.schedule_id,
            check_date: item.check_date,
            status: item.status,
            remarks: item.remarks || '',
          });
        })
        .catch((err) => setError(err.message));
    }
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/room_checks.php?id=${id}`, form);
      } else {
        await api.post('/room_checks.php', form);
      }
      navigate('/dean/room-checks');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>{isEdit ? 'Edit Room Check' : 'Record Room Check'}</h1>
        <Link to="/dean/room-checks" className="btn btn-secondary">Back</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="card form-grid form-grid-2">
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Scheduled Class</label>
          <select name="schedule_id" required value={form.schedule_id} onChange={handleChange}>
            <option value="">Select class schedule...</option>
            {schedules.map((s) => (
              <option key={s.id} value={s.id}>
                {s.day_of_week} {s.start_time.slice(0, 5)}-{s.end_time.slice(0, 5)} | {s.subject_code} ({s.room}) — {s.faculty_name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Check Date</label>
          <input type="date" name="check_date" required value={form.check_date} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Attendance Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="present">Present</option>
            <option value="late">Late</option>
            <option value="absent">Absent</option>
          </select>
        </div>

        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Remarks (Optional)</label>
          <input
            name="remarks"
            value={form.remarks}
            onChange={handleChange}
            placeholder="e.g., Arrived 15 mins late / Room locked"
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Room Check'}
          </button>
        </div>
      </form>
    </div>
  );
}
