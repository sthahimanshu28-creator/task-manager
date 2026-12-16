
import { useTaskStore } from '../../store/taskStore';

function Dashboard() {
  const tasks = useTaskStore((state) => state.tasks);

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

  return (
    <section>
      <h2>Dashboard</h2>

      <div>
        <h3>Total Tasks</h3>
        <p>{totalTasks}</p>
      </div>

      <div>
        <h3>Completed Tasks</h3>
        <p>{completedTasks}</p>
      </div>

      <div>
        <h3>Pending Tasks</h3>
        <p>{pendingTasks}</p>
      </div>

      <div>
        <h3>High Priority Tasks</h3>
        <p>{highPriorityTasks}</p>
      </div>
    </section>
  );
}

export default Dashboard;
