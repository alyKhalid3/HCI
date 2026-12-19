import '../styles/tasks.css';
import { Link } from 'react-router-dom';
import Badge from './Badge';
import Icon from './Icon';
import { TYPES, daysUntil, dueLabel, isOverdue } from '../utils';

// One line in a task list. Shared by Dashboard, Tasks and Course Details.
// `onToggle(task)` is called when the checkbox is clicked.
export default function TaskRow({ task, course, onToggle }) {
  const done = task.status === 'done';
  const dueClass = isOverdue(task) ? 'overdue' : !done && daysUntil(task.dueDate) <= 2 ? 'soon' : '';

  function handleCheck(e) {
    e.preventDefault(); // don't follow the row's link
    onToggle(task);
  }

  return (
    <Link to={`/tasks/${task.id}`} className={`task-row ${done ? 'is-done' : ''}`}>
      <button className={`check ${done ? 'checked' : ''}`} onClick={handleCheck}
        aria-label={done ? 'Mark as not done' : 'Mark as done'}>
        {done && <Icon name="check" size={12} />}
      </button>
      <div className="task-main">
        <span className="task-title">{task.title}</span>
        <span className="task-meta">
          {course && <><span className="dot" style={{ background: course.color }} />{course.code}</>}
          {task.type && <> · {TYPES[task.type]}</>}
        </span>
      </div>
      {task.status === 'in-progress' && <Badge type="status" value="in-progress" />}
      {task.priority === 'high' && !done && <Badge type="priority" value="high" />}
      <span className={`due ${dueClass}`}>{dueLabel(task)}</span>
    </Link>
  );
}
