
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';

function TaskDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  // Load tasks if they have not already been loaded
  useEffect(() => {
    if (tasks.length === 0) {
      fetchTasks();
    }
  }, [tasks.length, fetchTasks]);

  // Find task using the dynamic URL ID
  const taskId = Number(id);

  const task = tasks.find(
    (item) => item.id === taskId
  );

  // Loading state
  if (loading) {
    return (
      <section className="task-details">
        <p role="status">Loading task details...</p>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="task-details">
        <p role="alert">{error}</p>
        <button onClick={() => fetchTasks()}>
          Try Again
        </button>
      </section>
    );
  }

  // Invalid ID or task not found
  if (!id || !Number.isInteger(taskId) || taskId <= 0 || !task) {
    return (
      <section className="task-details">
        <h2>Task Not Found</h2>
        <p>The requested task does not exist.</p>
        <Link to="/tasks">Back to My Tasks</Link>
      </section>
    );
  }

  // Display task details
  return (
    <section className="task-details">
      <h2>Task Details</h2>

      <div className="task-details-card">
        <h3>{task.title}</h3>

        <p>
          <strong>Description:</strong> {task.description}
        </p>

        <p>
          <strong>Due Date:</strong> {task.dueDate}
        </p>

        <p>
          <strong>Priority:</strong> {task.priority}
        </p>

        <p>
          <strong>Category:</strong> {task.category}
        </p>

        <p>
          <strong>Status:</strong>{' '}
          {task.completed ? 'Completed' : 'Pending'}
        </p>

        <Link to="/tasks">Back to My Tasks</Link>
      </div>
    </section>
  );
}

export default TaskDetailsPage;
