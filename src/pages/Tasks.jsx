import '../styles/tasks.css';
import { useState } from 'react';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import TaskRow from '../components/TaskRow';
import Icon from '../components/Icon';
import { Loading, ErrorState, EmptyState } from '../components/States';
import { STATUSES, TYPES } from '../utils';

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };
const SORTERS = {
  dueDate: (a, b) => a.dueDate.localeCompare(b.dueDate),
  priority: (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
  title: (a, b) => a.title.localeCompare(b.title),
};

export default function Tasks() {
  const { data, loading, error, reload } = useFetch(() =>
    Promise.all([api.getTasks(), api.getCourses(), api.getProfile()])
  );
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [courseId, setCourseId] = useState('all');
  const [type, setType] = useState('all');
  const [sort, setSort] = useState(null); // null = use the default from Settings
  const [showForm, setShowForm] = useState(false);

  async function handleCreate(task) {
    await api.createTask(task);
    setShowForm(false);
    reload();
  }

  async function toggleTask(task) {
    await api.toggleTask(task);
    reload();
  }

  let content;
  if (loading) content = <Loading />;
  else if (error) content = <ErrorState message={error} onRetry={reload} />;
  else {
    const [tasks, courses, profile] = data;
    const sortBy = sort || profile.defaultTaskSort;
    const courseById = (id) => courses.find((c) => c.id === id);

    // 1. search + dropdown filters
    const q = search.toLowerCase();
    const filtered = tasks
      .filter((t) => `${t.title} ${t.description}`.toLowerCase().includes(q))
      .filter((t) => courseId === 'all' || t.courseId === Number(courseId))
      .filter((t) => type === 'all' || t.type === type);

    // 2. status tab, then sort (finished tasks always go to the bottom)
    const isDone = (t) => (t.status === 'done' ? 1 : 0);
    const visible = filtered
      .filter((t) => status === 'all' || t.status === status)
      .sort((a, b) => isDone(a) - isDone(b) || SORTERS[sortBy](a, b));

    const tabs = [['all', 'All'], ...Object.entries(STATUSES)];
    const countFor = (s) => filtered.filter((t) => s === 'all' || t.status === s).length;

    content = (
      <>
        <div className="tabs">
          {tabs.map(([value, label]) => (
            <button key={value} className={`tab ${status === value ? 'active' : ''}`} onClick={() => setStatus(value)}>
              {label}<span className="count">{countFor(value)}</span>
            </button>
          ))}
        </div>

        <div className="toolbar">
          <div className="search">
            <Icon name="search" />
            <input placeholder="Search tasks" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            <option value="all">All courses</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code}</option>)}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">All types</option>
            {Object.entries(TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => setSort(e.target.value)}>
            <option value="dueDate">Sort by due date</option>
            <option value="priority">Sort by priority</option>
            <option value="title">Sort by title</option>
          </select>
        </div>

        {tasks.length === 0 ? (
          <EmptyState title="No tasks yet" text="Create a task to get started." />
        ) : visible.length === 0 ? (
          <EmptyState title="No matching tasks" text="Try a different search, filter or tab." />
        ) : (
          <div className="card task-list">
            {visible.map((t) => (
              <TaskRow key={t.id} task={t} course={courseById(t.courseId)} onToggle={toggleTask} />
            ))}
          </div>
        )}

        {showForm && (
          <Modal title="New task" onClose={() => setShowForm(false)}>
            <TaskForm courses={courses} onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          </Modal>
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader title="Tasks" subtitle="Assignments, readings and exams across all your courses.">
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Icon name="plus" size={15} /> New task
        </button>
      </PageHeader>
      {content}
    </>
  );
}
