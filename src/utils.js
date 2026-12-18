export const STATUSES = { todo: 'To do', 'in-progress': 'In progress', done: 'Done' };
export const PRIORITIES = { low: 'Low', medium: 'Medium', high: 'High' };
export const TYPES = { assignment: 'Assignment', project: 'Project', exam: 'Exam', quiz: 'Quiz', reading: 'Reading' };

// Colours offered when creating a course (muted so they sit well together).
export const COURSE_COLORS = ['#2f5d50', '#3b5b92', '#a0612e', '#6b4f8a', '#94404f', '#3d7a86', '#7a7340', '#55534e'];

// Today's date as "YYYY-MM-DD" in local time.
export const today = () => new Date().toLocaleDateString('en-CA');

export function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function isOverdue(task) {
  return task.status !== 'done' && task.dueDate < today();
}

// Days from today until the due date (negative = in the past).
export function daysUntil(iso) {
  return Math.round((new Date(iso + 'T00:00') - new Date(today() + 'T00:00')) / 86400000);
}

// Friendly due label: "Due today", "Tomorrow", "In 3 days", "2 days overdue"…
export function dueLabel(task) {
  const d = daysUntil(task.dueDate);
  if (task.status === 'done' || d > 6) return formatDate(task.dueDate);
  if (d < 0) return `${-d} day${d === -1 ? '' : 's'} overdue`;
  if (d === 0) return 'Due today';
  if (d === 1) return 'Tomorrow';
  return `In ${d} days`;
}

// Share of a list of tasks that is done, 0–100.
export function percentDone(tasks) {
  if (tasks.length === 0) return 0;
  return Math.round((tasks.filter((t) => t.status === 'done').length / tasks.length) * 100);
}
