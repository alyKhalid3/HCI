import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Courses from './pages/Courses';
import Tasks from './pages/Tasks';
import { EmptyState } from './components/States';

// Shown on "/" until the Dashboard page is added.
function Home() {
  return <EmptyState title="Study Planner" text="Pages are being added by the team." />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="*" element={<EmptyState title="Page not found" />} />
      </Route>
    </Routes>
  );
}
