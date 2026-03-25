import { useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, updateTask } from '../api.js';
import AddTask from '../components/AddTask.jsx';
import TaskList from '../components/TaskList.jsx';

function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [search, setSearch] = useState('');
  const [editTaskId, setEditTaskId] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = async (searchValue = '') => {
    try {
      setLoading(true);
      setError('');
      let nextTasks = await getTasks(searchValue);
      const trimmed = searchValue.trim().toLowerCase();

      if (trimmed) {
        nextTasks = nextTasks.filter(
          (task) => typeof task.title === 'string' && task.title.toLowerCase().includes(trimmed)
        );
      }

      setTasks(nextTasks);
    } catch {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    await fetchTasks(search);
  };

  const handleAddTask = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    try {
      setError('');
      const created = await createTask(title.trim());
      setTasks((prevTasks) => [created, ...prevTasks]);
      setTitle('');
    } catch {
      setError('Failed to create task.');
    }
  };

  const handleToggleTask = async (task) => {
    try {
      setError('');
      const updated = await updateTask(task._id, { completed: !task.completed });
      setTasks((prevTasks) =>
        prevTasks.map((item) => (item._id === task._id ? updated : item))
      );
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));
    } catch {
      setError('Failed to delete task.');
    }
  };

  const handleStartEdit = (task) => {
    setEditTaskId(task._id);
    setEditTitle(task.title);
  };

  const handleCancelEdit = () => {
    setEditTaskId('');
    setEditTitle('');
  };

  const handleSaveEdit = async (id) => {
    if (!editTitle.trim()) {
      setError('Task title is required.');
      return;
    }

    try {
      setError('');
      const updated = await updateTask(id, { title: editTitle.trim() });
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? updated : task))
      );
      handleCancelEdit();
    } catch {
      setError('Failed to update task title.');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <p className="eyebrow">Focus Dashboard</p>
          <h1>To-Do List</h1>
          <p className="subtitle">Plan your day, track progress, and stay consistent.</p>
        </div>

        <div className="stats-row stats-row-single">
          <div className="stat-card">
            <span>Total</span>
            <strong>{tasks.length}</strong>
          </div>
        </div>

        <AddTask title={title} onTitleChange={setTitle} onSubmit={handleAddTask} />

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search tasks"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setSearch('');
              fetchTasks('');
            }}
          >
            Clear
          </button>
        </form>

        {loading && <p className="message">Loading tasks...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && tasks.length === 0 && !error && (
          <p className="message">No tasks found.</p>
        )}

        <TaskList
          tasks={tasks}
          editTaskId={editTaskId}
          editTitle={editTitle}
          onToggle={handleToggleTask}
          onStartEdit={handleStartEdit}
          onEditTitleChange={setEditTitle}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={handleCancelEdit}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  );
}

export default Home;
