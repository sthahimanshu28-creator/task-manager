
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TaskPage';
import LoginPage from './pages/LoginPage';
import TaskDetailsPage from './pages/TaskDetailsPage';

import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <DashboardPage />
              </>
            }
          />

          <Route
            path="/tasks"
            element={
              <>
                <Navbar />
                <TasksPage />
              </>
            }
          />

          <Route
            path="/tasks/:id"
            element={
              <>
                <Navbar />
                <TaskDetailsPage />
              </>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
