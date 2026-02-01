import { useState, useRef } from 'react';
import axios from 'axios';

// Define API URL based on environment (Local vs Production)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const TaskForm = ({ onTaskAdded }) => {
  const [task, setTask] = useState({ title: '', description: '', status: 'Pending' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const titleInputRef = useRef(null);

  const handleChange = (field, value) => {
    setTask(prev => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!task.title.trim()) {
      setError('Task title is required.');
      titleInputRef.current?.focus();
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await axios.post(`${API_URL}/api/tasks`, task);
      setTask({ title: '', description: '', status: 'Pending' });
      onTaskAdded(); 
      setTimeout(() => titleInputRef.current?.focus(), 0);
    } catch (err) {
      console.error('API Error:', err);
      setError('Failed to create task. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h3>Create New Task</h3>
      
      {error && (
        <div className="error-banner" role="alert" aria-live="polite">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="task-form">
        {/* Title Section */}
        <div className="form-group">
          <label htmlFor="task-title" className="sr-only">Task Title</label>
          <input 
            id="task-title"
            ref={titleInputRef}
            type="text" 
            placeholder="What needs to be done?" 
            value={task.title} 
            onChange={(e) => handleChange('title', e.target.value)} 
            className={`input-field ${error ? 'input-error' : ''}`}
            disabled={isLoading}
            autoComplete="off"
          />
        </div>

        {/* Details Section (Row) */}
        <div className="form-row">
          <div className="form-group flex-grow">
            <label htmlFor="task-desc" className="sr-only">Description</label>
            <textarea 
              id="task-desc"
              placeholder="Description (Optional)" 
              value={task.description} 
              onChange={(e) => handleChange('description', e.target.value)} 
              className="textarea-field"
              disabled={isLoading}
              rows={1}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="task-status" className="sr-only">Status</label>
            <select 
              id="task-status"
              value={task.status} 
              onChange={(e) => handleChange('status', e.target.value)} 
              className="select-field"
              disabled={isLoading}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={isLoading || !task.title.trim()}
        >
          {isLoading ? 'Creating...' : '+ Add Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;