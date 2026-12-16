
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTaskStore } from '../../store/taskStore';

function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const updateTask = useTaskStore((state) => state.updateTask);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [category, setCategory] = useState('');

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter;

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Completed' && task.completed) ||
      (statusFilter === 'Pending' && !task.completed);

    return matchesSearch && matchesPriority && matchesStatus;
  });

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Start editing a task
  const handleEdit = (task: (typeof tasks)[number]) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setCategory(task.category);
  };

  // Save updated task
  const handleUpdate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      title.trim().length < 3 ||
      description.trim().length < 10 ||
      !category.trim() ||
      !dueDate
    ) {
      alert('Please enter valid task details.');
      return;
    }

    if (editingId === null) return;

    const task = tasks.find((item) => item.id === editingId);
    if (!task) return;

    updateTask(editingId, {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      category: category.trim(),
      completed: task.completed,
    });

    setEditingId(null);
  };

  // Loading message
  if (loading) {
    return <p>Loading tasks...</p>;
  }

  // Error message
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section>
      <h2>My Tasks</h2>

      {/* Search field */}
      <label htmlFor="task-search">Search Tasks</label>
      <input
        id="task-search"
        type="text"
        placeholder="Search tasks by title..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      {/* Priority filter */}
      <label htmlFor="priority-filter">Filter by Priority</label>
      <select
        id="priority-filter"
        value={priorityFilter}
        onChange={(event) => setPriorityFilter(event.target.value)}
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {/* Status filter */}
      <label htmlFor="status-filter">Filter by Status</label>
      <select
        id="status-filter"
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
      </select>

      <p>
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>

      {/* Display filtered tasks */}
      {filteredTasks.length === 0 ? (
        <p>No matching tasks found.</p>
      ) : (
        <ul>
          {filteredTasks.map((task) => (
            <li key={task.id}>
              {editingId === task.id ? (
                // Edit form
                <form onSubmit={handleUpdate}>
                  <h3>Edit Task</h3>

                  <label htmlFor="edit-title">Title</label>
                  <input
                    id="edit-title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                  />

                  <label htmlFor="edit-description">Description</label>
                  <textarea
                    id="edit-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                  />

                  <label htmlFor="edit-date">Due Date</label>
                  <input
                    id="edit-date"
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    required
                  />

                  <label htmlFor="edit-priority">Priority</label>
                  <select
                    id="edit-priority"
                    value={priority}
                    onChange={(event) =>
                      setPriority(
                        event.target.value as 'High' | 'Medium' | 'Low'
                      )
                    }
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <label htmlFor="edit-category">Category</label>
                  <input
                    id="edit-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    required
                  />

                  <button type="submit">Save Changes</button>

                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                // Task information
                <>
                  <h3>{task.title}</h3>

                  <p>{task.description}</p>
                  <p>Due date: {task.dueDate}</p>
                  <p>Priority: {task.priority}</p>
                  <p>Category: {task.category}</p>

                  <label>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    {task.completed ? 'Completed' : 'Pending'}
                  </label>

                  <br />

                  {/* Edit button */}
                  <button
                    type="button"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>

                  {/* View Details link */}
                  <Link to={`/tasks/${task.id}`}>
                    View Details
                  </Link>

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          'Are you sure you want to delete this task?'
                        )
                      ) {
                        deleteTask(task.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
