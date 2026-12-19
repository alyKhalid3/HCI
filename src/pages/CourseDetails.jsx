import '../styles/details.css';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import CourseForm from '../components/CourseForm';
import TaskForm from '../components/TaskForm';
import TaskRow from '../components/TaskRow';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { Loading, ErrorState, EmptyState } from '../components/States';
import { percentDone } from '../utils';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useFetch(
    () => Promise.all([api.getCourse(id), api.getTasksByCourse(id)]),
    [id]
  );
  const [modal, setModal] = useState(null); // null | 'edit' | 'task'

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const [course, tasks] = data;
  const sorted = [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const done = tasks.filter((t) => t.status === 'done').length;
  const pct = percentDone(tasks);

  async function handleUpdate(updated) {
    await api.updateCourse(id, updated);
    setModal(null);
    reload();
  }

  async function handleAddTask(task) {
    await api.createTask(task);
    setModal(null);
    reload();
  }

  async function toggleTask(task) {
    await api.toggleTask(task);
    reload();
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${course.title}" and all its tasks?`)) return;
    await api.deleteCourse(id);
    navigate('/courses');
  }

  return (
    <>
      <PageHeader
        back={{ to: '/courses', label: 'Courses' }}
        eyebrow={<><span className="color-chip" style={{ background: course.color }} />{course.code}</>}
        title={course.title}
      >
        <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        <button className="btn" onClick={() => setModal('edit')}>Edit course</button>
      </PageHeader>

      <div className="card">
        <dl className="details">
          <div><dt>Instructor</dt><dd>{course.instructor || '—'}</dd></div>
          <div><dt>Schedule</dt><dd>{course.schedule || '—'}</dd></div>
          <div><dt>Room</dt><dd>{course.room || '—'}</dd></div>
          <div><dt>Credits</dt><dd>{course.credits}</dd></div>
        </dl>
        {course.description && <p className="description">{course.description}</p>}
        <div className="course-progress">
          <div className="progress-meta">
            <span className="muted">Progress</span>
            <span>{done} of {tasks.length} tasks done · <strong>{pct}%</strong></span>
          </div>
          <ProgressBar value={pct} color={course.color} />
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Tasks</h2>
          <button className="btn" onClick={() => setModal('task')}><Icon name="plus" size={15} /> Add task</button>
        </div>
        {tasks.length === 0 ? (
          <div className="card"><EmptyState title="No tasks for this course" text="Add assignments, readings and exams here." /></div>
        ) : (
          <div className="card task-list">
            {sorted.map((t) => <TaskRow key={t.id} task={t} course={course} onToggle={toggleTask} />)}
          </div>
        )}
      </section>

      {modal === 'edit' && (
        <Modal title="Edit course" onClose={() => setModal(null)}>
          <CourseForm initial={course} onSubmit={handleUpdate} onCancel={() => setModal(null)} />
        </Modal>
      )}
      {modal === 'task' && (
        <Modal title="New task" onClose={() => setModal(null)}>
          <TaskForm courses={[course]} onSubmit={handleAddTask} onCancel={() => setModal(null)} />
        </Modal>
      )}
    </>
  );
}
