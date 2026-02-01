import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Signup = ({ onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await axios.post(`${API_URL}/api/auth/register`, { username, password });
      
      alert('Registration successful! Redirecting to login...');
      
      onSwitchToLogin({ username, password }); 
      
    } catch (err) {
      const serverError = err.response?.data?.error || '';
      if (serverError.includes('E11000') || serverError.includes('duplicate key')) {
        setError('This username is already taken. Please choose another.');
      } else {
        setError(serverError || 'Registration failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join us to start managing your tasks</p>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form" autoComplete="off">
          <div className="form-group">
            <label>Username</label>
            <input 
              type="text" 
              className="input-field"
              placeholder="Choose a unique username" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
              autoComplete="off"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="input-field"
              placeholder="Create a strong password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              autoComplete="new-password"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

     
        <p className="auth-footer">
          Already have an account? {' '}
          <span onClick={() => onSwitchToLogin(null)} className="link-text">
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;