import '../styles/tasks.css';
import { PRIORITIES, STATUSES } from '../utils';

// type: "status" or "priority"; value: e.g. "done" or "high"
export default function Badge({ type, value }) {
  const label = type === 'status' ? STATUSES[value] : PRIORITIES[value];
  return <span className={`badge badge-${value}`}>{label}</span>;
}
