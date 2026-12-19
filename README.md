# Study Planner

A React app for students to manage their courses and tasks. All data comes from a REST API
([json-server](https://github.com/typicode/json-server) serving `db.json`).

## Run it

```bash
npm install
npm start
```

`npm start` runs both:

- the API at http://localhost:3001 (`npm run api`)
- the app at http://localhost:5173 (`npm run dev`)

## Pages

| Page | Route | What it does |
| --- | --- | --- |
| Dashboard | `/` | Stats, upcoming tasks, progress per course |
| Courses | `/courses` | Search, filter by credits, sort, add a course |
| Course details | `/courses/:id` | Course info, edit / delete, its tasks, add a task |
| Tasks | `/tasks` | Status tabs, search, filter by course and type, sort, add a task |
| Task details | `/tasks/:id` | Task info, mark done, edit / delete |
| Profile & settings | `/settings` | Edit profile, default task sorting |

## Project structure

```
db.json              the "database" served by json-server
src/
  api.js             every API call
  useFetch.js        loading / error / data hook used by every page
  utils.js           labels, date and progress helpers
  styles/            base.css (shared) + one stylesheet per part:
                     courses, tasks, details, dashboard
  App.jsx            routes
  components/        reusable UI: Layout, PageHeader, Modal, States, Badge,
                     Icon, ProgressBar, TaskRow, CourseForm, TaskForm
  pages/             one file per page
```

## Team

Each member builds one part, in this order (each part needs the ones before it):

| # | Member | Branch | Part |
| --- | --- | --- | --- |
| 1 | Yousef | `feature/core-yousef` | Project setup, API layer, `useFetch`, helpers, routing, sidebar layout, icons, loading/error/empty states, shared styles |
| 2 | Emad | `feature/courses-emad` | Courses list page, course form, modal, progress bar, page header |
| 3 | Aly | `feature/tasks-aly` | Tasks list page, task form, task row, badges |
| 4 | Moamen | `feature/details-moamen` | Course details page, task details page, README |
| 5 | Basem | `feature/dashboard-profile-basem` | Dashboard, profile & settings page, full sample data |
