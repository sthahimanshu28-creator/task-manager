
import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';

function AddTask() {
  const addTask = useTaskStore((state) => state.addTask);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (title.trim().length < 3) {
      setError('Title must contain at least 3 characters.');
      return;
    }

    if (description.trim().length < 10) {
      setError('Description must contain at least 10 characters.');
      return;
    }

    const today = new Date().toISOString().split('T')[0];

    if (!dueDate || dueDate < today) {
      setError('Please select a valid future date.');
      return;
    }

    if (!category.trim()) {
      setError('Please enter a category.');
      return;
    }

    setError('');

    addTask({
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      category: category.trim(),
      completed: false,
    });

    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('Medium');
    setCategory('');
  };

  return (
    <section>
      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />

        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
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
          required
        />

        <button type="submit">Add Task</button>
      </form>
    </section>
  );
}

export default AddTask;
