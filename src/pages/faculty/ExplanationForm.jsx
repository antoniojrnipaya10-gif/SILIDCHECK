import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../../api';

export default function ExplanationForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [unexplainedAbsences, setUnexplainedAbsences] = useState([]);
  const [roomCheckId, setRoomCheckId] = useState(searchParams.get('room_check_id') || '');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get('/explanations.php', { id })
        .then((res) => {
          setRoomCheckId(res.item.room_check_id);
          setReason(res.item.reason);
        })
        .catch((err) => setError(err.message));
    } else {
      api.get('/room_checks.php', { status: 'absent', limit: 100 })
        .then((res) => {
          const openAbsences = (res.items || []).filter((item) => !item.explanation_id);
          setUnexplainedAbsences(openAbsences);
        })
        .catch(() => {});
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/explanations.php?id=${id}`, { reason });
      } else {
        await api.post('/explanations.php', { room_check_id: roomCheckId, reason });
      }
      navigate('/faculty/explanations');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>{isEdit ? 'Edit Explanation' : 'Submit Absence Explanation'}</h1>
        <Link to="/faculty/explanations" className="btn btn-secondary">Back</Link>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="card form-grid">
        {!isEdit && (
          <div className="form-group">
            <label>Absent Room Check Record</label>
            <select required value={roomCheckId} onChange={(e) => setRoomCheckId(e.target.value)}>
              <option value="">Select an unexplained absence...</option>
              {unexplainedAbsences.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.check_date} — {a.subject_code} ({a.room})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label>Reason for Absence</label>
          <textarea
            rows="4"
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="State your official reason (e.g., university committee meeting, medical leave)..."
          />
        </div>

        <div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Submitting...' : 'Save Explanation'}
          </button>
        </div>
      </form>
    </div>
  );
}