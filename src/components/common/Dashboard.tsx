
import { useTaskStore } from '../../store/taskStore';

function Dashboard() {
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);

  // Calculate task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const highPriorityTasks = tasks.filter(
    (task) => task.priority === 'High' && !task.completed
  ).length;

  // Calculate completion percentage
  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Get the five most recent tasks
  const recentTasks = [...tasks]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  if (loading) {
    return <p role="status">Loading dashboard...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  return (
    <section className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to your Personal Task Manager.</p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <p>{completedTasks}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <p>{pendingTasks}</p>
        </div>

        <div className="stat-card">
          <h3>High Priority Tasks</h3>
          <p>{highPriorityTasks}</p>
        </div>
      </div>

      <div className="completion-section">
        <h3>Task Completion Progress</h3>
        <p>{completionPercentage}% completed</p>

        <progress
          value={completionPercentage}
          max="100"
          aria-label="Task completion progress"
        />
      </div>

      <div className="recent-tasks">
        <h3>Recent Tasks</h3>

        {recentTasks.length === 0 ? (
          <p>No tasks available. Start by adding a task.</p>
        ) : (
          <ul>
            {recentTasks.map((task) => (
              <li key={task.id}>
                <strong>{task.title}</strong>
                <span>
                  {' '} - {task.completed ? 'Completed' : 'Pending'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
