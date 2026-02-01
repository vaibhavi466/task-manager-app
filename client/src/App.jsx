import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Login from './components/Login';
import Signup from './components/Signup';

// Define API URL (Switches automatically between Local and Production)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // Auth State
  const [isLogin, setIsLogin] = useState(true);
  const [prefillAuth, setPrefillAuth] = useState(null); 

  // 1. Stable Logout Function
  const logout = useCallback(() => {
    setToken(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setPrefillAuth(null);
  }, []);

  // 2. Setup Axios Headers
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = token;
    }
  }, [token]);

  // 3. Fetch Tasks (Memoized)
  const fetchTasks = useCallback(async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${API_URL}/api/tasks`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) logout();
    }
  }, [token, logout]);

  // 4. Initial Load (Fixed Red Underline)
  useEffect(() => {
    if (token) {
      fetchTasks().catch(console.error); 
    }
  }, [token, fetchTasks]);

  // Filter Logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  // --- Auth View Switcher ---
  if (!token) {
    return isLogin ? (
      <Login 
        setToken={setToken} 
        initialCredentials={prefillAuth}
        onSwitchToSignup={() => setIsLogin(false)} 
      />
    ) : (
      <Signup 
        onSwitchToLogin={(creds) => {
          if (creds) {
            setPrefillAuth(creds);
            setIsLogin(true);
          } else {
            setIsLogin(true);
          }
        }} 
      />
    );
  }

  // --- Main Dashboard ---
  return (
    <div className="container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Task Manager</h1>
        <button 
          onClick={logout} 
          className="btn btn-danger" 
          style={{ width: 'auto', padding: '0.6rem 1.2rem' }}
        >
          Logout
        </button>
      </div>
      
      {/* Task Form */}
      <TaskForm onTaskAdded={fetchTasks} />

      {/* Filter Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '30px 0 20px 0' }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text)' }}>My Tasks</h2>
        <div style={{ width: '200px' }}>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="select-field" 
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      <TaskList 
        tasks={filteredTasks} 
        onTaskUpdated={fetchTasks} 
        onTaskDeleted={fetchTasks} 
      />
    </div>
  );
}

export default App;