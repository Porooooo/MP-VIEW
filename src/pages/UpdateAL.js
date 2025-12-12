import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import supabase from "../config/supabaseClient"
import { 
  FaUser, FaMapMarkerAlt, FaBuilding, FaChartLine, 
  FaBullseye, FaMoneyBillWave, FaUsers, FaSave, FaTimes, FaHistory  // Changed FaTarget to FaBullseye
} from 'react-icons/fa'

const UpdateAL = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    region: 'North',
    department: 'Sales',
    performance_score: 0,
    target_achievement: 0,
    monthly_revenue: 0,
    total_clients: 0,
    tenure_months: 0,
    notes: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const fetchAL = async () => {
      try {
        const { data, error } = await supabase
          .from('als')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error

        if (data) {
          setFormData(data)
          
          // Fetch performance history (mock for now)
          setHistory([
            { date: '2024-01-31', score: 85, achievement: 92, revenue: 45000 },
            { date: '2023-12-31', score: 82, achievement: 88, revenue: 42000 },
            { date: '2023-11-30', score: 78, achievement: 85, revenue: 38000 }
          ])
        }
      } catch (err) {
        console.error('Error fetching AL:', err)
        setError('Failed to load AL data')
      } finally {
        setLoading(false)
      }
    }

    fetchAL()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      const { error } = await supabase
        .from('als')
        .update({
          ...formData,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)

      if (error) throw error

      alert('AL record updated successfully!')
      navigate('/dashboard')
    } catch (err) {
      console.error('Error updating AL:', err)
      setError(`Failed to update AL: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('score') || name.includes('achievement') || name.includes('revenue') || name.includes('clients') || name.includes('tenure')
        ? parseFloat(value) || 0
        : value
    }))
  }

  const getPerformanceColor = (score) => {
    if (score >= 90) return '#4CAF50'
    if (score >= 80) return '#8BC34A'
    if (score >= 70) return '#FFC107'
    if (score >= 60) return '#FF9800'
    return '#F44336'
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading AL data...</p>
      </div>
    )
  }

  return (
    <div className="update-al-page">
      <div className="page-header">
        <h2>Edit AL Performance</h2>
        <p>Update Assistant Leader metrics and information</p>
      </div>

      <div className="update-container">
        <form onSubmit={handleSubmit} className="al-form">
          <div className="form-grid">
            {/* Personal Information */}
            <div className="form-section">
              <h3><FaUser /> Personal Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Tenure (Months)</label>
                  <input
                    type="number"
                    name="tenure_months"
                    value={formData.tenure_months}
                    onChange={handleChange}
                    min="0"
                    max="120"
                  />
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="form-section">
              <h3><FaChartLine /> Performance Metrics</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Performance Score (%)</label>
                  <div className="metric-display">
                    <input
                      type="range"
                      name="performance_score"
                      value={formData.performance_score}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      step="1"
                    />
                    <div 
                      className="score-value"
                      style={{ color: getPerformanceColor(formData.performance_score) }}
                    >
                      {formData.performance_score}%
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label>Target Achievement (%)</label>
                  <div className="metric-display">
                    <input
                      type="range"
                      name="target_achievement"
                      value={formData.target_achievement}
                      onChange={handleChange}
                      min="0"
                      max="150"
                      step="1"
                    />
                    <div className="score-value">{formData.target_achievement}%</div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Monthly Revenue ($)</label>
                  <input
                    type="number"
                    name="monthly_revenue"
                    value={formData.monthly_revenue}
                    onChange={handleChange}
                    min="0"
                    step="1000"
                  />
                </div>
                <div className="form-group">
                  <label>Total Clients</label>
                  <input
                    type="number"
                    name="total_clients"
                    value={formData.total_clients}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="form-section">
              <h3>Additional Notes</h3>
              <div className="form-group">
                <label>Performance Notes & Comments</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn-secondary"
              disabled={saving}
            >
              <FaTimes /> Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
            >
              {saving ? 'Saving...' : (
                <>
                  <FaSave /> Update AL Record
                </>
              )}
            </button>
          </div>
        </form>

        {/* Performance History Sidebar */}
        <div className="history-sidebar">
          <div className="history-header">
            <h3><FaHistory /> Performance History</h3>
          </div>
          
          <div className="current-performance">
            <h4>Current Performance</h4>
            <div className="current-metrics">
              <div className="metric-item">
                <span className="metric-label">Score</span>
                <span 
                  className="metric-value"
                  style={{ color: getPerformanceColor(formData.performance_score) }}
                >
                  {formData.performance_score}%
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Target</span>
                <span className="metric-value">{formData.target_achievement}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Revenue</span>
                <span className="metric-value">
                  ${formData.monthly_revenue?.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="historical-data">
            <h4>Historical Trends</h4>
            {history.map((record, index) => (
              <div key={index} className="history-record">
                <div className="record-date">{record.date}</div>
                <div className="record-metrics">
                  <span className="record-metric">Score: {record.score}%</span>
                  <span className="record-metric">Target: {record.achievement}%</span>
                  <span className="record-metric">Rev: ${record.revenue.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpdateAL