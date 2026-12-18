import '../styles/courses.css';
import { useState } from 'react';
import { COURSE_COLORS } from '../utils';

const EMPTY = {
  code: '', title: '', instructor: '', credits: 3,
  schedule: '', room: '', color: COURSE_COLORS[0], description: '',
};

// Used for both "New course" and "Edit course".
export default function CourseForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ ...form, credits: Number(form.credits) });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="row">
        <label>Code<input required value={form.code} onChange={set('code')} placeholder="CS 101" /></label>
        <label>Credits<input type="number" min="1" max="6" value={form.credits} onChange={set('credits')} /></label>
      </div>
      <label>Title<input required value={form.title} onChange={set('title')} placeholder="Introduction to Programming" /></label>
      <label>Instructor<input value={form.instructor} onChange={set('instructor')} /></label>
      <div className="row">
        <label>Schedule<input value={form.schedule} onChange={set('schedule')} placeholder="Sun, Tue · 10:00" /></label>
        <label>Room<input value={form.room} onChange={set('room')} placeholder="Hall B2" /></label>
      </div>
      <label>Description<textarea rows="3" value={form.description} onChange={set('description')} /></label>

      <div className="field">
        <span className="field-label">Colour</span>
        <div className="swatches">
          {COURSE_COLORS.map((c) => (
            <button key={c} type="button" className={`swatch ${form.color === c ? 'selected' : ''}`}
              style={{ background: c }} onClick={() => setForm({ ...form, color: c })} aria-label={c} />
          ))}
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save course'}</button>
      </div>
    </form>
  );
}
