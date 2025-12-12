import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaUser, FaLock, FaBuilding, FaChartLine } from 'react-icons/fa'

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
    role: 'mp' // mp = Managing Partner
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // Mock login function (in real app, this would connect to Supabase/auth)
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simulate API call
    setTimeout(() => {
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        // Store mock session
        localStorage.setItem('mp_auth', JSON.stringify({
          user: 'Managing Partner',
          role: 'mp',
          loggedIn: true,
          timestamp: new Date().toISOString()
        }))
        navigate('/dashboard')
      } else {
        setError('Invalid credentials. Use admin/admin123 for demo')
      }
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo">
            <FaChartLine className="logo-icon" />
            <h1>Performance Portal</h1>
          </div>
          <h2>Managing Partner Login</h2>
          <p>Access your AL performance dashboard</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">
              <FaUser /> Username
            </label>
            <input
              type="text"
              id="username"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              placeholder="Enter your username"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <FaLock /> Password
            </label>
            <input
              type="password"
              id="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">
              <FaBuilding /> Role
            </label>
            <select
              id="role"
              value={credentials.role}
              onChange={(e) => setCredentials({...credentials, role: e.target.value})}
              disabled={loading}
            >
              <option value="mp">Managing Partner</option>
              <option value="supervisor">Supervisor</option>
              <option value="manager">Manager</option>
            </select>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>

          <div className="demo-credentials">
            <p><strong>Demo Credentials:</strong></p>
            <p>Username: <code>admin</code></p>
            <p>Password: <code>admin123</code></p>
          </div>
        </form>

        <div className="login-footer">
          <p>Need help? Contact system administrator</p>
          <p className="version">v2.0.1 | Performance Management System</p>
        </div>
      </div>

      <div className="login-sidebar">
        <div className="sidebar-content">
          <h3>System Overview</h3>
          <div className="features">
            <div className="feature">
              <div className="feature-icon">📊</div>
              <div className="feature-text">
                <h4>Performance Analytics</h4>
                <p>Track AL performance metrics in real-time</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">👥</div>
              <div className="feature-text">
                <h4>Team Management</h4>
                <p>Monitor all Assistant Leaders and Partners</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">📈</div>
              <div className="feature-text">
                <h4>Growth Tracking</h4>
                <p>Analyze trends and forecast performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login