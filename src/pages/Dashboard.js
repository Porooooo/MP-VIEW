import supabase from "../config/supabaseClient"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { 
  FaUserTie, FaChartLine, FaTrophy, FaStar, 
  FaUsers, FaBullseye, FaMoneyBillWave, FaClock, // Changed FaTarget to FaBullseye
  FaFilter, FaDownload, FaEye, FaEdit, FaTrash,
  FaRegChartBar, FaPercent, FaMedal, FaSortAmountDown
} from 'react-icons/fa'

const Dashboard = () => {
  const [fetchError, setFetchError] = useState(null)
  const [als, setALs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [performanceData, setPerformanceData] = useState({
    totalALs: 0,
    averagePerformance: 0,
    totalRevenue: 0,
    targetAchievement: 0
  })

  useEffect(() => {
    const fetchALs = async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('als')  // Changed from 'smoothies' to 'als'
          .select('*')
          .order('performance_score', { ascending: false })

        if (error) {
          console.error('Error fetching ALs:', error)
          setFetchError('Failed to load AL performance data')
        } else {
          setALs(data || [])
          calculatePerformanceMetrics(data || [])
          setFetchError(null)
        }
      } catch (err) {
        console.error('Unexpected error:', err)
        setFetchError('Connection error')
      } finally {
        setLoading(false)
      }
    }

    fetchALs()
  }, [])

  const calculatePerformanceMetrics = (alData) => {
    if (!alData.length) return
    
    const totalALs = alData.length
    const averagePerformance = alData.reduce((sum, al) => sum + parseFloat(al.performance_score || 0), 0) / totalALs
    const totalRevenue = alData.reduce((sum, al) => sum + parseFloat(al.monthly_revenue || 0), 0)
    const targetAchievement = alData.reduce((sum, al) => sum + parseFloat(al.target_achievement || 0), 0) / totalALs

    setPerformanceData({
      totalALs,
      averagePerformance: averagePerformance.toFixed(1),
      totalRevenue: totalRevenue.toLocaleString(),
      targetAchievement: targetAchievement.toFixed(1)
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this AL record?")) return

    const { error } = await supabase
      .from('als')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Delete error:', error)
      alert(`Delete failed: ${error.message}`)
    } else {
      setALs(prev => prev.filter(al => al.id !== id))
    }
  }

  // Get top performers
  const topPerformers = [...als]
    .sort((a, b) => (parseFloat(b.performance_score) || 0) - (parseFloat(a.performance_score) || 0))
    .slice(0, 5)

  // Get filtered ALs
  const getFilteredALs = () => {
    let filtered = als
    
    if (searchTerm) {
      filtered = filtered.filter(al => 
        al.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        al.region?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        al.department?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    switch(activeFilter) {
      case 'top':
        return filtered.sort((a, b) => (parseFloat(b.performance_score) || 0) - (parseFloat(a.performance_score) || 0)).slice(0, 10)
      case 'low':
        return filtered.sort((a, b) => (parseFloat(a.performance_score) || 0) - (parseFloat(b.performance_score) || 0)).slice(0, 10)
      case 'exceeding':
        return filtered.filter(al => parseFloat(al.target_achievement || 0) >= 100)
      case 'needs_attention':
        return filtered.filter(al => parseFloat(al.target_achievement || 0) < 80)
      default:
        return filtered
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0)
  }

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

  const exportToCSV = () => {
    const headers = ['Name', 'Region', 'Department', 'Performance Score', 'Target Achievement', 'Monthly Revenue', 'Clients', 'Status']
    const csvData = als.map(al => [
      al.name,
      al.region,
      al.department,
      al.performance_score,
      `${al.target_achievement}%`,
      formatCurrency(al.monthly_revenue),
      al.total_clients,
      getStatusBadge(al.target_achievement).text
    ])
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `al-performance-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2>AL Performance Dashboard</h2>
          <p className="subtitle">Managing Partner View - System Overview</p>
        </div>
        <div className="header-right">
          <div className="header-actions">
            <button onClick={exportToCSV} className="export-btn">
              <FaDownload /> Export Report
            </button>
            
          </div>
        </div>
      </div>

      {/* Performance Overview Cards */}
      <div className="performance-overview">
        <div className="stat-card total">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-content">
            <h3>Total ALs</h3>
            <div className="stat-number">{performanceData.totalALs}</div>
            <div className="stat-change">
              <span className="change-up">+12%</span> from last month
            </div>
          </div>
        </div>

        <div className="stat-card performance">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-content">
            <h3>Avg Performance</h3>
            <div className="stat-number">{performanceData.averagePerformance}%</div>
            <div className="stat-change">
              <span className="change-up">+3.2%</span> improvement
            </div>
          </div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-icon">
            <FaMoneyBillWave />
          </div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <div className="stat-number">${performanceData.totalRevenue}</div>
            <div className="stat-change">
              <span className="change-up">+8.5%</span> growth
            </div>
          </div>
        </div>

        <div className="stat-card target">
          <div className="stat-icon">
            <FaBullseye /> {/* Changed from FaTarget */}
          </div>
          <div className="stat-content">
            <h3>Target Achievement</h3>
            <div className="stat-number">{performanceData.targetAchievement}%</div>
            <div className="stat-change">
              <span className="change-up">+2.1%</span> vs target
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers Section */}
      <div className="top-performers-section">
        <div className="section-header">
          <h3><FaTrophy /> Top Performers</h3>
          <span className="section-badge">This Month</span>
        </div>
        
        <div className="performers-grid">
          {topPerformers.map((al, index) => (
            <div key={al.id} className="performer-card">
              <div className="performer-rank">#{index + 1}</div>
              <div className="performer-avatar">
                {al.name?.charAt(0) || 'A'}
              </div>
              <div className="performer-info">
                <h4>{al.name}</h4>
                <p className="performer-role">{al.department} • {al.region}</p>
                <div className="performer-metrics">
                  <div className="metric">
                    <span className="metric-label">Score</span>
                    <span 
                      className="metric-value"
                      style={{ color: getPerformanceColor(al.performance_score) }}
                    >
                      {al.performance_score}%
                    </span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Target</span>
                    <span className="metric-value">{al.target_achievement}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Revenue</span>
                    <span className="metric-value">{formatCurrency(al.monthly_revenue)}</span>
                  </div>
                </div>
              </div>
              <div className={`performer-status ${getStatusBadge(al.target_achievement).class}`}>
                {getStatusBadge(al.target_achievement).text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="dashboard-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search ALs by name, region, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm("")}
              className="clear-search"
            >
              ✕
            </button>
          )}
        </div>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            <FaUsers /> All ALs ({als.length})
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'top' ? 'active' : ''}`}
            onClick={() => setActiveFilter('top')}
          >
            <FaTrophy /> Top Performers
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'exceeding' ? 'active' : ''}`}
            onClick={() => setActiveFilter('exceeding')}
          >
            <FaStar /> Exceeding Target
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'needs_attention' ? 'active' : ''}`}
            onClick={() => setActiveFilter('needs_attention')}
          >
            <FaClock /> Needs Attention
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'low' ? 'active' : ''}`}
            onClick={() => setActiveFilter('low')}
          >
            <FaSortAmountDown /> Low Performance
          </button>
        </div>
      </div>

      {/* AL Performance Table */}
      {fetchError && (
        <div className="error-message">
          <p>{fetchError}</p>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading AL performance data...</p>
        </div>
      ) : (
        <div className="al-table-section">
          <div className="table-header">
            <h4>
              {activeFilter === 'all' && 'All Assistant Leaders'}
              {activeFilter === 'top' && 'Top Performers'}
              {activeFilter === 'exceeding' && 'ALs Exceeding Target'}
              {activeFilter === 'needs_attention' && 'ALs Needing Attention'}
              {activeFilter === 'low' && 'Low Performance ALs'}
              <span className="table-count"> ({getFilteredALs().length} records)</span>
            </h4>
          </div>
          
          {getFilteredALs().length === 0 ? (
            <div className="no-data">
              <div className="empty-icon">👥</div>
              <h3>No AL records found</h3>
              <p>Try a different filter or add new AL records</p>
              <Link to="/create" className="btn">Add New AL</Link>
            </div>
          ) : (
            <div className="table-container">
              <table className="al-performance-table">
                <thead>
                  <tr>
                    <th>AL Name</th>
                    <th>Region</th>
                    <th>Department</th>
                    <th>Performance Score</th>
                    <th>Target Achievement</th>
                    <th>Monthly Revenue</th>
                    <th>Total Clients</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getFilteredALs().map(al => {
                    const status = getStatusBadge(al.target_achievement)
                    return (
                      <tr key={al.id}>
                        <td className="name-cell">
                          <div className="al-info">
                            <div className="al-avatar">{al.name?.charAt(0) || 'A'}</div>
                            <div>
                              <strong>{al.name}</strong>
                              <div className="al-id">ID: {al.id?.substring(0, 8)}</div>
                            </div>
                          </div>
                        </td>
                        <td>{al.region}</td>
                        <td>{al.department}</td>
                        <td>
                          <div className="score-cell">
                            <div 
                              className="score-bar"
                              style={{
                                width: `${al.performance_score}%`,
                                backgroundColor: getPerformanceColor(al.performance_score)
                              }}
                            />
                            <span className="score-value">{al.performance_score}%</span>
                          </div>
                        </td>
                        <td>
                          <div className="achievement-cell">
                            <div className="achievement-bar">
                              <div 
                                className="achievement-fill"
                                style={{ width: `${Math.min(al.target_achievement, 100)}%` }}
                              />
                            </div>
                            <span>{al.target_achievement}%</span>
                          </div>
                        </td>
                        <td className="revenue-cell">
                          {formatCurrency(al.monthly_revenue)}
                        </td>
                        <td>
                          <div className="clients-cell">
                            <span className="clients-count">{al.total_clients}</span>
                            <div className="clients-trend">
                              <span className="trend-up">↑ 12%</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${status.class}`}>
                            {status.text}
                          </span>
                        </td>
                        <td className="actions">
                          <div className="action-buttons">
                            <Link to={`/${al.id}`} className="action-btn view-btn" title="View Details">
                              <FaEye />
                            </Link>
                            <Link to={`/${al.id}`} className="action-btn edit-btn" title="Edit">
                              <FaEdit />
                            </Link>
                            <button 
                              onClick={() => handleDelete(al.id)}
                              className="action-btn delete-btn"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="9" className="table-footer">
                      <div className="footer-content">
                        <div className="footer-left">
                          Showing {getFilteredALs().length} of {als.length} ALs
                          {searchTerm && <span className="search-info"> • Search: "{searchTerm}"</span>}
                          {activeFilter !== 'all' && <span className="filter-info"> • Filtered</span>}
                        </div>
                        <div className="footer-right">
                          <div className="footer-stats">
                            <span className="stat-item">
                              <FaChartLine /> Avg Score: {performanceData.averagePerformance}%
                            </span>
                            <span className="stat-item">
                              <FaBullseye /> Target: {performanceData.targetAchievement}% {/* Changed from FaTarget */}
                            </span>
                            <span className="stat-item">
                              <FaMoneyBillWave /> Revenue: ${performanceData.totalRevenue}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Regional Performance Summary */}
      <div className="regional-summary">
        <div className="section-header">
          <h3><FaRegChartBar /> Regional Performance</h3>
          <span className="section-badge">Summary by Region</span>
        </div>
        
        <div className="regions-grid">
          {['North', 'South', 'East', 'West', 'Central'].map(region => {
            const regionALs = als.filter(al => al.region === region)
            const avgScore = regionALs.length > 0 
              ? (regionALs.reduce((sum, al) => sum + parseFloat(al.performance_score || 0), 0) / regionALs.length).toFixed(1)
              : 0
            
            return (
              <div key={region} className="region-card">
                <h4>{region} Region</h4>
                <div className="region-stats">
                  <div className="region-stat">
                    <span className="stat-label">ALs</span>
                    <span className="stat-value">{regionALs.length}</span>
                  </div>
                  <div className="region-stat">
                    <span className="stat-label">Avg Score</span>
                    <span 
                      className="stat-value"
                      style={{ color: getPerformanceColor(avgScore) }}
                    >
                      {avgScore}%
                    </span>
                  </div>
                  <div className="region-stat">
                    <span className="stat-label">Top Performer</span>
                    <span className="stat-value">
                      {regionALs.length > 0 
                        ? regionALs.sort((a, b) => (parseFloat(b.performance_score) || 0) - (parseFloat(a.performance_score) || 0))[0]?.name?.split(' ')[0] || '-'
                        : '-'
                      }
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard