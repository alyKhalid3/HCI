import '../styles/dashboard.css';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useFetch } from '../useFetch';
import PageHeader from '../components/PageHeader';
import TaskRow from '../components/TaskRow';
import ProgressBar from '../components/ProgressBar';
import { Loading, ErrorState, EmptyState } from '../components/States';
import { daysUntil, isOverdue, percentDone } from '../utils';

function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
}

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(() =>
    Promise.all([api.getCourses(), api.getTasks(), api.getProfile()])
  );

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const [courses, tasks, profile] = data;
  const open = tasks.filter((t) => t.status !== 'done');
  const overdue = tasks.filter(isOverdue);
  const upcoming = [...open].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 7);
  const courseById = (id) => courses.find((c) => c.id === id);

  async function toggleTask(task) {
    await api.toggleTask(task);
    reload();
  }

  const stats = [
    { label: 'Courses', value: courses.length, hint: `${courses.reduce((sum, c) => sum + c.credits, 0)} credit hours` },
    { label: 'Open tasks', value: open.length, hint: `${open.filter((t) => daysUntil(t.dueDate) >= 0 && daysUntil(t.dueDate) < 7).length} due this week` },
    { label: 'Completed', value: tasks.length - open.length, hint: `${percentDone(tasks)}% of all tasks` },
    { label: 'Overdue', value: overdue.length, hint: overdue.length ? 'Needs attention' : 'All on track', danger: overdue.length > 0 },
  ];

  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <>
      <PageHeader eyebrow={today} title={`${greeting()}, ${profile.name.split(' ')[0]}`} />

      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="card stat">
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.danger ? 'danger' : ''}`}>{s.value}</div>
            <div className="stat-hint">{s.hint}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <section className="section">
          <div className="section-head">
            <h2>Up next</h2>
            <Link to="/tasks">View all</Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="card"><EmptyState title="Nothing due" text="Every task is done. Enjoy the break." /></div>
          ) : (
            <div className="card task-list">
              {upcoming.map((t) => (
                <TaskRow key={t.id} task={t} course={courseById(t.courseId)} onToggle={toggleTask} />
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Course progress</h2>
            <Link to="/courses">View all</Link>
          </div>
          {courses.length === 0 ? (
            <div className="card"><EmptyState title="No courses yet" /></div>
          ) : (
            <div className="card progress-list">
              {courses.map((c) => {
                const courseTasks = tasks.filter((t) => t.courseId === c.id);
                const pct = percentDone(courseTasks);
                return (
                  <Link key={c.id} to={`/courses/${c.id}`} className="progress-item">
                    <div className="progress-item-head">
                      <span>{c.title}</span>
                      <span className="muted">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} color={c.color} />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
