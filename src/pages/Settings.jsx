import '../styles/dashboard.css';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import { Loading, ErrorState } from '../components/States';

export default function Settings() {
  const { data, error, reload } = useFetch(api.getProfile);
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState(''); // '' | 'saving' | 'saved' | error message

  // Copy the loaded profile into the editable form.
  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!form) return <Loading />;

  const set = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setStatus('');
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('saving');
    try {
      await api.updateProfile(form);
      setStatus('saved');
    } catch (err) {
      setStatus(err.message);
    }
  }

  const initials = form.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      <PageHeader title="Profile & settings" subtitle="Your details and app preferences." />

      <form className="settings form" onSubmit={handleSubmit}>
        <div className="card">
          <div className="profile-head">
            <div className="avatar">{initials || '?'}</div>
            <div>
              <h2>{form.name || 'Your name'}</h2>
              <p className="muted small">{form.major} · {form.university}</p>
            </div>
          </div>
          <div className="form">
            <label>Full name<input required value={form.name} onChange={set('name')} /></label>
            <label>Email<input type="email" required value={form.email} onChange={set('email')} /></label>
            <div className="row">
              <label>University<input value={form.university} onChange={set('university')} /></label>
              <label>Major<input value={form.major} onChange={set('major')} /></label>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Preferences</h2>
          <p className="card-intro">How the app behaves for you.</p>
          <label>Default task sorting
            <select value={form.defaultTaskSort} onChange={set('defaultTaskSort')}>
              <option value="dueDate">Due date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </label>
        </div>

        <div className="form-actions">
          {status === 'saved' && <span className="saved-note">Changes saved</span>}
          {status && !['saving', 'saved'].includes(status) && <span className="form-error">{status}</span>}
          <button className="btn btn-primary" disabled={status === 'saving'}>
            {status === 'saving' ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </>
  );
}
