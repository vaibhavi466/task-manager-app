import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  // Helper: Format Date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Helper: Get Badge Class (Updated for Professional Theme)
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-success';   
      case 'In Progress': return 'badge-warning';
      default: return 'badge-danger';             
    }
  };

  // Helper: Get Border Color (Matches CSS Variables)
  const getStatusBorderColor = (status) => {
    switch (status) {
      case 'Completed': return 'var(--success)'; 
      case 'In Progress': return 'var(--warning)';
      default: return 'var(--danger)';
    }
  };

  const statusOrder = ['Pending', 'In Progress', 'Completed'];
  const nextStatus = statusOrder[(statusOrder.indexOf(task.status) + 1) % 3] || 'Pending';

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete "${task.title}"?`)) return;

    setIsProcessing(true);
    try {
      await axios.delete(`${API_URL}/api/tasks/${task._id}`);
      onTaskDeleted();
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Could not delete task.');
      setIsProcessing(false);
    }
  };

  const handleStatusToggle = async () => {
    setIsProcessing(true);
    try {
      await axios.put(`${API_URL}/api/tasks/${task._id}`, { status: nextStatus });
      onTaskUpdated();
    } catch (err) {
      console.error('Update failed:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div 
      className={`task-card ${task.status === 'Completed' ? 'opacity-dim' : ''}`}
      style={{ borderLeft: `5px solid ${getStatusBorderColor(task.status)}` }}
    >
      <div className="task-header">
        <span className={`status-badge ${getStatusBadgeClass(task.status)}`}>
          {task.status}
        </span>
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>

      <div className="task-body">
        <h4 className={task.status === 'Completed' ? 'text-strike' : ''}>
          {task.title}
        </h4>
        {task.description ? (
          <p>{task.description}</p>
        ) : (
          <p className="text-light-italic">No description provided</p>
        )}
      </div>

      <div className="task-footer">
        <div className="task-actions">
          <button 
            onClick={handleStatusToggle} 
            className="btn-icon" 
            disabled={isProcessing}
            title={`Move to "${nextStatus}"`}
          >
            <svg 
              className={isProcessing ? 'icon-spin' : ''} 
              xmlns="http://www.w3.org/2000/svg" 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
              <path d="M16 21h5v-5"/>
            </svg>
          </button>

          <button 
            onClick={handleDelete} 
            className="btn-icon btn-danger" 
            disabled={isProcessing}
            title="Delete Task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;