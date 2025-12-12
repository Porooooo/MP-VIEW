import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaChartBar, 
  FaUsers, 
  FaDatabase, 
  FaTachometerAlt,
  FaSignOutAlt,
  FaHome,
  FaBuilding
} from 'react-icons/fa';

const Navigation = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/', icon: <FaHome />, label: 'Home' },
    { path: '/dashboard', icon: <FaChartBar />, label: 'Dashboard' },
    { path: '/partners', icon: <FaUsers />, label: 'Partners' },
    { path: '/repository', icon: <FaDatabase />, label: 'Data Repository' },
    { path: '/overview', icon: <FaTachometerAlt />, label: 'System Overview' },
  ];

  return (
    <nav className="main-nav">
      <div className="nav-container">
        <div className="nav-header">
          <div className="logo">
            <FaBuilding className="logo-icon" />
            <h1>Partner Performance System</h1>
          </div>
          <div className="user-info">
            <span className="user-name">Welcome, {user?.name || 'Manager'}</span>
            <span className="user-role">Managing Partner</span>
          </div>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="nav-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
          <div className="system-status">
            <div className="status-dot online"></div>
            <span>System Online</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;