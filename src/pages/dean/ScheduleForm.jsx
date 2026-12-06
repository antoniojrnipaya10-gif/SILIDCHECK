import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api';

export default function ScheduleForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [facultyList, setFacultyList] = useState([]);
  const [form, setForm] = useState({
    faculty_id: '',
    subject_code: '',
    subject_name: '',
    section: '',
    room: '',
    day_of_week: 'Monday',
    start_time: '08:00',
    end_time: '10:00',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/faculty.php').then((res) => setFacultyList(res.items || []));
    if (isEdit) {
      api.get('/schedules.php', { id })
        .then((res) => {
          const item = res.item;
          setForm({
            faculty_id: item.faculty_id,
            subject_code: item.subject_code,
            subject_name: item.subject_name,
            section: item.section,
            room: item.room,
            day_of_week: item.day_of_week,
            start_time: item.start_time.slice(0, 5),
            end_time: item.end_time.slice(0, 5),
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
        await api.put(`/schedules.php?id=${id}`, form);
      } else {
        await api.post('/schedules.php', form);
      }
      navigate('/dean/schedules');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>{isEdit ? 'Edit Schedule' : 'Create Schedule'}</h1>
        <Link to="/dean/schedules" className="btn btn-secondary">Back</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="card form-grid form-grid-2">
        <div className="form-group">
          <label>Faculty Member</label>
          <select name="faculty_id" required value={form.faculty_id} onChange={handleChange}>
            <option value="">Select faculty...</option>
            {facultyList.map((f) => (
              <option key={f.id} value={f.id}>{f.full_name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Subject Code</label>
          <input name="subject_code" required value={form.subject_code} onChange={handleChange} placeholder="IT 304" />
        </div>

        <div className="form-group">
          <label>Subject Name</label>
          <input name="subject_name" required value={form.subject_name} onChange={handleChange} placeholder="Integrative Programming" />
        </div>

        <div className="form-group">
          <label>Section</label>
          <input name="section" required value={form.section} onChange={handleChange} placeholder="BSIT-3B" />
        </div>

        <div className="form-group">
          <label>Room</label>
          <input name="room" required value={form.room} onChange={handleChange} placeholder="CIT Lab 2" />
        </div>

        <div className="form-group">
          <label>Day of Week</label>
          <select name="day_of_week" value={form.day_of_week} onChange={handleChange}>
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Start Time</label>
          <input type="time" name="start_time" required value={form.start_time} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>End Time</label>
          <input type="time" name="end_time" required value={form.end_time} onChange={handleChange} />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Schedule'}
          </button>
        </div>
      </form>
    </div>
  );
}