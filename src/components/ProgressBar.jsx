import '../styles/courses.css';
// A thin bar filled to `value` percent (0–100).
export default function ProgressBar({ value, color = 'var(--accent)' }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}
