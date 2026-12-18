import { NavLink, Outlet } from 'react-router-dom';
import Icon from './Icon';

const links = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/courses', label: 'Courses', icon: 'courses' },
  { to: '/tasks', label: 'Tasks', icon: 'tasks' },
  { to: '/settings', label: 'Profile', icon: 'settings' },
];

// The shared shell: sidebar navigation + the current page (<Outlet />).
export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">S</span>
          Study Planner
        </div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
              <Icon name={l.icon} />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">Fall semester 2026</div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
