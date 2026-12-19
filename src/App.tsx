
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  Outlet,
} from 'react-router-dom';

import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TaskPage';
import LoginPage from './pages/LoginPage';
import TaskDetailsPage from './pages/TaskDetailsPage';

import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

// Reusable layout for protected pages
function ProtectedLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

// 404 page
function NotFoundPage() {
  return (
    <main id="main-content" className="not-found-page">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/dashboard">Return to Dashboard</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* Keyboard accessibility: skip navigation */}
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Routes>
        {/* Public login route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/tasks"
              element={<TasksPage />}
            />

            <Route
              path="/tasks/:id"
              element={<TaskDetailsPage />}
            />
          </Route>
        </Route>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Unknown routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
