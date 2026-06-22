import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null); // { text, type }

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      showNotification('Failed to load tasks from server.', 'danger');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Show dynamic custom notification toast
  const showNotification = (text, type = 'success') => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Add todo
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await axios.post(API_URL, { title });
      setTodos([res.data, ...todos]);
      setTitle('');
      showNotification('Task added successfully!');
    } catch (err) {
      showNotification('Failed to create task.', 'danger');
      console.error(err);
    }
  };

  // Toggle completed status
  const handleToggle = async (id) => {
    try {
      const res = await axios.patch(`${API_URL}/${id}`);
      setTodos(todos.map(todo => todo._id === id ? res.data : todo));
      
      const statusText = res.data.completed ? 'Task completed! 🎉' : 'Task marked active.';
      showNotification(statusText);
    } catch (err) {
      showNotification('Failed to update task status.', 'danger');
      console.error(err);
    }
  };

  // Delete todo
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
      showNotification('Task deleted successfully.', 'danger');
    } catch (err) {
      showNotification('Failed to delete task.', 'danger');
      console.error(err);
    }
  };

  // Statistics calculations
  const totalCount = todos.length;
  const completedCount = todos.filter(todo => todo.completed).length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Filter tasks based on active selection
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  return (
    <>
      {/* Decorative Blur Backgrounds */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Main Glassmorphic Container */}
      <div className="todo-container">
        
        {/* Header Section */}
        <header className="todo-header">
          <h1>Workspace Tasks</h1>
          <p>Organize, schedule, and complete your projects.</p>
        </header>

        {/* Task Analytics & Progress Bar */}
        <div className="stats-container">
          <div className="stats-info">
            <span className="stats-label">Task Progress</span>
            <span className="stats-number">
              {completedCount}/{totalCount} Completed ({completionPercentage}%)
            </span>
          </div>
          <div className="stats-progress-bg">
            <div 
              className="stats-progress-bar" 
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="todo-form">
          <div className="input-wrapper">
            <input
              id="todo-input-field"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="todo-input"
              required
            />
          </div>
          <button id="todo-add-btn" type="submit" className="btn-add">
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Task
          </button>
        </form>

        {/* Filter Navigation Tabs */}
        <div className="todo-filters">
          <button 
            id="filter-tab-all"
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            id="filter-tab-active"
            className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({totalCount - completedCount})
          </button>
          <button 
            id="filter-tab-completed"
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* List Content */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="empty-state">
            <svg 
              className="empty-icon" 
              width="48" 
              height="48" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <p>No tasks found here</p>
            <span>{filter === 'all' ? 'Create a task to get started!' : `No ${filter} tasks found.`}</span>
          </div>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <li 
                key={todo._id} 
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
                id={`todo-item-${todo._id}`}
              >
                <div className="todo-item-left">
                  <label className="checkbox-container">
                    <input 
                      id={`todo-checkbox-${todo._id}`}
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggle(todo._id)}
                    />
                    <span className="checkmark"></span>
                  </label>
                  <span className="todo-title">{todo.title}</span>
                </div>
                <button 
                  id={`todo-delete-btn-${todo._id}`}
                  className="btn-delete"
                  onClick={() => handleDelete(todo._id)}
                  title="Delete task"
                >
                  <svg 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Floating Action Notifications */}
      {notification && (
        <div className={`notification-banner ${notification.type === 'danger' ? 'danger' : 'success'}`}>
          {notification.type === 'success' ? (
            <svg 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : (
            <svg 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          )}
          <span>{notification.text}</span>
        </div>
      )}
    </>
  );
}

export default App;
