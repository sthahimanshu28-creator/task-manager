
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTaskStore } from '../../store/taskStore';
import type { TaskPriority } from '../../types/task';

function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const updateTask = useTaskStore((state) => state.updateTask);

  // Edit form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [category, setCategory] = useState('');
  const [editError, setEditError] = useState('');

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Today's date in local time
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter;

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Completed' && task.completed) ||
      (statusFilter === 'Pending' && !task.completed);

    return matchesSearch && matchesPriority && matchesStatus;
  });

  // Start editing a task
  const handleEdit = (task: (typeof tasks)[number]) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setCategory(task.category);
    setEditError('');
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setEditError('');
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('Medium');
    setCategory('');
  };

  // Save updated task
  const handleUpdate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (title.trim().length < 3) {
      setEditError('Title must contain at least 3 characters.');
      return;
    }

    if (description.trim().length < 10) {
      setEditError('Description must contain at least 10 characters.');
      return;
    }

    if (!dueDate || dueDate < todayString) {
      setEditError('Please select today or a future due date.');
      return;
    }

    if (category.trim().length < 2) {
      setEditError('Category must contain at least 2 characters.');
      return;
    }

    if (editingId === null) return;

    const existingTask = tasks.find(
      (task) => task.id === editingId
    );

    if (!existingTask) {
      setEditError('Task could not be found.');
      return;
    }

    updateTask(editingId, {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      category: category.trim(),
      completed: existingTask.completed,
    });

    handleCancel();
  };

  // Delete task with confirmation
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (confirmed) {
      deleteTask(id);

      if (editingId === id) {
        handleCancel();
      }
    }
  };

  // Empty state
  if (tasks.length === 0) {
    return (
      <section className="task-list">
        <h2>My Tasks</h2>
        <div className="empty-state">
          <h3>No Tasks Available</h3>
          <p>Add your first task using the form above.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="task-list">
      <h2>My Tasks</h2>

      {/* Search */}
      <div className="task-filters">
        <label htmlFor="task-search">Search Tasks</label>
        <input
          id="task-search"
          type="search"
          placeholder="Search by title or description..."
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

        <p role="status">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </div>

      {/* No matching search results */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <h3>No Matching Tasks</h3>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <ul className="task-items">
          {filteredTasks.map((task) => (
            <li key={task.id} className="task-card">

              {editingId === task.id ? (
                // Edit form
                <form onSubmit={handleUpdate} className="edit-task-form">
                  <h3>Edit Task</h3>

                  {editError && (
                    <p role="alert" className="error-message">
                      {editError}
                    </p>
                  )}

                  <label htmlFor={`edit-title-${task.id}`}>
                    Title
                  </label>
                  <input
                    id={`edit-title-${task.id}`}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    minLength={3}
                    required
                  />

                  <label htmlFor={`edit-description-${task.id}`}>
                    Description
                  </label>
                  <textarea
                    id={`edit-description-${task.id}`}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    minLength={10}
                    required
                  />

                  <label htmlFor={`edit-date-${task.id}`}>
                    Due Date
                  </label>
                  <input
                    id={`edit-date-${task.id}`}
                    type="date"
                    min={todayString}
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    required
                  />

                  <label htmlFor={`edit-priority-${task.id}`}>
                    Priority
                  </label>
                  <select
                    id={`edit-priority-${task.id}`}
                    value={priority}
                    onChange={(event) =>
                      setPriority(event.target.value as TaskPriority)
                    }
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <label htmlFor={`edit-category-${task.id}`}>
                    Category
                  </label>
                  <input
                    id={`edit-category-${task.id}`}
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    minLength={2}
                    required
                  />

                  <button type="submit">
                    Save Changes
                  </button>

                  <button type="button" onClick={handleCancel}>
                    Cancel
                  </button>
                </form>
              ) : (
                // Display task
                <>
                  <h3>{task.title}</h3>

                  <p>{task.description}</p>
                  <p>
                    <strong>Due Date:</strong> {task.dueDate}
                  </p>
                  <p>
                    <strong>Priority:</strong> {task.priority}
                  </p>
                  <p>
                    <strong>Category:</strong> {task.category}
                  </p>

                  {/* Completion status */}
                  <label>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    {task.completed ? 'Completed' : 'Pending'}
                  </label>

                  <div className="task-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(task)}
                    >
                      Edit
                    </button>

                    <Link to={`/tasks/${task.id}`}>
                      View Details
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(task.id)}
                    >
                      Delete
                    </button>
                  </div>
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
