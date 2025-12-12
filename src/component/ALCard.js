import { Link } from 'react-router-dom'
import { FaUserTie, FaMapMarkerAlt, FaChartLine, FaStar } from 'react-icons/fa'

const ALCard = ({ al, onDelete }) => {
  const getPerformanceColor = (score) => {
    if (score >= 90) return '#4CAF50'
    if (score >= 80) return '#8BC34A'
    if (score >= 70) return '#FFC107'
    if (score >= 60) return '#FF9800'
    return '#F44336'
  }

  const getStatusBadge = (achievement) => {
    if (achievement >= 100) return { text: 'Exceeding', class: 'exceeding' }
    if (achievement >= 90) return { text: 'On Track', class: 'on-track' }
    if (achievement >= 80) return { text: 'Approaching', class: 'approaching' }
    return { text: 'Needs Attention', class: 'needs-attention' }
  }

  const status = getStatusBadge(al.target_achievement)

  return (
    <div className="al-card">
      <div className="al-card-header">
        <div className="al-avatar">
          {al.name?.charAt(0) || 'A'}
        </div>
        <div className="al-info">
          <h3>{al.name}</h3>
          <div className="al-meta">
            <span className="al-region">
              <FaMapMarkerAlt /> {al.region}
            </span>
            <span className="al-department">
              <FaUserTie /> {al.department}
            </span>
          </div>
        </div>
        <div className={`status-badge ${status.class}`}>
          {status.text}
        </div>
      </div>

      <div className="al-performance">
        <div className="performance-item">
          <div className="performance-label">
            <FaChartLine /> Performance
          </div>
          <div 
            className="performance-value"
            style={{ color: getPerformanceColor(al.performance_score) }}
          >
            {al.performance_score}%
          </div>
        </div>
        <div className="performance-item">
          <div className="performance-label">
            <FaStar /> Target
          </div>
          <div className="performance-value">
            {al.target_achievement}%
          </div>
        </div>
        <div className="performance-item">
          <div className="performance-label">
            Revenue
          </div>
          <div className="performance-value">
            ${al.monthly_revenue?.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="al-details">
        <div className="detail-item">
          <span className="detail-label">Clients:</span>
          <span className="detail-value">{al.total_clients}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Tenure:</span>
          <span className="detail-value">{al.tenure_months} months</span>
        </div>
      </div>

      <div className="al-actions">
        <Link to={`/${al.id}`} className="action-btn view-btn">
          View Details
        </Link>
        <button 
          className="action-btn delete-btn" 
          onClick={() => onDelete(al.id)}
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default ALCard