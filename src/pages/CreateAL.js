import { useState } from "react"
import { useNavigate } from "react-router-dom"
import supabase from "../config/supabaseClient"
import { 
  FaUser, FaMapMarkerAlt, FaBuilding, FaChartLine, 
  FaBullseye, FaMoneyBillWave, FaUsers, FaSave, FaTimes  // Changed FaTarget to FaBullseye
} from 'react-icons/fa'

const CreateAL = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    region: 'North',
    department: 'Sales',
    performance_score: 85,
    target_achievement: 95,
    monthly_revenue: 50000,
    total_clients: 45,
    tenure_months: 12,
    notes: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase
        .from('als')
        .insert([{
          ...formData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])

      if (error) throw error

      alert('AL record created successfully!')
      navigate('/dashboard')
    } catch (err) {
      console.error('Error creating AL:', err)
      setError(`Failed to create AL: ${err.message}`)
    } finally {
      setLoading(false)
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

  return (
    <div className="create-al-page">
      <div className="page-header">
        <h2>Add New Assistant Leader</h2>
        <p>Enter AL performance details and metrics</p>
      </div>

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
                  placeholder="Enter AL's full name"
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="al@company.com"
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
                  placeholder="+1 (555) 123-4567"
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

          {/* Location & Department */}
          <div className="form-section">
            <h3><FaMapMarkerAlt /> Location & Department</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Region *</label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  required
                >
                  <option value="North">North Region</option>
                  <option value="South">South Region</option>
                  <option value="East">East Region</option>
                  <option value="West">West Region</option>
                  <option value="Central">Central Region</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance</option>
                  <option value="HR">Human Resources</option>
                  <option value="IT">Information Technology</option>
                </select>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="form-section">
            <h3><FaChartLine /> Performance Metrics</h3>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FaChartLine /> Performance Score (%) *
                </label>
                <input
                  type="range"
                  name="performance_score"
                  value={formData.performance_score}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="1"
                  required
                />
                <div className="range-value">{formData.performance_score}%</div>
              </div>
              <div className="form-group">
                <label>
                  <FaBullseye /> Target Achievement (%) * {/* Changed from FaTarget */}
                </label>
                <input
                  type="range"
                  name="target_achievement"
                  value={formData.target_achievement}
                  onChange={handleChange}
                  min="0"
                  max="150"
                  step="1"
                  required
                />
                <div className="range-value">{formData.target_achievement}%</div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FaMoneyBillWave /> Monthly Revenue ($) *
                </label>
                <input
                  type="number"
                  name="monthly_revenue"
                  value={formData.monthly_revenue}
                  onChange={handleChange}
                  min="0"
                  step="1000"
                  required
                />
              </div>
              <div className="form-group">
                <label>
                  <FaUsers /> Total Clients *
                </label>
                <input
                  type="number"
                  name="total_clients"
                  value={formData.total_clients}
                  onChange={handleChange}
                  min="0"
                  required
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
                placeholder="Enter any additional notes, achievements, or areas for improvement..."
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
            disabled={loading}
          >
            <FaTimes /> Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : (
              <>
                <FaSave /> Create AL Record
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateAL