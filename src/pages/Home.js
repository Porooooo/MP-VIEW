import supabase from "../config/supabaseClient"
import { useEffect, useState } from "react"
import SmoothieCard from "../component/smoothieCard"

const Home = () => {
  const [fetchError, setFetchError] = useState(null)
  const [smoothies, setSmoothies] = useState(null)
  const [orderBy, setOrderBy] = useState('created_at')

  useEffect(() => {
    const fetchSmoothies = async () => {
      const { data, error } = await supabase
        .from('smoothies')
        .select()
        .order(orderBy, { ascending: false })

      if (error) { 
        setFetchError('Could not fetch smoothies')
        setSmoothies(null)
        console.log('Fetch error:', error)
      }
      
      if (data) {
        setSmoothies(data)
        setFetchError(null)
      }  
    }

    fetchSmoothies()
  }, [orderBy])

  const handleDelete = async (id) => {
    const { error } = await supabase
      .from('smoothies')
      .delete()
      .eq('id', id)

    if (error) {
      console.log('Delete error:', error)
    } else {
      setSmoothies(prevSmoothies => 
        prevSmoothies.filter(smoothie => smoothie.id !== id)
      )
    }
  }

  return (
    <div className="page home">
      <div className="home-hero">
        <div className="hero-content">
          <h1>Welcome to Supa Smoothies</h1>
          <p className="subtitle">Your ultimate smoothie recipe collection</p>
          <p className="hero-description">
            Discover, create, and manage your favorite smoothie recipes. 
            From refreshing fruit blends to protein-packed power drinks.
          </p>
          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary">
              Create Your First Smoothie
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="smoothie-icon">🥤</div>
        </div>
      </div>
      
      <div className="quick-stats">
        <div className="stat-item">
          <span className="stat-number">{smoothies?.length || 0}</span>
          <span className="stat-label">Total Recipes</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {smoothies && smoothies.length > 0 
              ? (smoothies.reduce((sum, s) => sum + parseFloat(s.rating || 0), 0) / smoothies.length).toFixed(1)
              : '0'
            }
          </span>
          <span className="stat-label">Average Rating</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {smoothies?.filter(s => s.difficulty === 'easy').length || 0}
          </span>
          <span className="stat-label">Easy Recipes</span>
        </div>
      </div>
      
      {fetchError && (
        <div className="error-message">
          <p>{fetchError}</p>
        </div>
      )}
      
      {smoothies && (
        <div className="smoothies-section">
          <div className="section-header">
            <h2>Featured Smoothies</h2>
            <div className="order-by">
              <span>Sort by:</span>
              <button 
                className={orderBy === 'created_at' ? 'active' : ''}
                onClick={() => setOrderBy('created_at')}
              >
                Newest
              </button>
              <button 
                className={orderBy === 'rating' ? 'active' : ''}
                onClick={() => setOrderBy('rating')}
              >
                Top Rated
              </button>
              <button 
                className={orderBy === 'title' ? 'active' : ''}
                onClick={() => setOrderBy('title')}
              >
                A-Z
              </button>
            </div>
          </div>
          
          <div className="smoothie-grid">
            {smoothies.map(smoothie => ( 
              <SmoothieCard 
                key={smoothie.id} 
                smoothie={smoothie} 
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
      
      {smoothies && smoothies.length === 0 && !fetchError && (
        <div className="no-smoothies">
          <div className="no-smoothies-content">
            <div className="empty-icon">🥤</div>
            <h3>No smoothies yet!</h3>
            <p>Get started by creating your first smoothie recipe.</p>
            <Link to="/create" className="btn btn-primary">Create Smoothie</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home