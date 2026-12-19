import { useState } from 'react';
import { PRIORITIES, STATUSES, TYPES, today } from '../utils';

// Used for both "New task" and "Edit task". `courses` fills the course dropdown.
export default function TaskForm({ initial, courses, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial || {
      title: '',
      description: '',
      courseId: courses[0]?.id ?? '',
      type: 'assignment',
      dueDate: today(),
      priority: 'medium',
      status: 'todo',
    }
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ ...form, courseId: Number(form.courseId) });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (courses.length === 0) {
    return <p className="muted">Create a course first, then add tasks to it.</p>;
  }

  // Small helper: a <select> built from an object like { todo: 'To do', ... }
  const options = (obj) => Object.entries(obj).map(([v, l]) => <option key={v} value={v}>{l}</option>);

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>Title<input required value={form.title} onChange={set('title')} placeholder="Problem set 6" /></label>
      <div className="row">
        <label>Course
          <select value={form.courseId} onChange={set('courseId')}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} — {c.title}</option>)}
          </select>
        </label>
        <label>Type<select value={form.type} onChange={set('type')}>{options(TYPES)}</select></label>
      </div>
      <div className="row">
        <label>Due date<input type="date" required value={form.dueDate} onChange={set('dueDate')} /></label>
        <label>Priority<select value={form.priority} onChange={set('priority')}>{options(PRIORITIES)}</select></label>
        <label>Status<select value={form.status} onChange={set('status')}>{options(STATUSES)}</select></label>
      </div>
      <label>Description<textarea rows="3" value={form.description} onChange={set('description')} /></label>

      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save task'}</button>
      </div>
    </form>
  );
}
