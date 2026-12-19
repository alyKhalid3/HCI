import '../styles/details.css';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import Badge from '../components/Badge';
import Icon from '../components/Icon';
import { Loading, ErrorState } from '../components/States';
import { TYPES, dueLabel, formatDate, isOverdue } from '../utils';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useFetch(
    () => Promise.all([api.getTask(id), api.getCourses()]),
    [id]
  );
  const [editing, setEditing] = useState(false);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const [task, courses] = data;
  const course = courses.find((c) => c.id === task.courseId);
  const isDone = task.status === 'done';

  async function handleUpdate(updated) {
    await api.updateTask(id, updated);
    setEditing(false);
    reload();
  }

  async function toggleDone() {
    await api.toggleTask(task);
    reload();
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    await api.deleteTask(id);
    navigate('/tasks');
  }

  return (
    <>
      <PageHeader
        back={{ to: '/tasks', label: 'Tasks' }}
        eyebrow={course && <><span className="color-chip" style={{ background: course.color }} />{course.code} · {TYPES[task.type] || 'Task'}</>}
        title={task.title}
      >
        <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        <button className="btn" onClick={() => setEditing(true)}>Edit</button>
        <button className={`btn ${isDone ? '' : 'btn-primary'}`} onClick={toggleDone}>
          <Icon name="check" size={15} /> {isDone ? 'Mark as not done' : 'Mark as done'}
        </button>
      </PageHeader>

      <div className="card">
        <dl className="details">
          <div>
            <dt>Course</dt>
            <dd>{course ? <Link to={`/courses/${course.id}`}>{course.title}</Link> : '—'}</dd>
          </div>
          <div>
            <dt>Due</dt>
            <dd className={isOverdue(task) ? 'overdue' : ''}>
              {formatDate(task.dueDate)}
              {!isDone && <div className="small muted" style={{ fontWeight: 400 }}>{dueLabel(task)}</div>}
            </dd>
          </div>
          <div><dt>Priority</dt><dd><Badge type="priority" value={task.priority} /></dd></div>
          <div><dt>Status</dt><dd><Badge type="status" value={task.status} /></dd></div>
        </dl>
        <p className="description">{task.description || <span className="muted">No description.</span>}</p>
      </div>

      {editing && (
        <Modal title="Edit task" onClose={() => setEditing(false)}>
          <TaskForm initial={task} courses={courses} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
        </Modal>
      )}
    </>
  );
}
