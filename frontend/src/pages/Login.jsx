import React, { useState } from 'react';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LogIn, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user' // default
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    const endpoint = isLogin ? 'login' : 'signup';
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        // Save to local storage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        setStatus({
          type: 'success',
          message: isLogin ? 'Login successful! Redirecting...' : 'Registration successful! Redirecting...'
        });

        // Redirect based on role
        setTimeout(() => {
          if (data.user.role === 'admin') {
            navigate('/dashboard');
          } else {
            navigate('/');
          }
        }, 1500);
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Authentication failed. Please verify credentials.'
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Unable to connect to authentication server. Verify the backend is online.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-page animate-fade-in-up">
        <div className="login-bg-glow"></div>
        <div className="container login-container">
          <div className="login-box glass">
            {/* Form Toggle Tabs */}
            <div className="login-tabs">
              <button 
                className={`login-tab ${isLogin ? 'active' : ''}`} 
                onClick={() => { setIsLogin(true); setStatus({ type: null, message: '' }); }}
              >
                <LogIn size={16} style={{ marginRight: '8px' }} />
                <span>Login</span>
              </button>
              <button 
                className={`login-tab ${!isLogin ? 'active' : ''}`} 
                onClick={() => { setIsLogin(false); setStatus({ type: null, message: '' }); }}
              >
                <UserPlus size={16} style={{ marginRight: '8px' }} />
                <span>Sign Up</span>
              </button>
            </div>

            <div className="login-header">
              <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <p>{isLogin ? 'Access your dashboard or apply for active jobs' : 'Join AppleTree Infotech to scale your career'}</p>
            </div>

            {status.type && (
              <div className={`form-status ${status.type}`}>
                {status.type === 'success' ? <CheckCircle2 className="status-icon" /> : <AlertCircle className="status-icon" />}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              {!isLogin && (
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                    placeholder="Enter your full name"
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label className="form-label" htmlFor="role">Register As</label>
                  <select 
                    id="role" 
                    name="role" 
                    className="form-input"
                    value={formData.role} 
                    onChange={handleChange}
                    style={{ background: 'rgba(10,10,10,0.85)', color: 'white' }}
                  >
                    <option value="user">Regular User (Job Seeker)</option>
                    <option value="admin">Administrator (Manager)</option>
                  </select>
                </div>
              )}

              <button type="submit" className="btn-primary login-submit-btn" disabled={loading}>
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
              </button>
            </form>

            {isLogin && (
              <div className="login-helper">
                <p>Demo accounts (in-memory mode):</p>
                <ul>
                  <li>Admin: <code>admin@appletree.com</code> / <code>admin</code></li>
                  <li>User: <code>user@gmail.com</code> / <code>user</code></li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
