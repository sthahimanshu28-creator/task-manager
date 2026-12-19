
import { useState, type FormEvent } from 'react';
import { useTaskStore } from '../../store/taskStore';

function AddTask() {
  const addTask = useTaskStore((state) => state.addTask);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  // Get today's date in local time
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Validate title
    if (title.trim().length < 3) {
      setError('Title must contain at least 3 characters.');
      return;
    }

    // Validate description
    if (description.trim().length < 10) {
      setError('Description must contain at least 10 characters.');
      return;
    }

    // Validate due date
    if (!dueDate || dueDate < todayString) {
      setError('Please select today or a future due date.');
      return;
    }

    // Validate category
    if (category.trim().length < 2) {
      setError('Category must contain at least 2 characters.');
      return;
    }

    setError('');

    // Create new task
    addTask({
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      category: category.trim(),
      completed: false,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('Medium');
    setCategory('');
  };

  return (
    <section className="add-task-section">
      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}

        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter task title"
          minLength={3}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe your task"
          minLength={10}
          required
        />

        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          min={todayString}
          onChange={(event) => setDueDate(event.target.value)}
          required
        />

        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value as 'High' | 'Medium' | 'Low')
          }
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g. University, Personal, Work"
          minLength={2}
          required
        />

        <button type="submit">
          Add Task
        </button>
      </form>
    </section>
  );
}

export default AddTask;
