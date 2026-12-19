
import { useEffect } from 'react';

import { useTaskStore } from '../store/taskStore';

import AddTask from '../components/tasks/AddTask';
import TaskList from '../components/tasks/TaskList';

import LoadingSpinner from '../components/common/loadingspinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/Emptystate';

function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const hasLoaded = useTaskStore((state) => state.hasLoaded);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    if (!hasLoaded && !loading) {
      fetchTasks();
    }
  }, [hasLoaded, loading, fetchTasks]);

  return (
    <main id="main-content" className="tasks-page">
      <h2>My Tasks</h2>

      {/* Loading component */}
      {loading && (
        <LoadingSpinner message="Loading your tasks..." />
      )}

      {/* Error component */}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={fetchTasks}
        />
      )}

      {/* Display tasks after successful loading */}
      {!loading && !error && hasLoaded && (
        <>
          <AddTask />

          <hr />

          {/* Empty state component */}
          {tasks.length === 0 ? (
            <EmptyState
              title="No Tasks Found"
              message="Add your first task using the form above."
            />
          ) : (
            <TaskList />
          )}
        </>
      )}
    </main>
  );
}

export default TasksPage;
