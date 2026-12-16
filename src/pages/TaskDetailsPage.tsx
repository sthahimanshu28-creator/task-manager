
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';

function TaskDetailsPage() {
  const { id } = useParams();

  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    if (tasks.length === 0) {
      fetchTasks();
    }
  }, [tasks.length, fetchTasks]);

  const task = tasks.find((item) => item.id === Number(id));

  if (loading) {
    return <p>Loading task details...</p>;
  }

  if (!task) {
    return (
      <section>
        <h2>Task Not Found</h2>
        <Link to="/tasks">Back to My Tasks</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Task Details</h2>

      <h3>{task.title}</h3>

      <p>Description: {task.description}</p>
      <p>Due Date: {task.dueDate}</p>
      <p>Priority: {task.priority}</p>
      <p>Category: {task.category}</p>
      <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>

      <Link to="/tasks">Back to My Tasks</Link>
    </section>
  );
}

export default TaskDetailsPage;
