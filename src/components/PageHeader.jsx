import { Link } from 'react-router-dom';

// Page title, optional back link / small label above it, and buttons on the right.
export default function PageHeader({ title, subtitle, eyebrow, back, children }) {
  return (
    <header className="page-header">
      <div>
        {back && <Link to={back.to} className="back-link">← {back.label}</Link>}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      <div className="actions">{children}</div>
    </header>
  );
}
