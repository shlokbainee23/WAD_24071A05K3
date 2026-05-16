import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/forms.css';

function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (!loginForm.username.trim()) {
      alert('Please enter your username.');
      return;
    }

    if (!loginForm.password.trim()) {
      alert('Please enter your password.');
      return;
    }

    if (loginForm.password.length < 4) {
      alert('Password must be at least 4 characters.');
      return;
    }

    alert('Login successful! Welcome, ' + loginForm.username + '.');
    navigate('/');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    if (!registerForm.username.trim()) {
      alert('Please enter a username.');
      return;
    }

    if (!registerForm.email.trim() || !registerForm.email.includes('@')) {
      alert('Please enter a valid email.');
      return;
    }

    if (!registerForm.password.trim()) {
      alert('Please enter a password.');
      return;
    }

    if (registerForm.password.length < 4) {
      alert('Password must be at least 4 characters.');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    alert('Registration successful! You can now login, ' + registerForm.username + '.');
    setActiveTab('login');
    setLoginForm({ username: registerForm.username, password: '' });
  };

  return (
    <div className="page form-page">
      <div className="form-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="simple-form">
            <div className="form-group">
              <label htmlFor="login-username">Username</label>
              <input
                type="text"
                id="login-username"
                name="username"
                value={loginForm.username}
                onChange={handleLoginChange}
                placeholder="Enter username"
              />
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                type="password"
                id="login-password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="simple-form">
            <div className="form-group">
              <label htmlFor="reg-username">Username</label>
              <input
                type="text"
                id="reg-username"
                name="username"
                value={registerForm.username}
                onChange={handleRegisterChange}
                placeholder="Choose username"
              />
            </div>
            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                type="email"
                id="reg-email"
                name="email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                placeholder="Enter email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input
                type="password"
                id="reg-password"
                name="password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                placeholder="Create password"
              />
            </div>
            <div className="form-group">
              <label htmlFor="reg-confirm">Confirm Password</label>
              <input
                type="password"
                id="reg-confirm"
                name="confirmPassword"
                value={registerForm.confirmPassword}
                onChange={handleRegisterChange}
                placeholder="Confirm password"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
