import '../styles/courses.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import CourseForm from '../components/CourseForm';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { Loading, ErrorState, EmptyState } from '../components/States';
import { percentDone } from '../utils';

export default function Courses() {
  const { data, loading, error, reload } = useFetch(() => Promise.all([api.getCourses(), api.getTasks()]));
  const [search, setSearch] = useState('');
  const [credits, setCredits] = useState('all');
  const [sort, setSort] = useState('title');
  const [showForm, setShowForm] = useState(false);

  async function handleCreate(course) {
    await api.createCourse(course);
    setShowForm(false);
    reload();
  }

  let content;
  if (loading) content = <Loading />;
  else if (error) content = <ErrorState message={error} onRetry={reload} />;
  else {
    const [courses, tasks] = data;
    const tasksOf = (id) => tasks.filter((t) => t.courseId === id);

    // search → filter → sort
    const q = search.toLowerCase();
    const sorters = {
      title: (a, b) => a.title.localeCompare(b.title),
      code: (a, b) => a.code.localeCompare(b.code),
      credits: (a, b) => b.credits - a.credits,
      progress: (a, b) => percentDone(tasksOf(b.id)) - percentDone(tasksOf(a.id)),
    };
    const visible = courses
      .filter((c) => `${c.title} ${c.code} ${c.instructor}`.toLowerCase().includes(q))
      .filter((c) => credits === 'all' || c.credits === Number(credits))
      .sort(sorters[sort]);

    if (courses.length === 0) {
      content = (
        <EmptyState
          title="No courses yet"
          text="Add your first course to start tracking tasks."
          action={<button className="btn btn-primary" onClick={() => setShowForm(true)}>New course</button>}
        />
      );
    } else {
      content = (
        <>
          <div className="toolbar">
            <div className="search">
              <Icon name="search" />
              <input placeholder="Search by title, code or instructor" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select value={credits} onChange={(e) => setCredits(e.target.value)}>
              <option value="all">All credits</option>
              {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} credits</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="title">Sort by title</option>
              <option value="code">Sort by code</option>
              <option value="credits">Sort by credits</option>
              <option value="progress">Sort by progress</option>
            </select>
          </div>
          <p className="result-count">{visible.length} of {courses.length} courses</p>

          {visible.length === 0 ? (
            <EmptyState title="No matching courses" text="Try a different search or filter." />
          ) : (
            <div className="course-grid">
              {visible.map((c) => {
                const courseTasks = tasksOf(c.id);
                const pct = percentDone(courseTasks);
                const open = courseTasks.filter((t) => t.status !== 'done').length;
                return (
                  <Link key={c.id} to={`/courses/${c.id}`} className="card course-card" style={{ '--course': c.color }}>
                    <span className="course-code">{c.code} · {c.credits} credits</span>
                    <h3>{c.title}</h3>
                    <div className="info">
                      <span>{c.instructor || 'No instructor'}</span>
                      {c.schedule && <span>{c.schedule}</span>}
                    </div>
                    <div className="progress-wrap">
                      <ProgressBar value={pct} color={c.color} />
                      <div className="progress-meta">
                        <span>{pct}% complete</span>
                        <span>{open} open</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      );
    }
  }

  return (
    <>
      <PageHeader title="Courses" subtitle="Everything you're enrolled in this semester.">
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Icon name="plus" size={15} /> New course
        </button>
      </PageHeader>
      {content}
      {showForm && (
        <Modal title="New course" onClose={() => setShowForm(false)}>
          <CourseForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </Modal>
      )}
    </>
  );
}
